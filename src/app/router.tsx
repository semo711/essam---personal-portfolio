import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { RootLayout } from '@/src/components/layout/RootLayout';
import { STORAGE_KEYS } from '@/src/lib/constants';
import type { Language } from '@/src/types';

const HomePage = lazy(() => import('@/src/features/home/HomePage'));
const AboutPage = lazy(() => import('@/src/features/about/AboutPage'));
const ProjectsPage = lazy(() => import('@/src/features/projects/pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('@/src/features/projects/pages/ProjectDetailPage'));
const SkillsPage = lazy(() => import('@/src/features/skills/SkillsPage'));
const ExperiencePage = lazy(() => import('@/src/features/experience/ExperiencePage'));
const ContactPage = lazy(() => import('@/src/features/contact/ContactPage'));
const NotFoundPage = lazy(() => import('@/src/features/not-found/NotFoundPage'));

function getPreferredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEYS.language);
    if (stored === 'ar' || stored === 'en') return stored;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

function RouteFallback() {
  return (
    <div
      aria-busy="true"
      className="min-h-[60vh] flex items-center justify-center px-6"
    >
      <div className="w-8 h-8 rounded-full border-2 border-[var(--border-subtle)] border-t-[var(--accent-gold)] animate-spin" />
    </div>
  );
}

function LocalizedRoutes() {
  const { lang } = useParams<{ lang: string }>();

  if (lang !== 'en' && lang !== 'ar') {
    return <NotFoundPage />;
  }

  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="projects" element={<ProjectsPage />} />
      <Route path="projects/:slug" element={<ProjectDetailPage />} />
      <Route path="skills" element={<SkillsPage />} />
      <Route path="experience" element={<ExperiencePage />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export function AppRouter() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<Navigate to={`/${getPreferredLanguage()}`} replace />} />
        <Route element={<RootLayout />}>
          <Route path="/:lang/*" element={<LocalizedRoutes />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
