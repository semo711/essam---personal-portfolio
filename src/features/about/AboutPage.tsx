import { Download, GraduationCap, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { PageTransition } from '@/src/components/animations/PageTransition';
import { RevealAnimation } from '@/src/components/animations/RevealAnimation';
import { PortraitFrame } from '@/src/components/shared/PortraitFrame';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { useDocumentMeta } from '@/src/hooks/useDocumentMeta';
import { SITE_CONFIG } from '@/src/lib/constants';
import { buildLocalizedPath, formatLocalizedNumber } from '@/src/lib/utils';

export default function AboutPage() {
  const { language } = useLanguage();
  const { t } = useTranslation();

  useDocumentMeta({
    title: t('seo.aboutTitle'),
    description: t('seo.aboutDescription'),
    language,
  });

  const interests = t('about.interests', { returnObjects: true }) as string[];
  const highlights = t('about.highlights', { returnObjects: true }) as string[];

  const philosophyItems = [
    {
      num: '01',
      title: t('about.philosophyItems.clarityTitle'),
      body: t('about.philosophyItems.clarityBody'),
    },
    {
      num: '02',
      title: t('about.philosophyItems.systemsTitle'),
      body: t('about.philosophyItems.systemsBody'),
    },
    {
      num: '03',
      title: t('about.philosophyItems.craftTitle'),
      body: t('about.philosophyItems.craftBody'),
    },
  ];

  const resumeHref = SITE_CONFIG.resumeFiles[language];
  const resumeFilename =
    language === 'ar' ? 'Essam-Al-Shaari-CV-AR.pdf' : 'Essam-Al-Shaari-CV-EN.pdf';

  return (
    <PageTransition>
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-28">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow={t('about.eyebrow')}
            title={t('about.title')}
            subtitle={t('about.subtitle')}
            action={
              <Button asChild variant="secondary">
                <a href={resumeHref} download={resumeFilename}>
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{t('hero.secondaryCta')}</span>
                </a>
              </Button>
            }
          />

          {/* Introduction + Verified Education / Location */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <RevealAnimation className="lg:col-span-7 space-y-5 text-base text-[var(--text-secondary)] leading-relaxed max-w-[66ch]">
              <p className="text-lg sm:text-xl font-medium text-[var(--text-primary)] leading-relaxed">
                {t('about.p1')}
              </p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
            </RevealAnimation>

            <RevealAnimation delay={0.08} className="lg:col-span-5 space-y-6">
              <PortraitFrame
                showCaption={false}
                className="w-full max-w-sm mx-auto lg:max-w-none aspect-[4/5]"
              />

              <Card className="p-6 sm:p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <GraduationCap
                    className="w-5 h-5 text-[var(--accent-gold)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[var(--accent-gold)]">
                      {t('about.educationTitle')}
                    </p>
                    <h2 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      {t('about.degree')}
                    </h2>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {t('about.university')}
                    </p>
                    <p className="text-xs font-mono-tabular text-[var(--text-muted)]">
                      {t('about.graduationYearLabel')}: {t('about.graduationYear')}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-[var(--border-subtle)] flex items-start gap-4">
                  <MapPin
                    className="w-5 h-5 text-[var(--accent-gold)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[var(--accent-gold)]">
                      {t('about.locationTitle')}
                    </p>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {t('about.locationValue')}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {t('about.languagesValue')}
                    </p>
                  </div>
                </div>
              </Card>
            </RevealAnimation>
          </div>

          {/* Engineering Philosophy */}
          <div className="mt-20 pt-16 border-t border-[var(--border-subtle)]">
            <RevealAnimation>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {t('about.philosophyTitle')}
              </h2>
            </RevealAnimation>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {philosophyItems.map((item, idx) => (
                <RevealAnimation key={item.num} delay={idx * 0.06}>
                  <Card className="h-full p-6 sm:p-7 space-y-4">
                    <span className="font-mono-tabular text-xs font-medium text-[var(--accent-gold)]">
                      {formatLocalizedNumber(item.num, language)}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.body}
                    </p>
                  </Card>
                </RevealAnimation>
              ))}
            </div>
          </div>

          {/* Interests & Career Highlights */}
          <div className="mt-20 pt-16 border-t border-[var(--border-subtle)] grid grid-cols-1 lg:grid-cols-12 gap-12">
            <RevealAnimation className="lg:col-span-5 space-y-5">
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                {t('about.interestsTitle')}
              </h2>
              <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {interests.map((interest) => (
                  <li
                    key={interest}
                    className="py-3.5 text-sm sm:text-[0.95rem] text-[var(--text-secondary)]"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </RevealAnimation>

            <RevealAnimation delay={0.08} className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                {t('about.highlightsTitle')}
              </h2>
              <ul className="space-y-4">
                {highlights.map((highlight, idx) => (
                  <li
                    key={highlight}
                    className="flex items-baseline gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5"
                  >
                    <span className="font-mono-tabular text-xs font-medium text-[var(--accent-gold)] shrink-0">
                      {formatLocalizedNumber(`0${idx + 1}`, language)}
                    </span>
                    <p className="text-sm sm:text-[0.95rem] text-[var(--text-secondary)] leading-relaxed">
                      {highlight}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <Button asChild variant="primary">
                  <Link to={buildLocalizedPath(language, 'contact')}>
                    {t('contact.ctaButton')}
                  </Link>
                </Button>
              </div>
            </RevealAnimation>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
