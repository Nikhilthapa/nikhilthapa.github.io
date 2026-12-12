from __future__ import annotations

from fastapi import APIRouter, Request

from app.config import get_settings
from app.schemas.chat import ChatRequest, ChatResponse, SourceRef
from app.services.chat_service import generate_reply
from app.services.content_index import ensure_content_chunks

router = APIRouter(prefix="/api", tags=["chat"])


@router.post(
    "/chat",
    response_model=ChatResponse,
    response_model_by_alias=True,
    summary="Ask about the portfolio",
    description=(
        "Send a question about Nikhil's work. The server retrieves relevant portfolio chunks, "
        "then generates a reply with OpenAI when configured. Each response includes `sources` "
        "for transparency."
    ),
    responses={
        422: {"description": "Validation error (empty message, etc.)"},
    },
)
def chat(payload: ChatRequest, request: Request) -> ChatResponse:
    settings = get_settings()
    chunks = ensure_content_chunks(request.app)
    history = [{"role": m.role, "content": m.content} for m in payload.history]

    reply, selected = generate_reply(
        settings=settings,
        user_message=payload.message,
        chunks=chunks,
        history=history,
    )

    sources = [
        SourceRef(id=c.id, title=c.title, source_type=c.source_type)
        for c in selected
    ]
    return ChatResponse(
        reply=reply,
        sources=sources,
        llm_enabled=settings.llm_enabled,
    )