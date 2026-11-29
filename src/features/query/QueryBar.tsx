import { Search, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { titleOf } from '../../content';
import { useUi } from '../../state/ui';
import { useLighting } from '../universe/useLighting';

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

/**
 * BM25 search over the portfolio. `pill` starts as a small "Search my work" button that
 * opens into the field (also on Ctrl/⌘ K or "/"); `compact` is the always-open phone version.
 */
export function QueryBar({ compact = false, pill = false }: { compact?: boolean; pill?: boolean }) {
  const { query, setQuery, select } = useUi();
  const { hits, querying } = useLighting();
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(!pill);

  useEffect(() => {
    if (!pill) return;
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest?.('input, textarea, [contenteditable="true"]');
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setOpen(true);
        requestAnimationFrame(() => input.current?.focus());
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pill]);

  if (pill && !open) {
    return (
      <button
        type="button"
        className="query-pill"
        onClick={() => { setOpen(true); requestAnimationFrame(() => input.current?.focus()); }}
      >
        <Search size={15} strokeWidth={1.7} aria-hidden="true" />
        <span>Search my work</span>
        <kbd>{isMac ? '⌘' : 'Ctrl'} K</kbd>
      </button>
    );
  }

  const close = () => {
    setQuery('');
    if (pill) setOpen(false);
  };

  return (
    <div className={`query ${compact ? 'query--compact' : ''} ${pill ? 'query--pill' : ''}`}>
      <label htmlFor={id} className={compact || pill ? 'sr-only' : 'kicker query-label'}>Search my work</label>
      <div className="query-box">
        <Search size={17} strokeWidth={1.6} aria-hidden="true" color="#3DD9FF" />
        <input
          ref={input}
          id={id}
          type="search"
          value={query}
          autoFocus={pill}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && hits[0]) select(hits[0].id);
            if (e.key === 'Escape') { e.stopPropagation(); close(); }
          }}
          onBlur={() => { if (pill && !query.trim()) setOpen(false); }}
          placeholder={compact ? 'Search my work…' : 'try “realtime”, “auth” or “vector”'}
          autoComplete="off"
          spellCheck={false}
        />
        {(querying || pill) && (
          <button type="button" className="query-clear" onMouseDown={(e) => e.preventDefault()} onClick={close} aria-label={pill ? 'Close search' : 'Clear search'}>
            <X size={16} strokeWidth={1.6} aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="query-hint" aria-live="polite">
        {querying &&
          (hits.length
            ? <>{hits.length} lit · best: <b>{titleOf(hits[0].id)}</b> · Enter opens it</>
            : <>Nothing in the index matches that.</>)}
      </div>
    </div>
  );
}
