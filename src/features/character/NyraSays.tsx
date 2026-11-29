import { useUi } from '../../state/ui';
import { panelModel } from '../panels/model';
import { useLighting } from '../universe/useLighting';

export function useNyraLine(): string {
  const { selected, query } = useUi();
  const { hits, querying } = useLighting();
  if (querying) {
    return hits.length
      ? `${hits.length} match${hits.length === 1 ? '' : 'es'} for “${query.trim()}”. They're lit.`
      : `Nothing in the index for “${query.trim()}”.`;
  }
  return selected ? panelModel(selected).say : 'Select anything that glows. Or ask me below.';
}

export function NyraSays({ className }: { className?: string }) {
  const line = useNyraLine();
  return (
    <div className={`says ${className ?? ''}`} aria-live="polite">
      <div className="says-who">NYRA ›</div>
      <div className="says-line">{line}</div>
    </div>
  );
}
