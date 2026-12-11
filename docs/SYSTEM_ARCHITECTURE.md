# SYSTEM_ARCHITECTURE.md
**Project:** Mohan Studio — Portfolio · **Status:** Draft v1 for review · **Date:** 11 Dec 2026

> **Purpose of this document.** It shows how the pieces fit together: which code runs where, how data flows, how the domain is wired, and where secrets live. It is the map we use when building and, later, when debugging production.

---

## 1. Big picture

```
                         Visitor's browser
                                │  HTTPS
        ┌───────────────────────┴────────────────────────┐
        │                                                │
  mohangc.com.np  (+ www → redirect)              api.mohangc.com.np
        │                                                │
┌───────▼──────────────────┐   fetch POST /v1/contact   ┌▼───────────────────────────┐
│ Vercel project "web"     │ ─────────────────────────▶ │ Vercel project "api"       │
│ Next.js 16 App Router    │   (CORS: only our origin)  │ FastAPI (Python 3.12)      │
│ TypeScript + Tailwind v4 │                            │ Pydantic · SQLAlchemy 2.1  │
│ Static pages (SSG)       │                            │ Alembic migrations         │
│ Content = typed TS files │                            └───────┬─────────────┬──────┘
│ Images = /public + next/ │                                    │             │
│ image optimisation       │                         pooled TLS │             │ HTTPS API
└──────────────────────────┘                                    ▼             ▼
                                                     ┌──────────────┐  ┌────────────────┐
                                                     │ Neon Postgres│  │ Resend (email) │
                                                     │ (free plan)  │  │ notify Mohan   │
                                                     └──────────────┘  └────────────────┘
       DNS: register.com.np → nameservers → Vercel DNS (A/CNAME records live in Vercel)
       Spam: Cloudflare Turnstile widget (browser) + token verified by FastAPI
```

**Key idea:** the website is *static first*. Every page is pre-rendered at build time, so it is fast, cheap and SEO-friendly. The Python API is only called for things that genuinely need a server: receiving contact messages (and, later, anything dynamic).

## 2. Repository layout (one monorepo)

```
mohan-studio/                      ← one GitHub repo
├─ frontend/                       ← Vercel project "web" (Root Directory = frontend)
│  ├─ app/                         ← App Router: routes, layouts, metadata
│  │  ├─ layout.tsx                ← <html>, fonts, header/footer, default metadata
│  │  ├─ page.tsx                  ← Home
│  │  ├─ about/page.tsx
│  │  ├─ projects/page.tsx
│  │  ├─ projects/[slug]/page.tsx  ← case studies (generateStaticParams)
│  │  ├─ photography/page.tsx
│  │  ├─ contact/page.tsx
│  │  ├─ sitemap.ts · robots.ts · opengraph-image.tsx · not-found.tsx
│  ├─ components/                  ← ui/ (Button…), layout/ (SiteHeader, MainNav) and sections/ (Hero…)
│  ├─ content/                     ← navigation.ts, projects.ts, experience.ts, skills.ts, gallery.ts (typed data)
│  ├─ lib/                         ← cn.ts (class-name helper), api client, env validation
│  ├─ public/                      ← cv.pdf, images/
│  └─ package.json · pnpm-workspace.yaml · tsconfig.json · next.config.ts (Tailwind via the @tailwindcss/turbopack loader; no postcss.config.mjs)
├─ backend/                        ← Vercel project "api" (Root Directory = backend)
│  ├─ app/
│  │  ├─ main.py                   ← FastAPI() instance named `app`, CORS, routers
│  │  ├─ core/config.py            ← settings from env vars (pydantic-settings)
│  │  ├─ db/session.py · db/base.py
│  │  ├─ models/contact_message.py ← SQLAlchemy model
│  │  ├─ schemas/contact.py        ← Pydantic request/response models
│  │  ├─ routers/health.py · routers/contact.py
│  │  └─ services/email.py · services/turnstile.py
│  ├─ alembic/ · alembic.ini       ← migrations
│  ├─ tests/                       ← pytest
│  └─ pyproject.toml · .python-version
├─ docs/                           ← these five documents + later deployment/API docs
├─ .gitignore · README.md · LICENSE
```

**Why a monorepo:** one place for history, issues and docs; recruiters see the whole system. **Why two Vercel projects instead of one:** each folder has a different runtime, build and env vars; keeping them separate matches your instruction that frontend and backend must not share deployment configuration, and it is the stable, documented path. (Vercel's newer "Services" feature can run both in one project, but it is in **Beta**, so we don't build on it.)

## 3. Where content lives (and why)
| Content | Source of truth | Reason |
|---|---|---|
| Projects, skills, experience, training, gallery metadata | `frontend/content/*.ts` typed arrays | Changes rarely, needs perfect SEO and speed, reviewed through Git. TypeScript catches missing fields at build time. |
| Photos | `frontend/public/images/` (pre-sized) | Free, versioned, served by Vercel CDN. Move to object storage only if the gallery outgrows the repo (> ~150 MB). |
| Contact messages | PostgreSQL `contact_messages` table | Must persist; must not be in Git. |

This keeps the backend small and meaningful. In Phase 4, as a learning extension, we *can* add a read-only `GET /v1/projects` backed by Postgres, but only if you choose it (Open Decision D10).

## 4. Backend API (v1 contract)
Base URL: `https://api.mohangc.com.np` · Versioned under `/v1` · JSON only · OpenAPI docs at `/docs` (disabled or protected in production).

| Method | Path | Purpose | Responses |
|---|---|---|---|
| GET | `/v1/health` | Liveness + DB connectivity check | `200 {"status":"ok"}` |
| POST | `/v1/contact` | Submit contact form | `201` created · `422` validation error · `429` rate-limited · `400` failed spam check · `500` generic |

**`POST /v1/contact` body (Pydantic):**
```
name: str (2–80 chars, trimmed)
email: EmailStr
message: str (10–5000 chars)
turnstile_token: str
website: str | None   ← honeypot, must be empty
```
**Flow:** validate → verify Turnstile token with Cloudflare → rate-limit check (by IP, stored in Postgres) → insert row → send notification email via Resend → return `201`. If email sending fails, the message is still saved (no data loss) and the failure is logged.

**Data model `contact_messages`:** `id (uuid, pk)`, `name`, `email`, `message`, `created_at (timestamptz, default now())`, `ip_hash (sha256 + salt, not raw IP)`, `user_agent`, `email_sent (bool)`.

## 5. Frontend ↔ backend communication
- Browser calls the API directly with `fetch` from a Client Component (`ContactForm`).
- `NEXT_PUBLIC_API_URL=https://api.mohangc.com.np` (public; not a secret).
- **CORS** in FastAPI (`CORSMiddleware`): `allow_origins=["https://mohangc.com.np","https://www.mohangc.com.np"]` in production, `http://localhost:3000` in development; `allow_methods=["GET","POST"]`; no credentials/cookies.
- Errors mapped to friendly UI messages; `aria-live` region announces status.

## 6. Environments and configuration
| Variable | Where | Secret? |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Vercel "web" | No |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Vercel "web" | No (designed to be public) |
| `NEXT_PUBLIC_SITE_URL` | Vercel "web" | No |
| `DATABASE_URL` (Neon **pooled** connection string) | Vercel "api" | **Yes** |
| `TURNSTILE_SECRET_KEY` | Vercel "api" | **Yes** |
| `RESEND_API_KEY` | Vercel "api" | **Yes** |
| `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Vercel "api" | No |
| `CORS_ORIGINS` | Vercel "api" | No |
| `IP_HASH_SALT` | Vercel "api" | **Yes** |

Local development uses `frontend/.env.local` and `backend/.env`, both git-ignored; committed `*.env.example` files list the names with dummy values. Production values are entered only in the Vercel dashboard.

**Three environments:** Local (your PC, local Postgres or a Neon dev branch) · Preview (every pull request gets a Vercel preview URL; uses a Neon branch) · Production (`main` branch).

## 7. Domain and DNS plan (`.com.np`)
Verified facts:
- The .np registry (register.com.np) delegates **nameservers only**; requests must use FQDN nameservers, are processed twice a day, and propagation can take 24–48 hours.
- Vercel issues HTTPS certificates automatically after DNS verifies, and gives **project-specific** A/CNAME values in Settings → Domains.

Recommended plan:
1. Add `mohangc.com.np` and `www.mohangc.com.np` to the "web" project; add `api.mohangc.com.np` to the "api" project.
2. **Option A (recommended): use Vercel nameservers.** At register.com.np → Active Domain → Edit DNS, replace nameservers with the ones Vercel shows. All records (apex, www, api, and later email records) are then managed in Vercel.
3. Option B: use Cloudflare DNS (free) in "DNS only" mode and add the A/CNAME values Vercel shows. More moving parts; only if you want Cloudflare features.
4. Redirect `www` → apex (308) in Vercel to avoid duplicate content.
5. **We do not touch DNS until Vercel shows us the exact values**, per your instruction.

## 8. Security design
- HTTPS everywhere (automatic certificates), HSTS header.
- Security headers set in `next.config.ts`: `Content-Security-Policy` (allow self, Turnstile, API origin), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'`.
- Input validation twice: client (UX) and Pydantic (trust boundary).
- SQLAlchemy ORM with bound parameters (no string-built SQL).
- Spam: honeypot + Turnstile + per-IP rate limit.
- Secrets: never in Git; GitHub secret scanning + push protection on; rotate if ever exposed.
- Privacy: hash IPs; delete contact messages older than 12 months (documented manual task, or a Vercel Cron later).
- Dependencies: Dependabot alerts on the repo.

## 9. Serverless-specific notes for FastAPI on Vercel
- Vercel finds a FastAPI instance named `app` in `app/main.py` (a supported entrypoint) and runs it as one Vercel Function with Fluid compute.
- Python 3.12 is Vercel's default (3.13, 3.14 also available). We pin 3.12 locally and in `.python-version` for parity.
- Use Neon's **pooled** connection string and keep SQLAlchemy's own pool small (or `NullPool`) because function instances come and go. To be verified hands-on in Phase 4.
- Alembic migrations are run **from your PC against Neon** (`alembic upgrade head`), not during the Vercel build. Simple and explicit.

## Sources
- FastAPI on Vercel: https://vercel.com/docs/frameworks/backend/fastapi
- Vercel Python runtime (versions, entrypoints): https://vercel.com/docs/functions/runtimes/python
- Vercel Services (Beta): https://vercel.com/docs/services
- Vercel custom domains: https://vercel.com/docs/domains/set-up-custom-domain
- .np registry DNS: https://register.com.np/how-to-apply-dns · https://register.com.np/how-to-modify-np-domain
- FastAPI CORS: https://fastapi.tiangolo.com/tutorial/cors/
- FastAPI bigger applications: https://fastapi.tiangolo.com/tutorial/bigger-applications/
- Neon connection pooling: https://neon.com/docs/connect/connection-pooling
- Neon free plan: https://neon.com/docs/introduction/free-plan
- Cloudflare Turnstile server-side validation: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
- Resend pricing: https://resend.com/docs/knowledge-base/what-is-resend-pricing
