import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { cn, getLocalized } from '@/src/lib/utils';
import type { SkillItem } from '@/src/types';

interface SkillCardProps {
  skill: SkillItem;
  className?: string;
}

export function SkillCard({ skill, className }: SkillCardProps) {
  const { language } = useLanguage();

  return (
    <div
      className={cn(
        'group rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-4',
        'transition-[border-color,background-color] duration-150 ease-[var(--ease-editorial)] hover:border-[var(--accent-gold)] hover:bg-[var(--surface-elevated)]',
        className,
      )}
    >
      <p className="font-display text-sm sm:text-[0.95rem] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors duration-150">
        {skill.name}
      </p>
      <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
        {getLocalized(skill.focus, language)}
      </p>
    </div>
  );
}
