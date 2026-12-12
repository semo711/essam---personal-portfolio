import type { ExperienceMilestone } from '@/src/types';

/**
 * Verified career and academic timeline.
 * Company names, exact employment dates, and detailed role records remain
 * configurable in this file once confirmed.
 */
export const EXPERIENCE_MILESTONES: ExperienceMilestone[] = [
  {
    id: 'frontend-engineering-2026',
    year: '2026',
    type: 'experience',
    title: {
      en: 'Frontend Development & Software Engineering Experience',
      ar: 'الخبرة العملية في تطوير الواجهات الأمامية وهندسة البرمجيات',
    },
    organization: {
      en: 'Configurable Role & Organization Entry',
      ar: 'المسمى الوظيفي وجهة العمل (قابل للتحديث)',
    },
    location: {
      en: "Sana'a, Yemen",
      ar: 'صنعاء، اليمن',
    },
    description: {
      en: 'Focused on designing and building modern web interfaces, reusable React and TypeScript component systems, enterprise workflow dashboards, and bilingual RTL/LTR digital experiences.',
      ar: 'التركيز على تصميم وبناء واجهات الويب الحديثة، ومكتبات المكونات القابلة لإعادة الاستخدام بـ React و TypeScript، ولوحات التحكم المؤسسية، والتجارب الرقمية ثنائية اللغة.',
    },
    highlights: [
      {
        en: 'Architecting scalable frontend modules and shared design system primitives',
        ar: 'هندسة وحدات واجهات أمامية قابلة للتوسع ومكونات أنظمة تصميم مشتركة',
      },
      {
        en: 'Translating complex business workflows into structured, intuitive user interfaces',
        ar: 'تحويل متطلبات الأعمال المعقدة إلى واجهات مستخدم منظمة وبديهية',
      },
      {
        en: 'Implementing accessible bilingual interfaces supporting Arabic (RTL) and English (LTR)',
        ar: 'تطوير واجهات ثنائية اللغة تدعم العربية (RTL) والإنجليزية (LTR) مع مراعاة الوصول',
      },
    ],
    isConfigurable: true,
    configurableNote: {
      en: 'Employer name, exact employment dates, and role specifics are intentionally kept configurable in src/data/experience.ts until finalized.',
      ar: 'تم ترك اسم جهة العمل وتواريخ التوظيف الدقيقة وتفاصيل الدور قابلة للتعديل في ملف البيانات حتى تأكيدها.',
    },
  },
  {
    id: 'mis-degree-2025',
    year: '2025',
    type: 'education',
    title: {
      en: "Bachelor's Degree in Management Information Systems",
      ar: 'درجة البكالوريوس في نظم المعلومات الإدارية',
    },
    organization: {
      en: 'International Emirates University',
      ar: 'الجامعة الإماراتية الدولية',
    },
    location: {
      en: "Sana'a, Yemen",
      ar: 'صنعاء، اليمن',
    },
    description: {
      en: 'Completed undergraduate studies bridging software engineering fundamentals, database design, systems analysis, and business information architecture.',
      ar: 'إتمام الدراسة الجامعية التي تجمع بين أساسيات هندسة البرمجيات وتصميم قواعد البيانات وتحليل النظم وهندسة معلومات الأعمال.',
    },
    highlights: [
      {
        en: 'Foundational grounding in systems analysis, business workflows, and relational databases',
        ar: 'تأسيس متين في تحليل النظم وسير عمل الأعمال وقواعد البيانات العلائقية',
      },
      {
        en: 'Applied software development experience across web and desktop management applications',
        ar: 'تطبيق عملي لتطوير البرمجيات في تطبيقات الويب وتطبيقات الإدارة المكتبية',
      },
    ],
  },
];
