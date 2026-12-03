/**
 * Content model. Every fact in src/content comes from the resume
 * (public/resume/Sneha_Dwivedi_Resume.pdf) or from Sneha directly.
 * `null` URLs are pending: the UI shows them as "[needed]" placeholders.
 */

export type RoleId = 'yenta' | 'siara' | 'cvdragon' | 'za';
export type ProjectId = 'medisuperbot' | 'ledgerface';
export type SkillId =
  | 'qdrant' | 'hybrid' | 'rag' | 'mcp'
  | 'fastapi' | 'node' | 'postgres' | 'mongo' | 'socket' | 'auth'
  | 'aws' | 'docker' | 'cloudflare' | 'react';
export type StationId = 'about' | 'experience' | 'education' | 'resume' | 'github' | 'linkedin' | 'contact';
export type ItemId = SkillId | ProjectId | StationId;

export type Ring = 'core' | 'service' | 'infra';

export interface Role {
  id: RoleId;
  title: string;
  org: string;
  location: string;
  period: string;
  startYear: number;
  bullets: string[];
  /** Indexes into bullets shown by default on the experience page; the rest sit behind "More". */
  highlights?: number[];
  /** Public sites for the work (shown on the experience page and the home page). */
  links?: Link[];
}

/** One place a skill was used: a role or a project, with an optional note. */
export interface Usage {
  ref: { kind: 'role'; id: RoleId } | { kind: 'project'; id: ProjectId };
  note?: string;
}

export interface Skill {
  id: SkillId;
  ring: Ring;
  /** Short label on the orb */
  label: string;
  title: string;
  sub?: string;
  /** The avatar's line when selected (Sneha, first person) */
  say: string;
  body: string;
  usedIn: Usage[];
  neighbours: SkillId[];
  projects: ProjectId[];
  /** Extra search terms for BM25 */
  keywords: string[];
}

/** One stage of a project's data flow, with what happens there (resume-backed). */
export interface FlowStep {
  label: string;
  note: string;
}

export interface Link {
  label: string;
  url: string | null;
}

export interface Project {
  id: ProjectId;
  order: 1 | 2 | 3;
  title: string;
  sub: string;
  say: string;
  problem: string;
  built: string[];
  /** Schematic data flow drawn in the architecture view */
  flow: FlowStep[];
  skills: SkillId[];
  meta: string;
  links: Link[];
  keywords: string[];
}

export interface Profile {
  name: string;
  headline: string;
  /** Short availability line shown on the site and used in search metadata */
  availability: string;
  location: string;
  summary: string[];
  email: string | null;
  github: string | null;
  linkedin: string | null;
  resumePdf: string;
  education: {
    degree: string;
    school: string;
    place: string;
    period: string;
    cgpa: string | null;
  };
  /** Listed on the resume without usage context: shown in the full index only */
  indexOnlySkills: string[];
  skillGroups: { label: string; items: string[] }[];
  /** What clients can hire me for (home page). */
  services: { id: string; title: string; body: string }[];
  /** Résumé numbers only (home page). */
  proof: { value: string; label: string; where: string }[];
}
