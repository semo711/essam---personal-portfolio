import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { PageTransition } from '@/src/components/animations/PageTransition';
import { Button } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { useDocumentMeta } from '@/src/hooks/useDocumentMeta';
import { buildLocalizedPath } from '@/src/lib/utils';

export default function NotFoundPage() {
  const { language } = useLanguage();
  const { t } = useTranslation();

  useDocumentMeta({
    title: t('seo.notFoundTitle'),
    description: t('notFound.description'),
    language,
  });

  return (
    <PageTransition>
      <section className="py-24 sm:py-36">
        <Container size="narrow">
          <div className="space-y-6">
            <p className="font-mono-tabular text-sm font-semibold text-[var(--accent-gold)]">
              {t('notFound.code')}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[var(--text-primary)] leading-tight">
              {t('notFound.title')}
            </h1>
            <p className="text-base text-[var(--text-secondary)] max-w-[52ch] leading-relaxed">
              {t('notFound.description')}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Button asChild variant="primary">
                <Link to={buildLocalizedPath(language, '')}>{t('notFound.backHome')}</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link to={buildLocalizedPath(language, 'projects')}>
                  {t('notFound.viewProjects')}
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
