# Flow App — Agent Guide

## Quick facts

- **Static SPA** — React 18 + Tailwind loaded via CDN (`index.html`). No bundler, no build step.
- **No test/lint/typecheck infrastructure** — skip any verification commands.
- **No monorepo** — flat single-package layout.
- **Babel Standalone CDN must be pinned to `@7`** — unpkg now resolves the unversioned URL to v8, whose default JSX runtime (`"automatic"`) breaks in a browser `<script>` tag. The app relies on the classic `"runtime: classic"` (`React.createElement`) behavior. See `index.html:16`.

## Commands

| npm script | What it runs | Notes |
|---|---|---|
| `npm run dev` / `npm start` | `npx serve -s . -p 3000` | Uses `npx`, no global install needed. |
| `npm run dev:py` | `python -m http.server 3000` | Python alternative if `serve` is not available. |
| `npm run dev:api` | `node server.js` | Local API on port 3001. Needs `.env.local` with `API_KEY`. |
| `npm run dev:full` | Runs frontend + API concurrently | Requires `npm install` first (needs `concurrently`). |

## Architecture

- **`index.html`** — entire frontend (React via CDN + Babel Standalone for JSX).
- **`server.js`** — local dev API proxy to Gemini (port 3001). Reads `.env.local`.
- **`api/generate.mjs`** — Vercel Serverless Function (production API proxy).
- The frontend auto-detects `localhost` and routes API calls to `http://localhost:3001`.

## AI features

- **Currently disabled.** API key is empty everywhere (see `index.html:1` comment, hardcoded empty key at line 651-652, and UI marquee notice).
- To enable: set `API_KEY` in `.env.local` (for local) or Vercel env vars (for prod).
- The chatbot at `index.html:651` hardcodes an empty API key directly — it does **not** use the local bridge. Fixing it requires inserting a real key or routing through the proxy.
- AI Suggestions / Task Breakdown (`getAISuggestions`, `generateTaskSteps`) do route through the `API_BASE/api/generate` proxy and will work once `.env.local` has a valid key.

## Key files

- `LOCAL_DEVELOPMENT.md` — full setup walkthrough (environment, ports, common issues).
- `DEVELOPMENT.md` — project overview.
- `VERCEL_SETUP.md` — Vercel deployment & env vars.
- `.env.local` — **not tracked in git** (`.gitignore`). Copy from `.env.example` if it exists, otherwise create it manually with `API_KEY=your_key`.
