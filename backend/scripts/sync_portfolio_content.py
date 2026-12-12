#!/usr/bin/env python3
"""Copy repo content/portfolio.json into backend/content for Vercel deploys."""

from __future__ import annotations

import shutil
import sys
from pathlib import Path

BACKEND_ROOT = Path(__file__).resolve().parents[1]
REPO_ROOT = BACKEND_ROOT.parent
SRC = REPO_ROOT / "content" / "portfolio.json"
DEST_DIR = BACKEND_ROOT / "content"
DEST = DEST_DIR / "portfolio.json"


def main() -> int:
    if not SRC.is_file():
        print(f"error: missing source {SRC}", file=sys.stderr)
        return 1
    DEST_DIR.mkdir(parents=True, exist_ok=True)
    shutil.copy2(SRC, DEST)
    print(f"OK: synced {SRC} -> {DEST}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())