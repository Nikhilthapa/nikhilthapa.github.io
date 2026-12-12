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

## Vercel deploy

1. **Root Directory** in Vercel: `backend`
2. **Environment variables**: `LLM_PROVIDER`, `GOOGLE_API_KEY`, `GEMINI_MODEL`, `CORS_ORIGINS` (include `https://nikhilthapa.github.io` and your `https://*.vercel.app` URL)
3. Before push, sync portfolio JSON into the deploy bundle:

   ```bash
   npm run sync:content
   ```

   Commit `backend/content/portfolio.json` (or run sync in CI).

4. Entry for Vercel FastAPI: [`app/index.py`](app/index.py) exports `app`.

If `/health` works but `/api/portfolio` fails, check **Logs** in Vercel — usually missing `backend/content/portfolio.json`.

## Next steps

- `scripts/ingest.py` + vector store (Chroma/pgvector)