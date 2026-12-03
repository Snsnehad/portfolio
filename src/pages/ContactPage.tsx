import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { useState } from 'react';
import { profile } from '../content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Avatar } from '../features/character/Avatar';
import { SceneLayout } from '../layout/SceneLayout';

export default function ContactPage() {
  useDocumentMeta();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard blocked: the mailto link still works */ }
  };

  const channels = [
    { label: 'GitHub', url: profile.github },
    { label: 'LinkedIn', url: profile.linkedin },
  ];

  return (
    <SceneLayout say={copied ? "Copied. I'll look out for your email." : "I'm taking freelance work. Tell me what you're building."} reactKey={copied ? 'copied' : 'idle'}>
      <div className="contact">
        <div className="beacon" aria-hidden="true">
          <span /><span /><span />
          <div className="beacon-avatar"><Avatar crop="bust" reactKey={copied ? 'copied' : 'idle'} /></div>
        </div>
        <div className="contact-text">
          <div className="kicker">CONTACT · FREELANCE</div>
          <h1 className="page-title">Say <i>hello</i></h1>
          <p className="page-lede">
            {profile.availability}: APIs and backend services, RAG and semantic search, MCP servers. Based in {profile.location}.
          </p>

          <ul className="channels">
            <li className="channel">
              <span className="kicker">EMAIL</span>
              {profile.email ? (
                <span className="channel-row">
                  <a href={`mailto:${profile.email}`} className="channel-value">{profile.email}</a>
                  <button type="button" className="icon-btn" onClick={copy} aria-label="Copy email address">
                    {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  </button>
                </span>
              ) : (
                <span className="channel-value is-pending">[public email to confirm]</span>
              )}
            </li>
            {channels.map((c) => (
              <li key={c.label} className="channel">
                <span className="kicker">{c.label.toUpperCase()}</span>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noreferrer" className="channel-value">{c.url.replace(/^https?:\/\//, '')} <ArrowUpRight size={14} aria-hidden="true" /></a>
                ) : (
                  <span className="channel-value is-pending">[link needed]</span>
                )}
              </li>
            ))}
            <li className="channel">
              <span className="kicker">RESUME</span>
              <a href={profile.resumePdf} download className="channel-value">Sneha_Dwivedi_Resume.pdf <Download size={14} aria-hidden="true" /></a>
            </li>
          </ul>
        </div>
      </div>
    </SceneLayout>
  );
}
