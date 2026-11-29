import { skills, type Ring, type SkillId } from '../../content';
import { useUi } from '../../state/ui';
import { useLighting } from './useLighting';

/**
 * Three tilted rings. The plane is squashed with scaleY(TILT); each ring rotates with CSS,
 * each orb counter-rotates and is un-squashed, so labels stay upright and round.
 * No JavaScript runs per frame.
 */
export const TILT = 0.42;
export const RINGS: Record<Ring, { r: number; start: number }> = {
  core: { r: 175, start: 0 },
  service: { r: 265, start: 30 },
  infra: { r: 340, start: 45 },
};

function positions(ring: Ring) {
  const list = skills.filter((s) => s.ring === ring);
  const { r, start } = RINGS[ring];
  return list.map((s, i) => {
    const a = ((start + (360 / list.length) * i) * Math.PI) / 180;
    return { skill: s, x: Math.round(Math.cos(a) * r), y: Math.round(Math.sin(a) * r) };
  });
}

function Orb({ id, label, core, x, y }: { id: SkillId; label: string; core: boolean; x: number; y: number }) {
  const { select } = useUi();
  const { classFor } = useLighting();
  return (
    <div className="orbit-slot" style={{ transform: `translate(${x}px, ${y}px)` }}>
      <div className="orbit-counter spin">
        <div className="orbit-unsquash">
          <button
            type="button"
            className={`orb ${core ? 'orb--core' : ''} ${classFor(id)}`}
            onClick={() => select(id)}
            aria-label={`${label}: open skill`}
          >
            <span className="orb-dot" aria-hidden="true" />
            <span className="orb-label">{label}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function OrbitPlane({ cx, cy }: { cx: number; cy: number }) {
  return (
    <div className="orbit-plane" style={{ left: cx, top: cy, transform: `scaleY(${TILT})` }}>
      {(['core', 'service', 'infra'] as const).map((ring) => (
        <div key={ring} className={`orbit-ring orbit-ring--${ring} spin`}>
          {positions(ring).map(({ skill, x, y }) => (
            <Orb key={skill.id} id={skill.id} label={skill.label} core={ring === 'core'} x={x} y={y} />
          ))}
        </div>
      ))}
    </div>
  );
}

/** Static ellipses + ring names, drawn behind the character. */
export function OrbitGuides({ cx, cy }: { cx: number; cy: number }) {
  const label = (ring: Ring, text: string, color: string) => {
    const { r } = RINGS[ring];
    const x = cx - r * 0.5;
    const y = cy + r * TILT * 0.866 + 12;
    return (
      <text x={x} y={y} textAnchor="end" fill={color} className="ring-name">
        {text}
      </text>
    );
  };
  return (
    <g aria-hidden="true">
      <ellipse cx={cx} cy={cy} rx={RINGS.infra.r} ry={RINGS.infra.r * TILT} fill="none" stroke="rgba(154, 145, 131,.32)" strokeDasharray="2 6" />
      <ellipse cx={cx} cy={cy} rx={RINGS.service.r} ry={RINGS.service.r * TILT} fill="none" stroke="rgba(154, 145, 131,.42)" />
      <ellipse cx={cx} cy={cy} rx={RINGS.core.r} ry={RINGS.core.r * TILT} fill="none" stroke="rgba(232, 163, 61,.45)" />
      {label('infra', 'INFRASTRUCTURE', '#9A9183')}
      {label('service', 'SERVICE LAYER', '#9A9183')}
      {label('core', 'RETRIEVAL CORE', '#E8A33D')}
    </g>
  );
}
