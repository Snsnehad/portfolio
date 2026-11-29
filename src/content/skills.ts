import type { Skill, SkillId } from './types';

/** The 14 skills that orbit. Order inside a ring = order around the ring. */
export const skills: Skill[] = [
  // ── Retrieval core ──────────────────────────────────────────────
  {
    id: 'qdrant', ring: 'core', label: 'Qdrant', title: 'Qdrant', sub: 'Vector database',
    say: 'Qdrant selected. Its nearest neighbors are lit in the orbit.',
    body: 'Semantic search infrastructure on Qdrant and vector embeddings for venue indexing, retrieval and discovery, plus the sync workflows that keep PostgreSQL, Qdrant and dashboard applications in step.',
    usedIn: [{ ref: { kind: 'role', id: 'yenta' }, note: 'Venue indexing, retrieval and discovery; PostgreSQL ↔ Qdrant sync.' }],
    neighbours: ['hybrid', 'postgres', 'mcp'], projects: [],
    keywords: ['vector', 'database', 'semantic', 'search', 'index', 'retrieval', 'ai'],
  },
  {
    id: 'hybrid', ring: 'core', label: 'Hybrid search', title: 'Embeddings & Hybrid Search', sub: 'Dense · BM25 · hybrid',
    say: 'Hybrid search selected. Three nearest neighbors lit, one project connected.',
    body: 'Evaluates dense and hybrid search strategies, BM25 alongside embedding models, to improve search relevance, and builds the embedding workflows that feed retrieval.',
    usedIn: [
      { ref: { kind: 'role', id: 'yenta' }, note: 'Dense vs. hybrid (BM25 + embeddings) evaluation for venue discovery.' },
      { ref: { kind: 'project', id: 'medisuperbot' }, note: 'Vector embedding workflows for RAG over medical PDFs.' },
    ],
    neighbours: ['qdrant', 'rag', 'fastapi'], projects: ['medisuperbot'],
    keywords: ['embeddings', 'bm25', 'hybrid', 'semantic', 'relevance', 'vector', 'ranking', 'dense', 'search', 'ai'],
  },
  {
    id: 'rag', ring: 'core', label: 'RAG · LLMs', title: 'RAG & LLMs', sub: 'Retrieval-augmented generation',
    say: 'RAG selected. Follow the line to MediSuperBot.',
    body: 'Retrieval-augmented generation end to end in MediSuperBot: document ingestion, chunking, vector embeddings and LLM-based question answering served from FastAPI.',
    usedIn: [{ ref: { kind: 'project', id: 'medisuperbot' }, note: 'Ingestion, chunking, embeddings and LLM answers over medical PDFs.' }],
    neighbours: ['hybrid', 'fastapi', 'mcp'], projects: ['medisuperbot'],
    keywords: ['rag', 'llm', 'retrieval', 'generation', 'chunking', 'ai', 'question', 'answering'],
  },
  {
    id: 'mcp', ring: 'core', label: 'MCP', title: 'MCP', sub: 'Model Context Protocol',
    say: 'MCP selected. These are the tools the AI reaches for.',
    body: 'Builds MCP servers and tools for AI-powered venue discovery, menu search and backend integrations.',
    usedIn: [{ ref: { kind: 'role', id: 'yenta' }, note: 'MCP servers and tools for venue discovery and menu search.' }],
    neighbours: ['qdrant', 'rag', 'fastapi'], projects: [],
    keywords: ['mcp', 'model', 'context', 'protocol', 'tools', 'agents', 'ai', 'integrations'],
  },
  // ── Service layer ───────────────────────────────────────────────
  {
    id: 'fastapi', ring: 'service', label: 'Python · FastAPI', title: 'Python · FastAPI', sub: 'Primary backend stack',
    say: 'FastAPI selected. It runs through almost everything here.',
    body: 'My main backend stack today: backend APIs and AI venue discovery services at Yenta, backend services and REST APIs at Siara Technology, the MediSuperBot backend and backend work on LedgerFace.',
    usedIn: [
      { ref: { kind: 'role', id: 'yenta' }, note: 'Backend APIs and the AI search services behind them.' }, { ref: { kind: 'role', id: 'siara' } },
      { ref: { kind: 'project', id: 'medisuperbot' } }, { ref: { kind: 'project', id: 'ledgerface' } },
    ],
    neighbours: ['postgres', 'rag', 'node'], projects: ['medisuperbot', 'ledgerface'],
    keywords: ['python', 'fastapi', 'api', 'rest', 'backend'],
  },
  {
    id: 'node', ring: 'service', label: 'Node · TypeScript', title: 'Node.js · TypeScript', sub: 'Node.js · Express.js · TypeScript',
    say: 'Node selected. Siara and LedgerFace light up.',
    body: 'Backend services and REST APIs at Siara Technology with Node.js and TypeScript, and MERN-stack backend work on LedgerFace.',
    usedIn: [{ ref: { kind: 'role', id: 'siara' } }, { ref: { kind: 'project', id: 'ledgerface' } }],
    neighbours: ['fastapi', 'mongo', 'auth'], projects: ['ledgerface'],
    keywords: ['node', 'nodejs', 'typescript', 'javascript', 'express', 'rest', 'api', 'backend', 'mern'],
  },
  {
    id: 'postgres', ring: 'service', label: 'PostgreSQL', title: 'PostgreSQL', sub: 'Relational data',
    say: 'PostgreSQL selected. Watch its line to Qdrant.',
    body: 'Relational store for the AI venue discovery work at Yenta, kept in sync with Qdrant and dashboard applications; used for backend services at Siara Technology.',
    usedIn: [
      { ref: { kind: 'role', id: 'yenta' }, note: 'Sync workflows between PostgreSQL, Qdrant and dashboards.' },
      { ref: { kind: 'role', id: 'siara' } },
    ],
    neighbours: ['qdrant', 'fastapi', 'mongo'], projects: [],
    keywords: ['postgresql', 'postgres', 'sql', 'database', 'rds', 'sync'],
  },
  {
    id: 'mongo', ring: 'service', label: 'MongoDB', title: 'MongoDB', sub: 'Documents · aggregations',
    say: 'MongoDB selected. LedgerFace runs on its aggregations.',
    body: 'Backend services at Siara Technology, and MongoDB aggregations powering LedgerFace workflows.',
    usedIn: [
      { ref: { kind: 'role', id: 'siara' } },
      { ref: { kind: 'project', id: 'ledgerface' }, note: 'MongoDB aggregations behind order and lifecycle workflows.' },
    ],
    neighbours: ['node', 'postgres', 'auth'], projects: ['ledgerface'],
    keywords: ['mongodb', 'mongo', 'nosql', 'aggregations', 'database', 'mern'],
  },
  {
    id: 'socket', ring: 'service', label: 'Socket.IO', title: 'Socket.IO', sub: 'Real-time',
    say: 'Socket.IO selected. Real-time work, two places.',
    body: 'Real-time communication at ZA Charity Feed Foundation alongside Firebase Cloud Messaging notifications, and the event layer of my real-time messaging app.',
    usedIn: [
      { ref: { kind: 'role', id: 'za' }, note: 'Socket.IO + Firebase Cloud Messaging for real-time updates and notifications.' },
      { ref: { kind: 'project', id: 'messaging' } },
    ],
    neighbours: ['auth', 'node', 'react'], projects: ['messaging'],
    keywords: ['socket.io', 'socket', 'realtime', 'real-time', 'websocket', 'events', 'chat', 'notifications', 'fcm', 'firebase'],
  },
  {
    id: 'auth', ring: 'service', label: 'JWT · RBAC', title: 'JWT · RBAC', sub: 'Authentication & authorization',
    say: 'Auth selected. I have used it in every job so far.',
    // Sneha confirmed 2026-11-29 that she has used JWT + RBAC in every role.
    body: 'JWT authentication and role-based access control in every job so far: multi-role auth at Siara Technology, Buyer, Seller, Vendor and Admin access on LedgerFace, and secured APIs at Yenta, CV Dragon and ZA Charity Feed Foundation, plus JWT auth in my messaging app.',
    usedIn: [
      { ref: { kind: 'role', id: 'yenta' } },
      { ref: { kind: 'role', id: 'siara' }, note: 'Multi-role authentication and authorization.' },
      { ref: { kind: 'role', id: 'cvdragon' } },
      { ref: { kind: 'role', id: 'za' } },
      { ref: { kind: 'project', id: 'ledgerface' }, note: 'Buyer · Seller · Vendor · Admin.' },
      { ref: { kind: 'project', id: 'messaging' } },
    ],
    neighbours: ['node', 'mongo', 'socket'], projects: ['ledgerface', 'messaging'],
    keywords: ['jwt', 'rbac', 'auth', 'authentication', 'authorization', 'roles', 'security'],
  },
  // ── Infrastructure ──────────────────────────────────────────────
  {
    id: 'aws', ring: 'infra', label: 'AWS', title: 'AWS', sub: 'ECS · RDS · S3',
    say: 'AWS selected. Outer ring: where things actually run.',
    body: 'Cloud infrastructure and deployment at Yenta on AWS, including ECS and RDS.',
    usedIn: [{ ref: { kind: 'role', id: 'yenta' } }],
    neighbours: ['docker', 'postgres', 'cloudflare'], projects: [],
    keywords: ['aws', 'cloud', 'ecs', 'rds', 's3', 'deployment', 'infrastructure', 'devops'],
  },
  {
    id: 'docker', ring: 'infra', label: 'Docker · Terraform', title: 'Docker · Terraform', sub: 'Containers · infrastructure as code',
    say: 'Docker and Terraform selected.',
    body: 'Containers and infrastructure as code with Docker and Terraform for cloud deployment at Yenta.',
    usedIn: [{ ref: { kind: 'role', id: 'yenta' } }],
    neighbours: ['aws', 'fastapi', 'cloudflare'], projects: [],
    keywords: ['docker', 'terraform', 'containers', 'iac', 'infrastructure', 'devops', 'deployment'],
  },
  {
    id: 'cloudflare', ring: 'infra', label: 'Cloudflare', title: 'Cloudflare', sub: 'WAF · DDoS protection',
    say: 'Cloudflare selected. The shield at the edge.',
    body: 'Implemented Cloudflare security features, including WAF and DDoS protection, at ZA Charity Feed Foundation.',
    usedIn: [{ ref: { kind: 'role', id: 'za' } }],
    neighbours: ['aws', 'docker', 'auth'], projects: [],
    keywords: ['cloudflare', 'waf', 'ddos', 'security', 'edge'],
  },
  {
    id: 'react', ring: 'infra', label: 'React', title: 'React', sub: 'React · Tailwind · ShadCN · Zustand',
    say: 'React selected. The far orbit: I can ship the front end too.',
    body: 'Reusable React components and frontend modules at CV Dragon, including a Hotel Management module supporting 500+ users; React, Tailwind CSS, ShadCN and Zustand integrations at Siara Technology; Zustand state in the messaging app.',
    usedIn: [
      { ref: { kind: 'role', id: 'cvdragon' } }, { ref: { kind: 'role', id: 'siara' } },
      { ref: { kind: 'project', id: 'messaging' } },
    ],
    neighbours: ['node', 'socket', 'auth'], projects: ['messaging'],
    keywords: ['react', 'frontend', 'tailwind', 'shadcn', 'zustand', 'javascript', 'ui'],
  },
];

export const skillById = Object.fromEntries(skills.map((s) => [s.id, s])) as Record<SkillId, Skill>;
