import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CustomCursor } from '@/src/components/animations/CustomCursor';
import { ScrollProgress } from '@/src/components/animations/ScrollProgress';
import { Footer } from '@/src/components/layout/Footer';
import { Navigation } from '@/src/components/layout/Navigation';
import { BackToTop } from '@/src/components/shared/BackToTop';
import { CommandPalette } from '@/src/components/shared/CommandPalette';

export function RootLayout() {
  const { t } = useTranslation();
  const location = useLocation();
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div className="min-h-dvh flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[var(--z-modal)] focus:px-4 focus:py-2.5 focus:rounded-[var(--radius-md)] focus:bg-[var(--accent-gold)] focus:text-[var(--accent-foreground)] focus:text-sm focus:font-semibold"
      >
        {t('nav.skipToContent')}
      </a>

      <ScrollProgress />
      <CustomCursor />
      <Navigation onOpenCommandPalette={() => setCommandOpen(true)} />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <BackToTop />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
    </div>
  );
}
