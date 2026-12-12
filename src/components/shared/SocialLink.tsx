import { ArrowUpRight, Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { cn, getLocalized } from '@/src/lib/utils';
import type { SocialLinkItem } from '@/src/types';

const iconMap = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  whatsapp: MessageSquare,
};

interface SocialLinkProps {
  item: SocialLinkItem;
  compact?: boolean;
  className?: string;
}

export function SocialLink({ item, compact = false, className }: SocialLinkProps) {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const Icon = iconMap[item.id];
  const label = getLocalized(item.label, language);
  const hint = getLocalized(item.configurableHint, language);

  if (item.configured && item.href) {
    return (
      <a
        href={item.href}
        target={item.id === 'email' ? undefined : '_blank'}
        rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
        className={cn(
          'group flex items-center justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]',
          compact ? 'px-3.5 py-2.5' : 'px-5 py-4',
          'transition-[border-color,background-color] duration-150 hover:border-[var(--accent-gold)]',
          className,
        )}
      >
        <div className="flex items-center gap-3 min-w-0">
          <Icon className="w-4 h-4 text-[var(--accent-gold)] shrink-0" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--text-primary)] truncate">{label}</p>
            {!compact ? (
              <p className="text-xs text-[var(--text-secondary)] truncate">{item.handle}</p>
            ) : null}
          </div>
        </div>
        <ArrowUpRight
          className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-gold)] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    );
  }

  return (
    <div
      className={cn(
        'flex items-center justify-between gap-4 rounded-[var(--radius-md)] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60',
        compact ? 'px-3.5 py-2.5' : 'px-5 py-4',
        className,
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <Icon className="w-4 h-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-sm font-medium text-[var(--text-primary)] truncate">{label}</p>
          <p className="text-xs text-[var(--text-muted)] truncate">
            {compact ? t('contact.notConfiguredChannel') : hint}
          </p>
        </div>
      </div>
    </div>
  );
}
