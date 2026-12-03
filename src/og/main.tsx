import { createRoot } from 'react-dom/client';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/jetbrains-mono/400.css';
import '../styles/index.css';
import { profile } from '../content';
import { Avatar } from '../features/character/Avatar';

/** Dev-only: the 1200×630 social card (bento style), screenshotted into public/og.png. */
function OgCard() {
  const tags = ['FastAPI', 'PostgreSQL', 'Qdrant', 'RAG', 'Node.js'];
  return (
    <div style={{ position: 'relative', width: 1200, height: 630, overflow: 'hidden', background: '#0A1F22', fontFamily: 'var(--font-sans)', display: 'grid', gridTemplateColumns: '760px 1fr', gap: 16, padding: 24, boxSizing: 'border-box' }}>
      <div style={{ background: '#10302F', border: '1px solid rgba(234,242,238,.1)', borderRadius: 4, padding: '40px 44px', display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-mono)', fontSize: 16, letterSpacing: '.04em', textTransform: 'uppercase', color: '#BFE8DA' }}>
          <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#BFE8DA' }} />Freelance · {profile.location}
        </div>
        <div style={{ fontSize: 82, lineHeight: 0.92, fontWeight: 800, letterSpacing: '-0.045em', color: '#EAF2EE' }}>
          I build the APIs <span style={{ color: '#FF7A5C' }}>&amp; the AI search</span> behind them.
        </div>
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em', color: '#EAF2EE' }}>sneha<span style={{ color: '#FF7A5C' }}>/</span>dwivedi</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {tags.map((t) => <span key={t} style={{ padding: '6px 10px', background: '#143B39', color: '#9DB8B1', fontFamily: 'var(--font-mono)', fontSize: 14, borderRadius: 3 }}>{t}</span>)}
          </div>
        </div>
      </div>
      <div style={{ position: 'relative', background: '#FF7A5C', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 20, top: 18, fontFamily: 'var(--font-mono)', fontSize: 15, textTransform: 'uppercase', color: '#0A1F22' }}>It's me ↓</div>
        <div style={{ position: 'absolute', left: '50%', top: 50, width: 360, transform: 'translateX(-50%)' }}><Avatar /></div>
      </div>
    </div>
  );
}

createRoot(document.getElementById('og')!).render(<OgCard />);
