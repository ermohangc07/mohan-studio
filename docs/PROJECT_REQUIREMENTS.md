# PROJECT_REQUIREMENTS.md
**Project:** Mohan Studio — Personal Portfolio of Mohan G.C.
**Domain:** https://mohangc.com.np
**Status:** Draft v1 for review (Phase 0). Research date: 11 December 2026.

> **Purpose of this document.** It is the single source of truth for *what* we are building and *why*. Every later decision (design, architecture, roadmap) must trace back to a requirement here. If something is not in this file, it is out of scope until we add it.

---

## 1. Goal

Build a premium, fast, accessible, SEO-friendly personal website that establishes Mohan G.C. as a credible early-career engineer and educator, and gives recruiters, clients, students and collaborators a clear way to see the work and get in touch.

**Success criteria (measurable):**
| # | Criterion | How we check it |
|---|---|---|
| S1 | Lighthouse Performance, Accessibility, Best Practices, SEO all ≥ 95 on mobile for Home | Chrome Lighthouse (Phase 6) |
| S2 | Largest Contentful Paint ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms ("good" Core Web Vitals thresholds) | Lighthouse + Vercel Speed Insights |
| S3 | WCAG 2.2 Level AA for all pages | axe DevTools + manual keyboard/screen-reader pass |
| S4 | Contact form delivers a message to Mohan's inbox and stores it, with spam protection | End-to-end test in production |
| S5 | Site served on `mohangc.com.np` over HTTPS, `www` redirects to apex | Browser + `Resolve-DnsName` |
| S6 | No secret ever committed to Git | `git log -p` review + GitHub secret scanning |
| S7 | Mohan can explain every file and redeploy alone | Final walkthrough (Phase 8) |

## 2. Audiences and what each needs

| Audience | What they want in < 30 seconds |
|---|---|
| Recruiters / hiring managers | Role fit, skills, projects, education status, CV download, LinkedIn/GitHub |
| Clients (web/photo) | Proof of quality, photography samples, how to contact |
| Students / parents | Teaching experience, approachability |
| Collaborators / peers | GitHub, project depth, technical write-ups |

## 3. Verified content inventory (from resume, 11 Dec 2026)

Everything below appears in `Mohan_GC_Resume_Final.pdf`. **Nothing may be added to the site that is not on this list or confirmed by Mohan in writing.**

- **Education:** B.E. Computer Engineering, National College of Engineering (IOE), Talchikhel, 2020 to course completion; result awaited.
- **Experience:** Part-Time Coding and Robotics Instructor, Bright Future SS/College, Kathmandu (ongoing). Teaches Python and robotics to Grade 8–9 through project-based lessons; guides hands-on coding, debugging, problem-solving.
- **Projects:**
  - AI-Based News Anchoring System (Final Year Project, team of 4): Python, Django, ML, REST APIs. Resume states: led backend and frontend development; Django architecture with REST APIs for content management; integrated ML models for automated news processing; wrote technical documentation for IOE.
  - E-Commerce Web Application (Minor Project): Django, Bootstrap; user auth, product catalogue CRUD, cart, admin order tracking.
- **Skills:** Python, C, C++, JavaScript; Django, REST APIs, HTML, CSS, Bootstrap; NumPy, Pandas, Scikit-learn, data visualisation; Git, GitHub, MySQL, Streamlit, VS Code; networking fundamentals (resume marks these as **learning**); photography and videography.
- **Training:** Full Stack Web Development (Python Django and React), Sipalaya Infotech, Aug 2023; Data Science and Machine Learning, Deerwalk Training Center, 2 months; Photography and Videography, Idea Media Training Nepal, 1 month.
- **Languages:** English (fluent), Nepali (fluent), Hindi (basic).

### 3.1 Honest-positioning rules
1. Networking is shown as **"currently learning / aspiring"**, never as professional expertise (the resume itself says "learning").
2. "Full-Stack Developer" and "Python Developer" are presented as *what Mohan builds with*, backed by the two projects, not as years of industry employment.
3. Skills are grouped by **evidence** ("Used in projects", "Trained in", "Learning now") instead of percentage bars or star ratings, which are unverifiable.
4. No invented metrics (users, accuracy %, student counts) unless Mohan supplies a real, checkable number.
5. The degree is shown as "Course completed, results awaited" until results are published.

## 4. Scope — v1 (launch)

### 4.1 Pages
| Route | Purpose | Decision |
|---|---|---|
| `/` Home | First impression, curated summary, routes visitors deeper | Required |
| `/about` | Story, education, teaching, languages, CV download | Required |
| `/projects` | Project index | Required |
| `/projects/[slug]` | Case study per project (problem, role, stack, what was learned, screenshots, links) | **Recommended addition.** A case study is what convinces technical reviewers; a card alone cannot. |
| `/experience` | Teaching role + training timeline | Merge with About? See Open Decision D3 |
| `/photography` | Gallery | Required |
| `/contact` | Form + direct links | Required |
| `/skills` | — | **Recommend not a separate page.** A skills section on Home and About is enough; a standalone page with only lists is thin content for SEO and visitors. |
| `404`, `sitemap.xml`, `robots.txt`, Open Graph images | Technical SEO | Required (generated by Next.js) |

### 4.2 Homepage sections (order)
1. Minimal navigation 2. Hero 3. Short introduction 4. Selected projects (2 cards) 5. Expertise (grouped by evidence) 6. Experience & education (compact timeline) 7. Photography teaser (4–6 images) 8. Contact call-to-action 9. Footer.
Sections 5 and 6 may be merged visually if it reads better on mobile.

### 4.3 Functional requirements
| ID | Requirement |
|---|---|
| F1 | Responsive layout 360 px → 1920 px |
| F2 | Keyboard-navigable menu, visible focus, skip-to-content link |
| F3 | Respects `prefers-reduced-motion` |
| F4 | Contact form: name, email, message; client + server validation; honeypot + Cloudflare Turnstile; success/error states |
| F5 | Contact submissions stored in PostgreSQL and emailed to Mohan |
| F6 | Rate limiting on the contact endpoint (per IP) |
| F7 | Downloadable CV (PDF) |
| F8 | Per-page metadata, canonical URLs, Open Graph/Twitter images, `sitemap.xml`, `robots.txt`, JSON-LD `Person` schema |
| F9 | Photography gallery with lazy-loaded, responsive images and an accessible lightbox |
| F10 | Health endpoint on the API for uptime checks |

### 4.4 Non-functional requirements
- **Performance:** static generation for all content pages; minimal client JavaScript.
- **Security:** HTTPS only, strict CORS allow-list, secrets only in platform env vars, security headers, input validation on both sides.
- **Cost:** ₹0/month target on free tiers (domain renewal aside).
- **Maintainability:** typed code (TypeScript + Pydantic), linted, documented, small dependency list.
- **Privacy:** no third-party tracking cookies; analytics only if cookieless (Vercel Web Analytics).

## 5. Out of scope for v1 (with reasons)
| Item | Why not now |
|---|---|
| Admin dashboard + authentication | Only one editor (Mohan). Content changes via Git commits are safer and free. Auth adds a large attack surface. Revisit only if content needs to change without a deploy. |
| Blog | Valuable later for SEO, but needs content Mohan has not written yet. Planned as a v2 option. |
| CMS (Sanity, Contentful) | Extra service and dependency; TypeScript data files are enough for ~10 items. |
| Dark/light toggle | Brand is cinematic dark; a toggle doubles design/test work. |
| Internationalisation (Nepali) | Possible v2. |
| Video hosting | Use YouTube/Vimeo embeds later if needed; self-hosting video is expensive. |

## 6. Open decisions (Mohan to confirm)
Defaults in **bold** are what I recommend and what the other documents assume.

| # | Decision | Options | Default |
|---|---|---|---|
| D1 | Hero headline / primary title | "Computer Engineer & Python Developer" · "Full-Stack Developer" · "Software Engineer & Educator" | **"Computer Engineer · Python & Full-Stack Developer"**, with "Coding & Robotics Instructor" and "Photographer" as secondary lines |
| D2 | GitHub account | The brief says `github.com/ermohangc07`; the account connected here is `mohangc07` | **Confirm which account owns the repo and which one is linked on the site** |
| D3 | Experience page | Separate page · merged into About | **Merge into About** (one role + training is better as a strong timeline than a sparse page) |
| D4 | Public contact details | Email shown? Phone shown? | **Show email only (gcmohan405@gmail.com per resume); never phone** (spam/scam risk) |
| D5 | Teaching start date | Resume says "6 Months – 1 Year, Ongoing" | **Need exact month/year** for a credible timeline |
| D6 | FYP role wording | Resume: "Led backend and frontend development" | **Keep only if teammates would agree**; otherwise "Built backend and frontend modules" |
| D7 | Photography assets | Number of photos, categories, originals available? | **12–24 best images, 3–4 categories**, originals you own |
| D8 | Public or private repo | Public · private | **Public** (portfolio evidence for recruiters), with secrets kept out |
| D9 | Domain status | Registrar access and current nameservers | **Confirm you can log in at register.com.np** and that the domain is active |
| D10 | Content source for projects | Static TypeScript files · served by FastAPI from Postgres | **Static files for v1**; FastAPI owns contact + health (see SYSTEM_ARCHITECTURE.md §3) |

## 7. Risks
| Risk | Impact | Mitigation |
|---|---|---|
| Overstating skills (networking, "full-stack") | Credibility loss in interviews | §3.1 rules; evidence-based skill groups |
| Scope too large for a first full-stack project | Burnout, unfinished site | Ship frontend first (usable site by end of Phase 3); backend only for what needs it |
| Free-tier limits change | Outage or unexpected bill | No credit card on free tiers where possible; documented fallbacks (TECHNOLOGY_DECISIONS.md) |
| .np nameserver changes processed manually (twice a day) and propagation 24–48 h | Launch delay | Do DNS early in Phase 7, budget 2–3 days |
| Two deployments (frontend, API) misconfigured CORS/env vars | Broken contact form in prod | Separate env docs, preview testing, health checks |
| Large gallery images | Slow site, Vercel image quota (5,000 transformations/month on Hobby) | Pre-size images, AVIF/WebP, limit gallery size |
| Windows-specific setup issues (PATH, execution policy) | Setup friction | Phase 1 verifies each tool with exact PowerShell output |
| Secrets leaked to GitHub | Account abuse | `.gitignore` before first commit, `.env.example` only, GitHub secret scanning |
| Personal data on a public site | Spam, scams | Email only, form with spam protection, no phone/address |

## Sources
- Resume: `/mnt/project-files/Mohan_GC_Resume_Final.pdf`
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Core Web Vitals thresholds: https://web.dev/articles/vitals
- Vercel Hobby limits: https://vercel.com/docs/plans/hobby
- .np DNS process: https://register.com.np/how-to-apply-dns
