import { useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Check, CheckCircle2, Copy, Info, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { PageTransition } from '@/src/components/animations/PageTransition';
import { RevealAnimation } from '@/src/components/animations/RevealAnimation';
import { SocialLink } from '@/src/components/shared/SocialLink';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { Container } from '@/src/components/ui/Container';
import { SOCIAL_LINKS } from '@/src/data/social-links';
import { useDocumentMeta } from '@/src/hooks/useDocumentMeta';
import { SITE_CONFIG } from '@/src/lib/constants';
import { cn, getLocalized } from '@/src/lib/utils';

type SubmissionState = 'idle' | 'submitting' | 'sent' | 'not-configured' | 'error';

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const [status, setStatus] = useState<SubmissionState>('idle');
  const [lastPayload, setLastPayload] = useState<ContactFormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useDocumentMeta({
    title: t('seo.contactTitle'),
    description: t('seo.contactDescription'),
    language,
  });

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, t('contact.validation.nameRequired')),
        email: z.string().trim().email(t('contact.validation.emailInvalid')),
        subject: z.string().trim().min(3, t('contact.validation.subjectRequired')),
        message: z.string().trim().min(12, t('contact.validation.messageRequired')),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setLastPayload(values);
    setCopied(false);

    const endpoint = SITE_CONFIG.contactFormEndpoint.trim();
    if (!endpoint) {
      setStatus('not-configured');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setStatus('sent');
      reset();
    } catch {
      setStatus('error');
    }
  };

  const handleCopyPayload = async () => {
    if (!lastPayload) return;
    const formatted = [
      `Name: ${lastPayload.name}`,
      `Email: ${lastPayload.email}`,
      `Subject: ${lastPayload.subject}`,
      '',
      lastPayload.message,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const fieldBaseClasses =
    'w-full rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:outline-none focus:border-[var(--accent-gold)]';

  return (
    <PageTransition>
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-28">
        <Container>
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-[var(--accent-gold)] tracking-wide">
              {t('contact.eyebrow')}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] leading-[1.12]">
              <span className="block">{t('contact.headlineLine1')}</span>
              <span className="block text-[var(--accent-gold)] mt-1">
                {t('contact.headlineLine2')}
              </span>
            </h1>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-[60ch]">
              {t('contact.supporting')}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contact channels */}
            <RevealAnimation className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {t('contact.channelsTitle')}
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  {getLocalized(SITE_CONFIG.location, language)} · {getLocalized(SITE_CONFIG.languagesSpoken, language)}
                </p>
              </div>

              <div className="space-y-3">
                {SOCIAL_LINKS.map((item) => (
                  <SocialLink key={item.id} item={item} />
                ))}
              </div>
            </RevealAnimation>

            {/* Validated Contact Form */}
            <RevealAnimation delay={0.08} className="lg:col-span-7">
              <Card className="p-6 sm:p-9">
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {t('contact.formTitle')}
                </h2>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[var(--text-primary)]"
                      >
                        {t('contact.fields.name')}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        placeholder={t('contact.fields.namePlaceholder')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={cn(
                          fieldBaseClasses,
                          errors.name && 'border-[var(--status-error)]',
                        )}
                        {...register('name')}
                      />
                      {errors.name ? (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="text-xs text-[var(--status-error)]"
                        >
                          {errors.name.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[var(--text-primary)]"
                      >
                        {t('contact.fields.email')}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        placeholder={t('contact.fields.emailPlaceholder')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={cn(
                          fieldBaseClasses,
                          errors.email && 'border-[var(--status-error)]',
                        )}
                        {...register('email')}
                      />
                      {errors.email ? (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="text-xs text-[var(--status-error)]"
                        >
                          {errors.email.message}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      {t('contact.fields.subject')}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder={t('contact.fields.subjectPlaceholder')}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className={cn(
                        fieldBaseClasses,
                        errors.subject && 'border-[var(--status-error)]',
                      )}
                      {...register('subject')}
                    />
                    {errors.subject ? (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="text-xs text-[var(--status-error)]"
                      >
                        {errors.subject.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      {t('contact.fields.message')}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder={t('contact.fields.messagePlaceholder')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={cn(
                        fieldBaseClasses,
                        'resize-y min-h-[8rem]',
                        errors.message && 'border-[var(--status-error)]',
                      )}
                      {...register('message')}
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="text-xs text-[var(--status-error)]"
                      >
                        {errors.message.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Button
                      type="submit"
                      size="lg"
                      variant="primary"
                      disabled={status === 'submitting'}
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {status === 'submitting' ? t('contact.submitting') : t('contact.submit')}
                      </span>
                    </Button>
                  </div>

                  {/* Honest feedback states */}
                  {status === 'sent' ? (
                    <div
                      role="status"
                      className="rounded-[var(--radius-md)] border border-[var(--status-success)]/40 bg-[var(--surface-elevated)] p-4 flex items-start gap-3"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-[var(--status-success)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-[var(--text-primary)]">
                          {t('contact.status.sentTitle')}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                          {t('contact.status.sentBody')}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {status === 'not-configured' ? (
                    <div
                      role="status"
                      className="rounded-[var(--radius-md)] border border-[var(--accent-gold)]/50 bg-[var(--surface-elevated)] p-5 space-y-3"
                    >
                      <div className="flex items-start gap-3">
                        <Info
                          className="w-5 h-5 text-[var(--accent-gold)] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="space-y-1">
                          <p className="text-sm font-semibold text-[var(--text-primary)]">
                            {t('contact.status.notConfiguredTitle')}
                          </p>
                          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                            {t('contact.status.notConfiguredBody')}
                          </p>
                        </div>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="secondary"
                        onClick={handleCopyPayload}
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t('contact.copied')}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t('contact.copyMessage')}</span>
                          </>
                        )}
                      </Button>
                    </div>
                  ) : null}

                  {status === 'error' ? (
                    <div
                      role="alert"
                      className="rounded-[var(--radius-md)] border border-[var(--status-error)]/40 bg-[var(--surface-elevated)] p-5 space-y-3"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle
                          className="w-5 h-5 text-[var(--status-error)] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="space-y-1">
                          <p className="text-sm font-semibold text-[var(--text-primary)]">
                            {t('contact.status.errorTitle')}
                          </p>
                          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                            {t('contact.status.errorBody')}
                          </p>
                        </div>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="secondary"
                        onClick={handleCopyPayload}
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t('contact.copied')}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t('contact.copyMessage')}</span>
                          </>
                        )}
                      </Button>
                    </div>
                  ) : null}
                </form>
              </Card>
            </RevealAnimation>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
