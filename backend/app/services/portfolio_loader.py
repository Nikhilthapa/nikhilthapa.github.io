from __future__ import annotations

import json
from functools import lru_cache

from app.core.paths import PORTFOLIO_JSON_PATH
from app.models.portfolio import Portfolio


@lru_cache
def load_portfolio() -> Portfolio:
    if not PORTFOLIO_JSON_PATH.is_file():
        raise FileNotFoundError(f"Portfolio file not found: {PORTFOLIO_JSON_PATH}")
    raw = json.loads(PORTFOLIO_JSON_PATH.read_text(encoding="utf-8"))
    return Portfolio.model_validate(raw)


def clear_portfolio_cache() -> None:
    load_portfolio.cache_clear()