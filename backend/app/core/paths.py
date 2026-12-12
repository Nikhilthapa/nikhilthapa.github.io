from pathlib import Path

# backend/app/core/paths.py -> parents[3] is repo root
REPO_ROOT = Path(__file__).resolve().parents[3]
CONTENT_DIR = REPO_ROOT / "content"
PORTFOLIO_JSON_PATH = CONTENT_DIR / "portfolio.json"