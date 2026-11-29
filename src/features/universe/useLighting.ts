import { useMemo } from 'react';
import type { ItemId } from '../../content';
import { useUi } from '../../state/ui';
import { litBy } from '../panels/model';
import { search, type Hit } from '../query/bm25';

/** Works out each object's light state: selected, neighbour, query hit, or dimmed. */
export function useLighting() {
  const { selected, query } = useUi();
  const lit = useMemo(() => litBy(selected), [selected]);
  const hits: Hit[] = useMemo(() => search(query), [query]);
  const hitIds = useMemo(() => new Set<ItemId>(hits.map((h) => h.id)), [hits]);
  const querying = query.trim().length > 0;

  const classFor = (id: ItemId): string => {
    const c: string[] = [];
    if (id === selected) c.push('is-on');
    else if (lit.has(id)) c.push('is-nb');
    if (querying) c.push(hitIds.has(id) ? 'is-hit' : 'is-dim');
    return c.join(' ');
  };

  return { classFor, hits, querying };
}
