import { Download, Network, Orbit, Radio, User, X } from 'lucide-react';
import { useEffect, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from 'react';
import { Link } from 'react-router';
import { profile, projects, skills, type ItemId } from '../../content';
import { useFitScale } from '../../hooks/useFitScale';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { useUi } from '../../state/ui';
import { Avatar } from '../character/Avatar';
import { AvatarSays } from '../character/AvatarSays';
import { ItemPanel } from '../panels/ItemPanel';
import { panelModel } from '../panels/model';
import { QueryBar } from '../query/QueryBar';
import { useLighting } from './useLighting';

/** Core skills sit on the half-arc behind the avatar's head (positions in the 390-wide stage). */
const ARC_ORBS: { id: ItemId; x: number; y: number }[] = [
  { id: 'qdrant', x: 64, y: 150 },
  { id: 'hybrid', x: 126, y: 77 },
  { id: 'rag', x: 266, y: 77 },
  { id: 'mcp', x: 328, y: 150 },
];

const CLOSE_MS = 260;

/**
 * Bottom sheet (CSS animated). Stays mounted for the close animation, traps focus
 * while open, and closes when dragged down by the handle more than 120px.
 */
function Sheet() {
  const { selected, select } = useUi();
  const reduce = usePrefersReducedMotion();
  const [shown, setShown] = useState<ItemId | null>(selected);
  const [closing, setClosing] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y0: number; dy: number } | null>(null);

  useEffect(() => {
    if (selected) {
      setShown(selected);
      setClosing(false);
      return;
    }
    if (!shown) return;
    setClosing(true);
    const t = window.setTimeout(() => { setShown(null); setClosing(false); }, reduce ? 0 : CLOSE_MS);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  useFocusTrap(sheet, !!selected);

  if (!shown) return null;

  const onDown = (e: RPointerEvent) => {
    if (reduce) return;
    drag.current = { y0: e.clientY, dy: 0 };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: RPointerEvent) => {
    if (!drag.current || !sheet.current) return;
    drag.current.dy = Math.max(0, e.clientY - drag.current.y0);
    sheet.current.style.transform = `translateY(${drag.current.dy}px)`;
  };
  const onUp = () => {
    if (!drag.current || !sheet.current) return;
    const { dy } = drag.current;
    drag.current = null;
    sheet.current.style.transform = '';
    if (dy > 120) select(null);
  };

  return (
    <>
      <div className={`m-scrim ${closing ? 'is-closing' : ''}`} onClick={() => select(null)} />
      <div
        ref={sheet}
        className={`m-sheet ${closing ? 'is-closing' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        tabIndex={-1}
      >
        <div className="m-sheet-grab" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          <div className="m-sheet-handle" aria-hidden="true" />
        </div>
        <button type="button" className="frame-close" onClick={() => select(null)} aria-label="Close">
          <X size={18} strokeWidth={1.6} aria-hidden="true" />
        </button>
        <div className="m-sheet-scroll">
          <ItemPanel key={shown} model={panelModel(shown)} headingId="sheet-title" onPick={select} />
        </div>
      </div>
    </>
  );
}

function DockLink({ to, label, icon }: { to: string; label: string; icon: ReactNode }) {
  return (
    <Link to={to} viewTransition className="dock-btn">
      {icon}
      <span>{label}</span>
    </Link>
  );
}

export function MobileUniverse() {
  const k = useFitScale(390, null, 1.15);
  const { select, selected } = useUi();
  const { classFor } = useLighting();
  return (
    <main className="m-root">
      <header className="m-head">
        <div>
          <h1 className="m-name">Sneha <i>Dwivedi</i></h1>
          <div className="kicker"><span className="avail-dot" aria-hidden="true" />OPEN TO FREELANCE</div>
        </div>
        <Link to="/plain" className="m-plain" aria-label="Plain view: every section as text">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><path d="M2 4 H16 M2 9 H16 M2 14 H11" stroke="#9A9183" strokeWidth="1.4" fill="none" /></svg>
        </Link>
      </header>

      <div className="m-stage-box" style={{ height: 410 * k }}>
        <div className="m-stage" style={{ transform: `translateX(-50%) scale(${k})` }}>
          <svg className="m-arcs" width="390" height="410" viewBox="0 0 390 410" aria-hidden="true">
            <circle cx="196" cy="230" r="190" fill="rgba(154, 145, 131,.10)" />
            <path d="M21 198 A175 175 0 0 1 371 198" fill="none" stroke="rgba(154, 145, 131,.38)" strokeDasharray="2 6" />
            <path d="M56 198 A140 140 0 0 1 336 198" fill="none" stroke="rgba(232, 163, 61,.45)" />
          </svg>
          <div className="m-avatar">
            <Avatar reactKey={selected} />
          </div>
          <div className="m-fade" aria-hidden="true" />
          <button type="button" className="avatar-hit avatar-hit--m" onClick={() => select('about')} aria-label="About Sneha" />
          {ARC_ORBS.map((o) => {
            const s = skills.find((x) => x.id === o.id)!;
            return (
              <button
                key={o.id} type="button" className={`orb orb--core m-orb ${classFor(o.id)}`}
                style={{ left: o.x, top: o.y }} onClick={() => select(o.id)}
              >
                <span className="orb-dot" aria-hidden="true" />
                <span className="orb-label">{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AvatarSays className="says--m" />

      <nav className="m-strip" aria-label="All skills">
        <div className="kicker m-pad">ORBIT · SWIPE ›</div>
        <div className="m-strip-row">
          {skills.map((s) => (
            <button key={s.id} type="button" className={`sk ${classFor(s.id)}`} onClick={() => select(s.id)}>
              <span className="sk-dot" aria-hidden="true" />{s.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="m-pad"><QueryBar compact /></div>

      <section className="m-pad m-projects" aria-label="Projects">
        <div className="kicker">PROJECTS</div>
        <div className="m-projects-row">
          {projects.map((p) => (
            <button key={p.id} type="button" className={`m-proj ${classFor(p.id)}`} onClick={() => select(p.id)}>
              <span className="m-proj-dot" aria-hidden="true" />
              <span className="m-proj-name">{p.title}</span>
            </button>
          ))}
        </div>
      </section>

      <nav className="dock" aria-label="Sections">
        <DockLink to="/about" label="ABOUT" icon={<User size={20} strokeWidth={1.4} aria-hidden="true" />} />
        <DockLink to="/experience" label="WORK" icon={<Orbit size={20} strokeWidth={1.4} aria-hidden="true" />} />
        <DockLink to="/skills" label="SKILLS" icon={<Network size={20} strokeWidth={1.4} aria-hidden="true" />} />
        <a className="dock-btn" href={profile.resumePdf} download>
          <Download size={20} strokeWidth={1.4} aria-hidden="true" />
          <span>RESUME</span>
        </a>
        <DockLink to="/contact" label="CONTACT" icon={<Radio size={20} strokeWidth={1.4} aria-hidden="true" />} />
      </nav>

      <Sheet />
    </main>
  );
}
