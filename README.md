# project-tracker

## Tech

- **Backend:** FastAPI + SQLModel on PostgreSQL 17 (Docker), with JWT auth.
- **Frontend:** Next.js (App Router) + React + Tailwind CSS.

## How to run

Prerequisites: Docker, [uv](https://docs.astral.sh/uv/) (Python 3.13+), Node.js.

1. **Start the database** (from the repo root; Postgres on port `5436`):

   ```bash
   docker compose up -d
   ```

2. **Start the backend** (from `backend/app`; API on http://127.0.0.1:8000):

   ```bash
   cd backend/app
   uv sync
   uv run fastapi dev main.py
   ```

3. **Start the frontend** (from `frontend/app`; app on http://localhost:3000):

   ```bash
   cd frontend/app
   npm install
   npm run dev
   ```

Open http://localhost:3000/register to create a user, then log in.