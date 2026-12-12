#!/usr/bin/env python3
"""Load and validate content/portfolio.json against Pydantic models."""

from __future__ import annotations

import sys
from pathlib import Path

BACKEND_ROOT = Path(__file__).resolve().parents[1]

if str(BACKEND_ROOT) not in sys.path:
    sys.path.insert(0, str(BACKEND_ROOT))

from app.services.portfolio_loader import load_portfolio  # noqa: E402


def main() -> int:
    try:
        portfolio = load_portfolio()
    except FileNotFoundError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1
    print(
        f"OK: validated portfolio for {portfolio.person.name} "
        f"({len(portfolio.projects)} projects, {len(portfolio.experience)} jobs)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())