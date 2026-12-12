import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { PageTransition } from '@/src/components/animations/PageTransition';
import { RevealAnimation } from '@/src/components/animations/RevealAnimation';
import { ProjectCard } from '@/src/components/shared/ProjectCard';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { Container } from '@/src/components/ui/Container';
import { IconButton } from '@/src/components/ui/IconButton';
import { getProjectBySlug, getRelatedProjects } from '@/src/data/projects';
import NotFoundPage from '@/src/features/not-found/NotFoundPage';
import { useDocumentMeta } from '@/src/hooks/useDocumentMeta';
import { buildLocalizedPath, formatLocalizedNumber, getLocalized } from '@/src/lib/utils';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, isRtl } = useLanguage();
  const { t } = useTranslation();
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  const project = slug ? getProjectBySlug(slug) : undefined;

  const projectName = project ? getLocalized(project.name, language) : t('notFound.title');
  const projectDesc = project
    ? getLocalized(project.shortDescription, language)
    : t('notFound.description');

  useDocumentMeta({
    title: `${projectName} – ESSAM`,
    description: projectDesc,
    language,
  });

  if (!project) {
    return <NotFoundPage />;
  }

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const relatedProjects = getRelatedProjects(project.slug, 2);

  return (
    <PageTransition>
      <article className="pt-12 pb-20 sm:pt-16 sm:pb-28">
        <Container>
          {/* Back link */}
          <Link
            to={buildLocalizedPath(language, 'projects')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition-colors"
          >
            <BackIcon className="w-4 h-4" aria-hidden="true" />
            <span>{t('projects.caseStudy.backToProjects')}</span>
          </Link>

          {/* Header */}
          <header className="mt-8 space-y-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
              <span className="font-mono-tabular font-semibold text-[var(--accent-gold)]">
                {formatLocalizedNumber(project.number, language)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{getLocalized(project.category, language)}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] leading-[1.1]">
              {projectName}
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-[65ch]">
              {projectDesc}
            </p>
          </header>

          {/* Hero visual */}
          <RevealAnimation className="mt-10 sm:mt-12">
            <figure className="relative rounded-[var(--radius-xl)] overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-elevated)] aspect-[16/9]">
              <img
                src={project.coverImage}
                alt={getLocalized(project.coverAlt, language)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: project.coverImage,
                    alt: getLocalized(project.coverAlt, language),
                    caption: getLocalized(project.screenshots[0]?.caption ?? project.shortDescription, language),
                  })
                }
                aria-label={t('projects.caseStudy.openLightbox')}
                className="absolute bottom-4 end-4 inline-flex items-center gap-2 min-h-[2.5rem] px-3.5 py-2 rounded-[var(--radius-md)] bg-black/70 text-white text-xs font-medium backdrop-blur-xs cursor-pointer hover:bg-black/85 transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('projects.caseStudy.openLightbox')}</span>
              </button>
            </figure>
          </RevealAnimation>

          {/* Main structured case study body */}
          <div className="mt-14 sm:mt-18 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Sidebar metadata */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <Card className="p-6 sm:p-7 space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xs font-semibold text-[var(--accent-gold)]">
                    {t('projects.caseStudy.myRole')}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {getLocalized(project.role, language)}
                  </p>
                </div>

                <div className="pt-5 border-t border-[var(--border-subtle)] space-y-2.5">
                  <h2 className="text-xs font-semibold text-[var(--accent-gold)]">
                    {t('projects.caseStudy.techStack')}
                  </h2>
                  <ul className="space-y-1.5 text-sm text-[var(--text-primary)]">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="font-medium">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[var(--border-subtle)] space-y-3">
                  <h2 className="text-xs font-semibold text-[var(--accent-gold)]">
                    {t('projects.caseStudy.availability')}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {getLocalized(project.availabilityNote, language)}
                  </p>
                  {project.liveUrl || project.repositoryUrl ? (
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {project.liveUrl ? (
                        <Button asChild size="sm" variant="primary">
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <span>{t('projects.caseStudy.livePreview')}</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </Button>
                      ) : null}
                      {project.repositoryUrl ? (
                        <Button asChild size="sm" variant="secondary">
                          <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                            <span>{t('projects.caseStudy.sourceCode')}</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </Button>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </Card>
            </aside>

            {/* Editorial sections 1–8 */}
            <div className="lg:col-span-8 space-y-14">
              {/* 1. Project Overview */}
              <RevealAnimation>
                <section className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {t('projects.caseStudy.overview')}
                  </h2>
                  <p className="text-[0.98rem] text-[var(--text-secondary)] leading-relaxed">
                    {getLocalized(project.overview, language)}
                  </p>
                </section>
              </RevealAnimation>

              {/* 2. Problem & Goals */}
              <RevealAnimation>
                <section className="pt-10 border-t border-[var(--border-subtle)] space-y-6">
                  <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {t('projects.caseStudy.problemAndGoals')}
                  </h2>
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {t('projects.caseStudy.problemHeading')}
                    </h3>
                    <p className="text-[0.96rem] text-[var(--text-secondary)] leading-relaxed">
                      {getLocalized(project.problemAndGoals.problem, language)}
                    </p>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {t('projects.caseStudy.goalsHeading')}
                    </h3>
                    <ul className="space-y-3">
                      {project.problemAndGoals.goals.map((goal, idx) => (
                        <li
                          key={goal.en}
                          className="flex items-baseline gap-3.5 text-sm sm:text-[0.96rem] text-[var(--text-secondary)] leading-relaxed"
                        >
                          <span className="font-mono-tabular text-xs font-medium text-[var(--accent-gold)] shrink-0">
                            {formatLocalizedNumber(`0${idx + 1}`, language)}
                          </span>
                          <span>{getLocalized(goal, language)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </RevealAnimation>

              {/* 4. Architecture Overview */}
              <RevealAnimation>
                <section className="pt-10 border-t border-[var(--border-subtle)] space-y-4">
                  <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {t('projects.caseStudy.architecture')}
                  </h2>
                  <p className="text-[0.98rem] text-[var(--text-secondary)] leading-relaxed">
                    {getLocalized(project.architectureOverview, language)}
                  </p>
                </section>
              </RevealAnimation>

              {/* 6. Key Features */}
              <RevealAnimation>
                <section className="pt-10 border-t border-[var(--border-subtle)] space-y-5">
                  <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {t('projects.caseStudy.keyFeatures')}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.keyFeatures.map((feature, idx) => (
                      <Card key={feature.en} className="p-5 space-y-2">
                        <span className="font-mono-tabular text-xs font-medium text-[var(--accent-gold)]">
                          {formatLocalizedNumber(`0${idx + 1}`, language)}
                        </span>
                        <p className="text-sm font-medium text-[var(--text-primary)] leading-relaxed">
                          {getLocalized(feature, language)}
                        </p>
                      </Card>
                    ))}
                  </div>
                </section>
              </RevealAnimation>

              {/* 7. Challenges & Solutions */}
              <RevealAnimation>
                <section className="pt-10 border-t border-[var(--border-subtle)] space-y-5">
                  <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {t('projects.caseStudy.challengesAndSolutions')}
                  </h2>
                  <div className="space-y-5">
                    {project.challengesAndSolutions.map((entry) => (
                      <Card key={entry.challenge.en} className="p-6 space-y-4">
                        <div className="space-y-1.5">
                          <p className="text-xs font-semibold text-[var(--text-muted)]">
                            {t('projects.caseStudy.challengeLabel')}
                          </p>
                          <p className="text-sm sm:text-[0.96rem] font-medium text-[var(--text-primary)] leading-relaxed">
                            {getLocalized(entry.challenge, language)}
                          </p>
                        </div>
                        <div className="pt-4 border-t border-[var(--border-subtle)] space-y-1.5">
                          <p className="text-xs font-semibold text-[var(--accent-gold)]">
                            {t('projects.caseStudy.solutionLabel')}
                          </p>
                          <p className="text-sm sm:text-[0.96rem] text-[var(--text-secondary)] leading-relaxed">
                            {getLocalized(entry.solution, language)}
                          </p>
                        </div>
                      </Card>
                    ))}
                  </div>
                </section>
              </RevealAnimation>

              {/* 8. Visual Showcase / Screenshots */}
              <RevealAnimation>
                <section className="pt-10 border-t border-[var(--border-subtle)] space-y-5">
                  <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {t('projects.caseStudy.visualShowcase')}
                  </h2>
                  <div className="space-y-6">
                    {project.screenshots.map((shot) => (
                      <figure key={shot.src} className="space-y-3">
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxImage({
                              src: shot.src,
                              alt: getLocalized(shot.alt, language),
                              caption: getLocalized(shot.caption, language),
                            })
                          }
                          className="group relative block w-full rounded-[var(--radius-lg)] overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-elevated)] cursor-pointer text-start"
                        >
                          <img
                            src={shot.src}
                            alt={getLocalized(shot.alt, language)}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                          />
                        </button>
                        <figcaption className="text-xs sm:text-sm text-[var(--text-muted)]">
                          {getLocalized(shot.caption, language)}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              </RevealAnimation>
            </div>
          </div>

          {/* 9. Related Projects */}
          <section className="mt-24 pt-16 border-t border-[var(--border-subtle)]">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {t('projects.caseStudy.relatedProjects')}
            </h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedProjects.map((related) => (
                <ProjectCard key={related.id} project={related} className="h-full" />
              ))}
            </div>
          </section>
        </Container>
      </article>

      {/* Accessible Lightbox Modal */}
      <Dialog.Root open={Boolean(lightboxImage)} onOpenChange={(open) => !open && setLightboxImage(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[var(--z-overlay)] bg-black/85 backdrop-blur-xs" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-4 sm:inset-10 z-[var(--z-modal)] flex flex-col items-center justify-center pointer-events-none"
          >
            <Dialog.Title className="sr-only">
              {lightboxImage?.alt ?? projectName}
            </Dialog.Title>
            {lightboxImage ? (
              <div className="pointer-events-auto relative max-w-5xl w-full bg-[var(--bg-secondary)] rounded-[var(--radius-lg)] border border-[var(--border-subtle)] overflow-hidden shadow-[var(--shadow-lg)]">
                <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-[var(--border-subtle)]">
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] truncate">
                    {lightboxImage.caption}
                  </p>
                  <Dialog.Close asChild>
                    <IconButton label={t('projects.caseStudy.closeLightbox')}>
                      <X className="w-4 h-4" aria-hidden="true" />
                    </IconButton>
                  </Dialog.Close>
                </div>
                <div className="bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
                  <img
                    src={lightboxImage.src}
                    alt={lightboxImage.alt}
                    referrerPolicy="no-referrer"
                    className="max-h-[75vh] w-auto object-contain"
                  />
                </div>
              </div>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </PageTransition>
  );
}
