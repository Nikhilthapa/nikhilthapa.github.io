# Nikhil Thapa — portfolio

React + Vite site; content is loaded at runtime from the FastAPI backend (`GET /api/portfolio`), which reads [`content/portfolio.json`](content/portfolio.json).

### Local dev

1. **API** (port 8000): `cd backend && source .venv/bin/activate && uvicorn app.main:app --reload --port 8000`
2. **Site** (port 8080): `npm run dev`

### API URL (frontend) — not a secret

`VITE_PORTFOLIO_API_URL` is **baked into the JS at build time** and is **public** (anyone can read it in DevTools). Only **backend** keys (e.g. `GOOGLE_API_KEY`) are secrets — those live in **Vercel → Settings → Environment Variables**, not in the React app.

| Environment | File | Typical value |
|-------------|------|----------------|
| Local `npm run dev` | `.env` (gitignored) | `http://127.0.0.1:8000` |
| Production `npm run build` | `.env.production` | `https://nikhilthapa-github-io.vercel.app` |

Deploy to GitHub Pages:

```bash
npm run build    # uses .env.production
npm run deploy
```

On **Vercel (backend)**, set `CORS_ORIGINS` to include `https://nikhilthapa.github.io` (and your Vercel URL if you test from there).

---

# React + Vite (template notes)

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
