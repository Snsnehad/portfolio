import { ArrowLeft } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { profile, projects } from '../content';
import { Avatar } from '../features/character/Avatar';
import './scene.css';

const NAV = [
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: `/projects/${projects[0].id}`, label: 'Projects', match: '/projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/contact', label: 'Contact' },
];

/**
 * Shell for every page except the universe: the way home, Sneha's avatar riding along in the
 * header with a line about the current page, and the section nav.
 */
export function SceneLayout({ say, reactKey, children, hideCompanion = false }: {
  say: string; reactKey?: string | null; children: ReactNode; hideCompanion?: boolean;
}) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
    else window.scrollTo({ top: 0 });
    // Only on page change; in-page hash changes (skills map) must not jump.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div className="scene">
      <a href="#scene-main" className="skip">Skip to content</a>
      <header className="scene-head">
        <Link to="/" viewTransition className="scene-home">
          <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
          <span>Universe</span>
        </Link>

        <div className={`companion ${hideCompanion ? 'companion--quiet' : ''}`} aria-live="polite">
          {!hideCompanion && (
            <span className="companion-face" aria-hidden="true">
              <Avatar crop="face" reactKey={reactKey} />
            </span>
          )}
          <span className="companion-line">
            <span className="says-who">SNEHA ›</span> {say}
          </span>
        </div>

        <nav aria-label="Sections" className="scene-nav">
          {NAV.map((n) => {
            const active = pathname.startsWith(n.match ?? n.to);
            return (
              <NavLink key={n.to} to={n.to} viewTransition className={`scene-link ${active ? 'is-active' : ''}`} aria-current={active ? 'page' : undefined}>
                {n.label}
              </NavLink>
            );
          })}
        </nav>
      </header>

      <main id="scene-main" className="scene-main">{children}</main>

      <footer className="scene-foot">
        <Link to="/plain">Plain view</Link>
        <span aria-hidden="true">·</span>
        <a href={profile.resumePdf} download>Resume (PDF)</a>
      </footer>
    </div>
  );
}
