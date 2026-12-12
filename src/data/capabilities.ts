import type { CapabilityItem } from '@/src/types';

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'frontend-dev',
    number: '01',
    iconName: 'Code2',
    title: {
      en: 'Frontend Development',
      ar: 'تطوير الواجهات الأمامية',
    },
    description: {
      en: 'Modern, type-safe web applications engineered with React, TypeScript, Angular, and Next.js for long-term clarity and maintainability.',
      ar: 'بناء تطبيقات ويب حديثة وآمنة الأنواع باستخدام React و TypeScript و Angular و Next.js بوضوح وسهولة صيانة طويلة الأمد.',
    },
  },
  {
    id: 'enterprise-dashboards',
    number: '02',
    iconName: 'LayoutDashboard',
    title: {
      en: 'Enterprise Dashboard Development',
      ar: 'تطوير لوحات التحكم المؤسسية',
    },
    description: {
      en: 'Structured operational workspaces, procurement workflows, and data-rich views designed to keep complex business tasks calm and legible.',
      ar: 'بناء مساحات عمل تشغيلية منظمة وسير عمل مؤسسي وواجهات بيانات كثيفة تجعل المهام المعقدة واضحة وسهلة الإنجاز.',
    },
  },
  {
    id: 'responsive-apps',
    number: '03',
    iconName: 'Smartphone',
    title: {
      en: 'Responsive Web Applications',
      ar: 'تطبيقات الويب المتجاوبة',
    },
    description: {
      en: 'Mobile-first layouts engineered to adapt seamlessly from compact phones to widescreen desktop monitors without layout distortion.',
      ar: 'تخطيطات متجاوبة تتكيف بسلاسة من شاشات الهواتف الصغيرة إلى الشاشات المكتبية العريضة دون أي تشوه بصري.',
    },
  },
  {
    id: 'component-architecture',
    number: '04',
    iconName: 'Blocks',
    title: {
      en: 'Reusable Component Architecture',
      ar: 'هندسة المكونات القابلة لإعادة الاستخدام',
    },
    description: {
      en: 'Modular, composable UI building blocks with clean props interfaces that accelerate feature delivery and reduce duplication.',
      ar: 'تطوير مكونات معيارية قابلة للتركيب وإعادة الاستخدام بواجهات برمجية نظيفة تسرّع الإنجاز وتقلل التكرار.',
    },
  },
  {
    id: 'design-systems',
    number: '05',
    iconName: 'Palette',
    title: {
      en: 'Design System Development',
      ar: 'تطوير أنظمة التصميم',
    },
    description: {
      en: 'Tokenized color, typography, spacing, and elevation systems bridging visual identity with production frontend code.',
      ar: 'تأسيس أنظمة ألوان وخطوط ومسافات متكاملة عبر متغيرات تصميم تربط الهوية البصرية مباشرةً بشيفرة الإنتاج.',
    },
  },
  {
    id: 'rtl-ltr',
    number: '06',
    iconName: 'Languages',
    title: {
      en: 'RTL / LTR Interfaces',
      ar: 'واجهات ثنائية الاتجاه (RTL / LTR)',
    },
    description: {
      en: 'Native bilingual Arabic and English experiences built with logical CSS properties, independent font pairings, and directional mirroring.',
      ar: 'تجارب ثنائية اللغة أصيلة للعربية والإنجليزية مبنية بالخصائص المنطقية وتنسيق خطي مستقل لكل لغة وانعكاس دقيق للاتجاه.',
    },
  },
  {
    id: 'api-integration',
    number: '07',
    iconName: 'Plug',
    title: {
      en: 'API Integration',
      ar: 'تكامل واجهات البرمجة (API)',
    },
    description: {
      en: 'Reliable asynchronous data workflows with caching, optimistic feedback, and resilient loading and error states.',
      ar: 'ربط موثوق مع الخدمات والواجهات البرمجية مع إدارة التخزين المؤقت وحالات التحميل ومعالجة الأخطاء بوضوح.',
    },
  },
  {
    id: 'performance',
    number: '08',
    iconName: 'Gauge',
    title: {
      en: 'Performance Optimization',
      ar: 'تحسين الأداء وسرعة الاستجابة',
    },
    description: {
      en: 'Route-level code splitting, lean asset delivery, compositor-only motion, and clean rendering paths for fast everyday interaction.',
      ar: 'تقسيم الشيفرة على مستوى المسارات، وتحسين الأصول، والاعتماد على حركات خفيفة لضمان استجابة سريعة وتجربة سلسة.',
    },
  },
];
