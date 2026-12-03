import { ArrowUpRight, ChevronDown, Download } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { profile, roles, skills, type Role, type RoleId } from '../content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SceneLayout } from '../layout/SceneLayout';

/**
 * Work history as one vertical list, newest first (NN/g: people scan, rarely scroll sideways).
 * Each role shows two highlights; the rest are one click away (progressive disclosure, one level).
 * Dates sit in a quiet left column so the left edge of each line carries the meaning.
 */
const MAX_TAGS = 4;

function tagsFor(id: RoleId) {
  return skills.filter((s) => s.usedIn.some((u) => u.ref.kind === 'role' && u.ref.id === id)).slice(0, MAX_TAGS);
}

function split(r: Role) {
  const pick = r.highlights ?? [0, 1];
  return {
    top: pick.map((i) => r.bullets[i]).filter(Boolean),
    rest: r.bullets.filter((_, i) => !pick.includes(i)),
  };
}

function RoleEntry({ role, current }: { role: Role; current: boolean }) {
  const [open, setOpen] = useState(false);
  const { top, rest } = split(role);
  const tags = tagsFor(role.id);
  const panelId = `xp-more-${role.id}`;
  return (
    <li className={`xp-role ${current ? 'is-current' : ''}`}>
      <div className="xp-when">
        {current && <span className="xp-now"><span className="avail-dot" aria-hidden="true" />Now</span>}
        <span>{role.period.replace('Present', 'now')}</span>
        <span className="xp-where">{role.location}</span>
      </div>
      <div className="xp-body">
        <h2 className="xp-org">{role.org}</h2>
        <p className="xp-title">{role.title}</p>
        {role.links && role.links.length > 0 && (
          <p className="xp-links">
            {role.links.filter((l) => l.url).map((l) => (
              <a key={l.label} href={l.url ?? undefined} target="_blank" rel="noreferrer">{l.label} <ArrowUpRight size={13} aria-hidden="true" /></a>
            ))}
          </p>
        )}
        <ul className="xp-points">
          {top.map((b) => <li key={b}>{b}</li>)}
        </ul>
        {rest.length > 0 && (
          <>
            <ul id={panelId} className="xp-points xp-points--more" hidden={!open}>
              {rest.map((b) => <li key={b}>{b}</li>)}
            </ul>
            <button type="button" className="xp-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
              {open ? 'Less' : `More (+${rest.length})`}
              <ChevronDown size={14} aria-hidden="true" className={open ? 'is-flipped' : ''} />
            </button>
          </>
        )}
        {tags.length > 0 && (
          <p className="xp-tags">
            {tags.map((t, i) => (
              <span key={t.id}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                <Link to={`/skills#${t.id}`} viewTransition>{t.label}</Link>
              </span>
            ))}
          </p>
        )}
      </div>
    </li>
  );
}

export default function ExperiencePage() {
  useDocumentMeta();
  return (
    <SceneLayout say="Newest first. Open any role for the full list." reactKey="experience">
      <div className="xp">
        <header className="page-head xp-head">
          <div className="kicker">EXPERIENCE · {roles.length} ROLES · SINCE 2024</div>
          <h1 className="page-title">Work, <i>newest first</i></h1>
          <p className="page-lede">From backend APIs and real-time features to AI search infrastructure.</p>
        </header>

        <ol className="xp-list">
          {roles.map((r, i) => <RoleEntry key={r.id} role={r} current={i === 0} />)}
        </ol>

        <p className="xp-resume">
          <a href={profile.resumePdf} download className="btn-line">Full résumé (PDF) <Download size={14} aria-hidden="true" /></a>
          <Link to="/projects/medisuperbot" viewTransition className="xp-next">See the projects <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </p>
      </div>
    </SceneLayout>
  );
}
