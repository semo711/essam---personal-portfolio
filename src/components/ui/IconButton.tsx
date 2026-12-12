import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/src/lib/utils';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  active?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, label, active = false, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        aria-label={label}
        title={label}
        className={cn(
          'inline-flex items-center justify-center w-10 h-10 rounded-[var(--radius-md)] shrink-0 cursor-pointer',
          'border border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]',
          'transition-[background-color,color,border-color] duration-150 ease-[var(--ease-editorial)]',
          active && 'text-[var(--text-primary)] bg-[var(--surface-elevated)] border-[var(--border-subtle)]',
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);

IconButton.displayName = 'IconButton';
