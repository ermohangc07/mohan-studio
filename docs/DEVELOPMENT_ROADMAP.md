# DEVELOPMENT_ROADMAP.md
**Project:** Mohan Studio — Portfolio · **Status:** Draft v1 for review · **Date:** 11 Dec 2026

> **Purpose of this document.** It breaks the project into phases and small, numbered tasks. Each task follows our checkpoint format (STEP · OBJECTIVE · CONCEPT · IMPLEMENTATION · EXPLANATION · VERIFICATION · EXPECTED RESULT · GIT · CHECKPOINT) and ends with you running it and confirming. We never start the next task until the current one is confirmed.

---

## Changes from your original phase plan (and why)
1. **Deploy early, not only in Phase 7.** The frontend goes to a free Vercel URL at the end of Phase 2 and redeploys on every push. You learn deployment in small steps and catch production-only problems early. Phase 7 becomes "go live on the real domain".
2. **Start DNS early.** .np nameserver changes are processed twice a day and can take 24–48 h to propagate, so the nameserver change happens at the start of Phase 7, before final testing, not at the very end.
3. **Content gets its own step (3.0).** Writing honest, strong copy and choosing photos takes real time and blocks design quality.
4. **Testing is continuous.** Each task has its own verification; Phase 6 is the final audit, not the first test.
5. **Experience merged into About, Skills as a section, Project case-study pages added** (see PROJECT_REQUIREMENTS.md §4.1; awaiting your confirmation).

## Branching and commit conventions (used from Phase 1)
- `main` = always deployable. Work on short-lived branches: `feat/hero-section`, `fix/mobile-menu-focus`, `docs/readme`.
- Commit messages follow **Conventional Commits**: `feat(frontend): add responsive site header`, `fix(api): reject empty honeypot`, `docs: add environment setup guide`, `chore: configure eslint`.
- Merge via pull request to `main` (even solo): you get a Vercel preview URL and a clean history.

---

## Phase 0 — Planning and research ✅ (this delivery)
0.1 Requirements · 0.2 Design system · 0.3 Architecture · 0.4 Technology decisions · 0.5 Roadmap · **0.6 Your approval + answers to open decisions D1–D10**

## Phase 1 — Development environment and repository
| Task | What you'll do | Verify |
|---|---|---|
| 1.1 | Check installed tools in PowerShell: `git --version`, `node -v`, `python --version`, `code --version`, `pnpm -v` | Note versions vs required (Node ≥ 20.9, Python 3.12) |
| 1.2 | Install/upgrade only what is missing (Node LTS, Python 3.12, Git, pnpm); fix PATH and PowerShell execution policy if needed | Re-run 1.1 |
| 1.3 | Configure Git identity (`user.name`, `user.email`), default branch `main`, line endings (`core.autocrlf`) | `git config --list` |
| 1.4 | VS Code extensions: ESLint, Prettier, Tailwind CSS IntelliSense, Python, Pylance, Ruff | Extensions view |
| 1.5 | Git and GitHub concepts lesson: repo, commit, branch, remote, push, pull request | Short quiz in chat |
| 1.6 | Choose repo name (proposal: `mohan-studio` or `mohangc.com.np`), public vs private | Decision recorded |
| 1.7 | Create local folder structure: `frontend/`, `backend/`, `docs/`; `git init` | `git status` |
| 1.8 | Write `.gitignore` (Node, Next.js, Python, env files, OS files) **before** any code | `git status` shows no ignored files |
| 1.9 | Write `README.md` (project summary, stack, structure) and add the five docs to `docs/` | Preview in VS Code |
| 1.10 | First commit; create GitHub repo (you, in the browser); add remote; push | Repo visible on GitHub |
| 1.11 | Turn on GitHub secret scanning push protection and Dependabot alerts | Settings page shows enabled |

## Phase 2 — Frontend foundation
| Task | Focus |
|---|---|
| 2.1 | `pnpm create next-app` in `frontend/` (TypeScript, App Router, Tailwind, ESLint); understand every generated file |
| 2.2 | Clean the starter; project folders (`components/`, `content/`, `lib/`) and `@/` import alias |
| 2.3 | Design tokens in `globals.css` via Tailwind `@theme` (colours, fonts, spacing) from DESIGN_SYSTEM.md |
| 2.4 | Fonts via `next/font` (Geist Sans/Mono) and base typography styles |
| 2.5 | Root layout: `<html lang>`, metadata defaults, skip link, `main` landmark |
| 2.6 | UI primitives: `Container`, `Section`, `SectionLabel`, `Button` |
| 2.7–2.8 | Reserved (numbering kept in step with the working plan) |
| 2.9 | `SiteHeader` + accessible `MobileMenu` (keyboard, focus, Esc) |
| 2.9b | Nav accessibility fixes from code review (F4, F5, F11, F12): close menu on focus-out and route change, non-colour active-link cue, stable "Menu" label, 44 px link targets |
| 2.9c | Repo hygiene and docs sync from code review (F6, F7, F9, F10, F14) |
| 2.10 | `SiteFooter` with real links |
| 2.11 | Home: Hero section and remaining sections with placeholder-free real content where available |
| 2.12 | Connect repo to Vercel → first deploy on a `*.vercel.app` URL; learn preview deployments |

## Phase 3 — Frontend pages
| Task | Focus |
|---|---|
| 3.0 | **Content sprint:** finalise copy (About story, project case-study text), pick and export 12–24 photos, write alt text; answer D5–D7 |
| 3.1 | `content/*.ts` typed data model (Project, Experience, Training, Photo) |
| 3.2 | About page (story, education, teaching timeline, training, languages, CV download) |
| 3.3 | Skills section (evidence-based groups) on Home + About |
| 3.4 | Projects index + `ProjectCard` |
| 3.5 | Project case-study page `/projects/[slug]` with `generateStaticParams` + per-page metadata |
| 3.6 | Photography gallery grid with `next/image` |
| 3.7 | Accessible lightbox |
| 3.8 | Contact page UI (form fields, client validation, states) — not yet connected |
| 3.9 | Motion pass (reveal hook, hover states, reduced-motion) |
| 3.10 | SEO pass: `sitemap.ts`, `robots.ts`, Open Graph image, JSON-LD `Person`, `not-found.tsx` |
| 3.11 | Responsive QA at 360 / 768 / 1024 / 1440 px |

## Phase 4 — Backend (FastAPI)
| Task | Focus |
|---|---|
| 4.1 | `backend/` with the `mohan-studio` conda environment (Python 3.12): `conda create -n mohan-studio python=3.12`, `conda activate mohan-studio` in PowerShell; `pip install` FastAPI + uvicorn; `requirements.txt` / `pyproject.toml` |
| 4.2 | Minimal `app/main.py`; run locally; explore `/docs` |
| 4.3 | Project structure (routers, schemas, core/config with `pydantic-settings`) |
| 4.4 | `GET /v1/health` + first pytest test |
| 4.5 | PostgreSQL concepts; create Neon project + `dev` branch; `.env` (git-ignored) |
| 4.6 | SQLAlchemy 2.1 engine/session; `ContactMessage` model |
| 4.7 | Alembic init; first migration; `alembic upgrade head` against Neon dev branch |
| 4.8 | Pydantic `ContactCreate` schema with validation rules |
| 4.9 | `POST /v1/contact` saving to DB; tests for valid/invalid input |
| 4.10 | Turnstile verification service (+ tests with mocked HTTP) |
| 4.11 | Rate limiting + honeypot |
| 4.12 | Resend email service (+ failure handling) |
| 4.13 | CORS configuration; consistent error responses; logging |
| 4.14 | Test with Postman (or `/docs`); save a Postman collection to `docs/` |
| 4.15 | Deploy `backend/` as Vercel project "api"; set env vars; verify `/v1/health` on `*.vercel.app` |

## Phase 5 — Integration
| Task | Focus |
|---|---|
| 5.1 | `lib/env.ts` (validated public env vars) + `lib/api.ts` typed client |
| 5.2 | Wire `ContactForm` to API: loading, success, error, rate-limit states; `aria-live` |
| 5.3 | Turnstile widget on the form |
| 5.4 | Preview environment: Neon branch for previews, CORS for preview URL |
| 5.5 | End-to-end test locally and on preview |

## Phase 6 — Testing and optimisation (final audit)
6.1 Playwright smoke tests · 6.2 Backend test coverage review · 6.3 Lighthouse (mobile) ≥ 95 all categories · 6.4 axe + keyboard + NVDA screen-reader pass · 6.5 Cross-browser (Chrome, Edge, Firefox, Safari/iOS) · 6.6 Security review: headers, CSP, CORS, dependency audit (`pnpm audit`, `pip-audit`), secret scan · 6.7 Image weight and bundle check (`next build --analyze`)

## Phase 7 — Production launch on mohangc.com.np
| Task | Focus |
|---|---|
| 7.1 | Check current domain state with `Resolve-DnsName mohangc.com.np -Type NS` |
| 7.2 | Add domains in Vercel ("web": apex + www, "api": api subdomain); **read the exact values Vercel shows** |
| 7.3 | Only then: change nameservers at register.com.np (one request; do not resubmit) |
| 7.4 | Wait/verify propagation; Vercel verifies domains and issues HTTPS certificates |
| 7.5 | `www` → apex redirect; production env vars (`CORS_ORIGINS`, `NEXT_PUBLIC_API_URL`) |
| 7.6 | Resend domain verification records; send a test email |
| 7.7 | Production smoke test of every page + contact form; enable Web Analytics; submit sitemap to Google Search Console |

## Phase 8 — Documentation and maintenance
8.1 Final README (screenshots, live link, stack, local setup) · 8.2 `docs/DEPLOYMENT.md` · 8.3 `docs/ENVIRONMENT.md` · 8.4 `docs/API.md` (from OpenAPI) · 8.5 `docs/MAINTENANCE.md` (update deps monthly, rotate keys, delete old messages, renew domain) · 8.6 v2 ideas: blog (MDX), Nepali language, videography reel, Vercel Services when GA

## Rough effort guide (part-time, beginner-to-intermediate)
| Phase | Estimate |
|---|---|
| 1 | 2–4 sessions |
| 2 | 5–8 sessions |
| 3 | 8–12 sessions (content sprint included) |
| 4 | 8–12 sessions |
| 5 | 3–4 sessions |
| 6 | 3–5 sessions |
| 7 | 2–3 sessions + DNS waiting time |
| 8 | 2–3 sessions |
A "session" ≈ 1.5–2 hours. These are planning estimates, not promises; we adjust after Phase 2.

## Sources
- Next.js 16 upgrade guide (Node, TypeScript, lint changes): https://nextjs.org/docs/app/guides/upgrading/version-16
- FastAPI on Vercel: https://vercel.com/docs/frameworks/backend/fastapi
- .np DNS timing: https://register.com.np/how-to-apply-dns
- Vercel custom domains: https://vercel.com/docs/domains/set-up-custom-domain
