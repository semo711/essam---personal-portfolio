import type { ProjectItem } from '@/src/types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'alawaly-platform',
    number: '01',
    slug: 'alawaly-platform',
    name: {
      en: 'Alawaly Platform',
      ar: 'منصة الأولي',
    },
    categoryKey: 'enterprise',
    category: {
      en: 'Enterprise Business Management Platform',
      ar: 'منصة مؤسسية لإدارة الأعمال',
    },
    shortDescription: {
      en: 'A modern enterprise platform focused on business workflows, procurement, supplier management, and engineering operations.',
      ar: 'منصة مؤسسية حديثة تركز على سير عمل الأعمال والمشتريات وإدارة الموردين والعمليات الهندسية.',
    },
    coverImage: '/src/assets/images/project_alawaly_platform_1795390536962.jpg',
    coverAlt: {
      en: 'Alawaly Platform enterprise operations dashboard interface displayed on a studio monitor',
      ar: 'واجهة لوحة العمليات المؤسسية لمنصة الأولي معروضة على شاشة استوديو',
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'React Query'],
    overview: {
      en: 'Alawaly Platform is an enterprise web application structured around core operational modules including procurement requests, supplier records, workflow approvals, and engineering operations tracking. The frontend architecture prioritizes clarity across dense operational views while preserving consistency across modules.',
      ar: 'منصة الأولي هي تطبيق ويب مؤسسي مبني حول وحدات تشغيلية أساسية تشمل طلبات المشتريات، سجلات الموردين، موافقات سير العمل، ومتابعة العمليات الهندسية. تركز بنية الواجهة الأمامية على الوضوح في الشاشات التشغيلية الكثيفة مع الحفاظ على الاتساق عبر جميع الوحدات.',
    },
    problemAndGoals: {
      problem: {
        en: 'Enterprise procurement and engineering workflows typically involve multi-step forms, structured tables, and role-dependent views that can quickly become fragmented and difficult to maintain without a unified frontend system.',
        ar: 'تتضمن عمليات المشتريات والعمليات الهندسية المؤسسية عادةً نماذج متعددة الخطوات وجداول بيانات منظمة وواجهات مرتبطة بالأدوار، مما يجعلها عرضة للتشتت وصعوبة الصيانة دون نظام واجهات أمامية موحد.',
      },
      goals: [
        {
          en: 'Structure modular feature boundaries for procurement, supplier management, and engineering operations.',
          ar: 'تنظيم حدود واضحة لكل وحدة وظيفية خاصة بالمشتريات وإدارة الموردين والعمليات الهندسية.',
        },
        {
          en: 'Separate server-cache state from local client workflow state for predictable data synchronization.',
          ar: 'فصل حالة البيانات القادمة من الخادم عن حالة الواجهة المحلية لضمان تزامن متوقع ومستقر.',
        },
        {
          en: 'Provide a reusable set of tables, form controls, and status patterns suited for daily enterprise use.',
          ar: 'توفير مجموعة قابلة لإعادة الاستخدام من الجداول والنماذج وأنماط العرض المناسبة للاستخدام المؤسسي اليومي.',
        },
      ],
    },
    role: {
      en: 'Frontend Architecture & UI Development — responsible for component composition, state architecture, workflow interfaces, and responsive layout structure.',
      ar: 'هندسة الواجهات الأمامية وتطوير واجهة المستخدم — المسؤولية عن بناء المكونات وهيكلة إدارة الحالة وتصميم واجهات سير العمل والتجاوب.',
    },
    architectureOverview: {
      en: 'Organized using a feature-sliced React and TypeScript structure. TanStack React Query manages asynchronous data fetching, caching, and invalidation across operational endpoints, while Zustand coordinates lightweight UI and multi-step workflow states. Tailwind CSS enforces spacing, surface hierarchy, and typography consistency.',
      ar: 'تم تنظيم التطبيق باستخدام بنية مقسمة حسب الميزات بـ React و TypeScript. تتولى React Query إدارة جلب البيانات والتخزين المؤقت وتحديثها، بينما تنسق Zustand حالات الواجهة والخطوات المتعددة. يضمن Tailwind CSS اتساق المسافات والتدرج البصري والخطوط.',
    },
    keyFeatures: [
      {
        en: 'Structured procurement and requisition workflow views',
        ar: 'واجهات منظمة لسير عمل المشتريات والطلبات',
      },
      {
        en: 'Supplier directory management with filtering and record inspection',
        ar: 'إدارة دليل الموردين مع خيارات التصفية ومعاينة السجلات',
      },
      {
        en: 'Engineering operations tracking modules with clear status hierarchy',
        ar: 'وحدات متابعة العمليات الهندسية بتدرج بصري واضح للحالات',
      },
      {
        en: 'Reusable form validation and data table primitives across domains',
        ar: 'مكونات قابلة لإعادة الاستخدام للتحقق من النماذج وعرض الجداول',
      },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          en: 'Maintaining UI consistency and predictable state across interconnected procurement and supplier screens.',
          ar: 'الحفاظ على اتساق الواجهة واستقرار الحالة عبر شاشات المشتريات والموردين المترابطة.',
        },
        solution: {
          en: 'Established shared UI primitives and decoupled server state (React Query) from ephemeral workflow state (Zustand), keeping components focused and testable.',
          ar: 'بناء مكونات واجهة مشتركة وفصل حالة الخادم (React Query) عن حالة سير العمل المؤقتة (Zustand)، مما أبقى المكونات واضحة وقابلة للصيانة.',
        },
      },
      {
        challenge: {
          en: 'Presenting dense operational datasets without overwhelming users.',
          ar: 'عرض مجموعات البيانات التشغيلية الكثيفة دون إرباك المستخدم.',
        },
        solution: {
          en: 'Applied restrained surface contrast, typographic hierarchy, and clean inline metadata separation to improve scannability.',
          ar: 'تطبيق تباين سطحي متزن وتدرج خطي واضح وفصل نظيف للبيانات الوصفية لتحسين سهولة القراءة.',
        },
      },
    ],
    screenshots: [
      {
        src: '/src/assets/images/project_alawaly_platform_1795390536962.jpg',
        alt: {
          en: 'Alawaly Platform operational overview interface',
          ar: 'الواجهة التشغيلية الرئيسية لمنصة الأولي',
        },
        caption: {
          en: 'Enterprise operational overview emphasizing clear hierarchy and structured data surfaces.',
          ar: 'النظرة التشغيلية العامة للمنصة مع تركيز على التدرج الواضح وتنظيم البيانات.',
        },
      },
    ],
    liveUrl: null,
    repositoryUrl: null,
    availabilityNote: {
      en: 'Internal portfolio case study — public deployment and repository links are not published.',
      ar: 'دراسة حالة ضمن معرض الأعمال — الروابط العامة للمنصة والمستودع غير منشورة.',
    },
    featured: true,
  },
  {
    id: 'best-player',
    number: '02',
    slug: 'best-player',
    name: {
      en: 'BEST PLAYER',
      ar: 'BEST PLAYER',
    },
    categoryKey: 'media',
    category: {
      en: 'Media & Entertainment Application',
      ar: 'تطبيق وسائط وترفيه',
    },
    shortDescription: {
      en: 'A modern media player experience focused on content discovery, navigation, multilingual interfaces, and premium user experience.',
      ar: 'تجربة مشغل وسائط حديثة تركز على اكتشاف المحتوى وسلاسة التنقل والواجهات متعددة اللغات وتجربة استخدام راقية.',
    },
    coverImage: '/src/assets/images/project_best_player_1795390533424.jpg',
    coverAlt: {
      en: 'BEST PLAYER media discovery and playback experience shown on an OLED display',
      ar: 'واجهة اكتشاف المحتوى والتشغيل في تطبيق BEST PLAYER معروضة على شاشة OLED',
    },
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    overview: {
      en: 'BEST PLAYER explores a refined, cinema-grade media and entertainment interface built with React and Next.js. The project centers on effortless browsing, clear visual focus states, and seamless multilingual RTL/LTR navigation across large and small displays.',
      ar: 'يقدم مشروع BEST PLAYER تجربة واجهة وسائط وترفيه راقية مبنية بـ React و Next.js. يركز المشروع على سلاسة التصفح ووضوح حالات التركيز والتنقل السلس بين اللغات واتجاهي RTL و LTR عبر مختلف أحجام الشاشات.',
    },
    problemAndGoals: {
      problem: {
        en: 'Media applications often suffer from visual clutter, sluggish browsing hierarchies, and inconsistent layouts when switching between right-to-left and left-to-right languages.',
        ar: 'تعاني تطبيقات الوسائط غالباً من الازدحام البصري وتعقيد التصفح وعدم اتساق التخطيط عند التبديل بين اللغات ذات الاتجاه اليميني واليساري.',
      },
      goals: [
        {
          en: 'Design an uncluttered discovery experience where artwork and content remain the visual anchor.',
          ar: 'تصميم تجربة استكشاف غير مزدحمة تجعل المحتوى البصري محور التركيز الأساسي.',
        },
        {
          en: 'Deliver fluid keyboard and pointer navigation with immediate visual feedback.',
          ar: 'تقديم تنقل سلس عبر لوحة المفاتيح والمؤشر مع استجابة بصرية فورية.',
        },
        {
          en: 'Support bilingual multilingual interfaces with proper layout mirroring.',
          ar: 'دعم الواجهات متعددة اللغات مع انعكاس دقيق وصحيح للتخطيط.',
        },
      ],
    },
    role: {
      en: 'Frontend Engineer & Interface Developer — focused on Next.js route structure, media discovery components, multilingual UI patterns, and responsive playback controls.',
      ar: 'مهندس واجهات أمامية ومطور واجهات — التركيز على بنية المسارات في Next.js ومكونات استكشاف المحتوى وأنماط التعدد اللغوي وعناصر التحكم المتجاوبة.',
    },
    architectureOverview: {
      en: 'Built on Next.js with TypeScript for structured routing and modular UI composition. Tailwind CSS powers an obsidian-first visual hierarchy that preserves contrast around high-imagery media rows while supporting logical directional properties for multilingual adaptation.',
      ar: 'مبني باستخدام Next.js و TypeScript لتنظيم المسارات وبناء مكونات معيارية. يعتمد على Tailwind CSS لتوفير تدرج بصري داكن يحافظ على التباين حول صفوف المحتوى البصري مع استخدام الخصائص المنطقية لدعم التعدد اللغوي.',
    },
    keyFeatures: [
      {
        en: 'Curated content discovery rails and category browsing',
        ar: 'أشرطة استكشاف منسقة وتصفح مصنف للمحتوى',
      },
      {
        en: 'Multilingual interface structure supporting RTL and LTR layouts',
        ar: 'بنية واجهة متعددة اللغات تدعم تخطيطات RTL و LTR',
      },
      {
        en: 'Clean media playback bar with accessible controls and focus states',
        ar: 'شريط تشغيل وسائط نظيف بعناصر تحكم وحالات تركيز واضحة',
      },
      {
        en: 'Responsive layout adapting cleanly from mobile viewports to widescreen displays',
        ar: 'تخطيط متجاوب يتكيف بسلاسة من شاشات الهواتف إلى الشاشات العريضة',
      },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          en: 'Balancing rich media thumbnails with readable text overlays and navigation controls.',
          ar: 'تحقيق التوازن بين صور المحتوى الغنية وقابلية قراءة النصوص وعناصر التحكم.',
        },
        solution: {
          en: 'Introduced disciplined surface contrast, measured gradient scrims on artwork overlays, and restrained accent cues for active focus.',
          ar: 'تطبيق تباين مدروس للأسطح وتدرجات تظليل محسوبة خلف النصوص مع لمسات لونية هادئة لحالات التركيز النشطة.',
        },
      },
    ],
    screenshots: [
      {
        src: '/src/assets/images/project_best_player_1795390533424.jpg',
        alt: {
          en: 'BEST PLAYER media discovery and playback view',
          ar: 'واجهة استكشاف الوسائط والتشغيل في BEST PLAYER',
        },
        caption: {
          en: 'Content-first media browsing layout with restrained controls and clear focus states.',
          ar: 'تخطيط تصفح يضع المحتوى أولاً مع عناصر تحكم متزنة وحالات تركيز واضحة.',
        },
      },
    ],
    liveUrl: null,
    repositoryUrl: null,
    availabilityNote: {
      en: 'Portfolio project case study — public preview URL and source repository are currently private.',
      ar: 'دراسة حالة ضمن معرض الأعمال — رابط المعاينة والمستودع البرمجي خاصان حالياً.',
    },
    featured: true,
  },
  {
    id: 'lawyer-management-system',
    number: '03',
    slug: 'lawyer-management-system',
    name: {
      en: 'Lawyer Management System',
      ar: 'نظام إدارة المحامين والمكاتب القانونية',
    },
    categoryKey: 'desktop',
    category: {
      en: 'Desktop Management Application',
      ar: 'تطبيق سطح مكتب إداري',
    },
    shortDescription: {
      en: 'A management system designed to organize legal office operations, lawyers, trainees, and case-related information.',
      ar: 'نظام إداري مصمم لتنظيم أعمال المكاتب القانونية وبيانات المحامين والمتدربين والمعلومات المرتبطة بالقضايا.',
    },
    coverImage: '/src/assets/images/project_lawyer_system_1795390535326.jpg',
    coverAlt: {
      en: 'Lawyer Management System desktop workspace interface displayed on an executive monitor',
      ar: 'واجهة تطبيق سطح المكتب لنظام إدارة المحامين معروضة على شاشة مكتبية',
    },
    technologies: ['C#', 'WinForms', 'DevExpress', 'SQL Server', 'Entity Framework'],
    overview: {
      en: 'Lawyer Management System is a structured desktop application built on the .NET ecosystem to help legal offices manage personnel records (lawyers and trainees), organize case files, and maintain reliable relational records through SQL Server and Entity Framework.',
      ar: 'نظام إدارة المحامين هو تطبيق سطح مكتب منظم مبني على بيئة .NET لمساعدة المكاتب القانونية في إدارة سجلات المحامين والمتدربين، وتنظيم ملفات القضايا، وحفظ البيانات العلائقية بدقة عبر SQL Server و Entity Framework.',
    },
    problemAndGoals: {
      problem: {
        en: 'Manual record-keeping in legal offices makes locating lawyer assignments, trainee progress, and case documentation slow and prone to inconsistency.',
        ar: 'يؤدي الاعتماد على السجلات اليدوية في المكاتب القانونية إلى بطء الوصول إلى بيانات المحامين والمتدربين وملفات القضايا وزيادة احتمالية تضارب البيانات.',
      },
      goals: [
        {
          en: 'Centralize lawyer, trainee, and case information inside a relational SQL Server database.',
          ar: 'توحيد بيانات المحامين والمتدربين والقضايا داخل قاعدة بيانات علائقية منظمة على SQL Server.',
        },
        {
          en: 'Deliver an intuitive desktop UI using DevExpress controls for rapid searching, filtering, and data entry.',
          ar: 'تقديم واجهة سطح مكتب واضحة باستخدام مكونات DevExpress لتسهيل البحث والتصفية وإدخال البيانات.',
        },
        {
          en: 'Maintain clean separation between UI forms and data persistence via Entity Framework.',
          ar: 'الحفاظ على فصل واضح بين واجهات النماذج وطبقة حفظ البيانات عبر Entity Framework.',
        },
      ],
    },
    role: {
      en: 'Software Developer — designed the relational schema, implemented Entity Framework data access, and built the WinForms & DevExpress user interface.',
      ar: 'مطور برمجيات — تصميم مخطط قاعدة البيانات العلائقية، تنفيذ طبقة البيانات بـ Entity Framework، وبناء واجهات المستخدم بـ WinForms و DevExpress.',
    },
    architectureOverview: {
      en: 'Layered desktop architecture written in C# with WinForms and DevExpress UI components on the presentation layer, Entity Framework ORM handling entity mapping and querying, and SQL Server providing relational integrity for office, staff, and case records.',
      ar: 'بنية سطح مكتب متعددة الطبقات مكتوبة بلغة C#، تعتمد على WinForms ومكونات DevExpress لطبقة العرض، و Entity Framework لإدارة الكيانات والاستعلامات، و SQL Server لضمان تكامل البيانات العلائقية.',
    },
    keyFeatures: [
      {
        en: 'Lawyer and trainee profile directories with structured attributes',
        ar: 'دليل منظم لملفات المحامين والمتدربين وبياناتهم التفصيلية',
      },
      {
        en: 'Case information organization linked to responsible legal personnel',
        ar: 'تنظيم معلومات القضايا وربطها بالكوادر القانونية المسؤولة',
      },
      {
        en: 'Advanced DevExpress grids for sorting, searching, and record review',
        ar: 'جداول DevExpress متقدمة للفرز والبحث ومراجعة السجلات',
      },
      {
        en: 'Relational persistence backed by SQL Server and Entity Framework',
        ar: 'حفظ علائقي موثوق للبيانات عبر SQL Server و Entity Framework',
      },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          en: 'Designing relational models that cleanly associate lawyers, trainees, and multiple case records without duplication.',
          ar: 'تصميم نماذج علائقية تربط المحامين والمتدربين وسجلات القضايا المتعددة دون تكرار للبيانات.',
        },
        solution: {
          en: 'Normalized core entities in SQL Server and mapped relationships explicitly through Entity Framework navigation properties.',
          ar: 'تطبيع الكيانات الأساسية في SQL Server وربط العلاقات بوضوح عبر خصائص التنقل في Entity Framework.',
        },
      },
    ],
    screenshots: [
      {
        src: '/src/assets/images/project_lawyer_system_1795390535326.jpg',
        alt: {
          en: 'Lawyer Management System desktop view',
          ar: 'واجهة نظام إدارة المحامين على سطح المكتب',
        },
        caption: {
          en: 'Structured desktop layout combining document trees, case schedules, and staff records.',
          ar: 'تخطيط مكتبي منظم يجمع بين هيكلة الملفات وجداول المواعيد وسجلات الفريق.',
        },
      },
    ],
    liveUrl: null,
    repositoryUrl: null,
    availabilityNote: {
      en: 'Desktop application case study — distributed internally rather than as a public web URL.',
      ar: 'دراسة حالة لتطبيق سطح مكتب — لا يتوفر رابط ويب عام لهذا النظام.',
    },
    featured: true,
  },
  {
    id: 'essam-portfolio',
    number: '04',
    slug: 'essam-portfolio',
    name: {
      en: 'ESSAM Portfolio',
      ar: 'معرض أعمال عصام (ESSAM)',
    },
    categoryKey: 'web',
    category: {
      en: 'Personal Website',
      ar: 'موقع شخصي',
    },
    shortDescription: {
      en: 'A bilingual portfolio website showcasing frontend engineering, selected projects, and professional identity.',
      ar: 'موقع معرض أعمال ثنائي اللغة يستعرض هندسة الواجهات الأمامية والمشاريع المختارة والهوية المهنية.',
    },
    coverImage: '/src/assets/images/project_essam_portfolio_1795390535319.jpg',
    coverAlt: {
      en: 'ESSAM Portfolio editorial bilingual design system and layout displayed on a studio desk',
      ar: 'نظام التصميم والتخطيط التحريري ثنائي اللغة لموقع ESSAM معروض على مكتب استوديو',
    },
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    overview: {
      en: 'ESSAM Portfolio is a static, bilingual (English/Arabic) personal website engineered with a dedicated design system, semantic CSS variable tokens, full RTL/LTR layout mirroring, multi-mode theme persistence, keyboard command palette, and accessible motion.',
      ar: 'موقع ESSAM هو موقع شخصي ثابت ثنائي اللغة (العربية والإنجليزية) تم بناؤه بنظام تصميم متكامل ومتغيرات CSS دلالية ودعم كامل لانعكاس RTL و LTR وإدارة السمات ولوحة أوامر سريعة وحركات متزنة تراعي إمكانية الوصول.',
    },
    problemAndGoals: {
      problem: {
        en: 'Generic developer templates fail to communicate architectural discipline, bilingual Arabic/English craft, and typographic polish simultaneously.',
        ar: 'لا تعكس القوالب التقليدية الجاهزة الانضباط المعماري وإتقان الواجهات ثنائية اللغة (العربية والإنجليزية) والذائقة الطباعية في آنٍ واحد.',
      },
      goals: [
        {
          en: 'Establish a custom Design System with semantic tokens for both Light and Dark themes.',
          ar: 'تأسيس نظام تصميم خاص بمتغيرات دلالية لكل من الوضع الفاتح والوضع الداكن.',
        },
        {
          en: 'Implement true bilingual architecture with language-prefixed routes and logical CSS spacing.',
          ar: 'تنفيذ بنية ثنائية اللغة حقيقية بمسارات لغوية وخصائص CSS منطقية.',
        },
        {
          en: 'Deliver responsive, keyboard-accessible interactions including a Command Palette and reduced-motion support.',
          ar: 'تقديم تفاعلات متجاوبة وقابلة للوصول عبر لوحة المفاتيح تشمل لوحة الأوامر ودعم تقليل الحركة.',
        },
      ],
    },
    role: {
      en: 'Design System Architect & Frontend Engineer — end-to-end visual identity, bilingual architecture, component library, motion design, and static optimization.',
      ar: 'مهندس نظام التصميم والواجهات الأمامية — الهوية البصرية والبنية ثنائية اللغة ومكتبة المكونات وتصميم الحركة والتحسين الشامل.',
    },
    architectureOverview: {
      en: 'Built as a static React 19 + TypeScript + Vite SPA organized by feature domains. Styling uses Tailwind CSS 4 layered over centralized design tokens (`tokens.css` & `themes.css`). Internationalization is handled through i18next and react-i18next synchronized with language-prefixed routes (`/en/*` and `/ar/*`).',
      ar: 'مبني كتطبيق React 19 و TypeScript و Vite ثابت منظم حسب الميزات. يعتمد التنسيق على Tailwind CSS 4 فوق متغيرات تصميم مركزية، مع إدارة التعدد اللغوي عبر i18next و react-i18next المتزامنة مع مسارات /en و /ar.',
    },
    keyFeatures: [
      {
        en: 'Centralized Light, Dark, and System theme engine with zero-flash initialization',
        ar: 'محرك سمات مركزي (فاتح، داكن، النظام) مع تهيئة فورية دون وميض',
      },
      {
        en: 'Full English (LTR) and Arabic (RTL) localization with tailored typography',
        ar: 'تعريب وترجمة كاملة للإنجليزية (LTR) والعربية (RTL) بخطوط مخصصة لكل لغة',
      },
      {
        en: 'Keyboard-driven Command Palette (Ctrl/Cmd + K) for rapid navigation and controls',
        ar: 'لوحة أوامر سريعة عبر لوحة المفاتيح (Ctrl/Cmd + K) للتنقل والتحكم الفوري',
      },
      {
        en: 'Structured project case studies, interactive filtering, and validated contact workflow',
        ar: 'صفحات دراسات حالة منظمة للمشاريع وتصفية تفاعلية ونموذج تواصل متحقق منه',
      },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          en: 'Ensuring Arabic and English feel equally native in typography, rhythm, and directional motion.',
          ar: 'ضمان شعور طبيعي وأصيل لكل من العربية والإنجليزية في الخطوط والإيقاع واتجاه الحركات.',
        },
        solution: {
          en: 'Paired dedicated font families per language (Manrope/Inter for EN; IBM Plex Sans Arabic/Alexandria for AR), adjusted Arabic line-heights, and used logical CSS utilities throughout.',
          ar: 'تخصيص عائلات خطوط مستقلة لكل لغة وضبط ارتفاع الأسطر للعربية والاعتماد الكامل على الخصائص المنطقية في التخطيط.',
        },
      },
    ],
    screenshots: [
      {
        src: '/src/assets/images/project_essam_portfolio_1795390535319.jpg',
        alt: {
          en: 'ESSAM Portfolio design system specification',
          ar: 'مواصفات نظام التصميم لموقع ESSAM',
        },
        caption: {
          en: 'Editorial monochrome system pairing warm obsidian, parchment stone, and muted champagne gold.',
          ar: 'نظام تحريري يجمع بين الأسود العميق ولون الحجر الدافئ والذهبي الهادئ.',
        },
      },
    ],
    liveUrl: null,
    repositoryUrl: null,
    availabilityNote: {
      en: 'You are currently exploring the live ESSAM Portfolio experience.',
      ar: 'أنت تتصفح حالياً تجربة معرض أعمال ESSAM مباشرة.',
    },
    featured: true,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getRelatedProjects(currentSlug: string, limit = 2): ProjectItem[] {
  return PROJECTS.filter((project) => project.slug !== currentSlug).slice(0, limit);
}
