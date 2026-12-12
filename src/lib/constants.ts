import type { Language } from '@/src/types';

export const SITE_CONFIG = {
  brandName: 'ESSAM.',
  ownerFullName: {
    en: 'Essam Zayed Al-Shaari',
    ar: 'عصام زايد الشعري',
  },
  roleTitle: {
    en: 'Frontend Engineer & UI Developer',
    ar: 'مهندس واجهات أمامية ومطور واجهات مستخدم',
  },
  positioning: {
    en: 'Building Modern Digital Experiences.',
    ar: 'بناء تجارب رقمية حديثة.',
  },
  location: {
    en: "Sana'a, Yemen",
    ar: 'صنعاء، اليمن',
  },
  languagesSpoken: {
    en: 'Arabic / English',
    ar: 'العربية / الإنجليزية',
  },
  education: {
    degree: {
      en: "Bachelor's Degree in Management Information Systems",
      ar: 'بكالوريوس في نظم المعلومات الإدارية',
    },
    institution: {
      en: 'International Emirates University',
      ar: 'الجامعة الإماراتية الدولية',
    },
    graduationYear: '2025',
  },
  resumeFiles: {
    en: '/resume/essam-cv-en.pdf',
    ar: '/resume/essam-cv-ar.pdf',
  } as Record<Language, string>,
  portraitImage: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_6.56.44_PM_07bda3cd.jpeg',
  portraitAlt: {
    en: 'Portrait of Essam Zayed Al-Shaari, Frontend Engineer & UI Developer',
    ar: 'صورة شخصية للمهندس عصام زايد الشعري، مهندس واجهات أمامية ومطور واجهات مستخدم',
  },
  // Configure a third-party static form endpoint (e.g. Formspree, Web3Forms, Basin) via env var
  contactFormEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '',
  // Direct email can be configured via env var or updated in src/data/social-links.ts
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || '',
} as const;

export const STORAGE_KEYS = {
  theme: 'essam-theme',
  language: 'essam-lang',
} as const;

export const SUPPORTED_LANGUAGES: readonly Language[] = ['en', 'ar'] as const;

export const NAV_ROUTES = [
  { key: 'home', segment: '' },
  { key: 'about', segment: 'about' },
  { key: 'projects', segment: 'projects' },
  { key: 'skills', segment: 'skills' },
  { key: 'experience', segment: 'experience' },
  { key: 'contact', segment: 'contact' },
] as const;
