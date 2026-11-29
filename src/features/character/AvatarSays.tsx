import { useEffect, useState, type CSSProperties } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { useUi } from '../../state/ui';
import { panelModel } from '../panels/model';
import { useLighting } from '../universe/useLighting';

export function useAvatarLine(): string {
  const { selected, query } = useUi();
  const { hits, querying } = useLighting();
  if (querying) {
    return hits.length
      ? `${hits.length} match${hits.length === 1 ? '' : 'es'} for “${query.trim()}”. They're lit.`
      : `Nothing in the index for “${query.trim()}”.`;
  }
  return selected ? panelModel(selected).say : "Hi, I'm Sneha. Click a glowing skill, or me.";
}

const SHOW_MS = 6000;

/**
 * The avatar's line (Sneha, first person). With `fade`, it appears when the line changes (a click, a search, or on arrival)
 * and fades after a few seconds, so it doesn't sit on screen as a permanent caption.
 */
export function AvatarSays({ className, style, fade = false }: { className?: string; style?: CSSProperties; fade?: boolean }) {
  const line = useAvatarLine();
  const reduce = usePrefersReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!fade) return;
    setVisible(true);
    const t = window.setTimeout(() => setVisible(false), reduce ? SHOW_MS * 2 : SHOW_MS);
    return () => window.clearTimeout(t);
  }, [line, fade, reduce]);

  return (
    <div className={`says ${fade ? 'says--fade' : ''} ${fade && !visible ? 'is-hidden' : ''} ${className ?? ''}`} style={style} aria-live="polite">
      <div className="says-who">SNEHA ›</div>
      <div className="says-line">{line}</div>
    </div>
  );
}
