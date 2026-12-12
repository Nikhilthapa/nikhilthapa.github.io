from __future__ import annotations

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import get_settings
from app.openapi import API_DESCRIPTION, OPENAPI_TAGS
from app.routes import chat, health, portfolio
from app.services.chunks import build_chunks
from app.services.portfolio_loader import load_portfolio


@asynccontextmanager
async def lifespan(app: FastAPI):
    try:
        portfolio_data = load_portfolio()
        app.state.content_chunks = build_chunks(portfolio_data)
    except Exception:
        # Serverless cold start: do not crash the whole function if JSON is missing
        app.state.content_chunks = []
    yield


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(
        title="Nikhil Thapa Portfolio API",
        description=API_DESCRIPTION,
        version="0.1.0",
        lifespan=lifespan,
        openapi_tags=OPENAPI_TAGS,
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
        contact={
            "name": "Nikhil Thapa",
            "email": "get.nikhil1@gmail.com",
            "url": "https://nikhilthapa.github.io",
        },
        license_info={
            "name": "MIT",
            "identifier": "MIT",
        },
    )
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.include_router(health.router)
    app.include_router(portfolio.router)
    app.include_router(chat.router)
    return app


app = create_app()