import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { metaFor, type RouteMeta } from '../content';

/** Sets <title> and meta description from src/content/seo.ts (same values as the static HTML). */
export function useDocumentMeta(override?: RouteMeta) {
  const { pathname } = useLocation();
  const meta = override ?? metaFor(pathname);
  useEffect(() => {
    document.title = meta.title;
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.appendChild(tag);
    }
    tag.content = meta.description;
  }, [meta.title, meta.description]);
}
