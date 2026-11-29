import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import type { ItemId } from '../../content';
import { ArchitectureFlow } from '../projects/ArchitectureFlow';
import type { Chip, PanelModel } from './model';

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="p-section">
      <h3 className="p-sect">{label}</h3>
      {children}
    </section>
  );
}

function Chips({ chips, onPick }: { chips: Chip[]; onPick?: (id: ItemId) => void }) {
  return (
    <div className="p-chips">
      {chips.map((c) => (
        <button key={c.id} type="button" className={`chip chip--${c.tone}`} onClick={() => onPick?.(c.id)} disabled={!onPick}>
          {c.label}
        </button>
      ))}
    </div>
  );
}

/** Content of a preview panel (home) or the skill detail (skills page). */
export function ItemPanel({ model, headingId, onPick }: { model: PanelModel; headingId: string; onPick?: (id: ItemId) => void }) {
  const m = model;
  return (
    <article className="p-body">
      <div className="kicker">{m.kicker}</div>
      <h2 id={headingId} className="p-title">{m.title}</h2>
      {m.sub && <div className="p-sub">{m.sub}</div>}
      {m.paragraphs.map((t) => (
        <p key={t} className="p-text">{t}</p>
      ))}

      {m.enter && (
        <Link to={m.enter.to} viewTransition className="enter">
          <span>{m.enter.label}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}

      {m.flow && (
        <Section label="ARCHITECTURE · SCHEMATIC">
          <ArchitectureFlow steps={m.flow} />
        </Section>
      )}

      {m.bullets && (
        <Section label={m.bulletsLabel ?? 'DETAILS'}>
          <ul className="p-bullets">{m.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
        </Section>
      )}

      {m.rows && (
        <Section label={m.rowsLabel ?? 'DETAILS'}>
          <div className="p-rows">
            {m.rows.map((r) => (
              <div key={r.title + (r.meta ?? '')} className="p-row">
                <div className="p-row-head">
                  <span className="p-row-title">{r.title}</span>
                  {r.period && <span className="p-row-period">{r.period}</span>}
                </div>
                {r.meta && <div className="p-row-meta">{r.meta}</div>}
                {r.note && <div className="p-row-note">{r.note}</div>}
                {r.bullets && <ul className="p-bullets p-bullets--tight">{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              </div>
            ))}
          </div>
        </Section>
      )}

      {m.chips && m.chips.length > 0 && (
        <Section label={m.chipsLabel ?? 'RELATED'}>
          <Chips chips={m.chips} onPick={onPick} />
        </Section>
      )}

      {m.projectChips && m.projectChips.length > 0 && (
        <Section label="CONNECTED PROJECTS">
          <Chips chips={m.projectChips} onPick={onPick} />
        </Section>
      )}

      {m.links && (
        <Section label="LINKS">
          <ul className="p-links">
            {m.links.map((l) => (
              <li key={l.label}>
                {l.url ? (
                  <a className="p-link" href={l.url} {...(l.download ? { download: '' } : { target: '_blank', rel: 'noreferrer' })}>
                    {l.label}
                    {l.download ? <Download size={14} aria-hidden="true" /> : <ArrowUpRight size={14} aria-hidden="true" />}
                  </a>
                ) : (
                  <span className="p-link is-pending">{l.label} <span className="p-pending">[link needed]</span></span>
                )}
              </li>
            ))}
          </ul>
        </Section>
      )}
    </article>
  );
}
