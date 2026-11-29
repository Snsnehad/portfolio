import { profile, projects, roleById, projectById, roles, skills, type ItemId } from '../../content';

/**
 * BM25 over everything on the site: skills, projects, each role, about, education and contact.
 * Query terms also match document terms that start with them, so "vect" finds "vector".
 * Each hit carries the item to open and the sentence that best matches, for the results list.
 */

export type HitKind = 'Skill' | 'Project' | 'Experience' | 'About' | 'Education' | 'Contact';

interface Doc {
  key: string;
  id: ItemId;
  kind: HitKind;
  label: string;
  sentences: string[];
  tf: Map<string, number>;
  len: number;
}

const K1 = 1.2;
const B = 0.75;

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/real-time/g, 'realtime')
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1);
}

/** Words that name each section; they're indexed into its entries and boost them when queried. */
const SECTION_WORDS: Record<HitKind, string[]> = {
  Skill: ['skill', 'skills', 'stack', 'tech', 'technologies'],
  Project: ['project', 'projects', 'portfolio'],
  Experience: ['experience', 'experiences', 'work', 'job', 'jobs', 'career', 'roles'],
  About: ['about', 'bio', 'summary'],
  Education: ['education', 'degree', 'college', 'university', 'study'],
  Contact: ['contact', 'hire', 'hiring', 'email', 'freelance', 'available'],
};

function makeDoc(key: string, id: ItemId, kind: HitKind, label: string, sentences: string[], extra: string[] = []): Doc {
  // The label counts twice so a title match outranks a passing mention.
  const tokens = tokenize([label, label, ...sentences, ...extra, ...SECTION_WORDS[kind]].join(' '));
  const tf = new Map<string, number>();
  for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
  return { key, id, kind, label, sentences, tf, len: tokens.length };
}

const e = profile.education;

const docs: Doc[] = [
  ...skills.map((s) =>
    makeDoc(`skill:${s.id}`, s.id, 'Skill', s.title,
      [s.body, ...s.usedIn.map((u) => u.note ?? '').filter(Boolean)],
      [s.label, s.sub ?? '', ...s.keywords, ...s.keywords,
        ...s.usedIn.map((u) => (u.ref.kind === 'role' ? roleById[u.ref.id].org : projectById[u.ref.id].title))]),
  ),
  ...projects.map((p) =>
    makeDoc(`project:${p.id}`, p.id, 'Project', p.title,
      [p.problem, ...p.built, ...p.flow.map((f) => f.note)],
      [p.sub, p.meta, ...p.flow.map((f) => f.label), ...p.keywords, ...p.keywords]),
  ),
  ...roles.map((r) =>
    makeDoc(`role:${r.id}`, 'experience', 'Experience', `${r.title.replace(/ \(.*\)/, '')} · ${r.org}`,
      r.bullets,
      // Company name and role words weighted up so "yenta" or "experience" finds the role first.
      [r.org, r.org, r.org, r.org, r.period, r.location, String(r.startYear),
        'experience experience experience work job role company employer']),
  ),
  makeDoc('about', 'about', 'About', profile.name,
    [...profile.summary, `${profile.headline}, based in ${profile.location}.`],
    ['about bio profile summary who', profile.location]),
  makeDoc('education', 'education', 'Education', `${e.degree}`,
    [`${e.degree} at ${e.school}, ${e.place} (${e.period}).`],
    ['education degree college university btech engineering electrical study graduated', e.school]),
  makeDoc('contact', 'contact', 'Contact', 'Contact & hiring',
    [`${profile.availability}.`, `Based in ${profile.location}.`, profile.email ? `Email: ${profile.email}.` : ''].filter(Boolean),
    ['contact hire hiring freelance freelancer available availability email linkedin github resume cv reach']),
];

const avgLen = docs.reduce((n, d) => n + d.len, 0) / docs.length;
const vocab = new Set<string>(docs.flatMap((d) => [...d.tf.keys()]));
const df = new Map<string, number>();
for (const term of vocab) df.set(term, docs.filter((d) => d.tf.has(term)).length);

function idf(term: string): number {
  const n = df.get(term) ?? 0;
  return Math.log(1 + (docs.length - n + 0.5) / (n + 0.5));
}

export interface Hit {
  key: string;
  id: ItemId;
  kind: HitKind;
  label: string;
  snippet: string;
  score: number;
}

function bestSentence(sentences: string[], terms: Set<string>): string {
  let best = sentences[0] ?? '';
  let bestCount = 0;
  for (const s of sentences) {
    const count = tokenize(s).filter((t) => terms.has(t)).length;
    if (count > bestCount) { best = s; bestCount = count; }
  }
  return best.length > 140 ? `${best.slice(0, 137).trimEnd()}…` : best;
}

export function search(query: string): Hit[] {
  const qTerms = tokenize(query);
  if (qTerms.length === 0) return [];
  // Exact term matches count fully; prefix matches ("experience" → "experienced") count half.
  const weights = new Map<string, number>();
  for (const q of qTerms) {
    for (const t of vocab) {
      const w = t === q ? 1 : q.length >= 3 && t.startsWith(q) ? 0.5 : 0;
      if (w > (weights.get(t) ?? 0)) weights.set(t, w);
    }
  }
  const termSet = new Set(weights.keys());
  const hits: Hit[] = [];
  for (const d of docs) {
    let score = 0;
    for (const [term, w] of weights) {
      const f = d.tf.get(term);
      if (!f) continue;
      score += w * idf(term) * ((f * (K1 + 1)) / (f + K1 * (1 - B + (B * d.len) / avgLen)));
    }
    // A query that names a section ("experience", "projects", "education"…) is asking for that section.
    if (score > 0 && qTerms.some((q) => SECTION_WORDS[d.kind].includes(q))) score *= 2.5;
    if (score > 0) {
      hits.push({ key: d.key, id: d.id, kind: d.kind, label: d.label, snippet: bestSentence(d.sentences, termSet), score });
    }
  }
  return hits.sort((a, b) => b.score - a.score);
}
