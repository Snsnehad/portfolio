# Deployment Guide

Target: **Vercel** (free Hobby plan). The site is a static Vite build; no server, no secrets.

## 1. Before you deploy

- [ ] Fill in the pending facts in `src/content/profile.ts` and `src/content/projects.ts`:
      `email`, `github`, `linkedin`, and each project's `links[].url`. Leave `null` for anything you don't want shown.
- [ ] `npm run build` passes locally.
- [ ] Optional: regenerate the social card after content changes: start `npm run dev`, then `npm run og`.

## 2. Put the code on GitHub (you do this)

1. Create an empty repository on GitHub, e.g. `portfolio` (public or private both work with Vercel).
2. In `D:\MyPortfolio`:

```powershell
git add -A
git commit -m "Latent Space portfolio"
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

## 3. Import into Vercel (you do this: it needs your sign-in)

1. Sign in at https://vercel.com with GitHub.
2. **Add New → Project → Import** the repository.
3. Vercel detects **Vite**. Keep the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. **Environment variables** (Settings → Environment Variables), optional:
   - `SITE_URL` = your final public URL, no trailing slash (e.g. `https://snehadwivedi.dev`).
   - If you skip it, the build uses Vercel's production URL (`VERCEL_PROJECT_PRODUCTION_URL`) automatically.
   - It's only used at build time for canonical URLs, social-preview tags and `sitemap.xml`. It is never sent to the browser.
5. **Deploy.** Every push to `main` redeploys; pull requests get preview URLs.

`vercel.json` already rewrites unknown paths to `index.html`, so deep links like `/projects/medisuperbot` work.
Each route also has its own pre-built HTML file (with its own title and social tags), which Vercel serves first.

## 4. Custom domain (optional)

1. Buy a domain from any registrar (e.g. Namecheap, Cloudflare Registrar, Porkbun). `.dev` and `.me` are common for portfolios.
2. Vercel → Project → **Settings → Domains → Add** your domain.
3. At your registrar, add the DNS records Vercel shows. Typically:
   - Apex (`example.com`): **A** record → `76.76.21.21`
   - `www`: **CNAME** → `cname.vercel-dns.com`
   (Always use the exact values Vercel displays; they can change.)
4. Wait for DNS to propagate (minutes to a few hours). Vercel issues HTTPS automatically.
5. Set `SITE_URL` to the new domain and **redeploy** so canonical URLs and the sitemap use it.

## 5. After deploying: verify (don't skip)

- [ ] Home loads; orbit spins; Nyra animates; no console errors.
- [ ] Open a deep link directly in a fresh tab: `/projects/medisuperbot`, `/experience`, `/skills#qdrant`.
- [ ] Refresh on a deep link (must not 404).
- [ ] Resume downloads from `/resume/Sneha_Dwivedi_Resume.pdf`.
- [ ] External links open the right profiles.
- [ ] Phone check on a real device: home, bottom sheet, dock, a project page.
- [ ] `https://<site>/sitemap.xml` and `/robots.txt` exist and show the right domain.
- [ ] Social preview: paste the URL into LinkedIn's Post Inspector (https://www.linkedin.com/post-inspector/) and check the card.
- [ ] Lighthouse on the live URL (Chrome DevTools → Lighthouse): aim for 95+ in all four categories.
- [ ] Optional: add the site in Google Search Console and submit the sitemap.

## 6. Rollback

Vercel → Project → **Deployments** → pick a previous deployment → **Promote to Production**.
