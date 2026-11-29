import { ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router';
import { profile, roles } from '../content';
import { Nyra } from '../features/character/Nyra';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SceneLayout } from '../layout/SceneLayout';

export default function AboutPage() {
  useDocumentMeta();
  const now = roles[0];
  const e = profile.education;
  return (
    <SceneLayout say="Hi, I'm Nyra. I keep Sneha's index. Here's who she is." hideCompanion>
      <div className="about">
        <div className="about-figure">
          <Nyra />
        </div>
        <div className="about-text">
          <div className="kicker">ABOUT · NYRA SPEAKING</div>
          <h1 className="page-title">{profile.name.split(' ')[0]} <i>{profile.name.split(' ')[1]}</i></h1>
          <p className="page-sub">{profile.headline}</p>
          {profile.summary.map((t) => <p key={t} className="page-lede">{t}</p>)}

          <h2 className="p-sect">COORDINATES</h2>
          <dl className="coords">
            <div><dt className="kicker">BASED</dt><dd>{profile.location}</dd></div>
            <div><dt className="kicker">NOW</dt><dd>{now.title.replace(/ \(.*\)/, '')} at {now.org}</dd></div>
            <div><dt className="kicker">BUILDING SINCE</dt><dd>2024</dd></div>
            <div><dt className="kicker">FOCUS</dt><dd>Backend + AI search</dd></div>
            <div><dt className="kicker">AVAILABILITY</dt><dd><Link to="/contact" viewTransition>{profile.availability}</Link></dd></div>
          </dl>

          <h2 id="education" className="p-sect">EDUCATION</h2>
          <div className="p-row">
            <div className="p-row-head"><span className="p-row-title">{e.degree}</span><span className="p-row-period">{e.period}</span></div>
            <div className="p-row-meta">{e.school} · {e.place}</div>
            {e.cgpa && <div className="p-row-note">CGPA {e.cgpa}</div>}
          </div>

          <div className="cta-row">
            <Link to="/projects/medisuperbot" viewTransition className="btn-solid">Enter MediSuperBot <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link to="/experience" viewTransition className="btn-line">Travel the trail <ArrowRight size={14} aria-hidden="true" /></Link>
            <a href={profile.resumePdf} download className="btn-line">Resume (PDF) <Download size={14} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </SceneLayout>
  );
}
