import { useEffect } from 'react';

const SITE = 'Sneha Dwivedi';

/** Per-route <title> and meta description. */
export function useDocumentMeta(title: string | null, description: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : `${SITE} · Backend Engineer, AI & Backend Systems`;
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.appendChild(tag);
    }
    tag.content = description;
  }, [title, description]);
}
