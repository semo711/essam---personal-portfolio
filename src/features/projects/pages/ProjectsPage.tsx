import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { PageTransition } from '@/src/components/animations/PageTransition';
import { RevealAnimation } from '@/src/components/animations/RevealAnimation';
import { ProjectCard } from '@/src/components/shared/ProjectCard';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { PROJECTS } from '@/src/data/projects';
import { useDocumentMeta } from '@/src/hooks/useDocumentMeta';
import { cn } from '@/src/lib/utils';
import type { ProjectCategoryKey } from '@/src/types';

const FILTER_KEYS: ProjectCategoryKey[] = ['all', 'enterprise', 'media', 'desktop', 'web'];

export default function ProjectsPage() {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryKey>('all');

  useDocumentMeta({
    title: t('seo.projectsTitle'),
    description: t('seo.projectsDescription'),
    language,
  });

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categoryKey === activeCategory);

  return (
    <PageTransition>
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-28">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow={t('projects.eyebrow')}
            title={t('projects.title')}
            subtitle={t('projects.subtitle')}
          />

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label={t('projects.eyebrow')}
            className="mt-10 inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-[var(--radius-md)] bg-[var(--surface-elevated)] border border-[var(--border-subtle)]"
          >
            {FILTER_KEYS.map((key) => {
              const selected = activeCategory === key;
              const label =
                key === 'all'
                  ? t('projects.allCategories')
                  : t(`projects.categories.${key}`);

              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(key)}
                  className={cn(
                    'min-h-[2.25rem] px-4 py-1.5 rounded-[var(--radius-sm)] text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer',
                    'transition-[background-color,color] duration-150',
                    selected
                      ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <RevealAnimation key={project.id} delay={index * 0.05}>
                <ProjectCard project={project} className="h-full" />
              </RevealAnimation>
            ))}
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
