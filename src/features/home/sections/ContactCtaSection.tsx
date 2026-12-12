import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { RevealAnimation } from '@/src/components/animations/RevealAnimation';
import { Button } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { buildLocalizedPath } from '@/src/lib/utils';

export function ContactCtaSection() {
  const { language, isRtl } = useLanguage();
  const { t } = useTranslation();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="py-20 sm:py-28 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55"
    >
      <Container>
        <RevealAnimation>
          <div className="rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-7 py-12 sm:px-14 sm:py-16 lg:px-16 lg:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="space-y-4 max-w-2xl">
              <p className="text-xs font-medium text-[var(--accent-gold)] tracking-wide">
                {t('contact.eyebrow')}
              </p>
              <h2
                id="contact-cta-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[var(--text-primary)] leading-[1.12]"
              >
                <span className="block">{t('contact.headlineLine1')}</span>
                <span className="block text-[var(--accent-gold)] mt-1">
                  {t('contact.headlineLine2')}
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[58ch] pt-1">
                {t('contact.supporting')}
              </p>
            </div>

            <div className="shrink-0">
              <Button asChild size="lg" variant="primary">
                <Link to={buildLocalizedPath(language, 'contact')}>
                  <span>{t('contact.ctaButton')}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </RevealAnimation>
      </Container>
    </section>
  );
}
