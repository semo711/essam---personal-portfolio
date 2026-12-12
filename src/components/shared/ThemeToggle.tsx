import { Laptop, Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/src/app/providers/ThemeProvider';
import { IconButton } from '@/src/components/ui/IconButton';
import { cn } from '@/src/lib/utils';
import type { ThemePreference } from '@/src/types';

interface ThemeToggleProps {
  variant?: 'compact' | 'segmented';
  className?: string;
}

export function ThemeToggle({ variant = 'compact', className }: ThemeToggleProps) {
  const { theme, setTheme, cycleTheme } = useTheme();
  const { t } = useTranslation();

  if (variant === 'segmented') {
    const options: { value: ThemePreference; label: string; icon: typeof Sun }[] = [
      { value: 'light', label: t('theme.light'), icon: Sun },
      { value: 'dark', label: t('theme.dark'), icon: Moon },
      { value: 'system', label: t('theme.system'), icon: Laptop },
    ];

    return (
      <div
        role="radiogroup"
        aria-label={t('theme.switchTheme')}
        className={cn(
          'inline-flex items-center p-1 rounded-[var(--radius-md)] bg-[var(--surface-elevated)] border border-[var(--border-subtle)]',
          className,
        )}
      >
        {options.map(({ value, label, icon: Icon }) => {
          const active = theme === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTheme(value)}
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[var(--radius-sm)] whitespace-nowrap shrink-0 cursor-pointer',
                'transition-[background-color,color] duration-150',
                active
                  ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const currentIcon =
    theme === 'light' ? (
      <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
    ) : theme === 'dark' ? (
      <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
    ) : (
      <Laptop className="w-[18px] h-[18px]" aria-hidden="true" />
    );

  const label = `${t('theme.switchTheme')} (${t(`theme.${theme}`)})`;

  return (
    <IconButton
      label={label}
      onClick={cycleTheme}
      className={className}
    >
      {currentIcon}
    </IconButton>
  );
}
