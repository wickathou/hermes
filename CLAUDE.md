# Hermes — CLAUDE.md

> Project guide for Claude Code and compatible AI coding assistants.

## What is this?

Hermes is a hackathon management platform — a full-stack monorepo with React (Zustand), FastAPI, PostgreSQL, and Redis. This file tells Claude and other agents what to know before making changes.

## Build/test/lint commands

```bash
# Lint everything
npm run lint

# Lint frontend only
npm run lint:frontend

# Lint backend (Python)
npm run lint:backend          # ruff check . && mypy .
npm run lint:fix:backend      # ruff check --fix .

# Format frontend
npm run format                # prettier on TS/TSX files

# Format backend
npm run format:backend        # ruff format .

# Start dev servers
npm run dev                   # runs both frontend + backend

# Database migrations
cd backend && alembic upgrade head
cd backend && alembic revision --autogenerate -m "description"
```

## Code style rules

### TypeScript / React
- **4-space indentation** (not 2), no semicolons, single quotes
- Arrow parens: omit when single param (`x => x + 1`)
- Trailing commas: always-multiline (arrays, objects, imports, exports)
- Component files: PascalCase, export default
- Store files: camelCase, named export with `use` prefix (`useAuthStore`)
- Page directories: `_home/`, `_events/`, etc. (underscore prefix)
- Import aliases: `stores/`, `components/`, `services/`, `hooks/`, `hocs/`, `types/`, `lib/`
- Avoid `import/no-anonymous-default-export` — only lint disabling
- `import/prefer-default-export` off

### Python / FastAPI
- **88 char line length** (ruff default)
- Single quotes for strings
- Module pattern: `router.py` (endpoints) + `service.py` (business logic) per domain
- Service classes use FastAPI `Depends()` for dependency injection
- Custom exceptions inherit from `AppError` with `.status` and `.message`
- Models use `UUID` primary keys with `default=uuid.uuid4`
- Timestamps use UTC-aware `DateTime` columns

### Zustand stores
- One file per domain in `frontend/src/stores/`
- Auth/user stores: `persist()` middleware with `partialize()` whitelist
- Data stores: encapsulate API calls in store actions (or use TanStack Query for complex caching)
- UI state (snackbars, modals): non-persisted

## Architecture decisions

| Decision | Rationale |
|---|---|
| Zustand over Redux | Simpler boilerplate, no action type constants, no switch reducers |
| FastAPI over Express | Python ecosystem for ML/data, async-native, auto-docs |
| PostgreSQL over Mongo | Relational consistency for event/registration/team data |
| REST-only | Simpler than GraphQL for this domain; Apollo was overkill |
| Vite over CRA | Faster dev startup, native TypeScript, modern ESM |
| Ruff over Black+Flake8 | Single tool, faster, built-in import sorting |
| pydantic-settings over dotenv | Type-safe env parsing, IDE autocomplete |
| Service layer modules | Matches JunctionApp's controller pattern, testable via DI |
| Prefix: `tw-` in Tailwind | Conflict prevention with MUI/Ant Design (if added later) |

## Git workflow

- Branch from `main` for features/fixes
- Pre-commit: run `npm run lint` to ensure lint passes
- Use conventional commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`

## Key files to reference

- `frontend/src/routes.tsx` — all route definitions
- `frontend/src/stores/auth.ts` — auth state pattern (reference for other stores)
- `backend/app/modules/events/router.py` — module router pattern
- `backend/app/modules/events/service.py` — service/controller pattern
- `backend/app/errors/exceptions.py` — error classes
- `backend/app/errors/handlers.py` — global error handler
- `backend/app/dependencies.py` — auth middleware
- `shared/src/constants/auth.ts` — shared enums pattern

## Common pitfalls

- **ESLint working directories** — VS Code needs `eslint.workingDirectories` to pick the right config per package. Without it, files opened from root use the wrong rules.
- **Zustand persist** — Only store serializable data. Functions, class instances, and DOM refs will break. Use `partialize` to control what's persisted.
- **Alembic autogenerate** — Requires all models imported in `app.models.__init__` before running. Missing imports = missing migrations.
- **React Router v6** — Use `element={<Page />}` not `component={Page}`. HOCs become wrapper components.
- **FastAPI lifespan** — Use `@asynccontextmanager` + `lifespan` parameter (not deprecated `startup`/`shutdown` events).
- **ruff vs mypy** — Run both. Ruff catches style/import issues fast; mypy catches real type errors.