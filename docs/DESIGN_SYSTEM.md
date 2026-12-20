# DESIGN_SYSTEM.md
**Project:** Mohan Studio — Portfolio · **Status:** Draft v1 for review · **Date:** 11 Dec 2026

> **Purpose of this document.** It defines the visual language (colour, type, spacing, motion, components) *before* we write any UI code, so every page looks like one product. In Phase 2 these tokens become Tailwind CSS v4 `@theme` variables in `app/globals.css`, and the component list becomes our build order.

---

## 1. What we learned from the reference sites
These are **observations and recommendations**, not copied assets. We study principles, then build an original identity.

| Reference | Principle we take | What we deliberately do *not* take |
|---|---|---|
| Apple | One idea per screen; product imagery carries the page; very large, tight headlines; long scroll with calm pacing | Product-launch scale video, scroll-jacking |
| Linear | Dark UI with near-black layers instead of pure black; low-contrast borders; restrained colour used only for meaning | Gradient glows behind every element |
| Vercel (Geist) | Strict grid, monochrome palette, mono font for technical labels, generous whitespace | Their exact grid-line motif and brand marks |
| Stripe | Clear information hierarchy; detailed but scannable product sections; excellent typographic rhythm | Heavy animated gradients |
| Raycast | Crisp cards with subtle inner borders; keyboard-first feel; small, precise micro-interactions | 3D/glass hero renders |

**Current portfolio patterns worth using (2025–26):** bento-style grids for summaries, case-study pages over thumbnail walls, large editorial typography, restrained motion, honest "now learning" sections. **Patterns to avoid:** skill-percentage bars, typewriter hero text, particle backgrounds, cursor-follower effects, auto-playing carousels.

## 2. Brand idea
**"Studio, not template."** Mohan is an engineer who also sees like a photographer. The site should feel like a dark screening room: black canvas, white type, and one lime signal light (#B8F36B) that marks what matters (links, active states, one key word per section).

**Voice:** plain, confident, specific. "I build Python and Django applications and teach young students to code." Not "Passionate innovator crafting digital experiences."

## 3. Colour tokens
Contrast ratios were computed against the background with the WCAG 2.x formula.

| Token | Hex | Use | Contrast on `bg` |
|---|---|---|---|
| `bg` | `#0A0A0B` | Page background (near-black, not #000, avoids harsh OLED smear) | — |
| `surface` | `#141416` | Cards, nav on scroll | — |
| `surface-2` | `#1C1C1F` | Hover state, inputs | — |
| `border` | `#26262B` | Hairlines, card borders (decorative only) | 1.31 |
| `border-strong` | `#3F3F46` | Input borders, dividers | 1.89 (pair with focus ring) |
| `text` | `#F5F5F4` | Headings, body | **18.1 : 1** ✅ |
| `text-muted` | `#A1A1AA` | Secondary copy | **7.7 : 1** ✅ AA/AAA |
| `text-subtle` | `#8A8A93` | Meta labels, captions | **5.8 : 1** ✅ AA |
| `accent` | `#B8F36B` | Links, focus ring, active nav, one highlight per section | **15.1 : 1** ✅ |
| `accent-ink` | `#0A0A0B` | Text on accent buttons | **15.1 : 1** ✅ |
| `danger` | `#F87171` | Form errors | **7.2 : 1** ✅ |

**Token names in code.** `globals.css` uses shorter names on purpose; the Tailwind classes follow the code name (e.g. `bg-canvas`, `text-fg-muted`, `border-line`):
`bg` → `canvas` · `surface` → `surface` · `surface-2` → `surface-2` · `border` → `line` · `border-strong` → `line-strong` · `text` → `fg` · `text-muted` → `fg-muted` · `text-subtle` → `fg-subtle` · `accent` → `accent` · `accent-ink` → `accent-ink` · `danger` → `danger`.

**Rules**
- Accent covers **< 5 %** of any screen. If everything is lime, nothing is.
- Never use `#71717A` (zinc-500) for text: it is only 4.1 : 1 and fails AA for body copy.
- No gradients except one optional, very soft radial vignette behind the hero.
- Information is never conveyed by colour alone (errors also get an icon + text).

## 4. Typography
| Role | Font | Why |
|---|---|---|
| Display + body | **Geist Sans** (variable) | Open-source (SIL OFL), loaded locally by `next/font` with no layout shift, excellent at large tight sizes and small UI sizes. `create-next-app` already wires it, so it adds no dependency. |
| Technical labels, tags, numbers | **Geist Mono** | Signals "engineer" in section labels like `01 — PROJECTS` |
| Optional accent (photography only) | *Instrument Serif* italic (Google Fonts, OFL) | Adds a cinematic, editorial note to the gallery heading. **Optional; decide in Phase 3.** |

Because Geist is also Vercel's typeface, originality comes from layout, colour and photography rather than the font. If you want more distinctness, Inter Tight or Manrope are drop-in alternatives.

**Type scale (fluid, `clamp()`):**
| Token | Mobile → Desktop | Weight | Tracking | Use |
|---|---|---|---|---|
| `display` | 44 → 96 px | 600 | -0.04em | Hero name/headline only |
| `h1` | 36 → 64 px | 600 | -0.03em | Page titles |
| `h2` | 28 → 44 px | 600 | -0.02em | Section titles |
| `h3` | 20 → 24 px | 500 | -0.01em | Card titles |
| `body-lg` | 18 → 20 px | 400 | 0 | Intros |
| `body` | 16 px | 400 | 0 | Paragraphs (line-height 1.6, max 68ch) |
| `label` | 12–13 px mono | 500 | 0.08em uppercase | Section labels, tags |

## 5. Space, layout, shape
- **Spacing scale:** 4-px base (Tailwind default). Section vertical padding: 96 px mobile, 160 px desktop.
- **Container:** max 1152 px content (Tailwind `max-w-6xl`), 1440 px for gallery; side padding 20 px → 32 px.
- **Grid:** 4 columns mobile, 8 tablet, 12 desktop.
- **Radius:** 12 px cards, 999 px pills/buttons, 4 px inputs. Images: 8 px.
- **Elevation:** no drop shadows on dark; depth comes from `surface` layers + 1 px `border` + an inset top highlight `rgba(255,255,255,0.04)`.
- **Breakpoints:** Tailwind defaults `sm 640 / md 768 / lg 1024 / xl 1280`.

## 6. Motion
| Principle | Rule |
|---|---|
| Purpose | Motion explains (reveal order, state change). Never decorative loops. |
| Duration | 150 ms micro (hover, press) · 300 ms component · 600 ms section reveal max |
| Easing | `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out-quint style) |
| Implementation | CSS transitions plus one small `useInView` hook (built on the browser's `IntersectionObserver`) for section reveals; **no animation library in v1**. React View Transitions (stable in Next.js 16 per docs) can be explored for page transitions in Phase 3. |
| Exception: footer terrain | One decorative WebGL scene (three.js, see ADR-16): a wireframe Himalayan ridge behind the footer wordmark with a lime Kathmandu marker. It scans in once, then drifts slowly and tilts slightly with the mouse (it never follows the cursor). Loaded only near the footer, paused off screen, a still frame under reduced motion, and absent without WebGL. |
| Accessibility | All non-essential motion disabled under `prefers-reduced-motion: reduce` |
| Budget | Max one animated element group per viewport |

## 7. Imagery and photography
- Gallery shows **your own photos only**, colour-graded consistently.
- Formats: Next.js `<Image>` serves AVIF/WebP; source files exported at max 2400 px long edge, sRGB, ≤ 500 KB.
- Every image has meaningful `alt` text (what is in it), or empty `alt=""` if purely decorative.
- Layout: masonry-style columns on desktop (CSS `columns`), 1–2 columns on mobile; accessible lightbox (focus trap, Esc to close, arrow keys).
- Project screenshots framed in a neutral device-less card (no fake laptop mock-ups).

## 8. Iconography
Default: **no icon library.** Use ~6 hand-picked inline SVGs (GitHub, LinkedIn, Mail, Arrow, External, Close) stored in `components/icons/`. If more are needed, `lucide-react` (tree-shakeable) is the fallback; we would justify it first.

## 9. Component inventory (build order for Phase 2–3)
1. `Container`, `Section`, `SectionLabel`
2. `Button` (primary lime, secondary outline, ghost/link)
3. `SiteHeader` with responsive `MobileMenu` (disclosure pattern, focus management)
4. `SiteFooter`
5. `Hero`
6. `ProjectCard` + `ProjectCaseStudyLayout`
7. `SkillGroup` (evidence-based: Used in projects / Trained in / Learning now)
8. `Timeline` (education, teaching, training)
9. `GalleryGrid` + `Lightbox`
10. `ContactForm` (fields, inline errors, live-region status)
11. `Tag`, `ExternalLink`, `SkipLink`

## 10. Accessibility checklist (applies to every component)
- Semantic landmarks: `header`, `nav`, `main`, `footer`; one `h1` per page.
- Visible focus: 2 px `accent` outline with 2 px offset.
- Touch targets ≥ 24×24 CSS px (WCAG 2.2 SC 2.5.8), aim for 44×44.
- Forms: visible labels, `aria-describedby` for errors, status announced via `aria-live="polite"`.
- Do not hide focus under sticky header (WCAG 2.2 SC 2.4.11 Focus Not Obscured) — use `scroll-padding-top`.

## Sources
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Tailwind CSS v4 with Next.js: https://tailwindcss.com/docs/installation/framework-guides/nextjs
- Next.js 16 upgrade notes (React 19.2, View Transitions): https://nextjs.org/docs/app/guides/upgrading/version-16
- Design references (studied, not copied): https://apple.com · https://linear.app · https://vercel.com · https://stripe.com · https://raycast.com
