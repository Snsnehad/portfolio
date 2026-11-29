import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import {
  profile, projectById, projects, roleById, roles, skillById, skills,
  type ItemId, type ProjectId, type Ring, type RoleId, type SkillId,
} from '../content';
import { ItemPanel } from '../features/panels/ItemPanel';
import { panelModel, type PanelModel } from '../features/panels/model';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { SceneLayout } from '../layout/SceneLayout';

/**
 * Evidence graph: skills on the left, the roles and projects where they were used on the right,
 * one line per "used here". Selecting either side lights its connections, so every skill is
 * backed by a place it was actually used (from src/content usedIn + project skills).
 */

type Target = { kind: 'role'; id: RoleId } | { kind: 'project'; id: ProjectId };
type NodeKey = `skill:${SkillId}` | `role:${RoleId}` | `project:${ProjectId}`;

const RING_NAME: Record<Ring, string> = { core: 'AI & search', service: 'Backend & data', infra: 'Cloud & frontend' };
const tKey = (t: Target): NodeKey => `${t.kind}:${t.id}` as NodeKey;

function buildEdges() {
  const edges: { skill: SkillId; target: NodeKey }[] = [];
  const seen = new Set<string>();
  const add = (skill: SkillId, target: NodeKey) => {
    const k = `${skill}|${target}`;
    if (!seen.has(k)) { seen.add(k); edges.push({ skill, target }); }
  };
  for (const s of skills) for (const u of s.usedIn) add(s.id, tKey(u.ref.kind === 'role' ? { kind: 'role', id: u.ref.id } : { kind: 'project', id: u.ref.id }));
  for (const p of projects) for (const s of p.skills) add(s, `project:${p.id}`);
  return edges;
}

function hashToKey(hash: string): NodeKey | null {
  const h = decodeURIComponent(hash.slice(1));
  if (h in skillById) return `skill:${h as SkillId}`;
  if (h.startsWith('role-') && h.slice(5) in roleById) return `role:${h.slice(5) as RoleId}`;
  if (h.startsWith('project-') && h.slice(8) in projectById) return `project:${h.slice(8) as ProjectId}`;
  return null;
}
const keyToHash = (k: NodeKey) => {
  const [kind, id] = k.split(':');
  return kind === 'skill' ? id : `${kind}-${id}`;
};

function roleModel(id: RoleId, skillIds: SkillId[]): PanelModel {
  const r = roleById[id];
  return {
    id: 'experience', kicker: `EXPERIENCE · ${r.period.toUpperCase()}`, title: r.org, sub: r.title,
    say: `${r.org}: ${skillIds.length} skills used here.`,
    paragraphs: [], bulletsLabel: 'WHAT I DID', bullets: r.bullets,
    chipsLabel: 'SKILLS USED HERE', chips: skillIds.map((s) => ({ id: s, label: skillById[s].title, tone: 'data' as const })),
    enter: { to: '/experience', label: 'See all roles' },
  };
}

export default function SkillsPage() {
  useDocumentMeta();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const wide = useMediaQuery('(min-width: 900px)');
  const edges = useMemo(buildEdges, []);
  const selected = hashToKey(hash);
  const [hover, setHover] = useState<NodeKey | null>(null);
  const active = hover ?? selected;

  const skillsOf = useCallback((k: NodeKey) => edges.filter((e) => e.target === k).map((e) => e.skill), [edges]);
  const targetsOf = useCallback((s: SkillId) => edges.filter((e) => e.skill === s).map((e) => e.target), [edges]);

  const lit = useMemo(() => {
    if (!active) return null;
    if (active.startsWith('skill:')) return new Set<string>([active, ...targetsOf(active.slice(6) as SkillId)]);
    return new Set<string>([active, ...skillsOf(active).map((s) => `skill:${s}`)]);
  }, [active, skillsOf, targetsOf]);

  const pick = (k: NodeKey) => navigate({ hash: keyToHash(k) }, { replace: true, preventScrollReset: true });
  const onChip = (id: ItemId) => {
    if (id in skillById) pick(`skill:${id as SkillId}`);
    else if (id in projectById) navigate(`/projects/${id}`, { viewTransition: true });
  };

  // Measure node positions and draw one curve per edge (desktop only).
  const graph = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<{ key: string; d: string; skill: SkillId; target: NodeKey }[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = graph.current;
    if (!el || !wide) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const pos = (k: string, side: 'r' | 'l') => {
        const n = el.querySelector<HTMLElement>(`[data-node="${k}"] .ev-anchor`);
        if (!n) return null;
        const b = n.getBoundingClientRect();
        return { x: (side === 'r' ? b.right : b.left) - box.left, y: b.top + b.height / 2 - box.top };
      };
      const out: { key: string; d: string; skill: SkillId; target: NodeKey }[] = [];
      for (const e of edges) {
        const a = pos(`skill:${e.skill}`, 'r');
        const b = pos(e.target, 'l');
        if (!a || !b) continue;
        const mx = (a.x + b.x) / 2;
        out.push({ key: `${e.skill}-${e.target}`, d: `M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`, skill: e.skill, target: e.target });
      }
      setPaths(out);
      setSize({ w: box.width, h: box.height });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [edges, wide]);

  const model: PanelModel | null = !selected ? null
    : selected.startsWith('skill:') ? { ...panelModel(selected.slice(6) as SkillId), enter: undefined }
    : selected.startsWith('role:') ? roleModel(selected.slice(5) as RoleId, skillsOf(selected))
    : panelModel(selected.slice(8) as ProjectId);

  const cls = (k: string) => (lit ? (lit.has(k) ? (k === active ? 'is-on' : 'is-lit') : 'is-far') : '');
  const usedAt = (s: SkillId) => targetsOf(s).map((t) => (t.startsWith('role:') ? roleById[t.slice(5) as RoleId].org : projectById[t.slice(8) as ProjectId].title));
  const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}` : xs[0] ?? '');
  const say = !selected ? 'Pick a skill to see where I used it, or a job or project to see its skills.'
    : selected.startsWith('skill:') ? `${skillById[selected.slice(6) as SkillId].title}: I used it at ${list(usedAt(selected.slice(6) as SkillId))}.`
    : model!.say;
  const nodeEvents = (k: NodeKey) => ({
    onClick: () => pick(k),
    onMouseEnter: () => setHover(k),
    onFocus: () => setHover(k),
    onBlur: () => setHover(null),
    'aria-pressed': selected === k,
  });

  const detail = model && (
    <ItemPanel model={model} headingId="ev-detail-title" onPick={onChip} />
  );

  return (
    <SceneLayout say={say} reactKey={selected ?? 'skills'}>
      <header className="page-head ev-head">
        <div className="kicker">SKILLS · EACH ONE BACKED BY WHERE I USED IT</div>
        <h1 className="page-title">Skills, <i>with evidence</i></h1>
        <p className="page-lede">Each line is a place I used the skill. Pick a skill, job or project.</p>
      </header>

      <div className="ev-wrap">
        <div ref={graph} className="ev" onMouseLeave={() => setHover(null)}>
          {wide && (
            <svg className="ev-lines" width={size.w} height={size.h} aria-hidden="true">
              {paths.map((p) => {
                const on = !!active && (active === `skill:${p.skill}` || active === p.target);
                return <path key={p.key} d={p.d} className={on ? 'is-on' : lit ? 'is-far' : ''} />;
              })}
            </svg>
          )}

          <div className="ev-col ev-skills">
            {(['core', 'service', 'infra'] as Ring[]).map((ring) => (
              <section key={ring} aria-labelledby={`ev-${ring}`}>
                <h2 id={`ev-${ring}`} className="ev-group">{RING_NAME[ring]}</h2>
                <ul>
                  {skills.filter((s) => s.ring === ring).map((s) => (
                    <li key={s.id} data-node={`skill:${s.id}`}>
                      <button type="button" className={`ev-node ev-node--skill ${cls(`skill:${s.id}`)}`} {...nodeEvents(`skill:${s.id}`)}>
                        <span className="ev-name">{s.title}</span>
                        {!wide && <span className="ev-used">{usedAt(s.id).join(' · ')}</span>}
                        <span className="ev-anchor" aria-hidden="true" />
                      </button>
                      {/* Phones: details open right under the tapped skill instead of at the page bottom. */}
                      {!wide && selected === `skill:${s.id}` && <div className="detail-frame ev-inline">{detail}</div>}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {wide && (
            <div className="ev-col ev-targets">
              <section aria-labelledby="ev-roles">
                <h2 id="ev-roles" className="ev-group">Jobs</h2>
                <ul>
                  {roles.map((r) => (
                    <li key={r.id} data-node={`role:${r.id}`}>
                      <button type="button" className={`ev-node ev-node--target ${cls(`role:${r.id}`)}`} {...nodeEvents(`role:${r.id}`)}>
                        <span className="ev-anchor" aria-hidden="true" />
                        <span className="ev-name">{r.org}</span>
                        <span className="ev-used">{skillsOf(`role:${r.id}`).length} skills</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="ev-projects">
                <h2 id="ev-projects" className="ev-group">Projects</h2>
                <ul>
                  {projects.map((p) => (
                    <li key={p.id} data-node={`project:${p.id}`}>
                      <button type="button" className={`ev-node ev-node--target ${cls(`project:${p.id}`)}`} {...nodeEvents(`project:${p.id}`)}>
                        <span className="ev-anchor" aria-hidden="true" />
                        <span className="ev-name">{p.title}</span>
                        <span className="ev-used">{skillsOf(`project:${p.id}`).length} skills</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          )}
        </div>

        {/* Desktop: details sit beside the graph and stay in view, so a click never means scrolling. */}
        {wide && (
          <aside className="detail-frame ev-side" aria-label="Selected item" aria-live="polite">
            {detail ?? (
              <div className="ev-empty">
                <div className="kicker">HOW TO READ THIS</div>
                <p className="p-text">Skills are on the left, the jobs and projects where I used them on the right.</p>
                <p className="p-text">Hover to trace the lines; click to see the details here.</p>
              </div>
            )}
          </aside>
        )}
      </div>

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
        <p className="fine">Projects: {projects.map((p, i) => (<span key={p.id}>{i > 0 && ' · '}<Link to={`/projects/${p.id}`} viewTransition>{p.title}</Link></span>))}</p>
      </details>
    </SceneLayout>
  );
}
