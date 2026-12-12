import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { useReducedMotionPreference } from '@/src/hooks/useReducedMotionPreference';

export function BackToTop() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotionPreference();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={t('footer.backToTop')}
          title={t('footer.backToTop')}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 end-6 z-[var(--z-sticky)] w-11 h-11 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/95 backdrop-blur-md text-[var(--text-primary)] shadow-[var(--shadow-md)] inline-flex items-center justify-center cursor-pointer transition-colors duration-150 hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
