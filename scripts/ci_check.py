#!/usr/bin/env python3
"""Strict public-repo CI gate: allowlist-only conjecture IDs, asset integrity, and hygiene checks."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_JSON = ROOT / "data" / "audits.json"
DATA_JS = ROOT / "data" / "audits.js"

TEXT_EXTENSIONS = {".html", ".json", ".js", ".md", ".py", ".yml", ".yaml", ".css", ".txt"}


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

    # 2. Verify all referenced assets exist on disk
    for audit in data.get("audits", []):
        for cid in audit.get("conjecture_ids", []):
            if int(cid) not in allowed_ids:
                errors.append(f"Audit {audit.get('slug')} references un-allowlisted ID #{cid}")
        for fig in audit.get("figures", []):
            for key in ("webp", "hires"):
                rel = fig.get(key, "")
                if not rel or not (ROOT / rel).exists():
                    errors.append(f"Missing figure asset: {rel}")
        th = audit.get("thread", {})
        if th.get("optionA", {}).get("image"):
            rel = th["optionA"]["image"]
            if not (ROOT / rel).exists():
                errors.append(f"Missing Option A image: {rel}")
        for p in th.get("optionB", []):
            if p.get("image") and not (ROOT / p["image"]).exists():
                errors.append(f"Missing Option B image: {p['image']}")

    # 3. Verify local font files exist
    for font_file in ("newsreader-regular.ttf", "newsreader-italic.ttf", "inter-variable.ttf", "jetbrains-mono-variable.ttf"):
        if not (ROOT / "assets" / "fonts" / font_file).exists():
            errors.append(f"Missing font asset: assets/fonts/{font_file}")

    # 4. Scan all text files for strict allowlist + hygiene rules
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

    if errors:
        print(f"CI CHECK FAILED ({len(errors)} error(s)):")
        for e in errors:
            print(f"  - {e}")
        return 1

    print(f"CI CHECK PASSED: {len(data.get('audits', []))} public audits, allowlisted IDs {sorted(allowed_ids)}, 0 errors.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
