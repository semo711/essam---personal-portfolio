import type { HTMLAttributes } from 'react';
import { cn } from '@/src/lib/utils';

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'default' | 'narrow';
}

export function Container({ className, size = 'default', ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        'w-full mx-auto px-5 sm:px-8 lg:px-10',
        size === 'default' ? 'max-w-[var(--container-max)]' : 'max-w-[var(--container-narrow)]',
        className,
      )}
      {...props}
    />
  );
}
