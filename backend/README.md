# Portfolio backend

FastAPI service for [`../content/portfolio.json`](../content/portfolio.json): read the canonical portfolio and run a grounded chat assistant (lexical retrieval today; vector DB later).

## Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Set GOOGLE_API_KEY in .env for Gemini chat (see https://aistudio.google.com/apikey)
```

## Run API

From `backend/` with venv active:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

From repo root:

```bash
npm run dev:api
```

### Swagger / OpenAPI

| Resource | URL |
|----------|-----|
| **Swagger UI** (try endpoints) | [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs) |
| ReDoc | [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc) |
| OpenAPI JSON | [http://127.0.0.1:8000/openapi.json](http://127.0.0.1:8000/openapi.json) |

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/health` | Liveness check |
| `GET` | `/api/portfolio` | Full validated portfolio JSON |
| `POST` | `/api/chat` | `{ "message": "...", "history": [] }` → reply + `sources` from portfolio chunks |

Chat loads portfolio at startup, splits it into chunks (projects, skills, experience, etc.), retrieves the top matches for each question, and passes them to the LLM when `OPENAI_API_KEY` is set.

## Validate content

```bash
npm run validate:content
```

## Next steps

- `scripts/ingest.py` + vector store (Chroma/pgvector)
- Frontend chat widget → `VITE_CHAT_API_URL`