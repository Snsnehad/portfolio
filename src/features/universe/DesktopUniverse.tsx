import { Link } from 'react-router';
import { profile } from '../../content';
import { useFitScale } from '../../hooks/useFitScale';
import { useUi } from '../../state/ui';
import { Nyra } from '../character/Nyra';
import { NyraSays } from '../character/NyraSays';
import { PanelHost } from '../panels/PanelHost';
import { QueryBar } from '../query/QueryBar';
import { OrbitGuides, OrbitPlane } from './OrbitSystem';
import { ExperienceTrail, ProjectSystems, Satellites, SmallStations } from './Stations';

/** The 1440×900 composition from the approved canvas, scaled to fit the window. */
const W = 1440;
const H = 900;
const CX = 630;
const CY = 480;

export function DesktopUniverse() {
  const k = useFitScale(W, H);
  const { select, selected } = useUi();
  return (
    <main className="stage-wrap">
      <div className="stage" style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${k})` }}>
        <div className="stage-glow" aria-hidden="true" />

        <svg className="stage-svg" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <OrbitGuides cx={CX} cy={CY} />
          <path d="M694 214 L724 196" stroke="rgba(255,111,174,.6)" />
        </svg>

        <div className="nyra-slot" style={{ left: 420, top: 65, width: 420 }}>
          <Nyra reactKey={selected} />
        </div>
        <div className="nyra-fade" aria-hidden="true" />

        <NyraSays className="says--desktop" />
        <button type="button" className="nyra-hit" onClick={() => select('about')} aria-label="About Sneha: talk to Nyra" />


        <header className="ident">
          <div className="kicker"><span className="avail-dot" aria-hidden="true" />OPEN TO FREELANCE · {profile.location.toUpperCase()}</div>
          <h1 className="ident-name">Sneha <i>Dwivedi</i></h1>
          <p className="ident-role">{profile.headline}</p>
          <p className="ident-hint">Click anything that glows — or click her.</p>
        </header>

        <ExperienceTrail />
        <ProjectSystems />
        <SmallStations />
        <Link to="/plain" className="plain-link" title="Every section as plain, accessible text">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><path d="M2 4 H16 M2 9 H16 M2 14 H11" stroke="#8FA2FF" strokeWidth="1.4" fill="none" /></svg>
          <span>PLAIN VIEW</span>
        </Link>

        {/* After the stations in the DOM so Tab order reads naturally; stacking is handled by z-index. */}
        <OrbitPlane cx={CX} cy={CY} />

        <div className="query-slot">
          <QueryBar />
        </div>

        <PanelHost />
        <Satellites />
      </div>
    </main>
  );
}
