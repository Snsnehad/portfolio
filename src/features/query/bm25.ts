import { projects, roleById, projectById, skills, type ProjectId, type SkillId } from '../../content';

/**
 * BM25 over the portfolio's own content (the resume, transcribed in src/content).
 * Query terms also match document terms that start with them, so "vect" finds "vector".
 */

type DocId = SkillId | ProjectId;
interface Doc { id: DocId; tf: Map<string, number>; len: number }

const K1 = 1.2;
const B = 0.75;

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/real-time/g, 'realtime')
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1);
}

function makeDoc(id: DocId, parts: string[]): Doc {
  const tokens = tokenize(parts.join(' '));
  const tf = new Map<string, number>();
  for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
  return { id, tf, len: tokens.length };
}

const docs: Doc[] = [
  ...skills.map((s) =>
    makeDoc(s.id, [
      s.title, s.title, s.label, s.sub ?? '', s.body, ...s.keywords, ...s.keywords,
      ...s.usedIn.map((u) => (u.ref.kind === 'role' ? roleById[u.ref.id].org : projectById[u.ref.id].title) + ' ' + (u.note ?? '')),
    ]),
  ),
  ...projects.map((p) =>
    makeDoc(p.id, [p.title, p.title, p.sub, p.problem, p.meta, ...p.built, ...p.flow.map((f) => `${f.label} ${f.note}`),...p.keywords, ...p.keywords]),
  ),
];

const avgLen = docs.reduce((n, d) => n + d.len, 0) / docs.length;
const vocab = new Set<string>(docs.flatMap((d) => [...d.tf.keys()]));
const df = new Map<string, number>();
for (const term of vocab) df.set(term, docs.filter((d) => d.tf.has(term)).length);

function idf(term: string): number {
  const n = df.get(term) ?? 0;
  return Math.log(1 + (docs.length - n + 0.5) / (n + 0.5));
}

export interface Hit { id: DocId; score: number }

export function search(query: string): Hit[] {
  const qTerms = tokenize(query);
  if (qTerms.length === 0) return [];
  const expanded = qTerms.flatMap((q) => [...vocab].filter((t) => t === q || (q.length >= 3 && t.startsWith(q))));
  const hits: Hit[] = [];
  for (const d of docs) {
    let score = 0;
    for (const term of expanded) {
      const f = d.tf.get(term);
      if (!f) continue;
      score += idf(term) * ((f * (K1 + 1)) / (f + K1 * (1 - B + (B * d.len) / avgLen)));
    }
    if (score > 0) hits.push({ id: d.id, score });
  }
  return hits.sort((a, b) => b.score - a.score);
}
