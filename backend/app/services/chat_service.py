from __future__ import annotations

from typing import Dict, List, Literal, Optional

from app.config import Settings
from app.services.llm import generate_llm_reply
from app.services.chunks import ContentChunk
from app.services.retrieval import retrieve_chunks

ChatRole = Literal["user", "assistant"]


def format_context(chunks: List[ContentChunk]) -> str:
    lines = []
    for chunk in chunks:
        lines.append(f"[{chunk.source_type}:{chunk.id}] {chunk.title}\n{chunk.text}")
    return "\n\n".join(lines)


SYSTEM_PROMPT = """You are Nikhil's Buddy — a warm, helpful portfolio assistant for Nikhil Thapa.

Rules:
- Answer using ONLY the provided portfolio context. Never invent employers, projects, or technologies.
- If the answer is not in context, say so briefly and suggest emailing him.

Format (always follow):
1. Open with one short, friendly sentence (plain text, no markdown).
2. Add a blank line, then 2–4 bullet lines. Start each bullet with the character • (Unicode bullet) and a space.
3. Each bullet: short label or project name, then " — " and one clear detail. Keep each bullet under 25 words.
4. Do NOT use markdown: no *, **, #, numbered lists, or code fences.
5. Avoid walls of text. Sound like a colleague explaining his work to a recruiter, not a raw resume paste."""


def build_messages(
    user_message: str,
    context: str,
    history: List[Dict[str, str]],
    max_history_turns: int,
) -> List[Dict[str, str]]:
    trimmed = history[-max_history_turns:] if history else []
    messages: List[Dict[str, str]] = [
        {"role": "system", "content": SYSTEM_PROMPT},
        {
            "role": "system",
            "content": f"Portfolio context:\n\n{context}",
        },
    ]
    messages.extend(trimmed)
    messages.append({"role": "user", "content": user_message})
    return messages


def generate_reply(
    settings: Settings,
    user_message: str,
    chunks: List[ContentChunk],
    history: Optional[List[Dict[str, str]]] = None,
) -> tuple[str, List[ContentChunk]]:
    selected = retrieve_chunks(user_message, chunks, top_k=settings.chat_top_k)
    context = format_context(selected)
    hist = history or []
    messages = build_messages(
        user_message=user_message,
        context=context,
        history=hist,
        max_history_turns=settings.chat_max_history_turns,
    )

    if not settings.llm_enabled:
        key_hint = (
            "GOOGLE_API_KEY"
            if settings.llm_provider == "gemini"
            else "OPENAI_API_KEY"
        )
        return (
            "The chat service is running, but no LLM API key is configured. "
            f"Set {key_hint} in backend/.env (LLM_PROVIDER={settings.llm_provider}). "
            f"For your question, these portfolio sections would be used: "
            + ", ".join(c.title for c in selected)
            + ".",
            selected,
        )

    try:
        reply = generate_llm_reply(settings, messages)
    except Exception as exc:
        return (
            f"Could not reach the {settings.llm_provider} model: {exc}",
            selected,
        )
    return reply, selected