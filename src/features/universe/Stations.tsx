import type { ReactNode } from 'react';
import { profile, projects, roles, type ItemId, type ProjectId } from '../../content';
import { useUi } from '../../state/ui';
import { useLighting } from './useLighting';

function StationButton({ id, name, meta, glyph, size = 'md', label }: {
  id: ItemId; name: string; meta: string; glyph: ReactNode; size?: 'xs' | 'sm' | 'md' | 'lg'; label?: string;
}) {
  const { select } = useUi();
  const { classFor } = useLighting();
  return (
    <button type="button" className={`station station--${size} ${classFor(id)}`} onClick={() => select(id)} aria-label={label}>
      <span className="station-glyph" aria-hidden="true">{glyph}</span>
      <span>
        <span className="station-name">{name}</span>
        <span className="station-meta">{meta}</span>
      </span>
    </button>
  );
}

const SYSTEM_GLYPH: Record<ProjectId, ReactNode> = {
  medisuperbot: (
    <svg width="96" height="96" viewBox="0 0 96 96">
      <ellipse className="g" cx="48" cy="48" rx="44" ry="16" transform="rotate(-18 48 48)" fill="none" opacity=".7" />
      <ellipse cx="48" cy="48" rx="30" ry="10" transform="rotate(-18 48 48)" fill="none" stroke="rgba(61,217,255,.55)" />
      <circle cx="48" cy="48" r="18" fill="rgba(168,240,255,.12)" />
      <circle className="sun" cx="48" cy="48" r="9" />
      <circle cx="89.8" cy="34.4" r="4" fill="#3DD9FF" />
      <circle cx="6.2" cy="61.6" r="3" fill="#8FA2FF" />
      <circle cx="20.1" cy="53.5" r="2.5" fill="#E8FBFF" />
    </svg>
  ),
  ledgerface: (
    <svg width="76" height="76" viewBox="0 0 76 76">
      <ellipse className="g" cx="38" cy="38" rx="34" ry="12" transform="rotate(-18 38 38)" fill="none" opacity=".7" />
      <circle className="sun" cx="38" cy="38" r="7" />
      <circle cx="70.3" cy="27.5" r="3" fill="#3DD9FF" />
      <circle cx="41.7" cy="49.4" r="3" fill="#8FA2FF" />
      <circle cx="5.7" cy="48.5" r="3" fill="#3DD9FF" />
      <circle cx="34.3" cy="26.6" r="3" fill="#8FA2FF" />
    </svg>
  ),
  messaging: (
    <svg width="60" height="60" viewBox="0 0 60 60">
      <circle className="g" cx="30" cy="30" r="26" fill="none" strokeDasharray="2 4" />
      <path d="M18 30 L42 30" stroke="rgba(61,217,255,.7)" strokeDasharray="3 3" />
      <circle className="sun" cx="15" cy="30" r="5" />
      <circle cx="45" cy="30" r="5" fill="#8FA2FF" />
    </svg>
  ),
};

export function ProjectSystems() {
  return (
    <div className="projects">
      <div className="kicker">PROJECTS · {projects.length} SYSTEMS</div>
      <div className="projects-list">
        {projects.map((p) => (
          <StationButton
            key={p.id} id={p.id} name={p.title} meta={p.meta.toUpperCase()}
            size={p.order === 1 ? 'lg' : 'md'} glyph={SYSTEM_GLYPH[p.id]}
          />
        ))}
      </div>
    </div>
  );
}

export function SmallStations() {
  return (
    <div className="small-stations">
      <StationButton
        id="education" name="Education" meta="B.TECH · EE · 2024" size="sm"
        glyph={<svg width="40" height="40" viewBox="0 0 40 40"><circle className="g" cx="20" cy="20" r="14" fill="none" strokeWidth="1.4" /><path d="M24 7 A14 14 0 0 1 24 33 A10 13 0 0 0 24 7 Z" fill="rgba(143,162,255,.45)" /></svg>}
      />
      <StationButton
        id="resume" name="Resume" meta="PDF · DOWNLOAD" size="sm"
        glyph={<svg width="40" height="40" viewBox="0 0 40 40"><path className="g" d="M20 4 L32 16 L20 36 L8 16 Z M8 16 L32 16 M20 4 L16 16 L20 36 L24 16 Z" fill="rgba(61,217,255,.08)" strokeWidth="1.3" strokeLinejoin="round" /></svg>}
      />
    </div>
  );
}

function ExternalOrPanel({ id, url, name, meta, glyph }: { id: ItemId; url: string | null; name: string; meta: string; glyph: ReactNode }) {
  if (url) {
    return (
      <a className="station station--xs" href={url} target="_blank" rel="noreferrer">
        <span className="station-glyph" aria-hidden="true">{glyph}</span>
        <span><span className="station-name">{name}</span><span className="station-meta">{meta} ↗</span></span>
      </a>
    );
  }
  return <StationButton id={id} name={name} meta={meta} glyph={glyph} size="xs" />;
}

export function Satellites() {
  return (
    <div className="satellites">
      <ExternalOrPanel
        id="github" url={profile.github} name="GitHub" meta="SATELLITE"
        glyph={<svg width="34" height="34" viewBox="0 0 34 34"><rect className="g" x="13" y="13" width="8" height="8" fill="none" strokeWidth="1.3" /><path className="g" d="M4 15 H11 M4 19 H11 M23 15 H30 M23 19 H30 M4 13 V21 M30 13 V21 M17 13 V7" strokeWidth="1.3" fill="none" /><circle cx="17" cy="6" r="1.6" fill="#3DD9FF" /></svg>}
      />
      <ExternalOrPanel
        id="linkedin" url={profile.linkedin} name="LinkedIn" meta="SATELLITE"
        glyph={<svg width="34" height="34" viewBox="0 0 34 34"><circle className="g" cx="17" cy="17" r="5" fill="none" strokeWidth="1.3" /><path className="g" d="M5 9 L12 13 M29 25 L22 21 M5 9 L3 13 L10 17 M29 25 L31 21 L24 17" strokeWidth="1.3" fill="none" /></svg>}
      />
      <StationButton
        id="contact" name="Contact" meta="BEACON" size="xs"
        glyph={<svg width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="21" r="2.4" fill="#FF6FAE" /><path className="g" d="M11 15 A8 8 0 0 1 23 15 M7 11 A13 13 0 0 1 27 11 M17 23 V31" strokeWidth="1.3" fill="none" /></svg>}
      />
    </div>
  );
}

/** Quadratic curve from (430,90) via (700,30) to (970,70), in stage coordinates. */
const P0 = [430, 90], P1 = [700, 30], P2 = [970, 70];
const at = (t: number) => [0, 1].map((k) => (1 - t) ** 2 * P0[k] + 2 * t * (1 - t) * P1[k] + t * t * P2[k]);

export function ExperienceTrail() {
  const { select } = useUi();
  const { classFor } = useLighting();
  const oldestFirst = [...roles].reverse();
  const ts = [0.12, 0.4, 0.68, 0.95];
  return (
    <button type="button" className={`trail ${classFor('experience')}`} onClick={() => select('experience')}>
      <span className="sr-only">Experience: {roles.length} roles, 2024 to now</span>
      <svg width="590" height="124" viewBox="410 16 590 124" aria-hidden="true">
        <defs>
          <linearGradient id="trail-g" x1="430" y1="0" x2="975" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#3DD9FF" stopOpacity="0" />
            <stop offset="1" stopColor="#3DD9FF" stopOpacity=".9" />
          </linearGradient>
        </defs>
        <text x="430" y="36" className="trail-kicker">EXPERIENCE · {roles.length} ROLES · 2024 → NOW</text>
        <path d={`M${P0} Q${P1} ${P2}`} fill="none" stroke="url(#trail-g)" strokeWidth="1.6" />
        {oldestFirst.map((r, i) => {
          const [x, y] = at(ts[i]);
          return (
            <g key={r.id}>
              <circle className="trail-node" cx={x} cy={y} r="4" />
              <text x={x} y={y + 21} textAnchor="middle" className="trail-year">{r.startYear}</text>
              <text x={x} y={y + 37} textAnchor="middle" className={`trail-org ${i === oldestFirst.length - 1 ? 'is-now' : ''}`}>
                {r.org.replace(' Foundation', '')}
              </text>
            </g>
          );
        })}
        <circle cx="972" cy="70" r="11" fill="rgba(61,217,255,.25)" />
        <circle cx="972" cy="70" r="5" fill="#fff" />
      </svg>
    </button>
  );
}
