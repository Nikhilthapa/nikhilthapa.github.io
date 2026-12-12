from __future__ import annotations

from typing import Dict, List

from app.config import Settings


def _openai_chat(settings: Settings, messages: List[Dict[str, str]]) -> str:
    from openai import OpenAI

    client = OpenAI(api_key=settings.openai_api_key)
    response = client.chat.completions.create(
        model=settings.openai_model,
        messages=messages,
        temperature=0.3,
    )
    return (response.choices[0].message.content or "").strip()


def _gemini_chat(settings: Settings, messages: List[Dict[str, str]]) -> str:
    import google.generativeai as genai

    genai.configure(api_key=settings.google_api_key)

    system_text = "\n\n".join(
        m["content"] for m in messages if m["role"] == "system"
    )
    conversational = [m for m in messages if m["role"] != "system"]

    model = genai.GenerativeModel(
        model_name=settings.gemini_model,
        system_instruction=system_text,
    )

    if len(conversational) <= 1:
        user_text = conversational[-1]["content"] if conversational else ""
        response = model.generate_content(
            user_text,
            generation_config={"temperature": 0.3},
        )
        return (response.text or "").strip()

    history = []
    for turn in conversational[:-1]:
        role = "user" if turn["role"] == "user" else "model"
        history.append({"role": role, "parts": [turn["content"]]})

    chat = model.start_chat(history=history)
    response = chat.send_message(conversational[-1]["content"])
    return (response.text or "").strip()


def generate_llm_reply(settings: Settings, messages: List[Dict[str, str]]) -> str:
    provider = settings.llm_provider.lower()
    if provider == "gemini":
        return _gemini_chat(settings, messages)
    if provider == "openai":
        return _openai_chat(settings, messages)
    raise ValueError(f"Unsupported LLM_PROVIDER: {settings.llm_provider}")