import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { profile, projects } from '../../content';
import { useFitScale } from '../../hooks/useFitScale';
import { useUi } from '../../state/ui';
import { Avatar } from '../character/Avatar';
import { AvatarSays } from '../character/AvatarSays';
import { PanelHost } from '../panels/PanelHost';
import { QueryBar } from '../query/QueryBar';
import { OrbitGuides, OrbitPlane } from './OrbitSystem';
import { TopBar } from './TopBar';

/**
 * Calm home: a hero on the left, the avatar and the orbit on the right, one top bar.
 * The detail panel only appears when something is selected.
 * 1440×900 composition, scaled to fit the window.
 */
const W = 1440;
const H = 900;
const CX = 900; // orbit centre = the sphere in the avatar's hands
const CY = 480;

export function DesktopUniverse() {
  const k = useFitScale(W, H);
  const { select, selected } = useUi();
  return (
    <main className={`stage-wrap ${selected ? 'has-panel' : ''}`}>
      <div className="stage" style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${k})` }}>
        <div className="stage-glow" style={{ left: CX - 330, top: CY - 330 }} aria-hidden="true" />

        <svg className="stage-svg" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <OrbitGuides cx={CX} cy={CY} />
        </svg>

        <div className="avatar-slot" style={{ left: CX - 210, top: CY - 415, width: 420 }}>
          <Avatar reactKey={selected} />
        </div>
        <div className="avatar-fade" style={{ left: CX - 250, top: CY + 110 }} aria-hidden="true" />

        <AvatarSays fade className="says--desktop" style={{ left: CX + 100, top: CY - 304 }} />

        <header className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span>{profile.name}</span>
        </header>
        <TopBar />

        <section className="hero" aria-labelledby="hero-name">
          <div className="kicker"><span className="avail-dot" aria-hidden="true" />OPEN TO FREELANCE · {profile.location.toUpperCase()}</div>
          <h1 id="hero-name" className="hero-name">Sneha <i>Dwivedi</i></h1>
          <p className="hero-role">Backend engineer building APIs and AI-powered systems with Python, FastAPI and Node.js.</p>
          <div className="hero-ctas">
            <Link to={`/projects/${projects[0].id}`} viewTransition className="btn-solid">
              See projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" viewTransition className="btn-line">Hire me</Link>
          </div>
          <div className="hero-search">
            <QueryBar pill />
          </div>
        </section>

        <Link to="/plain" className="plain-link" title="Every section as plain, accessible text">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 18 18"><path d="M2 4 H16 M2 9 H16 M2 14 H11" stroke="currentColor" strokeWidth="1.4" fill="none" /></svg>
          <span>PLAIN VIEW</span>
        </Link>

        {/* After the hero in the DOM so Tab order reads nav → hero → avatar → skills → panel. */}
        <button
          type="button"
          className="avatar-hit"
          style={{ left: CX - 70, top: CY - 352 }}
          onClick={() => select('about')}
          aria-label="About Sneha"
        />
        <OrbitPlane cx={CX} cy={CY} />

        <PanelHost />
      </div>
    </main>
  );
}
