import { Search, X } from 'lucide-react';
import { useId } from 'react';
import { titleOf } from '../../content';
import { useUi } from '../../state/ui';
import { useLighting } from '../universe/useLighting';

export function QueryBar({ compact = false }: { compact?: boolean }) {
  const { query, setQuery, select } = useUi();
  const { hits, querying } = useLighting();
  const id = useId();
  return (
    <div className={`query ${compact ? 'query--compact' : ''}`}>
      <label htmlFor={id} className={compact ? 'sr-only' : 'kicker query-label'}>QUERY THE UNIVERSE</label>
      <div className="query-box">
        <Search size={17} strokeWidth={1.6} aria-hidden="true" color="#3DD9FF" />
        <input
          id={id}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && hits[0]) select(hits[0].id);
            if (e.key === 'Escape') { e.stopPropagation(); setQuery(''); }
          }}
          placeholder={compact ? 'Query the universe…' : 'try “realtime”, “auth” or “vector”'}
          autoComplete="off"
          spellCheck={false}
        />
        {querying && (
          <button type="button" className="query-clear" onClick={() => setQuery('')} aria-label="Clear query">
            <X size={16} strokeWidth={1.6} aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="query-hint" aria-live="polite">
        {querying &&
          (hits.length
            ? <>{hits.length} lit · best: <b>{titleOf(hits[0].id)}</b> · BM25 over the resume · Enter opens it</>
            : <>Nothing in the index matches that.</>)}
      </div>
    </div>
  );
}
