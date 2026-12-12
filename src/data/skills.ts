import type { SkillCategory } from '@/src/types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: {
      en: 'Frontend Development',
      ar: 'تطوير الواجهات الأمامية',
    },
    summary: {
      en: 'Core web platform standards and modern component-driven application frameworks.',
      ar: 'معايير الويب الأساسية وأطر عمل التطبيقات الحديثة المبنية على المكونات.',
    },
    skills: [
      {
        name: 'HTML5',
        focus: { en: 'Semantic landmarks & accessibility', ar: 'الهيكلة الدلالية وإمكانية الوصول' },
      },
      {
        name: 'CSS3',
        focus: { en: 'Logical properties, Grid & Flexbox', ar: 'الخصائص المنطقية والشبكات المرنة' },
      },
      {
        name: 'JavaScript',
        focus: { en: 'Modern ES modules & async flows', ar: 'جافاسكربت الحديثة والعمليات غير المتزامنة' },
      },
      {
        name: 'TypeScript',
        focus: { en: 'Strict typing & maintainable contracts', ar: 'التنميط الصارم وبناء العقود البرمجية' },
      },
      {
        name: 'React',
        focus: { en: 'Scalable component architecture', ar: 'بنية مكونات قابلة للتوسع' },
      },
      {
        name: 'Angular',
        focus: { en: 'Structured enterprise web apps', ar: 'تطبيقات الويب المؤسسية المنظمة' },
      },
      {
        name: 'Next.js',
        focus: { en: 'Routing, SSR patterns & performance', ar: 'المسارات وتصيير الصفحات والأداء' },
      },
    ],
  },
  {
    id: 'ui-styling',
    title: {
      en: 'UI & Styling',
      ar: 'واجهات المستخدم والتصميم',
    },
    summary: {
      en: 'Systematic styling methodologies, accessible primitives, and responsive visual systems.',
      ar: 'منهجيات التنسيق المنظمة والمكونات القابلة للوصول وأنظمة التصميم المتجاوبة.',
    },
    skills: [
      {
        name: 'Tailwind CSS',
        focus: { en: 'Token-driven utility architecture', ar: 'تنسيق مرن مبني على متغيرات التصميم' },
      },
      {
        name: 'shadcn/ui',
        focus: { en: 'Composable accessible UI primitives', ar: 'مكونات واجهة قابلة للتخصيص والوصول' },
      },
      {
        name: 'PrimeNG',
        focus: { en: 'Enterprise Angular interface suites', ar: 'حزم واجهات مؤسسية لتطبيقات Angular' },
      },
      {
        name: 'Material UI',
        focus: { en: 'Consistent themed React components', ar: 'مكونات React متسقة وقابلة للتخصيص' },
      },
      {
        name: 'Responsive Design',
        focus: { en: 'Fluid layouts across all viewports', ar: 'تخطيطات مرنة لجميع أحجام الشاشات' },
      },
      {
        name: 'Design Systems',
        focus: { en: 'Reusable tokens, components & guidelines', ar: 'المتغيرات والمكونات وقواعد الاتساق' },
      },
    ],
  },
  {
    id: 'state-management',
    title: {
      en: 'State Management',
      ar: 'إدارة الحالة والبيانات',
    },
    summary: {
      en: 'Predictable client state orchestration, reactive streams, and server-cache synchronization.',
      ar: 'تنظيم حالة التطبيق وتدفقات البيانات التفاعلية ومزامنة البيانات مع الخادم.',
    },
    skills: [
      {
        name: 'Zustand',
        focus: { en: 'Lightweight modular client stores', ar: 'إدارة حالة عميل خفيفة ومعيارية' },
      },
      {
        name: 'Redux / NgRx',
        focus: { en: 'Predictable enterprise state flows', ar: 'تدفقات حالة منظمة للتطبيقات الكبيرة' },
      },
      {
        name: 'TanStack Query',
        focus: { en: 'Caching, revalidation & async state', ar: 'التخزين المؤقت ومزامنة طلبات الخادم' },
      },
      {
        name: 'RxJS',
        focus: { en: 'Reactive streams & event composition', ar: 'التدفقات التفاعلية ومعالجة الأحداث' },
      },
    ],
  },
  {
    id: 'dev-tools',
    title: {
      en: 'Development Tools',
      ar: 'أدوات التطوير وسير العمل',
    },
    summary: {
      en: 'Everyday tooling for version control, interface handoff, bundling, and package workflows.',
      ar: 'الأدوات اليومية لإدارة الإصدارات وتكامل التصميم وبناء الحزم البرمجية.',
    },
    skills: [
      {
        name: 'Git',
        focus: { en: 'Branching, history & collaboration', ar: 'إدارة الفروع وسجل التعديلات' },
      },
      {
        name: 'GitHub',
        focus: { en: 'Code review & repository workflows', ar: 'مراجعة الشيفرة وإدارة المستودعات' },
      },
      {
        name: 'VS Code',
        focus: { en: 'TypeScript-first authoring workflow', ar: 'بيئة تطوير مهيأة لـ TypeScript' },
      },
      {
        name: 'Figma',
        focus: { en: 'Design inspection & token translation', ar: 'قراءة التصاميم وتحويلها لمتغيرات' },
      },
      {
        name: 'Vite',
        focus: { en: 'Fast bundling & modern dev tooling', ar: 'بناء سريع وأدوات تطوير حديثة' },
      },
      {
        name: 'npm',
        focus: { en: 'Dependency & script management', ar: 'إدارة الحزم وأوامر البناء' },
      },
    ],
  },
  {
    id: 'additional',
    title: {
      en: 'Additional Knowledge',
      ar: 'معرفة تقنية إضافية',
    },
    summary: {
      en: 'Backend, relational database, and desktop software foundations that inform frontend architecture.',
      ar: 'معرفة بالأنظمة الخلفية وقواعد البيانات العلائقية وتطبيقات سطح المكتب لدعم التكامل الشامل.',
    },
    skills: [
      {
        name: 'C#',
        focus: { en: 'Object-oriented & desktop development', ar: 'البرمجة كائنية التوجه وتطبيقات سطح المكتب' },
      },
      {
        name: 'SQL Server',
        focus: { en: 'Relational schema & structured queries', ar: 'قواعد البيانات العلائقية والاستعلامات' },
      },
      {
        name: 'Entity Framework',
        focus: { en: 'ORM modeling & data persistence', ar: 'ربط الكائنات العلائقي وإدارة البيانات' },
      },
      {
        name: 'Laravel',
        focus: { en: 'REST API integration & backend concepts', ar: 'تكامل واجهات API ومفاهيم الخادم' },
      },
    ],
  },
];
