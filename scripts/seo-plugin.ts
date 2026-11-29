import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import { profile, projects, roles, skills } from '../src/content/index.ts';

/**
 * Build-time SEO:
 *  - social (Open Graph / Twitter) tags, canonical URL and JSON-LD Person in index.html
 *  - one static HTML copy per route with its own <title>/description, so link previews
 *    and non-JS crawlers see the right page (Vercel serves these before the SPA rewrite)
 *  - sitemap.xml and robots.txt
 *
 * The public URL comes from SITE_URL, else Vercel's production URL. Without either,
 * tags use relative URLs and no sitemap is written.
 */

interface RouteMeta { path: string; title: string; description: string }

const SUFFIX = `${profile.name} · Backend Engineer, AI & Backend Systems`;

export function routes(): RouteMeta[] {
  return [
    { path: '/', title: SUFFIX, description: `${profile.name} is a backend engineer in Noida building APIs and AI search systems with Python, FastAPI, Node.js, Qdrant, RAG and MCP.` },
    { path: '/about', title: `About · ${profile.name}`, description: profile.summary[0] },
    { path: '/experience', title: `Experience · ${profile.name}`, description: `${roles.length} roles from 2024 to now: ${roles.map((r) => r.org).join(', ')}.` },
    ...projects.map((p) => ({ path: `/projects/${p.id}`, title: `${p.title} · ${profile.name}`, description: `${p.title}: ${p.sub}. ${p.problem}` })),
    { path: '/skills', title: `Skills map · ${profile.name}`, description: `Skills as a map: ${skills.slice(0, 8).map((s) => s.title).join(', ')} and more.` },
    { path: '/contact', title: `Contact · ${profile.name}`, description: `Contact ${profile.name}: email, GitHub, LinkedIn and resume.` },
    { path: '/plain', title: `Plain view · ${profile.name}`, description: `${profile.name}: experience, projects, skills and education as plain text.` },
  ];
}

export function siteUrl(env: Record<string, string | undefined>): string {
  const raw = env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
  return raw.replace(/\/+$/, '');
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function personJsonLd(url: string) {
  const sameAs = [profile.github, profile.linkedin].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: 'Backend Engineer',
    description: profile.summary[0],
    address: { '@type': 'PostalAddress', addressLocality: 'Noida', addressCountry: 'IN' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: profile.education.school },
    knowsAbout: skills.map((s) => s.title),
    ...(url ? { url } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

function headTags(meta: RouteMeta, url: string): string {
  const abs = (p: string) => (url ? `${url}${p}` : p);
  return [
    // A canonical must be absolute; without a known site URL, leave it out.
    ...(url ? [`<link rel="canonical" href="${esc(abs(meta.path))}" />`] : []),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(profile.name)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(abs(meta.path))}" />`,
    `<meta property="og:image" content="${esc(abs('/og.png'))}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${profile.name}: Nyra holding a glowing sphere, with skills in orbit`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${esc(abs('/og.png'))}" />`,
  ].join('\n    ');
}

function applyMeta(html: string, meta: RouteMeta, url: string): string {
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(meta.description)}" />`)
    .replace('<!--seo-->', headTags(meta, url));
}

export function seoPlugin(env: Record<string, string | undefined>): Plugin {
  const url = siteUrl(env);
  let outDir = 'dist';
  return {
    name: 'portfolio-seo',
    configResolved(c) {
      outDir = c.build.outDir;
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const withJson = html.replace(
          '<!--jsonld-->',
          `<script type="application/ld+json">${JSON.stringify(personJsonLd(url))}</script>`,
        );
        // Preload the fonts the first screen paints with (headline serif + body sans), latin subset.
        const fonts = Object.keys(ctx.bundle ?? {}).filter((f) =>
          /(instrument-serif-latin-400-(normal|italic)|hanken-grotesk-latin-400-normal)-[\w-]+\.woff2$/.test(f),
        );
        const preloads = fonts.map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin />`).join('\n    ');
        return applyMeta(withJson, routes()[0], url).replace('</title>', `</title>\n    ${preloads}`);
      },
    },
    closeBundle() {
      const indexPath = join(outDir, 'index.html');
      let base: string;
      try { base = readFileSync(indexPath, 'utf8'); } catch { return; } // dev server: nothing to do
      const home = routes()[0];
      for (const r of routes().slice(1)) {
        // The built index.html already carries home's tags; swap them for this route's.
        let html = base
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(r.title)}</title>`)
          .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(r.description)}" />`);
        for (const [a, b] of [[home.title, r.title], [home.description, r.description]] as const) {
          html = html.split(`content="${esc(a)}"`).join(`content="${esc(b)}"`);
        }
        const abs = (p: string) => (url ? `${url}${p}` : p);
        html = html.split(`href="${esc(abs('/'))}"`).join(`href="${esc(abs(r.path))}"`)
          .split(`content="${esc(abs('/'))}"`).join(`content="${esc(abs(r.path))}"`);
        const dir = join(outDir, ...r.path.split('/').filter(Boolean));
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, 'index.html'), html);
      }
      const robots = ['User-agent: *', 'Allow: /'];
      if (url) {
        robots.push(`Sitemap: ${url}/sitemap.xml`);
        const today = new Date().toISOString().slice(0, 10);
        const urls = routes().map((r) => `  <url><loc>${url}${r.path}</loc><lastmod>${today}</lastmod></url>`).join('\n');
        writeFileSync(join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
      }
      writeFileSync(join(outDir, 'robots.txt'), robots.join('\n') + '\n');
    },
  };
}
