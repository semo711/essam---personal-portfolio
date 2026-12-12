import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/src/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-[var(--accent-gold)] text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)] border border-transparent shadow-[var(--shadow-sm)]',
  secondary:
    'bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] hover:bg-[var(--surface-elevated)]',
  ghost:
    'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] border border-transparent',
  link:
    'bg-transparent text-[var(--text-primary)] hover:text-[var(--accent-gold)] p-0 h-auto border-0 underline-offset-4 hover:underline',
};

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'min-h-[2.5rem] px-4 py-2 text-xs gap-2 rounded-[var(--radius-sm)]',
  md: 'min-h-[2.75rem] px-6 py-2.5 text-sm gap-2.5 rounded-[var(--radius-md)]',
  lg: 'min-h-[3.125rem] px-7 py-3 text-sm gap-2.5 rounded-[var(--radius-md)]',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-medium whitespace-nowrap shrink-0 cursor-pointer select-none',
          'transition-[background-color,color,border-color,transform] duration-150 ease-[var(--ease-editorial)]',
          'active:scale-[0.985] disabled:opacity-50 disabled:pointer-events-none',
          variant !== 'link' && sizeClasses[size],
          variantClasses[variant],
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
