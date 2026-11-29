import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { isProject, projectById, projects, skillById } from '../content';
import { PipelineExplorer } from '../features/projects/ArchitectureFlow';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SceneLayout } from '../layout/SceneLayout';
import NotFoundPage from './NotFoundPage';

const ROMAN = ['I', 'II', 'III'];

export default function ProjectPage() {
  const { id = '' } = useParams();
  if (!isProject(id)) return <NotFoundPage />;
  return <ProjectScene key={id} id={id} />;
}

function ProjectScene({ id }: { id: keyof typeof projectById }) {
  const p = projectById[id];
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(!reduced);
  useDocumentMeta(p.title, `${p.title}: ${p.sub}. ${p.problem}`);

  // The packet walks the pipeline on its own until the visitor takes over.
  useEffect(() => {
    if (!auto) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % p.flow.length), 2600);
    return () => window.clearInterval(t);
  }, [auto, p.flow.length]);

  const idx = projects.findIndex((x) => x.id === id);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const say = auto ? p.say : `Stage ${step + 1}: ${p.flow[step].label}.`;

  return (
    <SceneLayout say={say} reactKey={`${id}-${step}`}>
      <article className="proj">
        <header className="proj-hero">
          <div className="proj-numeral" aria-hidden="true">{ROMAN[p.order - 1]}</div>
          <div className="kicker">PROJECT · SYSTEM {ROMAN[p.order - 1]} OF {ROMAN[projects.length - 1]}</div>
          <h1 className="page-title">{p.title}</h1>
          <p className="page-sub">{p.sub}</p>
          <p className="page-lede">{p.problem}</p>
          <ul className="proj-links">
            {p.links.map((l) => (
              <li key={l.label}>
                {l.url ? (
                  <a className="btn-line" href={l.url} target="_blank" rel="noreferrer">{l.label} <ArrowUpRight size={14} aria-hidden="true" /></a>
                ) : (
                  <span className="btn-line is-pending">{l.label} <span className="p-pending">[link needed]</span></span>
                )}
              </li>
            ))}
          </ul>
        </header>

        <section className="proj-section" aria-labelledby="pipe-h">
          <div className="sect-head">
            <h2 id="pipe-h" className="p-sect">ARCHITECTURE · CLICK A STAGE</h2>
          </div>
          <PipelineExplorer steps={p.flow} active={step} onSelect={(i) => { setAuto(false); setStep(i); }} />
          <p className="fine">Schematic drawn from the resume. {auto ? 'Playing; click any stage to take over.' : ''}</p>
        </section>

        <div className="proj-grid">
          <section className="proj-section" aria-labelledby="built-h">
            <h2 id="built-h" className="p-sect">WHAT SHE BUILT</h2>
            <ul className="p-bullets p-bullets--lg">{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
          </section>
          <section className="proj-section" aria-labelledby="stack-h">
            <h2 id="stack-h" className="p-sect">SKILLS IN ORBIT</h2>
            <div className="p-chips">
              {p.skills.map((s) => (
                <Link key={s} to={`/skills#${s}`} viewTransition className="chip chip--data">{skillById[s].title}</Link>
              ))}
            </div>
            <p className="fine">{p.meta}</p>
          </section>
        </div>

        <nav className="pager" aria-label="Other projects">
          <Link to={`/projects/${prev.id}`} viewTransition className="pager-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span><span className="kicker">PREVIOUS SYSTEM</span><span className="pager-name">{prev.title}</span></span>
          </Link>
          <Link to={`/projects/${next.id}`} viewTransition className="pager-link pager-link--next">
            <span><span className="kicker">NEXT SYSTEM</span><span className="pager-name">{next.title}</span></span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      </article>
    </SceneLayout>
  );
}
