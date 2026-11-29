import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import { profile, projects, routeMetas, skills, type RouteMeta } from '../src/content/index.ts';
import { prerender } from './prerender.ts';

/**
 * Build-time SEO. For every route in src/content/seo.ts it writes a static HTML file with:
 *  - its own <title>, description, canonical, Open Graph and Twitter tags
 *  - the page's text prerendered into #root (React replaces it on load)
 *  - JSON-LD (Person, ProfessionalService, WebSite)
 * plus sitemap.xml and robots.txt.
 *
 * The public URL comes from SITE_URL (see .env.production), else Vercel's production URL.
 * Without either, tags use relative URLs, no canonical and no sitemap.
 */

export function siteUrl(env: Record<string, string | undefined>): string {
  const raw = env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
  return raw.replace(/\/+$/, '');
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function jsonLd(url: string) {
  const id = (frag: string) => (url ? `${url}/#${frag}` : `#${frag}`);
  const sameAs = [profile.github, profile.linkedin].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': id('person'),
        name: profile.name,
        jobTitle: 'Freelance Backend Developer',
        description: routeMetas()[0].description,
        ...(url ? { url, image: `${url}/og.png` } : {}),
        ...(profile.email ? { email: `mailto:${profile.email}` } : {}),
        address: { '@type': 'PostalAddress', addressLocality: 'Noida', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: profile.education.school },
        knowsAbout: [...new Set([...skills.map((s) => s.title), ...profile.skillGroups.flatMap((g) => g.items)])],
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        '@type': 'ProfessionalService',
        '@id': id('service'),
        name: `${profile.name} · Freelance Backend & AI Development`,
        description: 'Freelance backend development: APIs and backend services, RAG and semantic search, MCP servers, with Python, FastAPI, Node.js, PostgreSQL and Qdrant.',
        provider: { '@id': id('person') },
        founder: { '@id': id('person') },
        ...(url ? { url: `${url}/contact`, image: `${url}/og.png` } : {}),
        address: { '@type': 'PostalAddress', addressLocality: 'Noida', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' },
        knowsAbout: ['Backend API development', 'FastAPI', 'Node.js', 'RAG', 'Semantic search', 'Hybrid search', 'MCP servers', 'PostgreSQL', 'Qdrant'],
      },
      {
        '@type': 'WebSite',
        '@id': id('website'),
        name: profile.name,
        ...(url ? { url } : {}),
        publisher: { '@id': id('person') },
        inLanguage: 'en',
      },
      ...projects.map((p) => ({
        '@type': 'SoftwareSourceCode',
        name: p.title,
        description: p.problem,
        author: { '@id': id('person') },
        ...(p.links.find((l) => l.label.startsWith('GitHub') && l.url) ? { codeRepository: p.links.find((l) => l.label.startsWith('GitHub') && l.url)!.url } : {}),
        ...(url ? { url: `${url}/projects/${p.id}` } : {}),
      })),
    ],
  };
}

function headTags(meta: RouteMeta, url: string): string {
  const abs = (p: string) => (url ? `${url}${p}` : p);
  return [
    ...(url ? [`<link rel="canonical" href="${esc(abs(meta.path))}" />`] : []),
    `<meta name="author" content="${esc(profile.name)}" />`,
    `<meta property="og:type" content="${meta.path === '/' ? 'profile' : 'website'}" />`,
    `<meta property="og:site_name" content="${esc(profile.name)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(abs(meta.path))}" />`,
    `<meta property="og:image" content="${esc(abs('/og.png'))}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${profile.name}, freelance backend developer: illustrated avatar holding a glowing sphere with skills in orbit`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${esc(abs('/og.png'))}" />`,
  ].join('\n    ');
}

function renderRoute(template: string, meta: RouteMeta, url: string): string {
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(meta.description)}" />`)
    .replace('<!--seo-->', headTags(meta, url))
    .replace('<div id="root"></div>', `<div id="root">${prerender(meta.path)}</div>`);
}

export function seoPlugin(env: Record<string, string | undefined>): Plugin {
  const url = siteUrl(env);
  let outDir = 'dist';
  let template = '';
  return {
    name: 'portfolio-seo',
    configResolved(c) {
      outDir = c.build.outDir;
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        // Preload the fonts the first screen paints with (headline serif + body sans), latin subset.
        const fonts = Object.keys(ctx.bundle ?? {}).filter((f) =>
          /(instrument-serif-latin-400-(normal|italic)|hanken-grotesk-latin-400-normal)-[\w-]+\.woff2$/.test(f),
        );
        const preloads = fonts.map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin />`).join('\n    ');
        const withHead = html
          .replace('<!--jsonld-->', `<script type="application/ld+json">${JSON.stringify(jsonLd(url))}</script>`)
          .replace('</title>', `</title>\n    ${preloads}`);
        if (ctx.bundle) template = withHead; // production build: keep for per-route pages
        // Dev server: tags only, no prerender (the app renders immediately anyway).
        return ctx.bundle ? renderRoute(withHead, routeMetas()[0], url) : withHead.replace('<!--seo-->', headTags(routeMetas()[0], url));
      },
    },
    closeBundle() {
      if (!template) return;
      for (const meta of routeMetas()) {
        const dir = join(outDir, ...meta.path.split('/').filter(Boolean));
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, 'index.html'), renderRoute(template, meta, url));
      }
      const robots = ['User-agent: *', 'Allow: /'];
      if (url) {
        robots.push(`Sitemap: ${url}/sitemap.xml`);
        const today = new Date().toISOString().slice(0, 10);
        const rows = routeMetas()
          .filter((m) => m.path !== '/plain')
          .map((m) => `  <url><loc>${url}${m.path}</loc><lastmod>${today}</lastmod><priority>${m.path === '/' ? '1.0' : m.path === '/contact' ? '0.9' : '0.7'}</priority></url>`)
          .join('\n');
        writeFileSync(join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>\n`);
      }
      writeFileSync(join(outDir, 'robots.txt'), robots.join('\n') + '\n');
    },
  };
}
