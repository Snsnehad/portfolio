import { profile, projects, roles, skills } from '../src/content/index.ts';

/**
 * Static, semantic HTML for each route, written into <div id="root"> at build time.
 * Crawlers and link previewers read real text without running JavaScript; in the browser
 * React replaces it on mount. Every sentence comes from src/content, so it always matches
 * what the app shows.
 */

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const list = (items: string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
const link = (href: string, text: string) => `<a href="${esc(href)}">${esc(text)}</a>`;

const nav = () => `<nav aria-label="Sections"><ul>
  <li>${link('/', 'Home')}</li><li>${link('/about', 'About')}</li><li>${link('/experience', 'Experience')}</li>
  ${projects.map((p) => `<li>${link(`/projects/${p.id}`, p.title)}</li>`).join('')}
  <li>${link('/skills', 'Skills')}</li><li>${link('/contact', 'Contact')}</li><li>${link('/plain', 'Plain view')}</li>
</ul></nav>`;

const contact = () => `<ul>
  ${profile.email ? `<li>Email: ${link(`mailto:${profile.email}`, profile.email)}</li>` : ''}
  ${profile.github ? `<li>GitHub: ${link(profile.github, profile.github.replace(/^https?:\/\//, ''))}</li>` : ''}
  ${profile.linkedin ? `<li>LinkedIn: ${link(profile.linkedin, profile.linkedin.replace(/^https?:\/\//, ''))}</li>` : ''}
  <li>Resume: ${link(profile.resumePdf, 'Sneha_Dwivedi_Resume.pdf')}</li>
</ul>`;

const header = () => `<header><p>${esc(profile.availability)} · ${esc(profile.location)}</p>
  <h1>${esc(profile.name)}</h1><p>${esc(profile.headline)}</p></header>`;

function projectHtml(id: string, level: 'h1' | 'h3' = 'h3') {
  const p = projects.find((x) => x.id === id)!;
  const links = p.links.filter((l) => l.url).map((l) => link(l.url!, l.label)).join(' · ');
  return `<article>
    <${level}>${esc(p.title)}: ${esc(p.sub)}</${level}>
    <p>${esc(p.problem)}</p>
    <p>Stack: ${esc(p.meta.replace(/ · /g, ', '))}.</p>
    <h4>Architecture</h4><ol>${p.flow.map((f) => `<li><strong>${esc(f.label)}</strong>: ${esc(f.note)}</li>`).join('')}</ol>
    <h4>What she built</h4>${list(p.built)}
    ${links ? `<p>${links}</p>` : ''}
  </article>`;
}

const experienceHtml = () => roles.map((r) => `<article>
  <h3>${esc(r.title)}, ${esc(r.org)}</h3><p>${esc(r.period)} · ${esc(r.location)}</p>${list(r.bullets)}
</article>`).join('');

const skillsHtml = () => `<dl>${profile.skillGroups.map((g) => `<dt>${esc(g.label)}</dt><dd>${esc(g.items.join(', '))}</dd>`).join('')}</dl>`;

export function prerender(path: string): string {
  let body: string;
  if (path === '/') {
    body = `${header()}${profile.summary.map((s) => `<p>${esc(s)}</p>`).join('')}
      <section><h2>Projects</h2>${projects.map((p) => `<p>${link(`/projects/${p.id}`, p.title)}: ${esc(p.sub)}. ${esc(p.problem)}</p>`).join('')}</section>
      <section><h2>Skills</h2><p>${esc(skills.map((s) => s.title).join(', '))}.</p></section>
      <section><h2>Hire Sneha</h2><p>${esc(profile.availability)}.</p>${contact()}</section>`;
  } else if (path === '/about') {
    const e = profile.education;
    body = `${header()}${profile.summary.map((s) => `<p>${esc(s)}</p>`).join('')}
      <section><h2>Education</h2><p>${esc(e.degree)}, ${esc(e.school)}, ${esc(e.place)} (${esc(e.period)})</p></section>
      <section><h2>Availability</h2><p>${esc(profile.availability)}. ${link('/contact', 'Get in touch')}.</p></section>`;
  } else if (path === '/experience') {
    body = `<h1>Experience · ${esc(profile.name)}</h1><p>From backend APIs and real-time features to AI search infrastructure.</p>${experienceHtml()}`;
  } else if (path.startsWith('/projects/')) {
    body = projectHtml(path.split('/')[2], 'h1');
  } else if (path === '/skills') {
    body = `<h1>Skills · ${esc(profile.name)}</h1>
      ${skills.map((s) => `<section><h2>${esc(s.title)}</h2><p>${esc(s.body)}</p></section>`).join('')}
      <h2>Full index</h2>${skillsHtml()}`;
  } else if (path === '/contact') {
    body = `<h1>Hire ${esc(profile.name)}</h1>
      <p>${esc(profile.availability)}: APIs and backend services, RAG and semantic search, MCP servers. Based in ${esc(profile.location)}.</p>${contact()}`;
  } else {
    body = `${header()}<h2>Experience</h2>${experienceHtml()}<h2>Projects</h2>${projects.map((p) => projectHtml(p.id)).join('')}
      <h2>Technical skills</h2>${skillsHtml()}<h2>Contact</h2>${contact()}`;
  }
  return `<div class="prerender">${nav()}<main>${body}</main></div>`;
}
