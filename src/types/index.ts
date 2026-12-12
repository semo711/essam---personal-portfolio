export type Language = 'en' | 'ar';
export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export interface LocalizedText {
  en: string;
  ar: string;
}

export type ProjectCategoryKey = 'all' | 'enterprise' | 'media' | 'desktop' | 'web';

export interface ProjectChallenge {
  challenge: LocalizedText;
  solution: LocalizedText;
}

export interface ProjectScreenshot {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  name: LocalizedText;
  categoryKey: Exclude<ProjectCategoryKey, 'all'>;
  category: LocalizedText;
  shortDescription: LocalizedText;
  coverImage: string;
  coverAlt: LocalizedText;
  technologies: string[];
  overview: LocalizedText;
  problemAndGoals: {
    problem: LocalizedText;
    goals: LocalizedText[];
  };
  role: LocalizedText;
  architectureOverview: LocalizedText;
  keyFeatures: LocalizedText[];
  challengesAndSolutions: ProjectChallenge[];
  screenshots: ProjectScreenshot[];
  liveUrl: string | null;
  repositoryUrl: string | null;
  availabilityNote: LocalizedText;
  featured: boolean;
}

export type SkillCategoryId =
  | 'frontend'
  | 'ui-styling'
  | 'state-management'
  | 'dev-tools'
  | 'additional';

export interface SkillItem {
  name: string;
  focus: LocalizedText;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: LocalizedText;
  summary: LocalizedText;
  skills: SkillItem[];
}

export interface ExperienceMilestone {
  id: string;
  year: string;
  type: 'education' | 'experience';
  title: LocalizedText;
  organization: LocalizedText;
  location: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
  isConfigurable?: boolean;
  configurableNote?: LocalizedText;
}

export interface CapabilityItem {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  iconName:
    | 'Code2'
    | 'LayoutDashboard'
    | 'Smartphone'
    | 'Blocks'
    | 'Palette'
    | 'Languages'
    | 'Plug'
    | 'Gauge';
}

export interface SocialLinkItem {
  id: 'email' | 'github' | 'linkedin' | 'whatsapp';
  label: LocalizedText;
  handle: string;
  href: string | null;
  configured: boolean;
  configurableHint: LocalizedText;
}
