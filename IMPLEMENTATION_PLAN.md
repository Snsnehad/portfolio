# Implementation Plan: Latent Space Portfolio

Owner: Sneha Dwivedi · Approved direction: 2026-11-28
Design canvas (approved): https://claude.ai/artifact/Y8Yh48ouNHLR6yDqVixttV

Status legend: `[x]` done · `[~]` in progress · `[ ]` pending · `[!]` blocked

Every task ends with: test it → check console → update this file → update `PROJECT_CONTEXT.md`.

---

## Phase 1: Research and planning

- [x] 1.0 Analyse resume, propose concept, layout, character, interactions, architecture (approved in chat)
- [x] 1.0b Design canvas: desktop (interactive), Nyra stand-in, mobile home, mobile sheet, identity
- [x] 1.1 Create `D:\MyPortfolio`, git init, write this plan, `PROJECT_CONTEXT.md`, `CHARACTER_BRIEF.md`
- [x] 1.2 Typed content files in `src/content/` from the resume (single source of truth)
- [x] 1.3 Resume PDF copied to `public/resume/Sneha_Dwivedi_Resume.pdf`

## Phase 2: Visual prototype (ends in a review stop)

- [x] 2.0 Install Node.js LTS (v26.13.1 via winget, 2026-11-28)
- [x] 2.1 Scaffold Vite 8 + React 18 + TypeScript 7 + Tailwind v4; design tokens; self-hosted fonts (@fontsource)
- [x] 2.2 Starfield (one static canvas, redrawn on resize, + 16 CSS twinkles) and dot grid
- [x] 2.3 Nyra stand-in as a React SVG component with CSS layer animations (float, breathe, blink, hair sway, tip glow, HUD ring)
- [x] 2.4 Orbit system: three tilted rings, CSS-only rotation with counter-rotation, pause on hover/focus
- [x] 2.5 Panel host + skill panel (neighbours, connected projects), driven by `src/content`
- [x] 2.6 MediSuperBot project panel with animated architecture flow
- [x] 2.7 **Checkpoint** reviewed 2026-11-28. Feedback: "very basic"; wants separate routes; character feels most basic → Phase 2b

## Phase 2b: Routes + character v2 (from review)

- [x] 2b.1 React Router v7 (v8 needs React 19); pages lazy-loaded; View Transitions zoom between pages; `vercel.json` rewrite
- [x] 2b.2 Home panels become previews with an "Enter" link into the matching page; mobile dock links to pages
- [x] 2b.3 `/projects/:id`: hero, clickable pipeline explorer (auto-plays until clicked), what she built, skills, prev/next
- [x] 2b.4 `/experience`: horizontal journey (wheel scrolls it), current role tracked, skills lit per role; vertical on phones
- [x] 2b.5 `/skills`: constellation map with neighbour edges, layer filter, detail panel, full resume index
- [x] 2b.6 `/about` (big Nyra, coordinates, education) and `/contact` (beacon, channels, resume)
- [x] 2b.7 Nyra companion in every page header (face crop + her line), per-page titles/descriptions
- [x] 2b.8 Nyra v2: layered hair + shine band + strand texture, anime eye construction, hands holding the sphere, sphere light, data pulses in coat, motes, reaction flare on select
- [x] 2b.9 **Review**: approved 2026-11-29 ("Looks good, continue")

## Phase 3: Complete implementation

- [x] 3.1 All 14 skill panels (built with 2.5: one generic panel driven by content)
- [x] 3.2 Stations: About (Nyra), Experience trail, Projects, Education, Resume, GitHub, LinkedIn, Contact
- [x] 3.3 Experience panel (4 roles, newest first, full bullets)
- [x] 3.4 All three project panels with architecture flows
- [x] 3.5 Query bar with real BM25 (+ prefix match) over the content files; Enter opens the top hit
- [x] 3.6 Nyra reactions: gaze follows pointer, speech line per selection/query/page, sphere flare on select
- [x] 3.7 Mobile composition (bust + half orbit, skill strip, project row, bottom dock, draggable bottom sheet)
- [x] 3.8 `/plain` Plain view (semantic text of everything, print-friendly), linked from home, every page footer and mobile header; mobile sheet focus trap + scroll lock + focus restore; Esc; logical Tab order on home
- [x] 3.9 SEO: build plugin writes per-route static HTML (own title/description/OG/Twitter tags), canonical (only with SITE_URL), JSON-LD Person, sitemap.xml, robots.txt; `public/og.png` 1200×630 via `npm run og`
- [ ] 3.10 Swap in final character art (when available)
- [x] 3.11 Removed Motion (CSS animations instead): main JS 129 → 81 KB gzipped; latin-only fonts: CSS 14.5 → 6.8 KB gzipped; LCP fonts preloaded

## Phase 4: Quality assurance

- [x] 4.1 Every route renders; home → Enter → page → Back; deep links; project pipeline autoplay + click
- [x] 4.2 Keyboard: Tab order, focus rings, orbit pauses on focus, Esc closes, sheet traps focus. axe-core: 0 violations on all 7 routes + mobile sheet
- [~] 4.3 Resume download link verified in markup; external links pending real URLs
- [~] 4.4 Responsive checked at 375×812, 768×1024 (mobile layout), 1280×720 and 1440×900; no horizontal overflow. 1920 and real devices not yet checked
- [~] 4.5 Reduced-motion CSS in place for all animations; not yet checked with the OS setting on
- [x] 4.6 Lighthouse (production build, Edge): home 97/100/100/100 mobile, 100/95–100/100/100 desktop; project 97/100/100/100; skills 95/100/100/100; experience 97/100/100/100; about 100/100/100/100 desktop
- [~] 4.7 Console clean in Edge/Chromium; Firefox and Safari not tested (not installed)

## Phase 5: Production deployment

- [x] 5.1 Production build passes, bundle reviewed (pages are 1–2 KB lazy chunks)
- [x] 5.0 `DEPLOYMENT.md`: GitHub → Vercel steps, `SITE_URL`, custom domain DNS, verification checklist, rollback
- [x] 5.2 GitHub repo Snsnehad/portfolio (public) → Vercel import: live at https://portfolio-eight-sigma-bjky18n6cv.vercel.app (2026-11-29)
- [x] 5.3 Custom domain live 2026-11-29: GoDaddy A @ → 216.198.79.1, CNAME www → 5fc416cacd53b715.vercel-dns-017.com.
      HTTPS certs issued for www (04:56 UTC) and apex (~05:58 UTC). www serves all routes 200 with www canonicals.
      Apex served 200 instead of Vercel's configured 308 at first check → host redirect to add in vercel.json
- [~] 5.4 Live check on the vercel.app URL, 2026-11-29: all 9 routes 200 with their own titles; deep link + refresh OK;
      resume PDF, og.png, sitemap (snsmile.in URLs), robots, favicon served; Brotli on; HSTS on; desktop + phone render,
      0 console errors. Found: hashed /assets served with max-age=0 → long-cache header added in vercel.json.
      Unknown paths return 200 + in-app 404 page (soft 404; acceptable for an SPA).
      Still to do once snsmile.in resolves: repeat on the domain, LinkedIn Post Inspector, live Lighthouse, Search Console
