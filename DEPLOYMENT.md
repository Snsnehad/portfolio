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
4. **Environment variables:** none needed. `SITE_URL=https://www.snsmile.in` is committed in `.env.production`
   (build-time only: canonical URLs, social-preview tags, `sitemap.xml`; never sent to the browser).
   To override it, set `SITE_URL` in Vercel → Settings → Environment Variables.
5. **Deploy.** Every push to `main` redeploys; pull requests get preview URLs.

`vercel.json` already rewrites unknown paths to `index.html`, so deep links like `/projects/medisuperbot` work.
Each route also has its own pre-built HTML file (with its own title and social tags), which Vercel serves first.

## 4. Custom domain: snsmile.in (GoDaddy)

The domain stays registered at GoDaddy and keeps GoDaddy's nameservers (`ns33/ns34.domaincontrol.com`).
Only the DNS records change.

**Vercel setup (done 2026-11-29):** `www.snsmile.in` is the primary (Production) domain; `snsmile.in` 308-redirects
to it. `SITE_URL=https://www.snsmile.in` in `.env.production` matches.

**In GoDaddy** (My Products → snsmile.in → DNS → Manage DNS). State on 2026-11-29:

| Type | Name | Current value | Change to |
|---|---|---|---|
| CNAME | `www` | `snsmile.in` | `5fc416cacd53b715.vercel-dns-017.com` (value from Vercel for this project) |
| A | `@` | `15.197.148.33` (GoDaddy parking) | the A value shown under **snsmile.in** in Vercel → Domains |
| A | `@` | `3.33.130.190` (GoDaddy parking) | **delete** |

(Expand the `snsmile.in` row in Vercel → Domains to see its A record value. Vercel may give a project-specific IP
rather than the older `76.76.21.21`; use whatever it shows.)

Also:
- If **Forwarding** is on for the domain (Domain settings → Forwarding), remove it; it overrides the records.
- Don't touch MX/TXT records if you use the domain for email.
- Leave TTL at the default (1 hour). Changes usually show within minutes.

**Then:** Vercel's Domains page turns green and issues HTTPS automatically. Redeploy once (Deployments → ⋯ → Redeploy)
so the build picks up the domain. Check with:

```powershell
Resolve-DnsName snsmile.in -Server 8.8.8.8
Resolve-DnsName www.snsmile.in -Server 8.8.8.8
```

`www.snsmile.in` should be a CNAME to `…vercel-dns-017.com`, and `snsmile.in` should return only Vercel's IP.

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
