import { useState } from 'react';
import { User } from 'lucide-react';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { SITE_CONFIG } from '@/src/lib/constants';
import { cn, getLocalized } from '@/src/lib/utils';

interface PortraitFrameProps {
  priority?: boolean;
  showCaption?: boolean;
  className?: string;
}

export function PortraitFrame({
  priority = false,
  showCaption = true,
  className,
}: PortraitFrameProps) {
  const { language } = useLanguage();
  const [hasError, setHasError] = useState(false);

  const alt = getLocalized(SITE_CONFIG.portraitAlt, language);
  const fullName = getLocalized(SITE_CONFIG.ownerFullName, language);
  const role = getLocalized(SITE_CONFIG.roleTitle, language);

  return (
    <figure
      className={cn(
        'relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--surface-elevated)]',
        className,
      )}
    >
      {!hasError ? (
        <img
          src={SITE_CONFIG.portraitImage}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-[var(--ease-editorial)] hover:scale-[1.02]"
        />
      ) : (
        <div className="w-full h-full min-h-[22rem] flex flex-col items-center justify-center gap-3 p-8 text-[var(--text-secondary)]">
          <User className="w-10 h-10 text-[var(--accent-gold)]" aria-hidden="true" />
          <span className="font-display text-base font-semibold text-[var(--text-primary)]">
            {fullName}
          </span>
        </div>
      )}

      {showCaption && !hasError ? (
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#191D23]/92 via-[#191D23]/55 to-transparent px-6 pt-16 pb-6">
          <p className="font-display text-base sm:text-lg font-bold text-[#DEDCDC] leading-snug">
            {fullName}
          </p>
          <p className="mt-1 text-xs sm:text-sm text-[#C5BAC4]">
            {role}
          </p>
        </figcaption>
      ) : null}
    </figure>
  );
}
