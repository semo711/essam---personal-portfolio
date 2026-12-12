import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { RevealAnimation } from '@/src/components/animations/RevealAnimation';
import { SkillCard } from '@/src/components/shared/SkillCard';
import { Button } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { SKILL_CATEGORIES } from '@/src/data/skills';
import { buildLocalizedPath, getLocalized } from '@/src/lib/utils';

export function SkillsPreviewSection() {
  const { language, isRtl } = useLanguage();
  const { t } = useTranslation();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-labelledby="skills-preview-heading"
      className="py-20 sm:py-28 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55"
    >
      <Container>
        <RevealAnimation>
          <SectionHeading
            eyebrow={t('skills.eyebrow')}
            title={t('skills.title')}
            subtitle={t('skills.subtitle')}
            action={
              <Button asChild variant="secondary">
                <Link to={buildLocalizedPath(language, 'skills')}>
                  <span>{t('skills.viewAll')}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Button>
            }
          />
        </RevealAnimation>

        <div className="mt-12 sm:mt-16 space-y-12">
          {SKILL_CATEGORIES.map((category, categoryIndex) => (
            <RevealAnimation key={category.id} delay={categoryIndex * 0.04}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pt-8 first:pt-0 border-t first:border-t-0 border-[var(--border-subtle)]">
                <div className="lg:col-span-4 space-y-2">
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {getLocalized(category.title, language)}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {getLocalized(category.summary, language)}
                  </p>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                  {category.skills.map((skill) => (
                    <SkillCard key={skill.name} skill={skill} />
                  ))}
                </div>
              </div>
            </RevealAnimation>
          ))}
        </div>
      </Container>
    </section>
  );
}
