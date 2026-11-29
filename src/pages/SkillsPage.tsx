import { ArrowUpRight } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import {
  profile, projectById, projects, roleById, roles, skillById, skills,
  type ProjectId, type Ring, type RoleId, type SkillId,
} from '../content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SceneLayout } from '../layout/SceneLayout';

/**
 * Skills as an editorial index: three numbered sections, one row per skill with what I did
 * and where I used it. Strongest first, headline skills marked; no bars, stars or diagrams.
 * A filter by job or project fades the skills not used there.
 * (Based on recruiter/portfolio research: evidence on every skill, lead with your strongest.)
 */

type Place = `role:${RoleId}` | `project:${ProjectId}`;

const SECTIONS: { ring: Ring; title: string; order: SkillId[] }[] = [
  { ring: 'core', title: 'AI & search', order: ['hybrid', 'rag', 'qdrant', 'mcp'] },
  { ring: 'service', title: 'Backend & data', order: ['fastapi', 'postgres', 'auth', 'node', 'mongo', 'socket'] },
  { ring: 'infra', title: 'Cloud & frontend', order: ['aws', 'docker', 'react', 'cloudflare'] },
];
/** Headline skills: the ones to read first. */
const HEADLINE = new Set<SkillId>(['hybrid', 'rag', 'qdrant', 'fastapi', 'postgres']);

function placesOf(id: SkillId): Place[] {
  const out = new Set<Place>();
  for (const u of skillById[id].usedIn) out.add(u.ref.kind === 'role' ? `role:${u.ref.id}` : `project:${u.ref.id}`);
  for (const p of projects) if (p.skills.includes(id)) out.add(`project:${p.id}`);
  // Jobs first (newest first), then projects.
  const rank = (p: Place) => (p.startsWith('role:') ? roles.findIndex((r) => `role:${r.id}` === p) : 10 + projects.findIndex((x) => `project:${x.id}` === p));
  return [...out].sort((a, b) => rank(a) - rank(b));
}

const placeName = (p: Place) => (p.startsWith('role:') ? roleById[p.slice(5) as RoleId].org : projectById[p.slice(8) as ProjectId].title);

function parseFilter(hash: string): Place | null {
  const h = decodeURIComponent(hash.slice(1));
  if (h.startsWith('at-')) {
    const id = h.slice(3);
    if (id in roleById) return `role:${id as RoleId}`;
    if (id in projectById) return `project:${id as ProjectId}`;
  }
  return null;
}

export default function SkillsPage() {
  useDocumentMeta();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const filter = parseFilter(hash);
  const focusSkill = !filter && decodeURIComponent(hash.slice(1)) in skillById ? (hash.slice(1) as SkillId) : null;

  const places = useMemo(() => Object.fromEntries(skills.map((s) => [s.id, placesOf(s.id)])) as Record<SkillId, Place[]>, []);
  const matching = filter ? skills.filter((s) => places[s.id].includes(filter)).length : skills.length;

  // Deep links like /skills#qdrant (from the home panel and experience tags) scroll to that row.
  useEffect(() => {
    if (focusSkill) document.getElementById(`skill-${focusSkill}`)?.scrollIntoView({ block: 'center' });
  }, [focusSkill]);

  const setFilter = (p: Place | null) =>
    navigate({ hash: p ? `at-${p.split(':')[1]}` : '' }, { replace: true, preventScrollReset: true });

  const say = filter
    ? `At ${placeName(filter)} I used ${matching} of these.`
    : focusSkill
      ? `${skillById[focusSkill].title}: I used it at ${places[focusSkill].map(placeName).join(', ')}.`
      : 'Strongest first. Filter by a job or project to see what I used there.';

  const chips: { place: Place | null; label: string }[] = [
    { place: null, label: 'All' },
    ...roles.map((r) => ({ place: `role:${r.id}` as Place, label: r.org.replace(' Foundation', '') })),
    ...projects.map((p) => ({ place: `project:${p.id}` as Place, label: p.title })),
  ];

  return (
    <SceneLayout say={say} reactKey={filter ?? focusSkill ?? 'skills'}>
      <header className="page-head sk-head">
        <div className="kicker">SKILLS · {skills.length} IN PRACTICE</div>
        <h1 className="page-title">Skills, <i>in practice</i></h1>
        <p className="page-lede">What I use, what I did with it, and where. Strongest first; <span className="sk-mark-inline" aria-hidden="true" /> marks the ones I lean on most.</p>
      </header>

      <div className="sk-filter" role="group" aria-label="Show skills used at">
        <span className="kicker sk-filter-label">USED AT</span>
        <div className="sk-chips">
          {chips.map((c) => {
            const on = filter === c.place;
            return (
              <button key={c.label} type="button" className={`sk-chip ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={() => setFilter(c.place)}>
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {SECTIONS.map((sec, i) => (
        <section key={sec.ring} className="sk-section" aria-labelledby={`sk-${sec.ring}`}>
          <h2 id={`sk-${sec.ring}`} className="sk-section-title">
            <span className="sk-num">{String(i + 1).padStart(2, '0')}</span> {sec.title}
          </h2>
          <ul className="sk-rows">
            {sec.order.map((id) => {
              const s = skillById[id];
              const used = places[id];
              const dim = !!filter && !used.includes(filter);
              return (
                <li key={id} id={`skill-${id}`} className={`sk-row ${dim ? 'is-dim' : ''} ${focusSkill === id ? 'is-focus' : ''}`}>
                  <h3 className="sk-name">
                    {HEADLINE.has(id) && <span className="sk-mark" title="A skill I lean on most"><span className="sr-only">Headline skill: </span></span>}
                    {s.title}
                  </h3>
                  <div className="sk-detail">
                    <p className="sk-body">{s.body}</p>
                    <p className="sk-used">
                      {used.map((p, j) => (
                        <span key={p}>
                          {j > 0 && <span aria-hidden="true"> · </span>}
                          {p.startsWith('project:')
                            ? <Link to={`/projects/${p.slice(8)}`} viewTransition className={filter === p ? 'is-match' : ''}>{placeName(p)} <ArrowUpRight size={11} aria-hidden="true" /></Link>
                            : <span className={filter === p ? 'is-match' : ''}>{placeName(p)}</span>}
                        </span>
                      ))}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <section className="sk-section sk-also" aria-labelledby="sk-also">
        <h2 id="sk-also" className="sk-section-title"><span className="sk-num">04</span> Also used</h2>
        <p className="sk-body">{profile.indexOnlySkills.join(' · ')}, and the everyday tools: Git, GitHub, Postman, VS Code.</p>
        <details className="index">
          <summary className="p-sect">Show the full skill list from my résumé</summary>
          <dl className="index-grid">
            {profile.skillGroups.map((g) => (
              <div key={g.label} className="index-group">
                <dt className="kicker">{g.label.toUpperCase()}</dt>
                <dd>{g.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </details>
      </section>
    </SceneLayout>
  );
}
