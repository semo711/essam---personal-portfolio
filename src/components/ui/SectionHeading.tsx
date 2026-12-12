import type { ReactNode } from 'react';
import { cn } from '@/src/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  align?: 'start' | 'center';
  as?: 'h1' | 'h2';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  align = 'start',
  as = 'h2',
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;

  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        align === 'center'
          ? 'items-center text-center'
          : 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className={cn('space-y-3', align === 'center' ? 'max-w-2xl' : 'max-w-2xl')}>
        {eyebrow ? (
          <p className="text-xs font-medium text-[var(--accent-gold)] tracking-wide">
            {eyebrow}
          </p>
        ) : null}
        <HeadingTag
          className={cn(
            'font-display font-bold text-[var(--text-primary)]',
            as === 'h1'
              ? 'text-3xl sm:text-4xl lg:text-5xl leading-[1.12]'
              : 'text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.18]',
          )}
        >
          {title}
        </HeadingTag>
        {subtitle ? (
          <p className="text-[0.95rem] sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[65ch]">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
