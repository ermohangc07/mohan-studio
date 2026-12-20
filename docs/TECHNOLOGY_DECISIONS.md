# TECHNOLOGY_DECISIONS.md

**Project:** Mohan Studio — Portfolio · **Status:** Draft v1 for review · **Date:** 11 Dec 2026

> **Purpose of this document.** It records *why* each technology was chosen, what else was considered, and which facts were verified from official sources. It works like a set of Architecture Decision Records (ADRs): when you (or an interviewer) ask "why X?", the answer is here.

**Legend:** ✅ Verified fact (from the linked official source, checked 10–11 Dec 2026) · 💡 Recommendation (my judgement).

---

## Version baseline (verified)

| Tool | Version / requirement | Source |
| --- | --- | --- |
| Next.js | ✅ 16.5 (released 2 Dec 2026) — we install `next@latest` and pin what we get | [Next.js 16.5 release notes](https://nextjs.org/blog/next-16-5) |
| Node.js | ✅ Next.js 16 needs **≥ 20.9.0**; 💡 install the current **LTS** | [Next.js 16 upgrade guide](https://nextjs.org/docs/app/guides/upgrading/version-16) |
| TypeScript | ✅ ≥ 5.1 required by Next.js 16 | same |
| React | ✅ Next.js 16 App Router ships React 19.2 features | same |
| Bundler | ✅ Turbopack is the default for `next dev` and `next build` | same |
| Linting | ✅ `next lint` was removed; use ESLint CLI (flat config) directly | same |
| Tailwind CSS | ✅ v4.3. `create-next-app` 16.5 wires it through the **`@tailwindcss/turbopack`** loader in `next.config.ts` (`turbopack.rules`), not `postcss.config.mjs` (verified 11 Dec 2026). `@import "tailwindcss"` in `globals.css`; no `tailwind.config.js` | [Tailwind CSS installation guide](https://tailwindcss.com/docs/installation/framework-guides/nextjs) |
| FastAPI | ✅ 0.167.0 (10 Dec 2026). Still 0.x, so we **pin the exact version** | [FastAPI release notes](https://fastapi.tiangolo.com/release-notes/) · [deployment versions](https://fastapi.tiangolo.com/deployment/versions/) |
| Python | ✅ Vercel supports 3.12 (default), 3.13, 3.14 → 💡 use **3.12** everywhere | [Vercel Python runtime](https://vercel.com/docs/functions/runtimes/python) |
| SQLAlchemy | ✅ 2.1 is the current release series (2.1.10); 2.0 is maintenance-only | [SQLAlchemy releases](https://www.sqlalchemy.org/download.html) |
| PostgreSQL driver | 💡 `psycopg` v3 (`postgresql+psycopg://`), supported dialect in SQLAlchemy 2.1 | [SQLAlchemy PostgreSQL dialect documentation](https://docs.sqlalchemy.org/en/21/dialects/postgresql.html) |
| Browsers | ✅ Next.js 16 targets Chrome/Edge/Firefox 111+, Safari 16.4+ | Next.js 16 upgrade guide |

Exact patch versions are recorded in `pnpm-lock.yaml` and the Python lock file when we install them in Phase 1–4; we never type version numbers from memory.

---

## ADR-01 Frontend framework: **Next.js (App Router) + React + TypeScript** ✔ your preference confirmed

- **Why:** static generation + per-page Metadata API + `sitemap.ts`/`robots.ts` + `next/image` + `next/font` cover most SEO/performance requirements with zero extra packages. Industry-standard skill for your CV.
- **Alternatives:** Astro (even less JS, excellent for content sites, but less valuable for React job market); plain Vite + React (no SSG/SEO out of the box).
- **Trade-off:** larger learning curve (Server vs Client Components). We'll learn it deliberately.

## ADR-02 Styling: **Tailwind CSS v4** ✔

- **Why:** design tokens live in CSS (`@theme`), no config file, utility classes keep styles next to markup, tiny production CSS.
- **Alternatives:** CSS Modules (fine, more files); styled-components (runtime cost, awkward with Server Components).
- **Not adding:** shadcn/ui, Framer Motion, icon packs — not needed for ~11 components. Can be revisited with justification.

## ADR-03 Package manager: **pnpm** ✔

- **Why:** fast, disk-efficient, strict dependency resolution; Vercel detects `pnpm-lock.yaml` automatically.
- **How on Windows:** enable via Node's Corepack or the official pnpm installer; we'll verify which is current in Phase 1.

## ADR-04 Backend framework: **FastAPI + Pydantic** ✔

- **Why:** typed request validation, automatic OpenAPI docs (great for learning and for Postman testing), async-ready, very popular for Python roles, and builds on your Python/Django experience.
- **Honest note:** for a portfolio, the backend is small (contact + health). That is fine: a small, well-built API with tests, migrations and secure deployment is a strong portfolio signal in itself.
- **Alternatives:** Next.js Route Handlers only (simplest; no Python); Django REST Framework (you know Django, but heavier for two endpoints).

## ADR-05 ORM + migrations: **SQLAlchemy 2.1 + Alembic** ✔

- **Why:** the standard Python data stack; typed `Mapped[]` models; Alembic gives versioned schema history.
- **Alternative:** SQLModel (FastAPI-author's wrapper). Nice, but adds a layer over SQLAlchemy; learning SQLAlchemy directly transfers to more jobs.

## ADR-06 Database host: **Neon Postgres (Free plan)**

| Option | Verified free-tier facts | Verdict |
| --- | --- | --- |
| **Neon** | ✅ 1 GB storage per project, 100 CU-hours/project/month, scale-to-zero after 5 min idle, 10 branches/project | **Chosen.** Does not expire; branches give a free dev/preview DB; built-in pooled connection string suits serverless. |
| Render Postgres | ✅ 1 GB, **expires 30 days after creation**, no backups | Rejected: would delete your data. |
| Supabase | (not researched in depth) | Good alternative; includes auth/storage we don't need. |
| Railway | ✅ $5 credit first month, then $1/month credit; services pause when credit runs out | Rejected for ₹0 goal. |

- 💡 A contact table will use well under 1 MB/year. Cold start after scale-to-zero adds a short delay to the first query; acceptable for a contact form.

## ADR-07 Frontend hosting: **Vercel Hobby** ✔

- ✅ Free; includes 100 GB Fast Data Transfer, 1M function invocations, 5,000 image transformations per month, automatic HTTPS, preview deployments per pull request, 50 domains per project.
- ✅ If a Hobby team exceeds a limit it can be paused (usually 30 days).
- 💡 Hobby is intended for personal, non-commercial projects. A personal portfolio fits; if you later sell services *through* the site, re-check Vercel's terms.

## ADR-08 Backend hosting: **Vercel (separate "api" project)** — changed from "a suitable provider"

| Option | Verified facts | Verdict |
| --- | --- | --- |
| **Vercel Python runtime** | ✅ Detects FastAPI `app` automatically; one Vercel Function with Fluid compute; 300 s max duration on Hobby; 500 MB bundle limit | **Chosen.** Free, same dashboard as frontend, no sleeping server, custom domain `api.mohangc.com.np`. |
| Render free web service | ✅ Spins down after 15 min idle, **~1 minute** to wake; 750 free hours/month; local files lost on restart | Fallback. A 1-minute delay on a contact form looks broken to a visitor. |
| Fly.io | ✅ No free tier for new users; card required | Rejected (cost). |
| Railway | ✅ Credit-based; pauses when credit runs out | Rejected (cost). |
| Vercel Services (both in one project) | ✅ **Beta** on all plans | Not now; revisit when GA. |

- **Trade-off:** serverless means no long-running background workers and short-lived DB connections. Our API needs neither. If we ever need a persistent server, Render (paid) or a container host is the documented migration path.

## ADR-09 Email notifications: **Resend (Free)**

- ✅ Free plan: 3,000 emails/month, 100/day, 3 domains.
- 💡 Requires verifying a sending domain (DNS records on `mohangc.com.np`) for good deliverability — done in Phase 7. During development we send only to your own address.
- **Alternatives:** Gmail SMTP with an app password (works, but couples the site to your personal mailbox credentials); Formspree-type services (no learning, third-party stores your data).

## ADR-10 Spam protection: **Cloudflare Turnstile + honeypot + rate limit**

- ✅ Turnstile tokens must be validated server-side against Cloudflare's siteverify API.
- 💡 Free, privacy-friendly, no puzzle for most users. Honeypot catches simple bots at zero cost.
- Alternative: Google reCAPTCHA (heavier, more tracking).

## ADR-11 DNS: **Vercel nameservers** (Option A)

- ✅ .np registry handles nameserver delegation only (FQDN nameservers, processed twice daily, 24–48 h propagation).
- 💡 Vercel DNS keeps apex, `www`, `api`, and email-verification records in one place next to the projects using them. Cloudflare DNS-only is the alternative.

## ADR-12 Content management: **typed TypeScript files in Git** (no CMS, no admin)

- **Why:** one editor, ~10 items, zero cost, versioned, type-checked. An admin dashboard would need authentication, sessions, CSRF protection and more tests — large risk for no visitor benefit.
- **Revisit when:** you post content weekly (blog) → consider MDX files first, then a headless CMS.

## ADR-13 Analytics: **Vercel Web Analytics (cookieless)**, optional

- ✅ Hobby includes 50,000 events/month. 💡 No cookie banner needed for cookieless analytics; enable in Phase 7.

## ADR-14 Testing tools

| Layer | Tool | Why |
| --- | --- | --- |
| Python unit/API | `pytest` + FastAPI `TestClient` (uses `httpx`) | Official FastAPI testing approach |
| Manual API | Postman *or* the built-in `/docs` Swagger UI | You asked for Postman; `/docs` needs nothing installed |
| Frontend unit (light) | Vitest + Testing Library for form logic only | Minimal; most pages are static |
| E2E smoke | Playwright (1–3 tests: home loads, nav works, contact form happy path) | Catches broken deploys |
| Accessibility | axe DevTools, Lighthouse, keyboard + NVDA pass on Windows | WCAG 2.2 AA |
| Lint/format | ESLint (flat config) + Prettier; Ruff for Python | Consistent style; Ruff replaces flake8/isort/black in one tool |

## ADR-15 Python tooling on Windows: **conda environment + `pip`** (with `uv` as an option)

- ✔ Decided: the Python 3.12 interpreter comes from a conda environment named `mohan-studio` (`conda create -n mohan-studio python=3.12`, then `conda activate mohan-studio`).
- Packages are installed with `pip` from `requirements.txt` / `pyproject.toml`, because those are the files Vercel reads; conda only provides the interpreter, so local and production installs stay the same.
- Alternative: a `backend/.venv` created from that same Python (`python -m venv .venv`) is also acceptable. `uv` is a faster modern alternative we can switch to once you're comfortable.

## ADR-16 3D graphics: **three.js**, for the footer terrain only

- ✔ Decided (20 Dec 2026): the footer shows a wireframe Himalayan ridge drawn with three.js (`components/layout/footer-terrain.tsx`). This revises ADR-02's "no motion library" for this one place.
- **Why three.js:** the most widely used WebGL library, with no React wrapper needed for a single scene, typed via `@types/three`.
- **Alternatives:** React Three Fiber (nicer for many scenes, but adds two more packages for one); a pre-rendered video (heavier, not interactive); plain SVG lines (no real depth).
- **Rules that keep it cheap:** `import("three")` runs only when the footer is about to appear, so other pages load as before; rendering pauses off screen and in hidden tabs; pixel ratio is capped at 1.5; reduced-motion users get a still frame; no WebGL means no scene and no error.

## Items to re-verify at the time we use them

- Exact pnpm installation method on Windows (Phase 1).
- Neon pooled connection string format and SQLAlchemy pool settings on Vercel (Phase 4).
- Vercel's exact nameserver/record values for the domain (Phase 7, from your dashboard).
- Resend domain-verification records (Phase 7).

## Sources

- Next.js 16.5 release: <https://nextjs.org/blog/next-16-5>
- Next.js 16 upgrade guide: <https://nextjs.org/docs/app/guides/upgrading/version-16>
- Tailwind + Next.js: <https://tailwindcss.com/docs/installation/framework-guides/nextjs>
- FastAPI release notes: <https://fastapi.tiangolo.com/release-notes/>
- FastAPI on Vercel: <https://vercel.com/docs/frameworks/backend/fastapi>
- Vercel Python runtime: <https://vercel.com/docs/functions/runtimes/python>
- Vercel Hobby plan: <https://vercel.com/docs/plans/hobby> · Fair use: <https://vercel.com/docs/limits/fair-use-guidelines>
- Vercel Services (Beta): <https://vercel.com/docs/services>
- Render free tier: <https://render.com/docs/free>
- Free-tier comparison (Render's article, includes Railway/Fly.io): <https://render.com/articles/>platforms-with-a-real-free-tier-for-developers-in-2026>
- Neon free plan: <https://neon.com/docs/introduction/free-plan>
- SQLAlchemy releases: <https://www.sqlalchemy.org/download.html>
- Resend pricing: <https://resend.com/docs/knowledge-base/what-is-resend-pricing>
- Cloudflare Turnstile: <https://developers.cloudflare.com/turnstile/get-started/server-side-validation/>
- .np registry: <https://register.com.np/how-to-apply-dns>
