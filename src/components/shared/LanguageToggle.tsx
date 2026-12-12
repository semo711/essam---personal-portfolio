import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { cn } from '@/src/lib/utils';

interface LanguageToggleProps {
  variant?: 'compact' | 'segmented';
  className?: string;
}

export function LanguageToggle({ variant = 'compact', className }: LanguageToggleProps) {
  const { language, setLanguage, toggleLanguage } = useLanguage();
  const { t } = useTranslation();

  if (variant === 'segmented') {
    return (
      <div
        role="radiogroup"
        aria-label={t('language.label')}
        className={cn(
          'inline-flex items-center p-1 rounded-[var(--radius-md)] bg-[var(--surface-elevated)] border border-[var(--border-subtle)]',
          className,
        )}
      >
        <button
          type="button"
          role="radio"
          aria-checked={language === 'en'}
          onClick={() => setLanguage('en')}
          className={cn(
            'px-3 py-1.5 text-xs font-medium rounded-[var(--radius-sm)] whitespace-nowrap shrink-0 cursor-pointer transition-[background-color,color] duration-150',
            language === 'en'
              ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
          )}
        >
          English
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={language === 'ar'}
          onClick={() => setLanguage('ar')}
          className={cn(
            'px-3 py-1.5 text-xs font-medium rounded-[var(--radius-sm)] whitespace-nowrap shrink-0 cursor-pointer transition-[background-color,color] duration-150',
            language === 'ar'
              ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
          )}
        >
          العربية
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={language === 'en' ? t('language.switchToAr') : t('language.switchToEn')}
      className={cn(
        'inline-flex items-center justify-center min-w-[2.5rem] h-10 px-2.5 rounded-[var(--radius-md)]',
        'text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]',
        'transition-[background-color,color] duration-150 whitespace-nowrap shrink-0 cursor-pointer',
        className,
      )}
    >
      {language === 'en' ? 'AR' : 'EN'}
    </button>
  );
}
