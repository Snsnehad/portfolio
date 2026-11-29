import type { FlowStep } from '../../content';

/** Compact flow for previews: nodes joined by arrows, one packet travelling the track. */
export function ArchitectureFlow({ steps }: { steps: FlowStep[] }) {
  return (
    <figure className="flow" aria-label={`Data flow: ${steps.map((s) => s.label).join(', then ')}`}>
      <ol className="flow-steps">
        {steps.map((s, i) => (
          <li key={s.label} className="flow-step">
            <span className="flow-node">{s.label}</span>
            {i < steps.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>
      <div className="flow-track" aria-hidden="true">
        <span className="flow-packet" />
      </div>
    </figure>
  );
}

/** Full-size, clickable pipeline for project pages. The packet sits on the active stage. */
export function PipelineExplorer({ steps, active, onSelect }: { steps: FlowStep[]; active: number; onSelect: (i: number) => void }) {
  const n = steps.length;
  return (
    <div className="pipe">
      <div className="pipe-scroll">
        <ol className="pipe-row" style={{ gridTemplateColumns: `repeat(${n}, minmax(118px, 1fr))` }}>
          {steps.map((s, i) => (
            <li key={s.label}>
              <button
                type="button"
                className={`pipe-node ${i === active ? 'is-active' : ''} ${i < active ? 'is-past' : ''}`}
                onClick={() => onSelect(i)}
                aria-pressed={i === active}
              >
                <span className="pipe-idx">{String(i + 1).padStart(2, '0')}</span>
                <span className="pipe-label">{s.label}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="pipe-track" aria-hidden="true">
          <span className="pipe-fill" style={{ width: `${((active + 0.5) / n) * 100}%` }} />
          <span className="pipe-packet" style={{ left: `${((active + 0.5) / n) * 100}%` }} />
        </div>
      </div>
      <div className="pipe-detail" aria-live="polite">
        <div className="kicker">STAGE {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</div>
        <div className="pipe-detail-title">{steps[active].label}</div>
        <p className="pipe-detail-note">{steps[active].note}</p>
      </div>
    </div>
  );
}
