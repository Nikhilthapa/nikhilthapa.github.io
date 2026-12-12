from __future__ import annotations

import os
from pathlib import Path

# backend/app/core/paths.py -> parents[2] is backend root
BACKEND_ROOT = Path(__file__).resolve().parents[2]


def resolve_portfolio_json_path() -> Path:
    """Find portfolio.json for local monorepo or Vercel (backend-only root)."""
    env_override = os.environ.get("PORTFOLIO_JSON_PATH", "").strip()
    if env_override:
        return Path(env_override)

    candidates = [
        BACKEND_ROOT / "content" / "portfolio.json",
        BACKEND_ROOT.parent / "content" / "portfolio.json",
    ]
    for path in candidates:
        if path.is_file():
            return path
    return candidates[0]


PORTFOLIO_JSON_PATH = resolve_portfolio_json_path()
CONTENT_DIR = PORTFOLIO_JSON_PATH.parent