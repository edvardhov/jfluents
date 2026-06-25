<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/logo-dark.svg">
    <img src="./assets/logo.svg" alt="jfluents" height="72">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/edvardhov/jfluents/releases"><img src="https://img.shields.io/github/v/release/edvardhov/jfluents?include_prereleases&label=version" alt="Release"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License"></a>
</p>

jfluents is a zero-configuration utility that takes a JSON data instance and instantly generates a beautiful, interactive Microsoft Fluent UI v9 form. Export the same JSON to a production-grade Pydantic model via FastAPI.

## Monorepo Structure

| Package | Description |
|---------|-------------|
| [`jfluents-web/`](./jfluents-web) | Next.js (App Router) frontend — JSON editor, recursive UI renderer, DataProvider adapter |
| [`jfluents-api/`](./jfluents-api) | FastAPI backend — Pydantic model generation via `datamodel-code-generator` |

## Two-Mode System

### Demo Mode (Browser Only)
- JSON parsing, recursive UI generation, and form state run entirely in the browser via React Context.
- "Export to Python" uses a lightweight client-side Pydantic stub so the app works without a backend.

### Full-Stack Mode (Local Backend)
- Toggle **Full-Stack** in the toolbar.
- "Export to Python" proxies through Next.js (`/api/generate-pydantic`) to FastAPI (`POST /generate/pydantic`).
- Backend uses `datamodel-code-generator` to return a real Pydantic v2 model string.

## Quick Start — Demo Mode

```bash
cd jfluents-web
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Load a template from the dropdown or paste JSON on the left; the Fluent UI preview updates live on the right.

## Quick Start — Full-Stack (Docker)

```bash
docker compose up --build
```

- Web: [http://localhost:3000](http://localhost:3000)
- API: [http://localhost:8000/docs](http://localhost:8000/docs)

Toggle **Full-Stack** mode and click **Export to Python** to receive a generated Pydantic model from the backend.

## Quick Start — Full-Stack (Local Dev)

**Terminal 1 — API:**
```bash
cd jfluents-api
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**Terminal 2 — Web:**
```bash
cd jfluents-web
pnpm install
API_URL=http://localhost:8000 pnpm dev
```

Set the toolbar to **Full-Stack** before exporting.

## Architecture

```
JsonEditor + Templates
        │
        ▼
  SchemaContext (form state)
        │
        ▼
  SchemaRenderer (recursive Fluent UI mapping)
        │
        ▼
  PreviewPanel

Toolbar → DataProvider (Adapter)
   ├─ Demo: BrowserDataProvider (client stub)
   └─ Full-Stack: BackendDataProvider → /api/generate-pydantic → FastAPI
```

### Type → Component Mapping

| JSON Type | Fluent UI Component |
|-----------|---------------------|
| `string` | `Input` / `Textarea` (long strings) |
| `number` | `SpinButton` |
| `boolean` | `Switch` |
| `array` (primitives) | `TagGroup` + add input |
| `array` (objects) | `List` of `Card`s |
| `object` | `Accordion` / `Card` (recursive) |
| `null` | Disabled `Input` placeholder |
| `$ui` directive | Explicit control — 48 directives covering inputs, display, layout, navigation, data views, and overlays |

Use `$ui` on any object to opt into richer Fluent UI controls while keeping plain JSON working unchanged.

Recursion is bounded by `MAX_DEPTH = 20` with stable path-based React keys.

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `API_URL` | `http://localhost:8000` | FastAPI base URL (Next.js server-side proxy) |
| `NEXT_PUBLIC_BACKEND_MODE` | `demo` | Initial mode: `demo` or `full-stack` |
| `WEB_ORIGIN` | `http://localhost:3000` | CORS origin for FastAPI |

## Tech Stack

- **Frontend:** Next.js 16, React 19, Fluent UI v9 (`makeStyles` / Griffel)
- **Backend:** FastAPI, Pydantic v2, datamodel-code-generator
- **Orchestration:** Docker Compose

## License

MIT — see [LICENSE](./LICENSE).
