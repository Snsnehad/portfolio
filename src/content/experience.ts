import type { Role, RoleId } from './types';

/** Newest first. Bullets are the resume's wording. */
export const roles: Role[] = [
  {
    id: 'yenta',
    title: 'Software Development Engineer I (SDE I)',
    org: 'Yenta',
    location: 'Remote',
    period: 'Jul 2026 – Present',
    startYear: 2026,
    // Highlights show both halves of the role: backend APIs and AI search.
    highlights: [0, 2],
    // Sneha asked 2026-12-03 to link the product and the partner dashboard (bare yentaknows.com does not resolve; www does).
    links: [
      { label: 'yentaknows.com', url: 'https://www.yentaknows.com' },
      { label: 'Partner dashboard', url: 'https://partners.yentaknows.ai' },
    ],
    bullets: [
      // Added 2026-11-29: Sneha confirmed she builds the platform's backend APIs as well as the AI work.
      'Building backend APIs and services with Python, FastAPI, and PostgreSQL alongside the AI search systems.',
      'Developing AI-powered hospitality and venue discovery systems using Python, FastAPI, PostgreSQL, and vector databases.',
      'Implementing semantic search infrastructure using Qdrant and vector embeddings for venue indexing, retrieval, and discovery.',
      'Evaluating dense and hybrid search strategies, including BM25 and embedding models, to improve search relevance.',
      'Building MCP servers and tools for AI-powered venue discovery, menu search, and backend integrations.',
      'Designing data synchronization workflows between PostgreSQL, Qdrant, and dashboard applications.',
      'Working with AWS, Docker, Terraform, ECS, and RDS for cloud infrastructure and deployment.',
    ],
  },
  {
    id: 'siara',
    title: 'Full Stack Developer (Backend Focus)',
    org: 'Siara Technology',
    location: 'Noida, India',
    period: 'Oct 2025 – Jun 2026',
    startYear: 2025,
    highlights: [0, 1],
    bullets: [
      'Developed backend services and REST APIs using Node.js, FastAPI, TypeScript, MongoDB, and PostgreSQL.',
      'Built multi-role authentication and authorization systems using JWT and role-based access control (RBAC).',
      'Implemented business workflows, tax calculations, order management, and lifecycle management.',
      'Contributed to three commercial projects, including LedgerFace, a production platform with multi-role dashboards.',
      'Developed frontend integrations using React, Tailwind CSS, ShadCN, and Zustand.',
    ],
  },
  {
    id: 'cvdragon',
    title: 'Full Stack Developer',
    org: 'CV Dragon',
    location: 'Remote',
    period: 'Jun 2025 – Oct 2025',
    startYear: 2025,
    highlights: [1, 2],
    bullets: [
      'Developed reusable React components and frontend modules for scalable application workflows.',
      'Developed a Hotel Management module supporting 500+ users.',
      'Built and integrated REST APIs, improving system efficiency by 25%.',
      'Improved application stability through debugging, code optimization, and reusable components.',
    ],
  },
  {
    id: 'za',
    title: 'Software Development Engineer',
    org: 'ZA Charity Feed Foundation',
    location: 'Remote',
    period: 'Aug 2024 – Apr 2025',
    startYear: 2024,
    highlights: [1, 2],
    bullets: [
      'Developed backend APIs and application features, contributing to improved user engagement.',
      'Optimized database queries, improving application performance by 40%.',
      'Integrated Socket.IO and Firebase Cloud Messaging for real-time communication and notifications.',
      'Implemented Cloudflare security features, including WAF and DDoS protection.',
      'Performed API and application testing using Postman and Jest.',
    ],
  },
];

export const roleById = Object.fromEntries(roles.map((r) => [r.id, r])) as Record<RoleId, Role>;
