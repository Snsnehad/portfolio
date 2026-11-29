import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { roles, skills, type RoleId } from '../content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SceneLayout } from '../layout/SceneLayout';

export default function ExperiencePage() {
  useDocumentMeta('Experience', 'Four roles from 2024 to now: Yenta, Siara Technology, CV Dragon and ZA Charity Feed Foundation.');
  const journey = useMemo(() => [...roles].reverse(), []); // oldest → newest, left → right
  const skillsByRole = useMemo(() => {
    const m = new Map<RoleId, typeof skills>();
    for (const r of roles) m.set(r.id, skills.filter((s) => s.usedIn.some((u) => u.ref.kind === 'role' && u.ref.id === r.id)));
    return m;
  }, []);

  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<RoleId>(journey[0].id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setCurrent((hit.target as HTMLElement).dataset.role as RoleId);
      },
      { root: el.scrollWidth > el.clientWidth ? el : null, threshold: [0.55, 0.8] },
    );
    el.querySelectorAll('[data-role]').forEach((n) => io.observe(n));
    const onScroll = () => setProgress(el.scrollWidth > el.clientWidth ? el.scrollLeft / (el.scrollWidth - el.clientWidth) : 0);
    // Vertical wheel travels the horizontal trail on desktop.
    const onWheel = (e: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const atEnd = (e.deltaY > 0 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 1) || (e.deltaY < 0 && el.scrollLeft <= 0);
      if (atEnd) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      io.disconnect();
      el.removeEventListener('scroll', onScroll);
      el.removeEventListener('wheel', onWheel);
    };
  }, []);

  const role = roles.find((r) => r.id === current)!;
  const say = `${role.period}: ${role.title} at ${role.org}.`;

  return (
    <SceneLayout say={say} reactKey={current}>
      <header className="page-head">
        <div className="kicker">EXPERIENCE · {roles.length} ROLES · 2024 → NOW</div>
        <h1 className="page-title">The <i>trail</i></h1>
        <p className="page-lede">From backend APIs and real-time features to AI search infrastructure. Scroll to travel it.</p>
      </header>

      <div className="trail-progress" aria-hidden="true"><span style={{ width: `${Math.max(progress, 0.02) * 100}%` }} /></div>

      <div ref={track} className="journey" tabIndex={0} aria-label="Roles, oldest to newest">
        <ol className="journey-row">
          {journey.map((r, i) => (
            <li key={r.id} data-role={r.id} className={`stop ${r.id === current ? 'is-current' : ''} ${i === journey.length - 1 ? 'is-now' : ''}`}>
              <div className="stop-mark" aria-hidden="true"><span className="stop-dot" /><span className="stop-line" /></div>
              <div className="stop-year">{r.startYear}{i === journey.length - 1 ? ' · NOW' : ''}</div>
              <h2 className="stop-org">{r.org}</h2>
              <div className="stop-role">{r.title}</div>
              <div className="stop-meta">{r.period} · {r.location}</div>
              <ul className="p-bullets">{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              {skillsByRole.get(r.id)!.length > 0 && (
                <div className="stop-skills">
                  <div className="kicker">LIT IN ORBIT</div>
                  <div className="p-chips">
                    {skillsByRole.get(r.id)!.map((s) => (
                      <Link key={s.id} to={`/skills#${s.id}`} viewTransition className="chip chip--data">{s.label}</Link>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </SceneLayout>
  );
}
