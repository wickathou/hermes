# Hermes — AGENTS.md

> **Agent context file.** AI coding assistants read this file at the start of every session to understand the project's structure, conventions, and toolchain.

## Project overview

Hermes is a hackathon management platform built as a **monorepo** with three packages:

| Package | Technology | Purpose |
|---|---|---|
| `frontend/` | React 18 + Vite + TypeScript + Zustand + TailwindCSS | SPA client |
| `backend/` | FastAPI + SQLAlchemy (async) + PostgreSQL + Redis | REST API |
| `shared/` | TypeScript (`shared/src/`) + Python (`shared/py/`) | Shared constants & types |

Inspired by [JunctionApp](https://github.com/hackjunction/JunctionApp/) but with:
- **FastAPI** replaces Express (Node)
- **PostgreSQL** replaces MongoDB
- **Zustand** replaces Redux
- **REST-only** (no GraphQL)

## Directory structure

```
├── .prettierrc              # Shared Prettier config (4-space tabs, no semis, single quotes)
├── .eslintrc.json           # Root ESLint config (JS/TS base)
├── .vscode/settings.json    # eslint.workingDirectories per package
├── docker-compose.yml       # PostgreSQL 16 + Redis 7
├── package.json             # Root orchestration (npm-run-all)
│
├── frontend/
│   ├── .eslintrc.json
│   ├── vite.config.ts       # Vite + path aliases + proxy to :8000
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── src/
│       ├── main.tsx          # Auth0Provider + QueryClientProvider + BrowserRouter
│       ├── App.tsx           # Layout + Routes (from routes.tsx)
│       ├── routes.tsx        # Route config array (lazy-loaded pages)
│       ├── stores/           # Zustand: auth, user, ui, events
│       ├── pages/            # _home, _events, _dashboard, _account, _admin, _callback...
│       ├── components/       # layouts, cards, inputs, modals, navbars, tables, loaders
│       ├── services/         # api.ts (Axios), auth0.ts, analytics.ts
│       ├── hooks/            # Custom React hooks
│       ├── hocs/             # RequiresPermission, RequiresRole
│       ├── types/            # api.ts, event.ts, user.ts
│       ├── lib/              # Utility helpers
│       └── styles/index.css  # Tailwind entry
│
├── backend/
│   ├── pyproject.toml        # Ruff + mypy + deps
│   ├── alembic.ini
│   ├── alembic/              # DB migrations
│   └── app/
│       ├── main.py           # FastAPI app factory + lifespan
│       ├── config.py         # pydantic-settings (env-based)
│       ├── database.py       # async SQLAlchemy engine + session
│       ├── dependencies.py   # get_current_user, require_permission, require_role
│       ├── errors/           # exceptions.py + handlers.py
│       ├── models/           # SQLAlchemy ORM models (user, event, ...)
│       ├── schemas/          # Pydantic request/response schemas
│       ├── modules/          # Domain modules (router + service pattern)
│       │   ├── auth/         #   router.py + service.py
│       │   ├── events/
│       │   ├── registration/
│       │   ├── admin/
│       │   └── ...
│       ├── services/         # redis.py, email.py, storage.py
│       └── utils/            # logger.py, pagination.py
│
├── shared/
│   ├── package.json          # @hermes/shared npm package
│   ├── .eslintrc.json
│   ├── tsconfig.json
│   ├── src/                  # TypeScript constants & types
│   │   ├── index.ts
│   │   ├── constants/        # auth, event-statuses, roles, etc.
│   │   ├── types/            # Event, User, ApiResponse
│   │   └── helpers/
│   ├── py/                   # Python shared module (for backend)
│   │   ├── pyproject.toml
│   │   └── junction_shared/  # Python constants & helpers
│   └── data/                 # Static data files (countries, universities)
│
└── scripts/                  # Utility scripts (db sync, deploy, etc.)
```

## Key conventions

### Linting & formatting chain

1. **`.prettierrc`** (root) — source of truth: 4-space tabs, no semicolons, single quotes, trailing commas, arrow parens avoid
2. **Per-package `.eslintrc.json`** — frontend extends `react-app`, shared extends `eslint:recommended`, all with `plugin:prettier/recommended`
3. **`.vscode/settings.json`** — `eslint.workingDirectories` per package, `formatOnSave`, `source.fixAll.eslint`
4. **Python** — `ruff` (linter + formatter) + `mypy` (type checker) via `backend/pyproject.toml`

Run `npm run lint` to check all packages. Run `npm run format` to auto-fix.

### State management (Zustand)

Each domain gets its own store in `frontend/src/stores/`. Auth/user stores use `persist` middleware with `partialize` for selective persistence. Data stores (events) encapsulate API calls.

Usage pattern:
```tsx
const events = useEventsStore((s) => s.events)
const fetchEvents = useEventsStore((s) => s.fetchEvents)
```

### Backend module pattern

Each domain in `backend/app/modules/<name>/` follows:
- **`router.py`** — FastAPI APIRouter with endpoint definitions + dependency composition
- **`service.py`** — Business logic class, injected via `Depends()` (like JunctionApp's controller)

Services get DB sessions via FastAPI dependency injection (`Depends(get_session)`).

### Middleware pattern

- `get_current_user` — JWT verification via HTTP Bearer token (Auth0)
- `require_permission("manage:event")` — permission guard (dependency factory)
- `require_role("SuperAdmin")` — role guard (dependency factory)
- Same composable middleware chain as JunctionApp's `hasPermission` / `hasRole`

### Error handling

- Custom exception classes in `backend/app/errors/exceptions.py`
- Centralized handler in `backend/app/errors/handlers.py`
- Error-name-based status mapping (like JunctionApp's errorHandler.js)

## Quick start

```bash
# 1. Start infrastructure
docker compose up -d

# 2. Install dependencies
npm install            # root (npm-run-all + prettier)
npm run setup          # installs frontend + shared

# 3. Python backend
cd backend
uv sync               # or: pip install -e .
alembic upgrade head   # run migrations

# 4. Start dev servers
npm run dev            # runs both frontend (:5173) + backend (:8000)
```

## Environment variables

### Frontend (`frontend/.env`)
```
VITE_AUTH0_DOMAIN=
VITE_AUTH0_CLIENT_ID=
VITE_AUTH0_AUDIENCE=
VITE_AUTH0_REDIRECT_URI=http://localhost:5173/callback
VITE_API_BASE_URL=
```

### Backend (`backend/.env`)
```
AUTH0_DOMAIN=
AUTH0_CLIENT_ID=
AUTH0_CLIENT_SECRET=
AUTH0_AUDIENCE=
DATABASE_URL=postgresql+asyncpg://hermes_user:hermes_pass@localhost:5432/hermes_db
REDIS_URL=redis://localhost:6379/0
DEBUG=true
FRONTEND_URL=http://localhost:5173
```

## Verification checklist

- [ ] `npm run lint` passes on all packages
- [ ] `ruff check .` passes in backend
- [ ] `docker compose up -d` starts Postgres + Redis
- [ ] `alembic upgrade head` runs migrations cleanly
- [ ] Vite dev server starts on :5173
- [ ] FastAPI starts on :8000 with `uvicorn app.main:app --reload`
- [ ] API responds at `localhost:8000/api`
- [ ] Frontend proxies `/api` to backend