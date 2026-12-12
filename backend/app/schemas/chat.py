from __future__ import annotations

from typing import List, Literal

from pydantic import BaseModel, ConfigDict, Field


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(
        ...,
        min_length=1,
        max_length=4000,
        description="A single turn in the conversation.",
        examples=["What NestJS projects are on the portfolio?"],
    )


class ChatRequest(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={
            "examples": [
                {
                    "message": "What RAG project did Nikhil build?",
                    "history": [],
                },
                {
                    "message": "How can I contact him?",
                    "history": [
                        {
                            "role": "user",
                            "content": "Tell me about his AI experience.",
                        },
                        {
                            "role": "assistant",
                            "content": "Nikhil has built RAG pipelines with LangChain and FastAPI.",
                        },
                    ],
                },
            ]
        }
    )

    message: str = Field(
        ...,
        min_length=1,
        max_length=2000,
        description="User question about skills, projects, experience, or contact.",
        examples=["What technologies does Nikhil use for backend?"],
    )
    history: List[ChatMessage] = Field(
        default_factory=list,
        description="Prior user/assistant turns (most recent last). Capped server-side.",
    )


class SourceRef(BaseModel):
    id: str = Field(description="Stable chunk id from portfolio content (e.g. project slug).")
    title: str = Field(description="Human-readable label for the matched chunk.")
    source_type: str = Field(
        serialization_alias="sourceType",
        description="Chunk category: person, skills, project, experience, certification, blog, achievement.",
    )


class ChatResponse(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={
            "examples": [
                {
                    "reply": "Nikhil built an AI Knowledge Assistant using RAG, LangChain, and FastAPI.",
                    "sources": [
                        {
                            "id": "ai-knowledge-assistant-rag",
                            "title": "AI Knowledge Assistant (RAG)",
                            "sourceType": "project",
                        }
                    ],
                    "llmEnabled": True,
                }
            ]
        }
    )

    reply: str = Field(description="Assistant answer grounded in retrieved portfolio context.")
    sources: List[SourceRef] = Field(
        description="Portfolio chunks used to answer this question."
    )
    llm_enabled: bool = Field(
        serialization_alias="llmEnabled",
        description="Whether an LLM API key is configured (Gemini or OpenAI per LLM_PROVIDER).",
    )