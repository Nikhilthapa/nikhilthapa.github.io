from __future__ import annotations

from fastapi import FastAPI

from app.services.chunks import ContentChunk, build_chunks
from app.services.portfolio_loader import load_portfolio


def ensure_content_chunks(app: FastAPI) -> list[ContentChunk]:
    existing = getattr(app.state, "content_chunks", None)
    if existing:
        return existing
    chunks = build_chunks(load_portfolio())
    app.state.content_chunks = chunks
    return chunks