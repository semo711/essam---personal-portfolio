import { Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { PageTransition } from '@/src/components/animations/PageTransition';
import { RevealAnimation } from '@/src/components/animations/RevealAnimation';
import { Card } from '@/src/components/ui/Card';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { EXPERIENCE_MILESTONES } from '@/src/data/experience';
import { CapabilitiesSection } from '@/src/features/home/sections/CapabilitiesSection';
import { useDocumentMeta } from '@/src/hooks/useDocumentMeta';
import { formatLocalizedNumber, getLocalized } from '@/src/lib/utils';

export default function ExperiencePage() {
  const { language } = useLanguage();
  const { t } = useTranslation();

  useDocumentMeta({
    title: t('seo.experienceTitle'),
    description: t('seo.experienceDescription'),
    language,
  });

  return (
    <PageTransition>
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow={t('experience.eyebrow')}
            title={t('experience.title')}
            subtitle={t('experience.subtitle')}
          />

          <ol className="mt-14 space-y-8">
            {EXPERIENCE_MILESTONES.map((milestone, idx) => (
              <RevealAnimation key={milestone.id} delay={idx * 0.08}>
                <li>
                  <Card className="p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-3 space-y-2">
                      <p className="font-mono-tabular text-3xl sm:text-4xl font-bold text-[var(--accent-gold)]">
                        {formatLocalizedNumber(milestone.year, language)}
                      </p>
                      <p className="text-xs font-medium text-[var(--text-muted)]">
                        {milestone.type === 'education'
                          ? t('experience.educationBadge')
                          : t('experience.experienceBadge')}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {getLocalized(milestone.location, language)}
                      </p>
                    </div>

                    <div className="lg:col-span-9 space-y-5">
                      <div className="space-y-1.5">
                        <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
                          {getLocalized(milestone.title, language)}
                        </h2>
                        <p className="text-sm font-medium text-[var(--text-secondary)]">
                          {getLocalized(milestone.organization, language)}
                        </p>
                      </div>

                      <p className="text-[0.96rem] text-[var(--text-secondary)] leading-relaxed max-w-[65ch]">
                        {getLocalized(milestone.description, language)}
                      </p>

                      <ul className="space-y-2.5 pt-2">
                        {milestone.highlights.map((item, itemIdx) => (
                          <li
                            key={item.en}
                            className="flex items-baseline gap-3 text-sm text-[var(--text-secondary)] leading-relaxed"
                          >
                            <span className="font-mono-tabular text-xs text-[var(--accent-gold)] shrink-0">
                              {formatLocalizedNumber(`0${itemIdx + 1}`, language)}
                            </span>
                            <span>{getLocalized(item, language)}</span>
                          </li>
                        ))}
                      </ul>

                      {milestone.isConfigurable && milestone.configurableNote ? (
                        <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] flex items-start gap-2.5 text-xs text-[var(--text-muted)]">
                          <Info className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{getLocalized(milestone.configurableNote, language)}</span>
                        </div>
                      ) : null}
                    </div>
                  </Card>
                </li>
              </RevealAnimation>
            ))}
          </ol>
        </Container>
      </section>

      <CapabilitiesSection />
    </PageTransition>
  );
}
