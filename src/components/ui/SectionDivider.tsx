import { cn } from '@/src/lib/utils';

interface SectionDividerProps {
  className?: string;
}

export function SectionDivider({ className }: SectionDividerProps) {
  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={cn('w-full h-px bg-[var(--border-subtle)]', className)}
    />
  );
}
