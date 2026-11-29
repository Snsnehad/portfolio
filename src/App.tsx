import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { Starfield } from './features/universe/Starfield';
import HomePage from './pages/HomePage';

// Every page but the universe loads on demand.
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const SkillsPage = lazy(() => import('./pages/SkillsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const PlainPage = lazy(() => import('./pages/PlainPage'));

export default function App() {
  return (
    <BrowserRouter>
      <Starfield />
      <div className="app">
        <Suspense fallback={<div className="route-loading" aria-live="polite">Loading…</div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/projects/:id" element={<ProjectPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/plain" element={<PlainPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
}
