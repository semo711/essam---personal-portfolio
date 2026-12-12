import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { PageTransition } from '@/src/components/animations/PageTransition';
import { RevealAnimation } from '@/src/components/animations/RevealAnimation';
import { SkillCard } from '@/src/components/shared/SkillCard';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { SKILL_CATEGORIES } from '@/src/data/skills';
import { useDocumentMeta } from '@/src/hooks/useDocumentMeta';
import { cn, formatLocalizedNumber, getLocalized } from '@/src/lib/utils';
import type { SkillCategoryId } from '@/src/types';

export default function SkillsPage() {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategoryId>('all');

  useDocumentMeta({
    title: t('seo.skillsTitle'),
    description: t('seo.skillsDescription'),
    language,
  });

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  const totalSkills = SKILL_CATEGORIES.reduce((sum, cat) => sum + cat.skills.length, 0);

  return (
    <PageTransition>
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-28">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow={t('skills.eyebrow')}
            title={t('skills.title')}
            subtitle={t('skills.subtitle')}
            action={
              <p className="text-xs font-mono-tabular text-[var(--text-muted)]">
                {t('skills.totalCountLabel', {
                  count: formatLocalizedNumber(totalSkills, language),
                })}
              </p>
            }
          />

          {/* Interactive category filter */}
          <div
            role="tablist"
            aria-label={t('skills.eyebrow')}
            className="mt-10 inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-[var(--radius-md)] bg-[var(--surface-elevated)] border border-[var(--border-subtle)]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={cn(
                'min-h-[2.25rem] px-4 py-1.5 rounded-[var(--radius-sm)] text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-[background-color,color] duration-150',
                selectedCategory === 'all'
                  ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              {t('skills.filterAll')}
            </button>

            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    'min-h-[2.25rem] px-4 py-1.5 rounded-[var(--radius-sm)] text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-[background-color,color] duration-150',
                    active
                      ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  )}
                >
                  {getLocalized(category.title, language)}
                </button>
              );
            })}
          </div>

          <div className="mt-12 space-y-12">
            {visibleCategories.map((category, idx) => (
              <RevealAnimation key={category.id} delay={idx * 0.04}>
                <div className="pt-8 first:pt-0 border-t first:border-t-0 border-[var(--border-subtle)] grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-4 space-y-2">
                    <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      {getLocalized(category.title, language)}
                    </h2>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {getLocalized(category.summary, language)}
                    </p>
                  </div>

                  <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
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
    </PageTransition>
  );
}
