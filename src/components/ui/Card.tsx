import type { HTMLAttributes } from 'react';
import { cn } from '@/src/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  interactive?: boolean;
}

export function Card({
  className,
  elevated = false,
  interactive = false,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] border border-[var(--border-subtle)]',
        elevated ? 'bg-[var(--surface-elevated)]' : 'bg-[var(--bg-secondary)]',
        interactive &&
          'transition-[border-color,transform,background-color] duration-200 ease-[var(--ease-editorial)] hover:border-[var(--accent-gold)]',
        className,
      )}
      {...props}
    />
  );
}
