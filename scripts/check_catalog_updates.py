#!/usr/bin/env python3
"""Check Anthropic's public conjectures.claude.com pages for version changes on published audits."""

from __future__ import annotations

import hashlib
import json
import os
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_JSON = ROOT / "data" / "audits.json"
STATE_FILE = ROOT / "data" / "catalog_state.json"


def fetch_summary(url: str) -> dict[str, str]:
    req = urllib.request.Request(url, headers={"User-Agent": "conjecture-audit-watcher/1.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        body = resp.read().decode("utf-8", errors="replace")
    m_ver = re.search(r'"version"\s*:\s*"?(v?\d+)"?', body)
    m_rev = re.search(r'"revision"\s*:\s*"?(\d+)"?', body)
    title = re.search(r"<title>(.*?)</title>", body, re.S)
    digest = hashlib.sha256(body.encode("utf-8")).hexdigest()[:16]
    return {
        "version": m_ver.group(1) if m_ver else "unknown",
        "revision": m_rev.group(1) if m_rev else "unknown",
        "title": title.group(1).strip() if title else "",
        "sha16": digest,
    }


def main() -> None:
    data = json.loads(DATA_JSON.read_text(encoding="utf-8"))
    prev = json.loads(STATE_FILE.read_text(encoding="utf-8")) if STATE_FILE.exists() else {}
    changes: list[str] = []
    new_state: dict[str, dict[str, str]] = {}

    for audit in data.get("audits", []):
        for cu in audit.get("catalog_urls", []):
            url = cu["url"]
            try:
                cur = fetch_summary(url)
                new_state[url] = cur
                old = prev.get(url)
                if old and (old.get("version") != cur["version"] or old.get("revision") != cur["revision"]):
                    changes.append(
                        f"- **{audit['code']}** ({url}): version `{old.get('version')}` → `{cur['version']}`, "
                        f"revision `{old.get('revision')}` → `{cur['revision']}`"
                    )
            except Exception as exc:
                print(f"WARN: could not fetch {url}: {exc}")

    if new_state:
        STATE_FILE.write_text(json.dumps(new_state, indent=2, sort_keys=True) + "\n", encoding="utf-8")

    summary_path = os.environ.get("GITHUB_OUTPUT")
    if changes:
        report = "\n".join(changes)
        print("CATALOG UPDATES DETECTED:\n" + report)
        if summary_path:
            with open(summary_path, "a", encoding="utf-8") as fh:
                fh.write("changed=true\n")
                fh.write(f"report<<EOF\n{report}\nEOF\n")
    else:
        print("No catalog version/revision changes detected.")
        if summary_path:
            with open(summary_path, "a", encoding="utf-8") as fh:
                fh.write("changed=false\n")


if __name__ == "__main__":
    main()
