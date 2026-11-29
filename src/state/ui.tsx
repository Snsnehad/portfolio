import { createContext, useContext, useEffect, useMemo, useReducer, type Dispatch, type ReactNode } from 'react';
import { isItemId, type ItemId } from '../content';

/** Phones, and portrait tablets, get the mobile composition. */
export const MOBILE_QUERY = '(max-width: 899px), (max-aspect-ratio: 3/4)';

interface UiState {
  selected: ItemId | null;
  query: string;
}

type UiAction = { type: 'select'; id: ItemId | null } | { type: 'query'; query: string };

function reducer(state: UiState, action: UiAction): UiState {
  switch (action.type) {
    case 'select':
      return state.selected === action.id ? state : { ...state, selected: action.id };
    case 'query':
      return { ...state, query: action.query };
  }
}

function fromHash(): ItemId | null {
  const id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
  return isItemId(id) ? id : null;
}

const Ctx = createContext<{ state: UiState; dispatch: Dispatch<UiAction> } | null>(null);

export function UiProvider({ children }: { children: ReactNode }) {
  // Desktop opens on Nyra's introduction; on phones nothing is open until tapped.
  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    selected: fromHash() ?? (window.matchMedia(MOBILE_QUERY).matches ? null : 'about'),
    query: '',
  }));

  // Keep the URL hash in step so every panel has its own link.
  useEffect(() => {
    const want = state.selected ? `#${state.selected}` : '';
    if (window.location.hash !== want) {
      history.replaceState(null, '', want || window.location.pathname + window.location.search);
    }
  }, [state.selected]);

  useEffect(() => {
    const onHash = () => dispatch({ type: 'select', id: fromHash() });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dispatch({ type: 'select', id: null });
    };
    window.addEventListener('hashchange', onHash);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useUi() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useUi must be used inside UiProvider');
  const { state, dispatch } = ctx;
  return {
    selected: state.selected,
    query: state.query,
    select: (id: ItemId | null) => dispatch({ type: 'select', id }),
    setQuery: (query: string) => dispatch({ type: 'query', query }),
  };
}
