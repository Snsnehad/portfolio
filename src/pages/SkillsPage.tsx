import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useEffect, useMemo, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import {
  profile, projectById, projects, roleById, roles, skillById, skills,
  type ProjectId, type Ring, type RoleId, type SkillId,
} from '../content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { SceneLayout } from '../layout/SceneLayout';

/**
 * Skills as compact cards that fit on one screen, grouped in three columns (strongest first).
 * Clicking a card pops up its details (what I did, where I used it) with previous/next, so
 * nothing needs a long scroll. A "Used at" filter fades cards not used at a job or project.
 */

type Place = `role:${RoleId}` | `project:${ProjectId}`;

const SECTIONS: { ring: Ring; title: string; order: SkillId[] }[] = [
  { ring: 'core', title: 'AI & search', order: ['hybrid', 'rag', 'qdrant', 'mcp'] },
  { ring: 'service', title: 'Backend & data', order: ['fastapi', 'postgres', 'auth', 'node', 'mongo', 'socket'] },
  { ring: 'infra', title: 'Cloud & frontend', order: ['aws', 'docker', 'react', 'cloudflare'] },
];
const ORDER: SkillId[] = SECTIONS.flatMap((s) => s.order);
const SECTION_OF = Object.fromEntries(SECTIONS.flatMap((s) => s.order.map((id) => [id, s.title]))) as Record<SkillId, string>;
/** Headline skills: the ones to read first. */
const HEADLINE = new Set<SkillId>(['hybrid', 'rag', 'qdrant', 'fastapi', 'postgres']);

function placesOf(id: SkillId): Place[] {
  const out = new Set<Place>();
  for (const u of skillById[id].usedIn) out.add(u.ref.kind === 'role' ? `role:${u.ref.id}` : `project:${u.ref.id}`);
  for (const p of projects) if (p.skills.includes(id)) out.add(`project:${p.id}`);
  const rank = (p: Place) => (p.startsWith('role:') ? roles.findIndex((r) => `role:${r.id}` === p) : 10 + projects.findIndex((x) => `project:${x.id}` === p));
  return [...out].sort((a, b) => rank(a) - rank(b));
}
const placeName = (p: Place) => (p.startsWith('role:') ? roleById[p.slice(5) as RoleId].org : projectById[p.slice(8) as ProjectId].title);

function parseHash(hash: string): { filter: Place | null; open: SkillId | null } {
  const h = decodeURIComponent(hash.slice(1));
  if (h.startsWith('at-')) {
    const id = h.slice(3);
    if (id in roleById) return { filter: `role:${id as RoleId}`, open: null };
    if (id in projectById) return { filter: `project:${id as ProjectId}`, open: null };
  }
  return { filter: null, open: h in skillById ? (h as SkillId) : null };
}

function SkillPopup({ id, places, onClose, onGo }: { id: SkillId; places: Place[]; onClose: () => void; onGo: (id: SkillId) => void }) {
  const s = skillById[id];
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true);
  // Switching skills swaps the content; keep focus inside the dialog.
  useEffect(() => {
    if (!ref.current?.contains(document.activeElement)) ref.current?.focus({ preventScroll: true });
  }, [id]);
  const i = ORDER.indexOf(id);
  const prev = ORDER[(i - 1 + ORDER.length) % ORDER.length];
  const next = ORDER[(i + 1) % ORDER.length];
  const noteFor = (p: Place) => s.usedIn.find((u) => (u.ref.kind === 'role' ? `role:${u.ref.id}` : `project:${u.ref.id}`) === p)?.note;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onGo(next);
      if (e.key === 'ArrowLeft') onGo(prev);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onGo, next, prev]);

  return (
    <div className="sk-pop-layer">
      <div className="sk-pop-scrim" onClick={onClose} />
      <div ref={ref} className="sk-pop" role="dialog" aria-modal="true" aria-labelledby="sk-pop-title" tabIndex={-1}>
        <div key={id} className="sk-pop-inner">
        <button type="button" className="sk-pop-close" onClick={onClose} aria-label="Close"><X size={18} aria-hidden="true" /></button>
        <div className="kicker">{SECTION_OF[id].toUpperCase()}{HEADLINE.has(id) ? ' · A SKILL I LEAN ON' : ''}</div>
        <h2 id="sk-pop-title" className="sk-pop-title">{s.title}</h2>
        {s.sub && <div className="p-sub">{s.sub}</div>}
        <p className="sk-pop-body">{s.body}</p>
        <h3 className="p-sect">WHERE I USED IT</h3>
        <ul className="sk-pop-places">
          {places.map((p) => {
            const isRole = p.startsWith('role:');
            const role = isRole ? roleById[p.slice(5) as RoleId] : null;
            return (
              <li key={p}>
                {isRole ? (
                  <span className="sk-pop-place">{role!.org}<span className="sk-pop-meta">{role!.title.replace(/ \(.*\)/, '')} · {role!.period.replace('Present', 'now')}</span></span>
                ) : (
                  <Link className="sk-pop-place" to={`/projects/${p.slice(8)}`} viewTransition>
                    {placeName(p)} <ArrowUpRight size={14} aria-hidden="true" /><span className="sk-pop-meta">Project</span>
                  </Link>
                )}
                {noteFor(p) && <span className="sk-pop-note">{noteFor(p)}</span>}
              </li>
            );
          })}
        </ul>
        <div className="sk-pop-nav">
          <button type="button" className="sk-pop-step" onClick={() => onGo(prev)}><ArrowLeft size={15} aria-hidden="true" /> {skillById[prev].label}</button>
          <span className="kicker">{i + 1} / {ORDER.length}</span>
          <button type="button" className="sk-pop-step" onClick={() => onGo(next)}>{skillById[next].label} <ArrowRight size={15} aria-hidden="true" /></button>
        </div>
        </div>
      </div>
    </div>
  );
}

export default function SkillsPage() {
  useDocumentMeta();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const { filter, open } = parseHash(hash);
  const places = useMemo(() => Object.fromEntries(skills.map((s) => [s.id, placesOf(s.id)])) as Record<SkillId, Place[]>, []);
  const matching = filter ? skills.filter((s) => places[s.id].includes(filter)).length : skills.length;

  const go = (h: string) => navigate({ hash: h }, { replace: true, preventScrollReset: true });
  const setFilter = (p: Place | null) => go(p ? `at-${p.split(':')[1]}` : '');
  const openSkill = (id: SkillId) => go(id);
  const close = () => go('');

  const say = open
    ? `${skillById[open].title}: I used it at ${places[open].map(placeName).join(', ')}.`
    : filter
      ? `At ${placeName(filter)} I used ${matching} of these.`
      : 'Tap a skill to see what I did with it and where.';

  const chips: { place: Place | null; label: string }[] = [
    { place: null, label: 'All' },
    ...roles.map((r) => ({ place: `role:${r.id}` as Place, label: r.org.replace(' Foundation', '') })),
    ...projects.map((p) => ({ place: `project:${p.id}` as Place, label: p.title })),
  ];

  return (
    <SceneLayout say={say} reactKey={open ?? filter ?? 'skills'}>
      <header className="page-head sk-head">
        <div className="kicker">SKILLS · {skills.length} IN PRACTICE</div>
        <h1 className="page-title">Skills, <i>in practice</i></h1>
        <p className="page-lede">Tap a skill to see what I did with it and where. <span className="sk-mark-inline" aria-hidden="true" /> marks the ones I lean on most.</p>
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

      <div className="sk-grid">
        {SECTIONS.map((sec, i) => (
          <section key={sec.ring} className="sk-col" aria-labelledby={`sk-${sec.ring}`}>
            <h2 id={`sk-${sec.ring}`} className="sk-col-title"><span className="sk-num">{String(i + 1).padStart(2, '0')}</span> {sec.title}</h2>
            <ul className="sk-cards">
              {sec.order.map((id) => {
                const s = skillById[id];
                const used = places[id];
                const dim = !!filter && !used.includes(filter);
                return (
                  <li key={id}>
                    <button type="button" className={`sk-card ${dim ? 'is-dim' : ''} ${filter && !dim ? 'is-match' : ''}`} onClick={() => openSkill(id)} aria-haspopup="dialog">
                      <span className="sk-card-name">
                        {HEADLINE.has(id) && <span className="sk-mark"><span className="sr-only">Headline skill: </span></span>}
                        {s.title}
                      </span>
                      <span className="sk-card-used">{used.map(placeName).join(' · ')}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <p className="sk-also">
        <span className="kicker">ALSO USED</span> {profile.indexOnlySkills.join(' · ')} · Git · Postman
      </p>

      {open && <SkillPopup id={open} places={places[open]} onClose={close} onGo={openSkill} />}
    </SceneLayout>
  );
}
