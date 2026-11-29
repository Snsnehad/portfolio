import type { Profile } from './types';

export const profile: Profile = {
  name: 'Sneha Dwivedi',
  headline: 'Backend Engineer — AI & Backend Systems',
  // Confirmed by Sneha 2026-11-29: open to freelance work alongside her role.
  availability: 'Available for freelance backend & AI projects',
  location: 'Noida, India',
  summary: [
    'Backend-focused Software Developer with experience building scalable APIs, production applications, and AI-powered backend systems using Python, FastAPI, Node.js, and TypeScript.',
    'Experienced in PostgreSQL, MongoDB, vector databases, semantic search, embeddings, RAG pipelines, and Model Context Protocol (MCP) integrations.',
    'Skilled in backend architecture, database optimization, cloud infrastructure, and developing reliable production systems.',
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
