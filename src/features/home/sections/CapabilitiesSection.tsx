import {
  Blocks,
  Code2,
  Gauge,
  Languages,
  LayoutDashboard,
  Palette,
  Plug,
  Smartphone,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { RevealAnimation } from '@/src/components/animations/RevealAnimation';
import { Card } from '@/src/components/ui/Card';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { CAPABILITIES } from '@/src/data/capabilities';
import { formatLocalizedNumber, getLocalized } from '@/src/lib/utils';

const iconMap = {
  Code2,
  LayoutDashboard,
  Smartphone,
  Blocks,
  Palette,
  Languages,
  Plug,
  Gauge,
};

export function CapabilitiesSection() {
  const { language } = useLanguage();
  const { t } = useTranslation();

  return (
    <section aria-labelledby="capabilities-heading" className="py-20 sm:py-28 border-t border-[var(--border-subtle)]">
      <Container>
        <RevealAnimation>
          <SectionHeading
            eyebrow={t('capabilities.eyebrow')}
            title={t('capabilities.title')}
            subtitle={t('capabilities.subtitle')}
          />
        </RevealAnimation>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CAPABILITIES.map((item, index) => {
            const Icon = iconMap[item.iconName];
            return (
              <RevealAnimation key={item.id} delay={(index % 4) * 0.05}>
                <Card interactive className="h-full p-6 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Icon
                        className="w-5 h-5 text-[var(--accent-gold)]"
                        aria-hidden="true"
                      />
                      <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
                        {formatLocalizedNumber(item.number, language)}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)] leading-snug">
                      {getLocalized(item.title, language)}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {getLocalized(item.description, language)}
                    </p>
                  </div>
                </Card>
              </RevealAnimation>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
