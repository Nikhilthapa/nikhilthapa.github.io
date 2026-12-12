from __future__ import annotations

import re
from typing import Iterable

from app.services.chunks import ContentChunk

_TOKEN_RE = re.compile(r"[a-z0-9]+")


def _tokenize(text: str) -> set[str]:
    return set(_TOKEN_RE.findall(text.lower()))


def retrieve_chunks(
    query: str,
    chunks: Iterable[ContentChunk],
    top_k: int = 5,
) -> list[ContentChunk]:
    query_tokens = _tokenize(query)
    if not query_tokens:
        return list(chunks)[:top_k]

    scored: list[tuple[int, ContentChunk]] = []
    for chunk in chunks:
        chunk_tokens = _tokenize(chunk.text + " " + chunk.title)
        overlap = len(query_tokens & chunk_tokens)
        if overlap > 0:
            scored.append((overlap, chunk))

    scored.sort(key=lambda item: item[0], reverse=True)
    if scored:
        return [chunk for _, chunk in scored[:top_k]]

    return list(chunks)[:top_k]