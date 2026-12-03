import { useEffect, useState, type CSSProperties } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { useUi } from '../../state/ui';
import { panelModel } from '../panels/model';
import { useLighting } from '../universe/useLighting';

const WELCOMED_KEY = 'snsmile:welcomed';

function timeGreeting(): string {
  const h = new Date().getHours();
  if (h < 5) return 'Hello';
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

/** True on the visitor's first look at the home page this session (read-only; marked in an effect). */
function useFirstVisit(): boolean {
  const [first] = useState(() => {
    try { return !sessionStorage.getItem(WELCOMED_KEY); } catch { return true; }
  });
  useEffect(() => {
    try { sessionStorage.setItem(WELCOMED_KEY, '1'); } catch { /* storage blocked: greet every time */ }
  }, []);
  return first;
}

export function useAvatarLine(): string {
  const { selected, query } = useUi();
  const { hits, querying } = useLighting();
  const first = useFirstVisit();
  if (querying) {
    return hits.length
      ? `${hits.length} match${hits.length === 1 ? '' : 'es'} for “${query.trim()}”. They're lit.`
      : `Nothing in the index for “${query.trim()}”.`;
  }
  if (selected) return panelModel(selected).say;
  return first
    ? `${timeGreeting()}, and welcome! Thanks for stopping by. I'm Sneha, a backend engineer. Have a look around, or click me.`
    : "Welcome back. Click me and I'll tell you more.";
}

const SHOW_MS = 6000;
const WELCOME_MS = 10000;

/**
 * The avatar's line (Sneha, first person). With `fade`, it appears when the line changes (a click, a search,
 * or the welcome on arrival) and fades after a few seconds, so it doesn't sit on screen as a permanent caption.
 */
export function AvatarSays({ className, style, fade = false }: { className?: string; style?: CSSProperties; fade?: boolean }) {
  const line = useAvatarLine();
  const reduce = usePrefersReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!fade) return;
    setVisible(true);
    const base = line.includes('welcome!') ? WELCOME_MS : SHOW_MS;
    const t = window.setTimeout(() => setVisible(false), reduce ? base * 2 : base);
    return () => window.clearTimeout(t);
  }, [line, fade, reduce]);

  return (
    <div className={`says ${fade ? 'says--fade' : ''} ${fade && !visible ? 'is-hidden' : ''} ${className ?? ''}`} style={style} aria-live="polite">
      <div className="says-who">SNEHA ›</div>
      <div className="says-line">{line}</div>
    </div>
  );
}
