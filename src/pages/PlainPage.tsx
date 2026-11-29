import { Link } from 'react-router';
import { profile, projects, roles } from '../content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './plain.css';

/**
 * Plain view: every fact on the site as simple, semantic text. No animation, no character,
 * no orbit. For screen readers, keyboard users, crawlers, printing, and anyone in a hurry.
 */
export default function PlainPage() {
  useDocumentMeta('Plain view', `${profile.name}: experience, projects, skills and education as plain text.`);
  const e = profile.education;
  return (
    <div className="plain">
      <nav className="plain-top" aria-label="Site">
        <Link to="/">← Back to the universe</Link>
        <a href={profile.resumePdf} download>Download resume (PDF)</a>
      </nav>

      <main>
        <header>
          <h1>{profile.name}</h1>
          <p className="plain-lede">{profile.headline} · {profile.location}</p>
          {profile.summary.map((t) => <p key={t}>{t}</p>)}
        </header>

        <section aria-labelledby="pl-exp">
          <h2 id="pl-exp">Experience</h2>
          {roles.map((r) => (
            <article key={r.id}>
              <h3>{r.title}, {r.org}</h3>
              <p className="plain-meta">{r.period} · {r.location}</p>
              <ul>{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </article>
          ))}
        </section>

        <section aria-labelledby="pl-proj">
          <h2 id="pl-proj">Projects</h2>
          {projects.map((p) => (
            <article key={p.id}>
              <h3>{p.title}: {p.sub}</h3>
              <p>{p.problem}</p>
              <ul>{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
              <p className="plain-meta">Flow: {p.flow.map((f) => f.label).join(' → ')}</p>
              <p className="plain-meta">
                {p.links.map((l, i) => (
                  <span key={l.label}>
                    {i > 0 && ' · '}
                    {l.url ? <a href={l.url}>{l.label}</a> : <>{l.label}: link to come</>}
                  </span>
                ))}
              </p>
            </article>
          ))}
        </section>

        <section aria-labelledby="pl-skills">
          <h2 id="pl-skills">Technical skills</h2>
          <dl>
            {profile.skillGroups.map((g) => (
              <div key={g.label}>
                <dt>{g.label}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="pl-edu">
          <h2 id="pl-edu">Education</h2>
          <p>{e.degree}, {e.school}, {e.place} ({e.period}){e.cgpa ? `, CGPA ${e.cgpa}` : ''}</p>
        </section>

        <section aria-labelledby="pl-contact">
          <h2 id="pl-contact">Contact</h2>
          <ul>
            <li>Email: {profile.email ? <a href={`mailto:${profile.email}`}>{profile.email}</a> : 'to come'}</li>
            <li>GitHub: {profile.github ? <a href={profile.github}>{profile.github}</a> : 'to come'}</li>
            <li>LinkedIn: {profile.linkedin ? <a href={profile.linkedin}>{profile.linkedin}</a> : 'to come'}</li>
            <li>Resume: <a href={profile.resumePdf} download>Sneha_Dwivedi_Resume.pdf</a></li>
          </ul>
        </section>
      </main>
    </div>
  );
}
