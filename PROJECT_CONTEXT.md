# Project Context: Latent Space Portfolio

> Read this first when resuming. It records where the work stands and what to do next.

## Overview

A one-page, interactive developer portfolio for **Sneha Dwivedi**, Backend Engineer (AI & Backend Systems), Noida.
Concept, **"Latent Space"**: the site is a vector space. An original anime-style **avatar of Sneha** (renamed from "Nyra" on 2026-11-29; it speaks as Sneha, in first person) sits at the
centre holding a glowing sphere; Sneha's real skills orbit it on three tilted rings. Clicking a skill opens a panel
and lights its "nearest neighbours" (related skills and projects), the way a vector search returns results.

- Approved design canvas: https://claude.ai/artifact/Y8Yh48ouNHLR6yDqVixttV
- Source of truth for facts: `public/resume/Sneha_Dwivedi_Resume.pdf` → transcribed into `src/content/`.
  **Never add a fact that is not in the resume or confirmed by Sneha.**

## Design decisions

| Decision | Why |
|---|---|
| Rings follow architecture: inner = Retrieval core (Qdrant, Hybrid search, RAG·LLMs, MCP), middle = Service layer (FastAPI, Node·TS, PostgreSQL, MongoDB, Socket.IO, JWT·RBAC), outer = Infrastructure (AWS, Docker·Terraform, Cloudflare, React) | Distance from centre = closeness to her current focus |
| **Multi-page (changed 2026-11-28)**: `/` universe, `/about`, `/experience`, `/projects/:id`, `/skills`, `/contact`. Supersedes the brief's "one page" rule at Sneha's request | Side panels were too small for the content to impress; each object now leads into its own full page |
| Home panels are previews with an "Enter" link; Back returns to the universe with the same item open (hash kept) | Keeps the universe as the hub |
| the avatar rides along in each page header (face crop + her line) | Companion without covering content |
| Only skills orbit; sections are fixed "stations" | Moving click targets are hard to use |
| Redis, Next.js, ShadCN, Insomnia etc. appear only in the full skills index | Resume lists them without usage context |
| Colour meanings: Void `#05060F`, Deep navy `#0A1030`, Indigo violet `#6B4CFF` = structure, Electric blue `#3DD9FF` = data, Sakura pink `#FF6FAE` = the avatar + current selection only | Coherent art direction, pink stays special |
| Type: Instrument Serif (names/titles), Hanken Grotesk (body), IBM Plex Mono (labels, the avatar's voice) | Elegant + technical, avoids generic Inter look |
| Panels are outlined projections with corner brackets, not glass cards | Brief: avoid glassmorphism / rounded cards |
| Orbits are CSS-only (ring rotates, each orb counter-rotates, plane squashed with scaleY(.42) and orbs un-squashed) | No JS animation loop; cheap on average laptops |
| No Zustand; panel state = `useReducer` + context, synced to URL hash | Only one piece of shared state |
| Search bar = real BM25 over `src/content` | Echoes her hybrid-search work; honest label on the UI |
| Phone number not shown publicly | Privacy (pending Sneha's confirmation) |
| Yenta role described only in resume wording | Employer confidentiality |
| Character: SVG stand-in now, final illustrated art later per `CHARACTER_BRIEF.md` | Real anime illustration can't be produced in code |

## Technology stack

React 18 · TypeScript 7 · Vite 8 · Tailwind CSS v4 · React Router 7 · lucide-react (UI icons) ·
self-hosted fonts via @fontsource (latin subset) · Vercel hosting. No React Query, no Zustand, no animation library
(all motion is CSS). Dev-only: axe-core (accessibility audits), @types/node.

Environment: `SITE_URL` (build-time only). Set to `https://www.snsmile.in` in committed `.env.production`;
a Vercel env var overrides it; with neither, falls back to Vercel's production URL.

Domain: **snsmile.in**, registered at GoDaddy (nameservers stay GoDaddy). Canonical = **www.snsmile.in** (Vercel's
choice, kept); `snsmile.in` 308-redirects to www. www needs CNAME `5fc416cacd53b715.vercel-dns-017.com`.
On 2026-11-29 DNS still pointed at GoDaddy parking (A 15.197.148.33 + 3.33.130.190; www CNAME snsmile.in).
DNS changes needed are in DEPLOYMENT.md §4.

## Folder structure (target)

```
D:\MyPortfolio
├─ IMPLEMENTATION_PLAN.md · PROJECT_CONTEXT.md · CHARACTER_BRIEF.md
├─ public/resume/Sneha_Dwivedi_Resume.pdf · og.png · favicon.svg · robots.txt · sitemap.xml
├─ vercel.json (SPA rewrite)
└─ src/
   ├─ pages/      HomePage · AboutPage · ExperiencePage · ProjectPage · SkillsPage · ContactPage · NotFoundPage
   ├─ layout/     SceneLayout (+ scene.css)
   ├─ content/    types.ts · profile.ts · experience.ts · skills.ts · projects.ts · stations.ts · index.ts
   ├─ features/
   │  ├─ universe/   Universe · OrbitRing · SkillOrb · Station · Starfield
   │  ├─ character/  the avatar · useGaze · useBlink
   │  ├─ panels/     PanelHost · SkillPanel · ProjectPanel · ExperiencePanel · AboutPanel · EducationPanel · ContactPanel
   │  ├─ projects/   ArchitectureFlow
   │  └─ query/      QueryBar · bm25.ts
   ├─ state/ui.tsx
   ├─ hooks/  usePrefersReducedMotion · useMediaQuery
   └─ styles/tokens.css
```

## Completed tasks

- 1.0 Profile analysis, concept and plan, approved 2026-11-28
- 1.0b Design canvas built and approved
- 1.1 Folder, git repo, planning docs
- 1.2 `src/content/*.ts` transcribed from the resume
- 1.3 Resume PDF placed in `public/resume/`
- 2.0–2.6 Node installed; app scaffolded and the full prototype built (see plan for detail)
- 3.1–3.5, 3.7 done alongside the prototype because the generic panel made them cheap

## How to run

```powershell
cd D:\MyPortfolio
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/ (per-route HTML, sitemap if SITE_URL)
npm run preview    # serve dist/ at http://localhost:4173
npm run og         # regenerate public/og.png (needs dev server running + Edge)
```

Deploying: see `DEPLOYMENT.md`.

## Pending tasks

See `IMPLEMENTATION_PLAN.md`: 2.7 review, 3.6 (react animation), 3.8 (Plain view, sheet focus trap), 3.9 SEO, 3.10 final art, Phase 4–5.

## Missing information (asked, not yet answered)

1. ~~Links and email~~: done 2026-11-29, extracted from the resume PDF's hyperlinks (email, LinkedIn, GitHub,
   MediSuperBot live + repos, ledgerface.com, Mern-ChatWeb live + repo). All return 200 except
   mern-chatweb.onrender.com (no response in 150s: Render free tier asleep or suspended). Sneha to check it.
2. Resume PDF still shows the phone number; site itself does not.
3. (reserved)
4. MediSuperBot internals: LLM, embedding model, vector store, frontend
5. Messaging app stack: server, database, frontend
6. LedgerFace: Sneha's specific parts; can the other two Siara projects be named?
7. Real usage of Redis / Next.js (else index only)
8. Show CGPA (7.33)? Currently hidden.
9. Domain name, or start on `*.vercel.app`
10. Character art route: commission / own art / keep stand-in

All of these are marked in content as `PENDING` (`null` URL or `[needed]`); the UI renders them as visible placeholders.

## Known issues

- Desktop: ring-name labels (bottom-left of the rings) are sometimes crossed by passing orbs. Cosmetic.
- Desktop composition is a fixed 1440×900 stage scaled to fit the window; on very wide or short screens the edges are empty sky.
- JS bundle is 112 KB gzipped, mostly Motion. Phase 4 should check whether CSS transitions can replace it.
- Mobile bottom sheet has `aria-modal` but no focus trap yet (3.8).
- Shells opened before the Node install may not have `node` on PATH; open a new terminal.

- the avatar v2 is still a hand-drawn SVG stand-in. Real illustrated art (CHARACTER_BRIEF.md) remains the biggest visual upgrade available.
- Desktop home: orbiting skills occasionally overlap each other for a moment, which Lighthouse can catch as a small-target warning (accessibility 95 on some runs, 100 on others). Inherent to moving orbits.
- Per-route meta for client-side navigation is set in JS; crawlers and link previews get the static per-route HTML.
- Not yet tested: Firefox, Safari, real phones, OS-level reduced motion, 1920 width.
- Old resolved notes: Motion removed (bundle now 81 KB gzipped main JS); mobile sheet focus trap done.

## SEO (2026-11-29)

Sneha is open to freelance work (confirmed). Page titles/descriptions live in `src/content/seo.ts` (single source for
static HTML and in-app titles). Build prerenders each page's text into #root (`scripts/prerender.ts`), emits JSON-LD
Person + ProfessionalService + WebSite + SoftwareSourceCode. Sneha's manual steps (Search Console, profile links) are in `SEO.md`.
MediSuperBot's stack (Groq GPT-OSS 120B since 2026-11-29, previously Llama 3.3 70B which Groq retired for free keys on
2026-08-16; Gemini embeddings, Pinecone, PyPDF, 500/100 chunks) comes from the
medisuperbot_backend source; Sneha approved showing it.

## Live

- Vercel: https://portfolio-eight-sigma-bjky18n6cv.vercel.app (auto-deploys on push to `main` of Snsnehad/portfolio)
- Domain: https://www.snsmile.in (apex redirects), added in Vercel; pending GoDaddy DNS change (DEPLOYMENT.md §4)

## Current status

Phase 3 (except 3.10 final art) and most of Phase 4 complete. Lighthouse 95+ in every category on all tested routes,
axe-core 0 violations, build passes. `DEPLOYMENT.md` written. Nothing committed or deployed yet.

## Next task to execute

Deployed to Vercel and verified on the vercel.app URL (see plan 5.4).

1. Sneha changes GoDaddy DNS for snsmile.in and adds the domain in Vercel → re-check DNS → repeat the live checklist on https://snsmile.in.
2. Remaining QA: Firefox/Safari, real phone, reduced-motion with OS setting, 1920.
3. Optional: final illustrated the avatar art; resume PDF without phone number; check mern-chatweb.onrender.com.

## Design update (2026-11-29)

- **Palette: Ink & Saffron** (Sneha's choice, replacing navy/violet/cyan which read as "AI-generated"):
  background `#0F0E0C`, surface `#1A1815`, text `#EEE7DB`, muted `#9A9183`, one accent saffron `#E8A33D`.
  No glows or gradients. The avatar keeps her own colours. Token names in `@theme` are unchanged
  (`--color-data` is now saffron, `--color-violet` the muted grey).
- **Home**: calm hero + top bar; panel only on selection; 4 labelled core skills; full-site BM25 search with results.
- **Avatar renamed from "Nyra" to Sneha** (speaks in first person).
- **Experience**: vertical list, newest first, 2 highlights per role + "More", 4 quiet tags (NN/g-based).
- **Skills**: evidence graph. Lines join each skill to the jobs/projects where it was used (`usedIn` + project skills).
- **Copy**: summary rewritten around evidence; first-person voice; American spelling; Yenta covers APIs + AI;
  JWT/RBAC used in every job (Sneha confirmed).

## Design update (2026-12-03): Midnight Teal & Coral bento

Sneha picked direction 4 of the round-2 design canvas.
- Palette: midnight #0A1F22, tile #10302F / #143B39, foam #EAF2EE, sage #9DB8B1, coral #FF7A5C (hover #FFA48E), mint #BFE8DA. Token names in `@theme` kept (`--color-data` = coral, `--color-violet` = sage).
- Type: Bricolage Grotesque (variable; display weight ~780–800, tight tracking) + JetBrains Mono for labels. Instrument Serif, Hanken Grotesk and IBM Plex were removed.
- Home is now `src/features/home/BentoHome.tsx` + `bento.css`: one responsive bento page (pitch + search, avatar tile, speech tile, résumé numbers, services, live work). The orbit universe, starfield and detail panel were removed; search hits navigate to the page that holds them.
- The avatar is tinted to match (cyan → coral, violet glow → teal) and talks more: click her (or "Tell me more") for résumé facts in order; she also sits by the services and on Contact.
- Content: the Real-time Messaging project was removed (its Render site was down). Yenta links to www.yentaknows.com and partners.yentaknows.ai (the bare yentaknows.com does not resolve). Profile gained `services` and `proof` (résumé numbers only).
