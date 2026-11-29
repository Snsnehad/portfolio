import { createRoot } from 'react-dom/client';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/hanken-grotesk/500.css';
import '@fontsource/ibm-plex-mono/400.css';
import '../styles/index.css';
import { profile, skills } from '../content';
import { Avatar } from '../features/character/Avatar';

/** Dev-only: the 1200×630 social card, screenshotted into public/og.png. */
function OgCard() {
  const core = skills.filter((s) => s.ring === 'core').map((s) => s.label);
  return (
    <div style={{ position: 'relative', width: 1200, height: 630, overflow: 'hidden', background: '#0F0E0C', backgroundImage: 'radial-gradient(rgba(238, 231, 219,.09) 1px, transparent 1.3px)', backgroundSize: '32px 32px' }}>
      <div style={{ position: 'absolute', right: -60, top: -40, width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(154, 145, 131,.32), rgba(154, 145, 131,0) 65%)' }} />
      <svg width="1200" height="630" style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
        <ellipse cx="880" cy="430" rx="330" ry="120" fill="none" stroke="rgba(154, 145, 131,.4)" strokeDasharray="2 6" />
        <ellipse cx="880" cy="430" rx="230" ry="84" fill="none" stroke="rgba(232, 163, 61,.45)" />
        {[[650, 400], [1110, 380], [760, 510], [1030, 490], [880, 346]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 4 ? 5 : 6} fill={i === 4 ? '#E8A33D' : '#F2C77E'} />
        ))}
        {Array.from({ length: 60 }, (_, i) => (
          <circle key={`s${i}`} cx={(i * 197) % 1200} cy={(i * 113) % 630} r={i % 7 === 0 ? 1.4 : 0.8} fill="#EEE7DB" opacity={0.25 + (i % 5) * 0.12} />
        ))}
      </svg>
      <div style={{ position: 'absolute', left: 700, top: 20, width: 360 }}>
        <Avatar crop="bust" />
      </div>
      <div style={{ position: 'absolute', left: 72, top: 92, width: 600 }}>
        <div className="kicker" style={{ fontSize: 15 }}><span className="avail-dot" />OPEN TO FREELANCE · {profile.location.toUpperCase()}</div>
        <div style={{ marginTop: 18, fontFamily: 'var(--font-serif)', fontSize: 108, lineHeight: 0.92, color: '#F3EDE2' }}>
          Sneha<br /><i style={{ color: '#D8B98A' }}>Dwivedi</i>
        </div>
        <div style={{ marginTop: 26, fontSize: 26, color: '#C9C0B1' }}>{profile.headline}</div>
        <div style={{ marginTop: 40, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {[...core, 'FastAPI'].map((t) => (
            <span key={t} style={{ padding: '8px 14px', border: '1px solid rgba(232, 163, 61,.5)', color: '#F2D3A0', fontFamily: 'var(--font-mono)', fontSize: 17 }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

createRoot(document.getElementById('og')!).render(<OgCard />);
