import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/src/app/providers/LanguageProvider';
import { PageTransition } from '@/src/components/animations/PageTransition';
import { AboutPreviewSection } from '@/src/features/home/sections/AboutPreviewSection';
import { CapabilitiesSection } from '@/src/features/home/sections/CapabilitiesSection';
import { ContactCtaSection } from '@/src/features/home/sections/ContactCtaSection';
import { ExperiencePreviewSection } from '@/src/features/home/sections/ExperiencePreviewSection';
import { FeaturedProjectsSection } from '@/src/features/home/sections/FeaturedProjectsSection';
import { HeroSection } from '@/src/features/home/sections/HeroSection';
import { SkillsPreviewSection } from '@/src/features/home/sections/SkillsPreviewSection';
import { useDocumentMeta } from '@/src/hooks/useDocumentMeta';

export default function HomePage() {
  const { language } = useLanguage();
  const { t } = useTranslation();

  useDocumentMeta({
    title: t('seo.homeTitle'),
    description: t('seo.homeDescription'),
    language,
  });

  return (
    <PageTransition>
      <HeroSection />
      <FeaturedProjectsSection />
      <AboutPreviewSection />
      <CapabilitiesSection />
      <SkillsPreviewSection />
      <ExperiencePreviewSection />
      <ContactCtaSection />
    </PageTransition>
  );
}
