import type { Project, ProjectId } from './types';

export const projects: Project[] = [
  {
    id: 'medisuperbot',
    order: 1,
    title: 'MediSuperBot',
    sub: 'RAG-based AI assistant',
    say: 'MediSuperBot. Watch the packet move through the pipeline.',
    problem: 'Lets people ask questions of medical PDF documents and get answers drawn from their contents.',
    built: [
      'Developed an AI-powered assistant that enables users to query and retrieve information from medical PDF documents.',
      'Built backend services using FastAPI and integrated LLM-based question answering.',
      'Implemented document ingestion, chunking, and vector embedding workflows for retrieval-augmented generation (RAG).',
    ],
    // PENDING: name the LLM, embedding model and vector store once Sneha confirms them.
    // Stack details from the medisuperbot_backend source, confirmed for the site by Sneha 2026-11-29.
    flow: [
      { label: 'Medical PDFs', note: 'The source: medical PDF documents, uploaded through the FastAPI /upload_pdfs/ endpoint.' },
      { label: 'Ingest · PyPDF', note: 'A document ingestion workflow reads each PDF with LangChain’s PyPDF loader.' },
      { label: 'Chunk', note: 'Text is split into 500-character chunks with 100 characters of overlap, so retrieval returns focused passages.' },
      { label: 'Embed · Gemini', note: 'Each chunk becomes a 3072-dimension vector with Google’s gemini-embedding-001 model.' },
      { label: 'Pinecone index', note: 'Vectors are upserted into a serverless Pinecone index (cosine similarity) with the chunk text as metadata.' },
      { label: 'Retrieve', note: 'For each question, the most similar chunks are pulled back from Pinecone as context.' },
      { label: 'GPT-OSS 120B · Groq', note: 'Groq-hosted GPT-OSS 120B answers only from that context, and says so when the context isn’t enough. Served from FastAPI; the model is a setting, so it moved off the retired Llama 3.3 70B without code changes.' },
    ],
    skills: ['fastapi', 'rag', 'hybrid'],
    meta: 'RAG · FastAPI · Pinecone · Groq',
    links: [
      { label: 'Live', url: 'https://medisuperbot-frontend-jz42.vercel.app/' },
      { label: 'GitHub · backend', url: 'https://github.com/Snsnehad/medisuperbot_backend' },
      { label: 'GitHub · frontend', url: 'https://github.com/Snsnehad/medisuperbot_frontend' },
    ],
    keywords: ['rag', 'ai', 'llm', 'pdf', 'medical', 'chatbot', 'assistant', 'embeddings', 'vector', 'chunking', 'pinecone', 'groq', 'gpt-oss', 'gemini', 'langchain'],
  },
  {
    id: 'ledgerface',
    order: 2,
    title: 'LedgerFace',
    sub: 'Multi-role commercial platform',
    say: 'LedgerFace. Four roles, one platform.',
    problem: 'A production-grade commercial platform with Buyer, Seller, Vendor, and Admin workflows and multi-role dashboards.',
    built: [
      'Contributed to a production-grade commercial platform with Buyer, Seller, Vendor, and Admin workflows.',
      'Implemented JWT authentication, role-based access control, tax calculations, order workflows, and lifecycle management.',
      'Developed backend functionality using MERN technologies, FastAPI, and MongoDB aggregations.',
    ],
    flow: [
      { label: 'Buyer · Seller · Vendor · Admin', note: 'Four roles, each with its own workflows and dashboard.' },
      { label: 'JWT + RBAC', note: 'JWT authentication and role-based access control decide what each role can see and do.' },
      { label: 'Orders · Tax · Lifecycle', note: 'Order workflows, tax calculations and lifecycle management.' },
      { label: 'MongoDB aggregations', note: 'Backend functionality built with MERN technologies and FastAPI, using MongoDB aggregations.' },
    ],
    skills: ['auth', 'mongo', 'node', 'fastapi'],
    meta: 'JWT · RBAC · MongoDB',
    links: [{ label: 'Live', url: 'https://ledgerface.com' }],
    keywords: ['multi-role', 'commercial', 'platform', 'jwt', 'rbac', 'tax', 'orders', 'mongodb', 'mern', 'dashboards'],
  },
  {
    id: 'messaging',
    order: 3,
    title: 'Real-time Messaging',
    sub: 'Chat application',
    say: 'Messaging app. Two points, one live line between them.',
    problem: 'A real-time messaging application with JWT-based authentication.',
    built: [
      'Built a real-time messaging application using Socket.IO with JWT-based authentication.',
      'Implemented real-time event handling and client-side state management using Zustand.',
      'Optimized application performance and achieved a Lighthouse score of approximately 95.',
    ],
    // PENDING: server and database stack once Sneha confirms.
    flow: [
      { label: 'Client · Zustand', note: 'Client-side state is managed with Zustand.' },
      { label: 'JWT auth', note: 'Users authenticate with JWT before they can message.' },
      { label: 'Socket.IO events', note: 'Messages travel as real-time Socket.IO events.' },
      { label: 'Other clients', note: 'Events reach the other connected clients in real time.' },
    ],
    skills: ['socket', 'auth', 'react'],
    meta: 'Socket.IO · JWT · Zustand',
    links: [
      // Hosted on Render's free tier: did not respond within 150s on 2026-11-29 (asleep or suspended).
      { label: 'Live', url: 'https://mern-chatweb.onrender.com' },
      { label: 'GitHub', url: 'https://github.com/Snsnehad/Mern-ChatWeb' },
    ],
    keywords: ['realtime', 'real-time', 'chat', 'messaging', 'socket.io', 'websocket', 'jwt', 'zustand', 'lighthouse'],
  },
];

export const projectById = Object.fromEntries(projects.map((p) => [p.id, p])) as Record<ProjectId, Project>;
