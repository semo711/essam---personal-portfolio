import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Command as CommandIcon, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { BrandLogo } from '@/src/components/shared/BrandLogo';
import { LanguageToggle } from '@/src/components/shared/LanguageToggle';
import { ThemeToggle } from '@/src/components/shared/ThemeToggle';
import { Container } from '@/src/components/ui/Container';
import { IconButton } from '@/src/components/ui/IconButton';
import { NAV_ROUTES } from '@/src/lib/constants';
import { buildLocalizedPath, cn } from '@/src/lib/utils';

interface NavigationProps {
  onOpenCommandPalette: () => void;
}

export function Navigation({ onOpenCommandPalette }: NavigationProps) {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-[var(--z-header)] w-full h-16 sm:h-[var(--header-height)] transition-[background-color,border-color] duration-200',
        scrolled
          ? 'bg-[var(--header-bg)] backdrop-blur-md border-b border-[var(--border-subtle)]'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <Container className="h-full flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <BrandLogo />

        {/* Zone 2: Primary single-line navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ROUTES.map((route) => {
            const to = buildLocalizedPath(language, route.segment);
            return (
              <NavLink
                key={route.key}
                to={to}
                end={route.segment === ''}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{t(`nav.${route.key}`)}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--accent-gold)]"
                      />
                    ) : null}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Utility controls */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <IconButton
            label={`${t('nav.commandPalette')} (Ctrl+K)`}
            onClick={onOpenCommandPalette}
            className="hidden sm:inline-flex"
          >
            <CommandIcon className="w-[17px] h-[17px]" aria-hidden="true" />
          </IconButton>

          <LanguageToggle variant="compact" />
          <ThemeToggle variant="compact" />

          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <IconButton
                label={t('nav.openMenu')}
                className="lg:hidden"
                aria-expanded={mobileOpen}
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </IconButton>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[var(--z-overlay)] bg-black/50 backdrop-blur-xs lg:hidden" />
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-y-0 end-0 z-[var(--z-modal)] w-[min(86vw,22rem)] bg-[var(--bg-primary)] border-s border-[var(--border-subtle)] p-6 flex flex-col justify-between shadow-[var(--shadow-lg)] lg:hidden"
              >
                <Dialog.Title className="sr-only">Navigation</Dialog.Title>

                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <BrandLogo onClick={() => setMobileOpen(false)} />
                    <Dialog.Close asChild>
                      <IconButton label={t('nav.closeMenu')}>
                        <X className="w-5 h-5" aria-hidden="true" />
                      </IconButton>
                    </Dialog.Close>
                  </div>

                  <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                    {NAV_ROUTES.map((route) => {
                      const to = buildLocalizedPath(language, route.segment);
                      return (
                        <NavLink
                          key={route.key}
                          to={to}
                          end={route.segment === ''}
                          onClick={() => setMobileOpen(false)}
                          className={({ isActive }) =>
                            cn(
                              'flex items-center justify-between px-4 py-3 rounded-[var(--radius-md)] text-base font-medium transition-colors duration-150',
                              isActive
                                ? 'bg-[var(--surface-elevated)] text-[var(--accent-gold)]'
                                : 'text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]',
                            )
                          }
                        >
                          <span>{t(`nav.${route.key}`)}</span>
                        </NavLink>
                      );
                    })}
                  </nav>
                </div>

                <div className="space-y-4 pt-6 border-t border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      {t('language.label')}
                    </span>
                    <LanguageToggle variant="segmented" />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      {t('theme.label')}
                    </span>
                    <ThemeToggle variant="segmented" />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenCommandPalette();
                    }}
                    className="w-full flex items-center justify-center gap-2 min-h-[2.75rem] px-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium text-[var(--text-primary)] cursor-pointer hover:border-[var(--accent-gold)] transition-colors"
                  >
                    <CommandIcon className="w-3.5 h-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
                    <span>{t('nav.commandPalette')}</span>
                  </button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </Container>
    </header>
  );
}
