"""OpenAPI / Swagger metadata for the Portfolio API."""

API_DESCRIPTION = """
REST API for the Nikhil Thapa portfolio monorepo.

**Data source:** `content/portfolio.json` (validated with Pydantic on every load).

**Chat flow:** questions are matched to portfolio **content chunks** (projects, skills, jobs, etc.),
then optional LLM completion when `OPENAI_API_KEY` is configured.

### Interactive docs

| UI | URL |
|----|-----|
| Swagger UI | `/docs` |
| ReDoc | `/redoc` |
| OpenAPI JSON | `/openapi.json` |
"""

OPENAPI_TAGS = [
    {
        "name": "health",
        "description": "Service liveness and readiness probes.",
    },
    {
        "name": "portfolio",
        "description": "Read canonical portfolio content (same file the Vite site bundles at build time).",
    },
    {
        "name": "chat",
        "description": "Portfolio-grounded assistant with retrieval sources on each reply.",
    },
]