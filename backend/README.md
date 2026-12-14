# Mohan Studio API (FastAPI + PostgreSQL)

Private API behind the website. The browser never calls it directly: the
Next.js route `/api/backend/*` forwards an allow-list of requests to it.

| Endpoint | Who | Purpose |
|---|---|---|
| `GET /v1/health` | public | API and database check |
| `POST /v1/contact` | public | Save a message, email it (honeypot + per-IP rate limit) |
| `POST /v1/auth/login`, `/logout`, `GET /v1/auth/me` | admin | Session cookie sign-in |
| `GET /v1/projects`, `/v1/projects/{slug}`, `/v1/photos` | public | Site content |
| `/v1/admin/*` | admin | Messages, projects and photos |

## Run locally (PowerShell)

```powershell
conda activate mohan-studio
cd backend
pip install -e ".[dev]"          # or: uv sync --extra dev
copy .env.example .env           # then fill in DATABASE_URL etc.
alembic upgrade head             # create the tables
python -m scripts.seed_content   # copy the resume projects in (once)
python -m scripts.create_admin gcmohan405@gmail.com   # type the password when asked
uvicorn app.main:app --reload    # http://localhost:8000/v1/docs
pytest                           # tests use a throwaway SQLite file
```

For local sign-in over http, set `COOKIE_SECURE=false` in `backend/.env`.

## Deploy

`vercel.json` at the repo root runs this folder as the `backend` service and
the Next.js site as `frontend` in the same Vercel project. Environment
variables live in Vercel (Project Settings, Environment Variables), never in Git.
Run `alembic upgrade head` against the production database after adding a new
migration.
