#!/usr/bin/env python3
"""Strict public-repo CI gate: allowlist-only conjecture IDs, asset integrity, and hygiene checks."""

from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_JSON = ROOT / "data" / "audits.json"
DATA_JS = ROOT / "data" / "audits.js"
REPRODUCE_PY = ROOT / "reproduce.py"

TEXT_EXTENSIONS = {
    ".html", ".json", ".js", ".md", ".py", ".yml", ".yaml", ".css", ".txt", ".csv", ".ipynb"
}
COLAB_NB_RE = re.compile(
    r"^https://colab\.research\.google\.com/github/[^/]+/[^/]+/blob/[^/]+/(notebooks/[A-Za-z0-9_.-]+\.ipynb)$"
)


def check_colab_url(label: str, url: str, errors: list[str]) -> None:
    m = COLAB_NB_RE.match(url.strip())
    if not m:
        errors.append(f"{label} is not a valid GitHub Colab notebook URL under notebooks/*.ipynb: {url}")
        return
    nb_rel = m.group(1)
    if not (ROOT / nb_rel).exists():
        errors.append(f"{label} points to missing notebook on disk: {nb_rel}")


def main() -> int:
    errors: list[str] = []

    if not DATA_JSON.exists():
        print("FAIL: data/audits.json missing")
        return 1

    data = json.loads(DATA_JSON.read_text(encoding="utf-8"))
    allowed_ids: set[int] = {int(x) for x in data.get("allowed_conjecture_ids", [])}
    if not allowed_ids:
        errors.append("allowed_conjecture_ids is empty in data/audits.json")

    # 1. Verify data/audits.js matches data/audits.json
    expected_js = "window.CONJECTURE_AUDIT_DATA = " + DATA_JSON.read_text(encoding="utf-8").strip() + ";\n"
    if not DATA_JS.exists() or DATA_JS.read_text(encoding="utf-8") != expected_js:
        errors.append("data/audits.js is out of sync with data/audits.json (run scripts/sync_data_js.py)")

    # 2. Verify all referenced assets, Colab notebook links, and reproduction CSVs exist on disk
    site = data.get("site", {})
    if site.get("master_colab_url"):
        check_colab_url("site.master_colab_url", site["master_colab_url"], errors)

    for audit in data.get("audits", []):
        slug = audit.get("slug", "<unknown>")
        for cid in audit.get("conjecture_ids", []):
            if int(cid) not in allowed_ids:
                errors.append(f"Audit {slug} references un-allowlisted ID #{cid}")
        for fig in audit.get("figures", []):
            for key in ("webp", "hires"):
                rel = fig.get(key, "")
                if not rel or not (ROOT / rel).exists():
                    errors.append(f"Missing figure asset: {rel}")
            if fig.get("is_explainer"):
                mobile = fig.get("mobile", {})
                for key in ("webp", "preview", "hires", "html"):
                    rel = mobile.get(key, "")
                    if not rel or not (ROOT / rel).is_file():
                        errors.append(f"Audit {slug} missing mobile {key}: {rel}")
                if not 0 < mobile.get("preview_height", 0) < mobile.get("height", 0):
                    errors.append(f"Audit {slug} invalid portrait dimensions")
        th = audit.get("thread", {})
        if th.get("optionA", {}).get("image"):
            rel = th["optionA"]["image"]
            if not (ROOT / rel).exists():
                errors.append(f"Missing Option A image: {rel}")
        for p in th.get("optionB", []):
            if p.get("image") and not (ROOT / p["image"]).exists():
                errors.append(f"Missing Option B image: {p['image']}")
        if audit.get("colab_url"):
            check_colab_url(f"Audit {slug} colab_url", audit["colab_url"], errors)
        if "repro_files" in audit:
            repro_files = audit.get("repro_files")
            if not isinstance(repro_files, list) or not repro_files:
                errors.append(f"Audit {slug} has empty or invalid repro_files")
            else:
                for rel in repro_files:
                    if not isinstance(rel, str) or not (ROOT / rel).exists():
                        errors.append(f"Audit {slug} missing repro_file on disk: {rel}")

    # Keep publication scope and reader-facing summaries aligned.
    if allowed_ids != {233, 188, 45, 255, 98}:
        errors.append("Unexpected publication scope")
    audits = data.get("audits", [])
    if [a.get("slug") for a in audits] != ["233", "188-45", "255", "98"]:
        errors.append("Unexpected brief list")
    for a in audits:
        if len(a.get("sections", [])) != 8 or any(not s.get("paragraphs") for s in a["sections"]):
            errors.append("Incomplete brief " + a["slug"])
        if a.get("verdict") not in {"OBSERVATION", "MODEL"} or "thread" in a:
            errors.append("Obsolete verdict or campaign copy in " + a["slug"])
        if a["title"] not in (ROOT / "README.md").read_text():
            errors.append("Title differs from README for " + a["slug"])
    if audits and not any("127" in p for s in audits[0].get("sections", [])[-1:] for p in s["paragraphs"]):
        errors.append("Missing sleep replay scope")
    # 3. Verify local font files exist
    for font_file in ("newsreader-regular.ttf", "newsreader-italic.ttf", "inter-variable.ttf", "jetbrains-mono-variable.ttf"):
        if not (ROOT / "assets" / "fonts" / font_file).exists():
            errors.append(f"Missing font asset: assets/fonts/{font_file}")

    # 4. Verify Jupyter notebooks are valid JSON without embedded binary image blobs
    nb_dir = ROOT / "notebooks"
    if nb_dir.exists():
        for nb_path in sorted(nb_dir.glob("*.ipynb")):
            rel = str(nb_path.relative_to(ROOT))
            try:
                nb = json.loads(nb_path.read_text(encoding="utf-8"))
                cells = nb.get("cells")
                if not isinstance(cells, list) or not cells:
                    errors.append(f"Notebook has no cells: {rel}")
                else:
                    for idx, cell in enumerate(cells):
                        for out in cell.get("outputs", []):
                            data_map = out.get("data", {}) if isinstance(out, dict) else {}
                            if any(k.startswith("image/") for k in data_map):
                                errors.append(f"Embedded binary image output in {rel} cell {idx} (clear outputs before commit)")
            except json.JSONDecodeError as exc:
                errors.append(f"Invalid JSON in notebook {rel}: {exc}")

    # 5. Scan all text files (.html, .json, .js, .md, .py, .csv, .ipynb, etc.) for allowlist + hygiene rules
    for path in sorted(ROOT.rglob("*")):
        if ".git" in path.parts or not path.is_file() or path.suffix.lower() not in TEXT_EXTENSIONS:
            continue
        rel = str(path.relative_to(ROOT))
        txt = path.read_text(encoding="utf-8", errors="replace")

        # No local filesystem paths
        if re.search(r"/(?:home|Users)/[A-Za-z0-9_.-]+/", txt):
            errors.append(f"Local machine path detected in {rel}")

        # No external script/font CDNs in HTML
        if path.suffix.lower() == ".html":
            if re.search(r"<script[^>]+src=[\"']https?://", txt, re.I):
                errors.append(f"External <script> CDN detected in {rel}")
            if re.search(r"<link[^>]+href=[\"']https?://fonts\.", txt, re.I):
                errors.append(f"External font CDN detected in {rel}")

        # Strict conjecture-ID allowlist: any `#<1-3 digits>` outside CSS hex colors / HTML entities / code comments
        if rel not in ("scripts/ci_check.py",):
            # Strip CSS hex colors (#123, #111318, #FAF8F4) and &#123; entities
            cleaned = re.sub(r"&#\d+;", "", txt)
            cleaned = re.sub(r"#[0-9A-Fa-f]{6}\b", "", cleaned)
            cleaned = re.sub(r"(?:color|background|border|fill|stroke)\s*:\s*#[0-9A-Fa-f]{3}\b", "", cleaned)
            for m in re.finditer(r"(?<![A-Za-z0-9_/&\\])#(\d{1,3})\b", cleaned):
                num = int(m.group(1))
                # Allow ordinal "#1" in prose (e.g. "ranked #1")
                if num == 1:
                    continue
                if num not in allowed_ids:
                    errors.append(f"Un-allowlisted conjecture reference #{num} in {rel}")

        # Guard against accidentally pasting raw nucleotide/protein sequences (>= 24 consecutive letters)
        if path.suffix.lower() in (".json", ".md", ".html"):
            if re.search(r"\b[ACGTU]{24,}\b", txt):
                errors.append(f"Potential raw nucleotide sequence detected in {rel}")

    # 6. Run one-click statistical reproduction suite (reproduce.py --quiet)
    if not REPRODUCE_PY.exists():
        errors.append("Missing reproduce.py at repository root")
    else:
        proc = subprocess.run(
            [sys.executable, str(REPRODUCE_PY), "--quiet"],
            cwd=str(ROOT),
            capture_output=True,
            text=True,
        )
        if proc.returncode != 0:
            detail = (proc.stderr or proc.stdout).strip()
            errors.append(f"reproduce.py --quiet failed (exit {proc.returncode}): {detail}")

    if errors:
        print(f"CI CHECK FAILED ({len(errors)} error(s)):")
        for e in errors:
            print(f"  - {e}")
        return 1

    print(
        f"CI CHECK PASSED: {len(data.get('audits', []))} public audits, "
        f"allowlisted IDs {sorted(allowed_ids)}, reproduce.py verified, 0 errors."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
