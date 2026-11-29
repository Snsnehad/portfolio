import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { isSkill, profile, skillById, skills, type Ring, type SkillId } from '../content';
import { ItemPanel } from '../features/panels/ItemPanel';
import { panelModel } from '../features/panels/model';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SceneLayout } from '../layout/SceneLayout';

const W = 800;
const H = 600;
const CX = 400;
const CY = 300;
const FLAT = 0.72;
const RING: Record<Ring, { r: number; start: number; name: string }> = {
  core: { r: 112, start: -90, name: 'Retrieval core' },
  service: { r: 205, start: -60, name: 'Service layer' },
  infra: { r: 290, start: -45, name: 'Infrastructure' },
};

function layout() {
  const pos = new Map<SkillId, { x: number; y: number }>();
  (Object.keys(RING) as Ring[]).forEach((ring) => {
    const list = skills.filter((s) => s.ring === ring);
    list.forEach((s, i) => {
      const a = ((RING[ring].start + (360 / list.length) * i) * Math.PI) / 180;
      pos.set(s.id, { x: CX + Math.cos(a) * RING[ring].r, y: CY + Math.sin(a) * RING[ring].r * FLAT });
    });
  });
  return pos;
}

export default function SkillsPage() {
  useDocumentMeta('Skills map', 'Sneha Dwivedi’s skills as a map: retrieval core, service layer and infrastructure, each connected to its nearest neighbours.');
  const { hash } = useLocation();
  const navigate = useNavigate();
  const fromHash = hash.slice(1);
  const selected: SkillId = isSkill(fromHash) ? fromHash : 'hybrid';
  const [ring, setRing] = useState<Ring | 'all'>('all');
  const [hover, setHover] = useState<SkillId | null>(null);
  const pos = useMemo(layout, []);
  const edges = useMemo(() => {
    const seen = new Set<string>();
    const out: [SkillId, SkillId][] = [];
    for (const s of skills) for (const n of s.neighbours) {
      const k = [s.id, n].sort().join('|');
      if (!seen.has(k)) { seen.add(k); out.push([s.id, n]); }
    }
    return out;
  }, []);

  useEffect(() => {
    document.getElementById('skill-detail')?.scrollTo({ top: 0 });
  }, [selected]);

  const focus = hover ?? selected;
  const near = new Set<SkillId>([focus, ...skillById[focus].neighbours]);
  const pick = (id: SkillId) => navigate({ hash: id }, { replace: true, preventScrollReset: true });
  const model = panelModel(selected);

  return (
    <SceneLayout say={skillById[selected].say} reactKey={selected}>
      <header className="page-head">
        <div className="kicker">SKILLS · {skills.length} IN ORBIT · {profile.indexOnlySkills.length} IN THE INDEX</div>
        <h1 className="page-title">Skills <i>map</i></h1>
        <p className="page-lede">Distance from the centre is closeness to Sneha’s current focus. Lines join each skill to its nearest neighbours.</p>
      </header>

      <div className="ring-filter" role="group" aria-label="Filter by layer">
        {(['all', 'core', 'service', 'infra'] as const).map((r) => (
          <button key={r} type="button" className={`filter-btn ${ring === r ? 'is-on' : ''}`} aria-pressed={ring === r} onClick={() => setRing(r)}>
            {r === 'all' ? 'All layers' : RING[r].name}
          </button>
        ))}
      </div>

      <div className="skills-layout">
        <div className="map" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg className="map-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
            {(Object.keys(RING) as Ring[]).map((r) => (
              <ellipse key={r} cx={CX} cy={CY} rx={RING[r].r} ry={RING[r].r * FLAT} fill="none"
                stroke={r === 'core' ? 'rgba(61,217,255,.4)' : 'rgba(107,76,255,.35)'} strokeDasharray={r === 'infra' ? '2 6' : undefined}
                opacity={ring === 'all' || ring === r ? 1 : 0.3} />
            ))}
            <circle cx={CX} cy={CY} r="14" fill="#3DD9FF" opacity=".9" />
            <circle cx={CX} cy={CY} r="46" fill="rgba(61,217,255,.12)" />
            {edges.map(([a, b]) => {
              const pa = pos.get(a)!; const pb = pos.get(b)!;
              const hot = a === focus || b === focus;
              return (
                <path key={`${a}-${b}`} d={`M${pa.x} ${pa.y} Q${CX} ${CY} ${pb.x} ${pb.y}`} fill="none"
                  stroke={hot ? '#3DD9FF' : 'rgba(143,162,255,.18)'} strokeWidth={hot ? 1.4 : 1} className={hot ? 'edge-hot' : undefined} />
              );
            })}
            {profile.indexOnlySkills.map((name, i) => {
              const a = ((200 + i * 32) * Math.PI) / 180;
              return (
                <text key={name} x={CX + Math.cos(a) * 360} y={CY + Math.sin(a) * 360 * FLAT + 4} textAnchor="middle" className="map-faint">{name}</text>
              );
            })}
          </svg>
          {skills.map((s) => {
            const p = pos.get(s.id)!;
            const dim = (ring !== 'all' && s.ring !== ring) || !near.has(s.id);
            return (
              <button
                key={s.id}
                type="button"
                className={`map-node map-node--${s.ring} ${s.id === selected ? 'is-on' : ''} ${dim ? 'is-far' : ''}`}
                style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
                onClick={() => pick(s.id)}
                onMouseEnter={() => setHover(s.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(s.id)}
                onBlur={() => setHover(null)}
                aria-pressed={s.id === selected}
              >
                <span className="orb-dot" aria-hidden="true" />
                <span className="orb-label">{s.label}</span>
              </button>
            );
          })}
        </div>

        <aside id="skill-detail" className="detail-frame" aria-label="Selected skill">
          <span className="br br--a" /><span className="br br--b" /><span className="br br--c" /><span className="br br--d" />
          <ItemPanel
            model={{ ...model, enter: undefined }}
            headingId="skill-title"
            onPick={(id) => (isSkill(id) ? pick(id) : navigate(`/projects/${id}`, { viewTransition: true }))}
          />
        </aside>
      </div>

      <section className="index" aria-labelledby="index-h">
        <h2 id="index-h" className="p-sect">FULL INDEX · AS LISTED ON THE RESUME</h2>
        <dl className="index-grid">
          {profile.skillGroups.map((g) => (
            <div key={g.label} className="index-group">
              <dt className="kicker">{g.label.toUpperCase()}</dt>
              <dd>{g.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </section>
    </SceneLayout>
  );
}
