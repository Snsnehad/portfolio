import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router';
import { isProject, isSkill, profile, projectById, roleById, type ItemId } from '../../content';
import { useLighting } from '../universe/useLighting';
import { Avatar } from '../character/Avatar';
import { useAvatarLine } from '../character/AvatarSays';
import { QueryBar } from '../query/QueryBar';
import { TopBar } from '../universe/TopBar';
import './bento.css';

const yenta = roleById.yenta;
const ext = { target: '_blank', rel: 'noreferrer' } as const;

/** Things Sneha tells visitors when they click her, in order. Résumé facts only. */
const FACTS: ReactNode[] = [
  <>At Yenta I build the backend APIs and the AI venue search. Have a look at <a href="https://www.yentaknows.com" {...ext}>yentaknows.com</a> and the <a href="https://partners.yentaknows.ai" {...ext}>partner dashboard</a>.</>,
  <>Before that I built multi-role auth, orders and tax workflows for LedgerFace. It's live at <a href="https://ledgerface.com" {...ext}>ledgerface.com</a>.</>,
  <>My side project MediSuperBot answers questions from medical PDFs: RAG with FastAPI, Gemini, Pinecone and Groq. <Link to="/projects/medisuperbot" viewTransition>See how it works</Link>.</>,
  <>I've used JWT and role-based access control in every job so far. Auth is the part I never skip.</>,
  <>I take freelance work: backend APIs, AI search and RAG, deploys and speed-ups. <Link to="/contact" viewTransition>Tell me what you're building</Link>.</>,
];

/** Where a search hit lives now that the home page has no detail panel. */
function useGo() {
  const navigate = useNavigate();
  return (id: ItemId) => {
    if (isSkill(id)) return navigate(`/skills#${id}`, { viewTransition: true });
    if (isProject(id)) return navigate(`/projects/${id}`, { viewTransition: true });
    switch (id) {
      case 'resume': window.location.href = profile.resumePdf; return;
      case 'github': if (profile.github) window.open(profile.github, '_blank', 'noreferrer'); return;
      case 'linkedin': if (profile.linkedin) window.open(profile.linkedin, '_blank', 'noreferrer'); return;
      case 'education': return navigate('/about#education', { viewTransition: true });
      default: return navigate(`/${id}`, { viewTransition: true });
    }
  };
}

/**
 * The home page as a bento grid: the pitch, Sneha's avatar (click her and she tells you more),
 * her speech, résumé numbers, services, and live work. One responsive layout for every screen.
 */
export function BentoHome() {
  const go = useGo();
  const { querying } = useLighting();
  const greeting = useAvatarLine();
  const [fact, setFact] = useState(-1);
  const talk = () => setFact((f) => (f + 1) % FACTS.length);
  const line = querying || fact < 0 ? greeting : FACTS[fact];

  return (
    <div className="bento-page">
      <a href="#bento-main" className="skip">Skip to content</a>
      <header className="bento-head">
        <Link to="/" className="bento-logo" aria-label={`${profile.name}, home`}>sneha<span aria-hidden="true">/</span>dwivedi</Link>
        <TopBar />
        <Link to="/contact" viewTransition className="b-btn b-btn--coral b-btn--sm">Hire me</Link>
      </header>

      <main id="bento-main" className="bento">
        <section className="tile tile--hero" aria-labelledby="hero-title">
          <div className="b-kicker b-kicker--mint"><span className="b-dot" aria-hidden="true" />Available for freelance · {profile.location}</div>
          <h1 id="hero-title" className="b-hero-title">I build the APIs <span>&amp; the AI search</span> behind them.</h1>
          <p className="b-lede">Backend &amp; AI engineer. Python and Node backends with tight auth and clean data, plus retrieval that finds the right answer.</p>
          <div className="b-ctas">
            <Link to="/contact" viewTransition className="b-btn b-btn--coral">Start a project <ArrowRight size={17} aria-hidden="true" /></Link>
            <a href="#work" className="b-btn b-btn--line">See the work</a>
          </div>
          <div className="b-search"><QueryBar pill onPick={go} /></div>
        </section>

        <div className="tile tile--avatar">
          <span className="b-kicker b-kicker--dark" aria-hidden="true">It's me ↓</span>
          <button type="button" className="b-avatar-btn" onClick={talk} aria-label="Ask Sneha to tell you more">
            <Avatar reactKey={String(fact)} />
          </button>
        </div>

        <section className="tile tile--says" aria-label="Sneha says">
          <div className="b-kicker b-kicker--dark">sneha ›</div>
          <p className="b-says" aria-live="polite">{line}</p>
          <button type="button" className="b-more" onClick={talk}>
            {fact < 0 ? 'Tell me more' : fact === FACTS.length - 1 ? 'Start over' : 'And?'} <ArrowRight size={15} aria-hidden="true" />
          </button>
        </section>

        {profile.proof.map((p) => (
          <div key={p.value} className="tile tile--stat">
            <span className="b-stat">{p.value}</span>
            <span className="b-stat-label">{p.label} · {p.where}</span>
          </div>
        ))}

        <section className="tile tile--services-head" aria-labelledby="services-title">
          <div className="b-kicker b-kicker--mint">Services</div>
          <h2 id="services-title" className="b-h2">What I can build for you</h2>
          <div className="b-aside">
            <span className="b-face" aria-hidden="true"><Avatar crop="face" /></span>
            <span><b>sneha ›</b> Not sure which you need? <Link to="/contact" viewTransition>Tell me the problem</Link>.</span>
          </div>
        </section>
        <ul className="tile tile--services" aria-label="Services">
          {profile.services.map((s, i) => (
            <li key={s.id}>
              <span className="b-kicker b-kicker--coral">{String(i + 1).padStart(2, '0')} · {s.id}</span>
              <h3 className="b-h3">{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>

        <h2 id="work" className="sr-only">Work</h2>
        <article className="tile tile--work">
          <span className="b-kicker b-kicker--mint">Now · {yenta.org}</span>
          <h3 className="b-work-title">AI venue discovery</h3>
          <p>Backend APIs, Qdrant semantic search and MCP tools behind Yenta's venue platform.</p>
          <div className="b-links">
            {yenta.links?.filter((l) => l.url).map((l) => <a key={l.label} href={l.url ?? undefined} {...ext}>{l.label} <ArrowUpRight size={14} aria-hidden="true" /></a>)}
            <Link to="/experience" viewTransition>The role</Link>
          </div>
        </article>
        {(['ledgerface', 'medisuperbot'] as const).map((id) => {
          const p = projectById[id];
          const live = p.links.find((l) => l.label === 'Live');
          return (
            <article key={id} className="tile tile--work">
              <span className="b-kicker b-kicker--mint">Live · {id === 'ledgerface' ? 'Siara Technology' : 'Personal'}</span>
              <h3 className="b-work-title">{p.title}</h3>
              <p>{id === 'ledgerface' ? 'Buyer, Seller, Vendor and Admin. JWT and RBAC, orders, tax and lifecycle workflows.' : 'Ask questions of medical PDFs. RAG with FastAPI, Gemini embeddings, Pinecone and Groq.'}</p>
              <div className="b-links">
                {live?.url && <a href={live.url} {...ext}>{id === 'medisuperbot' ? 'Try it' : 'ledgerface.com'} <ArrowUpRight size={14} aria-hidden="true" /></a>}
                <Link to={`/projects/${id}`} viewTransition>How I built it</Link>
              </div>
            </article>
          );
        })}
      </main>

      <footer className="bento-foot">
        <span>{profile.name} · {profile.headline}</span>
        <span className="bento-foot-links">
          {profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
          <a href={profile.resumePdf} download>Resume <Download size={13} aria-hidden="true" /></a>
          <Link to="/plain">Plain view</Link>
        </span>
      </footer>
    </div>
  );
}
