import { profile } from './profile.ts';
import { projects } from './projects.ts';
import { roles } from './experience.ts';

/**
 * Search metadata for every route: one source for the static HTML (build plugin)
 * and the in-app <title> updates (useDocumentMeta).
 *
 * Wording targets what clients and recruiters actually search for:
 * "freelance backend developer", the stack (Python, FastAPI, Node.js), AI search
 * terms (RAG, Qdrant, MCP) and location (Noida, India), plus Sneha's name.
 */

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
}

const NAME = profile.name;

export function routeMetas(): RouteMeta[] {
  return [
    {
      path: '/',
      title: `${NAME} · Freelance Backend Developer | Python, FastAPI & AI`,
      description: 'Freelance backend developer in Noida, India. APIs and AI-powered backends with Python, FastAPI, Node.js, PostgreSQL, Qdrant, RAG and MCP. Available for freelance projects.',
    },
    {
      path: '/about',
      title: `About ${NAME} · Backend & AI Engineer in Noida, India`,
      description: `${NAME} is a backend engineer building scalable APIs and AI-powered systems with Python, FastAPI, Node.js and TypeScript. ${profile.availability}.`,
    },
    {
      path: '/experience',
      title: `Experience · ${NAME}, Backend Developer`,
      description: `${roles.length} backend roles since 2024: ${roles.map((r) => r.org).join(', ')}. APIs, auth, real-time systems and AI search.`,
    },
    ...projects.map((p) => ({
      path: `/projects/${p.id}`,
      title: `${p.title}: ${p.sub} · ${NAME}`,
      description: `${p.problem} Built by ${NAME} with ${p.meta.replace(/ · /g, ', ')}.`,
    })),
    {
      path: '/skills',
      title: `Skills · ${NAME} | Python, FastAPI, Node.js, Qdrant, RAG`,
      description: 'Backend and AI skills mapped by depth: Qdrant, hybrid search, RAG, MCP, FastAPI, Node.js, PostgreSQL, MongoDB, Socket.IO, AWS, Docker and more.',
    },
    {
      path: '/contact',
      title: `Hire ${NAME} · Freelance Backend & AI Developer`,
      description: `Contact ${NAME} for freelance backend and AI projects: APIs, RAG and semantic search, MCP servers. Email, GitHub, LinkedIn and resume.`,
    },
    {
      path: '/plain',
      title: `${NAME} · Resume in plain text`,
      description: `${NAME}: experience, projects, skills and education as plain text.`,
    },
  ];
}

export const NOT_FOUND_META: RouteMeta = {
  path: '*',
  title: `Lost in space · ${NAME}`,
  description: 'This page does not exist.',
};

export function metaFor(path: string): RouteMeta {
  const clean = path.replace(/\/+$/, '') || '/';
  return routeMetas().find((m) => m.path === clean) ?? NOT_FOUND_META;
}
