import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { RevealAnimation } from '@/src/components/animations/RevealAnimation';
import { Button } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { EXPERIENCE_MILESTONES } from '@/src/data/experience';
import { buildLocalizedPath, formatLocalizedNumber, getLocalized } from '@/src/lib/utils';

export function ExperiencePreviewSection() {
  const { language, isRtl } = useLanguage();
  const { t } = useTranslation();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section aria-labelledby="experience-preview-heading" className="py-20 sm:py-28 border-t border-[var(--border-subtle)]">
      <Container>
        <RevealAnimation>
          <SectionHeading
            eyebrow={t('experience.eyebrow')}
            title={t('experience.title')}
            subtitle={t('experience.subtitle')}
            action={
              <Button asChild variant="secondary">
                <Link to={buildLocalizedPath(language, 'experience')}>
                  <span>{t('experience.viewFull')}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Button>
            }
          />
        </RevealAnimation>

        <ol className="mt-12 sm:mt-16 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {EXPERIENCE_MILESTONES.map((milestone, index) => (
            <RevealAnimation key={milestone.id} delay={index * 0.07}>
              <li className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
                <div className="md:col-span-3 space-y-1.5">
                  <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[var(--accent-gold)]">
                    {formatLocalizedNumber(milestone.year, language)}
                  </p>
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    {milestone.type === 'education'
                      ? t('experience.educationBadge')
                      : t('experience.experienceBadge')}
                  </p>
                </div>

                <div className="md:col-span-9 space-y-3">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
                    {getLocalized(milestone.title, language)}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-secondary)]">
                    {getLocalized(milestone.organization, language)} · {getLocalized(milestone.location, language)}
                  </p>
                  <p className="text-sm sm:text-[0.95rem] text-[var(--text-secondary)] leading-relaxed max-w-[65ch]">
                    {getLocalized(milestone.description, language)}
                  </p>
                </div>
              </li>
            </RevealAnimation>
          ))}
        </ol>
      </Container>
    </section>
  );
}
