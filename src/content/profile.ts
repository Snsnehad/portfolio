import type { Profile } from './types';

export const profile: Profile = {
  name: 'Sneha Dwivedi',
  headline: 'Backend Engineer · APIs & AI Search',
  // Confirmed by Sneha 2026-11-29: open to freelance work alongside her role.
  availability: 'Available for freelance backend & AI projects',
  location: 'Noida, India',
  summary: [
    // Rewritten from the resume summary to lead with evidence instead of self-claims (recruiter review 2026-11-29).
    'I build both sides of modern backends: the APIs and the AI. At Yenta I build backend APIs with FastAPI and PostgreSQL, and the AI search behind them: semantic and hybrid search over Qdrant, MCP servers for AI-powered venue discovery, and the sync between PostgreSQL and the search index.',
    'Before that I built REST APIs, JWT and role-based auth, and order, tax and lifecycle workflows for LedgerFace, a production multi-role platform, plus real-time features with Socket.IO and Firebase.',
    'I work mostly in Python and FastAPI, as well as Node.js and TypeScript, with PostgreSQL, MongoDB and AWS.',
  ],
  // From the resume's links. Phone number intentionally omitted.
  email: 'janhvi9415@gmail.com',
  github: 'https://github.com/Snsnehad',
  linkedin: 'https://linkedin.com/in/sneha-dwivedi-1a0701208',
  resumePdf: '/resume/Sneha_Dwivedi_Resume.pdf',
  education: {
    degree: 'B.Tech in Electrical Engineering',
    school: 'Rajkiya Engineering College Sonbhadra',
    place: 'Churk, Sonbhadra, India',
    period: '2020 – 2024',
    cgpa: null, // Resume says 7.33; hidden until Sneha decides
  },
  indexOnlySkills: ['Redis', 'Next.js', 'ShadCN', 'Insomnia', 'Cursor'],
  // Freelance offer, built only from work on the résumé (2026-12-03 redesign).
  services: [
    { id: 'api', title: 'Backend APIs', body: 'REST APIs in FastAPI or Node, JWT and role-based access, PostgreSQL or MongoDB modelled properly.' },
    { id: 'search', title: 'AI search & RAG', body: 'Semantic and hybrid search, embeddings, vector databases, and LLM answers grounded in your documents.' },
    { id: 'ship', title: 'Ship & speed up', body: 'Docker and AWS deploys, Cloudflare protection, and slow queries made fast.' },
  ],
  // Numbers straight from the résumé; nothing estimated.
  proof: [
    { value: '40%', label: 'faster database queries', where: 'ZA Charity Feed Foundation' },
    { value: '25%', label: 'better API efficiency', where: 'CV Dragon' },
    { value: '500+', label: 'users on a hotel module I built', where: 'CV Dragon' },
  ],
  skillGroups: [
    { label: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'] },
    { label: 'Backend', items: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'Socket.IO', 'JWT', 'MCP'] },
    { label: 'AI / Search', items: ['RAG', 'LLM Integration', 'Embeddings', 'Semantic Search', 'BM25', 'Hybrid Search'] },
    { label: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Qdrant', 'Redis'] },
    { label: 'Frontend', items: ['React.js', 'Next.js', 'Tailwind CSS', 'ShadCN', 'Zustand'] },
    { label: 'Cloud / DevOps', items: ['AWS', 'ECS', 'RDS', 'S3', 'Terraform', 'Docker', 'Cloudflare'] },
    { label: 'Tools', items: ['Git', 'GitHub', 'Postman', 'Insomnia', 'VS Code', 'Cursor'] },
    { label: 'Core Concepts', items: ['Data Structures', 'Algorithms', 'OOP', 'Database Design', 'Authentication', 'System Design'] },
  ],
};
