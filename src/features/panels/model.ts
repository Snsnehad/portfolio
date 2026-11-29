import {
  isProject, isSkill, profile, projectById, roleById, roles, skillById, stations, titleOf,
  type FlowStep, type ItemId, type Link,
} from '../../content';

export interface Chip { id: ItemId; label: string; tone: 'data' | 'sakura' }
export interface Row { title: string; meta?: string; period?: string; note?: string; bullets?: string[] }
export interface PanelLink extends Link { download?: boolean }

export interface PanelModel {
  id: ItemId;
  kicker: string;
  title: string;
  sub?: string;
  say: string;
  paragraphs: string[];
  /** The page this preview leads into */
  enter?: { to: string; label: string };
  flow?: FlowStep[];
  bulletsLabel?: string;
  bullets?: string[];
  rowsLabel?: string;
  rows?: Row[];
  chipsLabel?: string;
  chips?: Chip[];
  projectChips?: Chip[];
  links?: PanelLink[];
}

const RING_LABEL = { core: 'RETRIEVAL CORE', service: 'SERVICE LAYER', infra: 'INFRASTRUCTURE' } as const;
const chip = (id: ItemId, tone: Chip['tone'] = 'data'): Chip => ({ id, label: titleOf(id), tone });

const ENTER: Partial<Record<ItemId, PanelModel['enter']>> = {
  about: { to: '/about', label: 'Open About' },
  experience: { to: '/experience', label: 'Travel the trail' },
  education: { to: '/about#education', label: 'Open on About' },
  contact: { to: '/contact', label: 'Open the beacon' },
};

export function panelModel(id: ItemId): PanelModel {
  return { ...buildModel(id), enter: enterFor(id) };
}

function enterFor(id: ItemId): PanelModel['enter'] {
  if (isSkill(id)) return { to: `/skills#${id}`, label: 'See it on the skills map' };
  if (isProject(id)) return { to: `/projects/${id}`, label: 'Enter the system' };
  return ENTER[id];
}

function buildModel(id: ItemId): PanelModel {
  if (isSkill(id)) {
    const s = skillById[id];
    return {
      id, kicker: `SKILL · ${RING_LABEL[s.ring]}`, title: s.title, sub: s.sub, say: s.say,
      paragraphs: [s.body],
      rowsLabel: 'WHERE SHE USED IT',
      rows: s.usedIn.map((u) => {
        if (u.ref.kind === 'role') {
          const r = roleById[u.ref.id];
          return { title: r.title, meta: `${r.org} · ${r.location}`, period: r.period, note: u.note };
        }
        return { title: projectById[u.ref.id].title, meta: 'Project', note: u.note };
      }),
      chipsLabel: 'NEAREST NEIGHBOURS',
      chips: s.neighbours.map((n) => chip(n)),
      projectChips: s.projects.map((p) => chip(p, 'sakura')),
    };
  }
  if (isProject(id)) {
    const p = projectById[id];
    return {
      id, kicker: `PROJECT · SYSTEM ${['I', 'II', 'III'][p.order - 1]}`, title: p.title, sub: p.sub, say: p.say,
      paragraphs: [p.problem], flow: p.flow,
      bulletsLabel: 'WHAT SHE BUILT', bullets: p.built,
      chipsLabel: 'SKILLS IN ORBIT', chips: p.skills.map((s) => chip(s)),
      links: p.links,
    };
  }
  const st = stations[id];
  const base = { id, kicker: st.kicker, say: st.say };
  switch (id) {
    case 'about':
      return {
        ...base, title: profile.name, sub: profile.headline, paragraphs: profile.summary,
        rowsLabel: 'COORDINATES', rows: [{ title: profile.location, meta: 'Backend + AI search', period: 'since 2024' }],
        chipsLabel: 'STRONGEST SIGNALS', chips: [chip('qdrant'), chip('hybrid'), chip('fastapi')],
        projectChips: [chip('medisuperbot', 'sakura')],
      };
    case 'experience':
      return {
        ...base, title: 'Four roles', sub: '2024 → now',
        paragraphs: ['From backend APIs and real-time features to AI search infrastructure.'],
        rowsLabel: 'NEWEST FIRST',
        rows: roles.map((r) => ({ title: r.title, meta: `${r.org} · ${r.location}`, period: r.period, bullets: r.bullets })),
      };
    case 'education': {
      const e = profile.education;
      return {
        ...base, title: e.degree, sub: e.period,
        paragraphs: ['Electrical engineering graduate, now building backend and AI systems.'],
        rowsLabel: 'INSTITUTION',
        rows: [{ title: e.school, meta: e.place, period: e.period, note: e.cgpa ? `CGPA ${e.cgpa}` : undefined }],
      };
    }
    case 'resume':
      return {
        ...base, title: 'Resume', sub: 'PDF · 2 pages',
        paragraphs: ['The full record: experience, projects, skills and education.'],
        links: [{ label: 'Download resume (PDF)', url: profile.resumePdf, download: true }],
      };
    case 'github':
      return { ...base, title: 'GitHub', sub: 'Code', paragraphs: ["Sneha's repositories."], links: [{ label: 'GitHub profile', url: profile.github }] };
    case 'linkedin':
      return { ...base, title: 'LinkedIn', sub: 'Profile', paragraphs: ["Sneha's professional profile."], links: [{ label: 'LinkedIn profile', url: profile.linkedin }] };
    case 'contact':
      return {
        ...base, title: 'Say hello', sub: profile.location,
        paragraphs: ['The quickest ways to reach Sneha.'],
        links: [
          { label: 'Email', url: profile.email ? `mailto:${profile.email}` : null },
          { label: 'GitHub', url: profile.github },
          { label: 'LinkedIn', url: profile.linkedin },
        ],
      };
  }
}

/** Items lit as "neighbours" when `id` is selected. */
export function litBy(id: ItemId | null): Set<ItemId> {
  if (!id) return new Set();
  const m = panelModel(id);
  return new Set([...(m.chips ?? []), ...(m.projectChips ?? [])].map((c) => c.id));
}
