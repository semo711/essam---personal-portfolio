import type { HTMLAttributes } from 'react';
import { cn } from '@/src/lib/utils';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'subtle';
}

/**
 * Restrained typographic metadata label (no pill capsules).
 */
export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center text-xs font-medium whitespace-nowrap shrink-0',
        variant === 'accent' && 'text-[var(--accent-gold)]',
        variant === 'default' && 'text-[var(--text-secondary)]',
        variant === 'subtle' && 'text-[var(--text-muted)]',
        className,
      )}
      {...props}
    />
  );
}
