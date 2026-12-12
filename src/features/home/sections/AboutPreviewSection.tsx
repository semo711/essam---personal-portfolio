import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { RevealAnimation } from '@/src/components/animations/RevealAnimation';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { buildLocalizedPath } from '@/src/lib/utils';

export function AboutPreviewSection() {
  const { language, isRtl } = useLanguage();
  const { t } = useTranslation();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section aria-labelledby="about-preview-heading" className="py-20 sm:py-28 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <RevealAnimation className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow={t('about.eyebrow')}
              title={t('about.title')}
              subtitle={t('about.subtitle')}
            />

            <div className="space-y-4 text-[0.97rem] text-[var(--text-secondary)] leading-relaxed max-w-[65ch]">
              <p className="text-[var(--text-primary)] font-medium">{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
            </div>

            <div className="pt-2">
              <Button asChild variant="secondary">
                <Link to={buildLocalizedPath(language, 'about')}>
                  <span>{t('about.readMore')}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.1} className="lg:col-span-5 space-y-5">
            <Card className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[var(--accent-gold)]">
                  {t('about.educationTitle')}
                </p>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)] leading-snug">
                  {t('about.degree')}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  {t('about.university')}
                </p>
                <p className="text-xs font-mono-tabular text-[var(--text-muted)] pt-1">
                  {t('about.graduationYearLabel')}: {t('about.graduationYear')}
                </p>
              </div>

              <div className="pt-5 border-t border-[var(--border-subtle)] space-y-2">
                <p className="text-xs font-medium text-[var(--accent-gold)]">
                  {t('about.locationTitle')}
                </p>
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {t('about.locationValue')}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {t('about.languagesValue')}
                </p>
              </div>
            </Card>
          </RevealAnimation>
        </div>
      </Container>
    </section>
  );
}
