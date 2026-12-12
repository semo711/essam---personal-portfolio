import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { cn } from '@/src/lib/utils';

interface BrandLogoProps {
  className?: string;
  onClick?: () => void;
}

export function BrandLogo({ className, onClick }: BrandLogoProps) {
  const { language } = useLanguage();

  return (
    <Link
      to={`/${language}`}
      onClick={onClick}
      aria-label="ESSAM – Home"
      className={cn(
        'font-display text-lg sm:text-xl font-extrabold tracking-[0.06em] text-[var(--text-primary)] whitespace-nowrap shrink-0 inline-flex items-baseline select-none',
        'transition-colors duration-150 hover:text-[var(--accent-gold)]',
        className,
      )}
    >
      <span>ESSAM</span>
      <span className="text-[var(--accent-gold)]" aria-hidden="true">
        .
      </span>
    </Link>
  );
}
