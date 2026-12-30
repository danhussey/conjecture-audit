#!/usr/bin/env python3
"""Sync data/audits.js from data/audits.json so index.html works both over HTTP and offline file://."""

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "data" / "audits.json"
DST = ROOT / "data" / "audits.js"

DST.write_text("window.CONJECTURE_AUDIT_DATA = " + SRC.read_text(encoding="utf-8").strip() + ";\n", encoding="utf-8")
print(f"Synced {DST.relative_to(ROOT)} from {SRC.relative_to(ROOT)}")
