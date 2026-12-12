import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { buildLocalizedPath, cn, formatLocalizedNumber, getLocalized } from '@/src/lib/utils';
import type { ProjectItem } from '@/src/types';

interface ProjectCardProps {
  project: ProjectItem;
  featuredLayout?: boolean;
  className?: string;
}

export function ProjectCard({ project, featuredLayout = false, className }: ProjectCardProps) {
  const { language, isRtl } = useLanguage();
  const { t } = useTranslation();
  const [imageError, setImageError] = useState(false);

  const name = getLocalized(project.name, language);
  const category = getLocalized(project.category, language);
  const description = getLocalized(project.shortDescription, language);
  const alt = getLocalized(project.coverAlt, language);
  const detailPath = buildLocalizedPath(language, `projects/${project.slug}`);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <article
      className={cn(
        'group flex flex-col rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden',
        'transition-[border-color,transform] duration-200 ease-[var(--ease-editorial)] hover:border-[var(--accent-gold)]',
        featuredLayout && 'lg:grid lg:grid-cols-12 lg:items-stretch',
        className,
      )}
    >
      <Link
        to={detailPath}
        className={cn(
          'relative block overflow-hidden bg-[var(--surface-elevated)]',
          featuredLayout ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]' : 'aspect-[16/10]',
        )}
        aria-label={`${name} – ${t('projects.viewDetails')}`}
      >
        {!imageError ? (
          <img
            src={project.coverImage}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 bg-[var(--surface-elevated)] text-[var(--text-secondary)]">
            <Layers className="w-8 h-8 text-[var(--accent-gold)]" aria-hidden="true" />
            <span className="font-display text-base font-semibold text-[var(--text-primary)]">{name}</span>
          </div>
        )}
      </Link>

      <div
        className={cn(
          'flex flex-col justify-between p-6 sm:p-8 gap-6',
          featuredLayout && 'lg:col-span-5',
        )}
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <span className="font-mono-tabular font-medium text-[var(--accent-gold)]">
              {formatLocalizedNumber(project.number, language)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{category}</span>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
            <Link
              to={detailPath}
              className="hover:text-[var(--accent-gold)] transition-colors duration-150"
            >
              {name}
            </Link>
          </h3>

          <p className="text-sm sm:text-[0.95rem] text-[var(--text-secondary)] leading-relaxed">
            {description}
          </p>
        </div>

        <div className="space-y-5 pt-4 border-t border-[var(--border-subtle)]">
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            {project.technologies.join(' · ')}
          </p>

          <Link
            to={detailPath}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors duration-150 whitespace-nowrap"
          >
            <span>{t('projects.viewDetails')}</span>
            <ArrowIcon
              className={cn(
                'w-4 h-4 transition-transform duration-150',
                isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1',
              )}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
