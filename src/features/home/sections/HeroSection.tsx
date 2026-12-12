import { ArrowDown, ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { PortraitFrame } from '@/src/components/shared/PortraitFrame';
import { Button } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { SITE_CONFIG } from '@/src/lib/constants';
import { buildLocalizedPath, formatLocalizedNumber } from '@/src/lib/utils';

export function HeroSection() {
  const { language, isRtl } = useLanguage();
  const { t } = useTranslation();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const resumeHref = SITE_CONFIG.resumeFiles[language];
  const resumeFilename =
    language === 'ar' ? 'Essam-Al-Shaari-CV-AR.pdf' : 'Essam-Al-Shaari-CV-EN.pdf';

  const focusPoints = [
    { num: '01', text: t('hero.architectureItems.one') },
    { num: '02', text: t('hero.architectureItems.two') },
    { num: '03', text: t('hero.architectureItems.three') },
  ];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      {/* Subtle architectural background grid with gentle radial mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-bg [mask-image:radial-gradient(ellipse_70%_65%_at_50%_30%,#000_25%,transparent_100%)]"
      />

      <Container className="relative pt-12 pb-16 sm:pt-18 sm:pb-24 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Primary editorial typography column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div className="space-y-6 sm:space-y-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm font-semibold text-[var(--accent-gold)] tracking-wide"
              >
                {t('hero.eyebrow')}
              </motion.p>

              <motion.h1
                id="hero-heading"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-extrabold text-[var(--text-primary)] text-[clamp(2.35rem,5vw,4.2rem)] leading-[1.06] max-w-[16ch]"
              >
                {t('hero.heading')}
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3 max-w-[56ch]"
              >
                <p className="text-base sm:text-lg font-medium text-[var(--text-primary)] leading-relaxed">
                  {t('hero.positioning')}
                </p>
                <p className="text-sm sm:text-[0.97rem] text-[var(--text-secondary)] leading-relaxed">
                  {t('hero.description')}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-3.5 pt-2"
              >
                <Button asChild size="lg" variant="primary">
                  <Link to={buildLocalizedPath(language, 'projects')}>
                    <span>{t('hero.primaryCta')}</span>
                    <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </Button>

                <Button asChild size="lg" variant="secondary">
                  <a href={resumeHref} download={resumeFilename}>
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>{t('hero.secondaryCta')}</span>
                  </a>
                </Button>
              </motion.div>
            </div>

            {/* Quiet unboxed metadata strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-6 border-t border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-secondary)]"
            >
              <span className="font-medium text-[var(--text-primary)]">
                {t('hero.metaRole')}
              </span>
              <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
              <span>{t('hero.metaLocation')}</span>
              <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
              <span>{t('hero.metaLanguages')}</span>
            </motion.div>
          </div>

          {/* Editorial Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <PortraitFrame
              priority
              showCaption
              className="w-full max-w-md mx-auto lg:max-w-none aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[30rem] shadow-[var(--shadow-md)]"
            />
          </motion.div>
        </div>

        {/* Full-width Architectural Focus strip below the hero split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          aria-label={t('hero.architectureLabel')}
          className="mt-12 sm:mt-16 pt-8 border-t border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10"
        >
          {focusPoints.map((item) => (
            <div key={item.num} className="flex items-baseline gap-3.5">
              <span className="font-mono-tabular text-xs font-semibold text-[var(--accent-gold)] shrink-0">
                {formatLocalizedNumber(item.num, language)}
              </span>
              <p className="font-display text-sm sm:text-[0.95rem] font-semibold text-[var(--text-primary)] leading-snug">
                {item.text}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <div className="hidden md:flex items-center gap-3 mt-12 text-xs text-[var(--text-muted)]">
          <span className="relative w-px h-7 bg-[var(--border-subtle)] overflow-hidden" aria-hidden="true">
            <span className="absolute inset-x-0 top-0 h-full bg-[var(--accent-gold)] animate-scroll-cue" />
          </span>
          <a
            href="#featured-projects"
            className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
          >
            <span>{t('hero.scrollCue')}</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
