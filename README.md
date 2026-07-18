# Hermes

Hackathon management platform — React + FastAPI + PostgreSQL + Redis.

Inspired by [JunctionApp](https://github.com/hackjunction/JunctionApp/).

## Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, TypeScript, Zustand, TailwindCSS |
| Backend | FastAPI, SQLAlchemy (async), PostgreSQL, Redis |
| Shared | TypeScript constants + Python shared module |
| Auth | Auth0 (OIDC + RBAC) |
| Infra | Docker Compose, Alembic migrations |

## Quick start

```bash
# Infrastructure
docker compose up -d

# Dependencies
npm install && npm run setup
cd backend && uv sync

# Database
cd backend && alembic upgrade head

# Dev servers
npm run dev
```

Frontend → http://localhost:5173  
Backend → http://localhost:8000  
API docs → http://localhost:8000/docs

## Project structure

```
├── frontend/     # React SPA (Vite + Zustand)
├── backend/      # FastAPI REST API (async SQLAlchemy)
├── shared/       # Shared constants (TS + Python)
├── docker-compose.yml
├── AGENTS.md     # Agent context (detailed structure + conventions)
└── CLAUDE.md     # Claude Code guide (commands + architecture notes)
```

See `AGENTS.md` for full directory layout and conventions.