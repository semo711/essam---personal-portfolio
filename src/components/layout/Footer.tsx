import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { BrandLogo } from '@/src/components/shared/BrandLogo';
import { LanguageToggle } from '@/src/components/shared/LanguageToggle';
import { ThemeToggle } from '@/src/components/shared/ThemeToggle';
import { Container } from '@/src/components/ui/Container';
import { NAV_ROUTES, SITE_CONFIG } from '@/src/lib/constants';
import { buildLocalizedPath, formatLocalizedNumber, getLocalized } from '@/src/lib/utils';
import { SOCIAL_LINKS } from '@/src/data/social-links';

export function Footer() {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const currentYear = formatLocalizedNumber(new Date().getFullYear(), language);

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand summary */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo />
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
              {t('footer.tagline')}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {getLocalized(SITE_CONFIG.location, language)} · {getLocalized(SITE_CONFIG.languagesSpoken, language)}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold text-[var(--text-primary)] tracking-wide">
              {t('footer.navigation')}
            </h2>
            <ul className="space-y-2.5">
              {NAV_ROUTES.map((route) => (
                <li key={route.key}>
                  <Link
                    to={buildLocalizedPath(language, route.segment)}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition-colors duration-150"
                  >
                    {t(`nav.${route.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Preferences */}
          <div className="md:col-span-4 space-y-6">
            <div className="space-y-3">
              <h2 className="text-xs font-semibold text-[var(--text-primary)] tracking-wide">
                {t('footer.preferences')}
              </h2>
              <div className="flex flex-wrap items-center gap-3">
                <ThemeToggle variant="segmented" />
                <LanguageToggle variant="segmented" />
              </div>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-xs font-semibold text-[var(--text-primary)] tracking-wide">
                {t('footer.connect')}
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--text-secondary)]">
                {SOCIAL_LINKS.map((item) =>
                  item.configured && item.href ? (
                    <a
                      key={item.id}
                      href={item.href}
                      target={item.id === 'email' ? undefined : '_blank'}
                      rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                      className="hover:text-[var(--accent-gold)] transition-colors"
                    >
                      {getLocalized(item.label, language)}
                    </a>
                  ) : (
                    <Link
                      key={item.id}
                      to={buildLocalizedPath(language, 'contact')}
                      className="hover:text-[var(--accent-gold)] transition-colors"
                    >
                      {getLocalized(item.label, language)}
                    </Link>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>{t('footer.rights', { year: currentYear })}</p>
          <p>{getLocalized(SITE_CONFIG.roleTitle, language)}</p>
        </div>
      </Container>
    </footer>
  );
}
