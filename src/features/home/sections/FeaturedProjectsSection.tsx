import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { RevealAnimation } from '@/src/components/animations/RevealAnimation';
import { ProjectCard } from '@/src/components/shared/ProjectCard';
import { Button } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { PROJECTS } from '@/src/data/projects';
import { buildLocalizedPath } from '@/src/lib/utils';

export function FeaturedProjectsSection() {
  const { language, isRtl } = useLanguage();
  const { t } = useTranslation();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const featured = PROJECTS.filter((project) => project.featured);
  const [leadProject, ...secondaryProjects] = featured;

  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
      className="py-20 sm:py-28"
    >
      <Container>
        <RevealAnimation>
          <SectionHeading
            eyebrow={t('projects.eyebrow')}
            title={t('projects.title')}
            subtitle={t('projects.subtitle')}
            action={
              <Button asChild variant="secondary" size="md">
                <Link to={buildLocalizedPath(language, 'projects')}>
                  <span>{t('projects.viewAll')}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Button>
            }
          />
        </RevealAnimation>

        <div className="mt-12 sm:mt-16 space-y-8">
          {leadProject ? (
            <RevealAnimation>
              <ProjectCard project={leadProject} featuredLayout />
            </RevealAnimation>
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {secondaryProjects.map((project, index) => (
              <RevealAnimation key={project.id} delay={index * 0.06}>
                <ProjectCard project={project} className="h-full" />
              </RevealAnimation>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
