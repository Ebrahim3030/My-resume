export type Locale = "en" | "ar";

export type SkillCategoryId = "all" | "frontend" | "backend" | "tools";
export type SkillCategory = Exclude<SkillCategoryId, "all">;

export interface SkillItem {
  id: string;
  name: string;
  abbr: string;
  category: SkillCategory;
  color: string;
  productionNote: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  side: "left" | "right";
  stack: string[];
  previewLabel: string;
  thumbnail: string;
  /** Replace "#" with your live deployment URL */
  liveDemoUrl: string;
}

export interface CvData {
  meta: {
    title: string;
  };
  hero: {
    initials: string;
    name: string;
    role: string;
    summary: string;
    languages: Array<{ label: string; level: string }>;
  };
  timeline: {
    ariaLabel: string;
  };
  about: {
    heading: string;
    body: string;
  };
  experience: {
    heading: string;
    role: string;
    company: string;
    url: string;
    domain: string;
    duration: string;
    highlights: string[];
  };
  languagesAndInterests: {
    heading: string;
    languages: Array<{ language: string; proficiency: string }>;
    interests: string[];
  };
  education: {
    heading: string;
    degree: string;
    institution: string;
    summary: string;
  };
  skillCategories: SkillCategoryId[];
  skillCategoryLabels: Record<SkillCategoryId, string>;
  skillsSection: {
    heading: string;
    subtitle: string;
    filterAriaLabel: string;
    inProductionLabel: string;
    cubeAriaSuffix: string;
  };
  defaultSelectedSkill: string;
  skills: SkillItem[];
  projectsSection: {
    heading: string;
    liveDemoLabel: string;
  };
  projects: ProjectItem[];
  contact: {
    heading: string;
    subtext: string;
    /** Replace "#" with e.g. "/ebrahim-ali-cv.pdf" placed in public/ */
    cvPdfUrl: string;
    downloadCvLabel: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    githubFieldLabel: string;
    linkedinFieldLabel: string;
    copyButtonLabel: string;
    copyAriaLabel: string;
    copiedToast: string;
    email: string;
    phone: string;
    location: string;
    githubLabel: string;
    githubUrl: string;
    linkedinLabel: string;
    linkedinUrl: string;
  };
}

export const cvDataByLocale: Record<Locale, CvData> = {
  en: {
    meta: {
      title: "Ebrahim Ali — Full-Stack Developer | CV & Portfolio",
    },
    hero: {
      initials: "EA",
      name: "EBRAHIM ALI",
      role: "FULL-STACK DEVELOPER",
      summary:
        "I build performant full-stack web applications and interactive 3D web experiences, from database design to GPU-rendered canvases in the browser.",
      languages: [
        { label: "Arabic", level: "Native" },
        { label: "English", level: "Fluent" },
      ],
    },
    timeline: {
      ariaLabel: "Background and Experience Timeline",
    },
    about: {
      heading: "ABOUT ME",
      body: "Full-stack developer with a focus on fast, well-structured web apps. I move comfortably between React and Next.js interfaces, relational data models in PostgreSQL, and real-time 3D viewers that have to run smoothly in production.",
    },
    experience: {
      heading: "EXPERIENCE",
      role: "3D Web & Frontend Developer",
      company: "iJewel3D",
      url: "https://ijewel3d.com",
      domain: "ijewel3d.com",
      duration: "1 year",
      highlights: [
        "Built interactive 3D web viewers used in production.",
        "Improved rendering performance across devices.",
        "Integrated the 3D canvas with application UI.",
        "Shipped through production web workflows.",
      ],
    },
    languagesAndInterests: {
      heading: "LANGUAGES & INTERESTS",
      languages: [
        { language: "Arabic", proficiency: "Native" },
        {
          language: "English",
          proficiency: "Fluent, professional working proficiency",
        },
      ],
      interests: [
        "Full-Stack Architecture",
        "Interactive 3D Web",
        "Database Design",
      ],
    },
    education: {
      heading: "EDUCATION",
      degree: "B.E. in Computer Science & Engineering",
      institution: "MSRIT (Ramaiah Institute of Technology), Bangalore",
      summary:
        "Strong academic standing with a solid foundation in data structures, algorithms, databases, operating systems and computer graphics fundamentals.",
    },
    skillCategories: ["all", "frontend", "backend", "tools"],
    skillCategoryLabels: {
      all: "All",
      frontend: "Frontend & Styling",
      backend: "Backend & Database",
      tools: "Tools",
    },
    skillsSection: {
      heading: "Skills Matrix",
      subtitle:
        "Drag any 3D logo to spin it. Hover or tap a card to see how I use it in production.",
      filterAriaLabel: "Filter skills by category",
      inProductionLabel: "IN PRODUCTION",
      cubeAriaSuffix: "3D logo, drag to rotate",
    },
    defaultSelectedSkill: "postgresql",
    skills: [
      {
        id: "javascript",
        name: "JavaScript",
        abbr: "JS",
        category: "frontend",
        color: "#FACC15",
        productionNote:
          "Daily driver for UI logic, animation loops and tooling. I keep render paths allocation-light so interactive viewers hold a steady frame rate.",
      },
      {
        id: "typescript",
        name: "TypeScript",
        abbr: "TS",
        category: "frontend",
        color: "#60A5FA",
        productionNote:
          "Strict typing across components, API contracts and 3D scene state, so refactors on production viewers stay safe.",
      },
      {
        id: "css-tailwind",
        name: "CSS / Tailwind CSS",
        abbr: "CSS",
        category: "frontend",
        color: "#22D3EE",
        productionNote:
          "Design-token driven layouts, responsive grids and GPU-friendly transitions that keep UI smooth next to a live canvas.",
      },
      {
        id: "html5",
        name: "HTML5",
        abbr: "H5",
        category: "frontend",
        color: "#FB923C",
        productionNote:
          "Semantic, accessible markup, plus canvas and media APIs as the foundation for interactive 3D embeds.",
      },
      {
        id: "react",
        name: "React",
        abbr: "Re",
        category: "frontend",
        color: "#67E8F9",
        productionNote:
          "Component architecture around a 3D canvas: imperative scene code lives in refs and effects, while UI state stays declarative.",
      },
      {
        id: "nextjs",
        name: "Next.js",
        abbr: "Nx",
        category: "frontend",
        color: "#F4F4F5",
        productionNote:
          "App Router, server components and SSR for fast first paint, with the 3D canvas loaded client-side and lazily.",
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        abbr: "Pg",
        category: "backend",
        color: "#818CF8",
        productionNote:
          "Relational schema design with normalized tables, foreign keys and constraints, plus indexing and EXPLAIN-driven query optimization.",
      },
      {
        id: "sql",
        name: "SQL",
        abbr: "SQL",
        category: "backend",
        color: "#A78BFA",
        productionNote:
          "Joins, CTEs and window functions for reporting, with query plans reviewed so hot paths stay fast as data grows.",
      },
      {
        id: "git",
        name: "Git",
        abbr: "Git",
        category: "tools",
        color: "#F87171",
        productionNote:
          "Branch-based workflows, focused commits and pull-request review as part of production release routines.",
      },
    ],
    projectsSection: {
      heading: "Featured Projects",
      liveDemoLabel: "Live Demo ↗",
    },
    projects: [
      {
        id: "ijewel3d-studio",
        title: "iJewel3D Studio — 3D Ring Configurator",
        description:
          "Interactive bespoke 3D fine jewelry configurator allowing real-time customization of metals, gemstones, diamond cuts, head/setting styles, band profiles, and camera controls on GPU-rendered GLB models.",
        side: "left",
        stack: ["Next.js", "TypeScript", "3D Web / WebGL", "Tailwind"],
        previewLabel: "3D Ring Configurator · shapediver.vercel.app",
        thumbnail: "/projects/ijewel3d-studio.jpg",
        liveDemoUrl: "https://shapediver.vercel.app/",
      },
      {
        id: "accounting-inventory-erp",
        title: "Multi-Currency Accounting & Inventory System",
        description:
          "Full-stack multi-currency accounting and inventory ERP with strict currency isolation, balanced double-entry bookkeeping, chart of accounts, cash boxes, custody tracking, real-time posting, and financial/stock reports.",
        side: "right",
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
        previewLabel: "Accounting & Inventory ERP · Vercel",
        thumbnail: "/projects/accounting-inventory-erp.png",
        liveDemoUrl: "https://stock-management-alpha-flax.vercel.app/",
      },
      {
        id: "alwajeb-platform",
        title: "Alwajeb — Saudi Curriculum Education Platform",
        description:
          "Comprehensive K–12 educational platform covering Saudi curriculum subjects with organized video lessons, study notes, downloadable PDF books, optional Google sign-in for student progress tracking, and teacher submission workflows.",
        side: "left",
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
        previewLabel: "EdTech Platform · alwajeb.net",
        thumbnail: "/projects/alwajeb-platform.jpg",
        liveDemoUrl: "https://alwajeb.net/",
      },
      {
        id: "traumwerk-3d-configurator",
        title: "Traumwerk — Bespoke 3D Ring Configurator",
        description:
          "Interactive 3D luxury ring configurator delivering real-time photorealistic rendering and live customization controls directly in the browser across desktop and mobile devices.",
        side: "right",
        stack: ["React", "TypeScript", "3D Web / WebGL", "Tailwind"],
        previewLabel: "3D Ring Configurator · grown-brilliance.vercel.app",
        thumbnail: "/projects/traumwerk-3d-configurator.jpg",
        liveDemoUrl: "https://grown-brilliance.vercel.app/",
      },
    ],
    contact: {
      heading: "Let’s build something.",
      subtext:
        "Open to full-stack and interactive 3D web opportunities. Feel free to reach out.",
      cvPdfUrl: "#",
      downloadCvLabel: "Download PDF CV",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locationLabel: "Location",
      githubFieldLabel: "GitHub",
      linkedinFieldLabel: "LinkedIn",
      copyButtonLabel: "Copy",
      copyAriaLabel: "Copy email to clipboard",
      copiedToast: "Email copied to clipboard",
      email: "ebrahim27071998@gmail.com",
      phone: "+967 773 624 577",
      location: "Taiz, Yemen",
      githubLabel: "github.com/Ebrahim3030",
      githubUrl: "https://github.com/Ebrahim3030",
      linkedinLabel: "linkedin.com/in/ebrahim-ali-2609892a7",
      linkedinUrl: "https://www.linkedin.com/in/ebrahim-ali-2609892a7/",
    },
  },
  ar: {
    meta: {
      title: "إبراهيم علي — مطور ويب متكامل | السيرة الذاتية ومعرض الأعمال",
    },
    hero: {
      initials: "EA",
      name: "إبراهيم علي",
      role: "مطور ويب متكامل (Full-Stack)",
      summary:
        "أبني تطبيقات ويب متكاملة عالية الأداء وتجارب ويب ثلاثية الأبعاد تفاعلية، بدءاً من تصميم قواعد البيانات وحتى الرسوميات المُصيّرة عبر GPU في المتصفح.",
      languages: [
        { label: "العربية", level: "اللغة الأم" },
        { label: "الإنجليزية", level: "طلاقة" },
      ],
    },
    timeline: {
      ariaLabel: "المسيرة المهنية والخلفية العلمية",
    },
    about: {
      heading: "نبذة عني",
      body: "مطور ويب متكامل أركّز على بناء تطبيقات سريعة ومتينة البنية. أتنقل بسلاسة بين واجهات React و Next.js، ونماذج البيانات العلائقية في PostgreSQL، وعارضات الويب ثلاثية الأبعاد بالزمن الحقيقي التي تتطلب أداءً مستقراً في بيئة الإنتاج.",
    },
    experience: {
      heading: "الخبرة العملية",
      role: "مطور واجهات أمامية ويب ثلاثي الأبعاد",
      company: "iJewel3D",
      url: "https://ijewel3d.com",
      domain: "ijewel3d.com",
      duration: "سنة واحدة",
      highlights: [
        "بناء عارضات ويب ثلاثية الأبعاد تفاعلية مستخدمة في بيئة الإنتاج.",
        "تحسين أداء التصيير (Rendering) عبر مختلف الأجهزة.",
        "دمج لوحة العرض ثلاثية الأبعاد بسلاسة مع واجهة التطبيق.",
        "إطلاق الميزات عبر مسارات العمل الإنتاجية للويب.",
      ],
    },
    languagesAndInterests: {
      heading: "اللغات والاهتمامات",
      languages: [
        { language: "العربية", proficiency: "اللغة الأم" },
        {
          language: "الإنجليزية",
          proficiency: "طلاقة وكفاءة مهنية كاملة",
        },
      ],
      interests: [
        "معمارية الويب المتكاملة",
        "الويب ثلاثي الأبعاد التفاعلي",
        "تصميم قواعد البيانات",
      ],
    },
    education: {
      heading: "التعليم",
      degree: "بكالوريوس هندسة وعلوم الحاسب",
      institution: "معهد رامايا للتكنولوجيا (MSRIT)، بنغالور",
      summary:
        "سجل أكاديمي متميز مع أساس متين في هياكل البيانات، والخوارزميات، وقواعد البيانات، وأنظمة التشغيل، وأساسيات رسوميات الحاسب.",
    },
    skillCategories: ["all", "frontend", "backend", "tools"],
    skillCategoryLabels: {
      all: "الكل",
      frontend: "الواجهات والتنسيق",
      backend: "الخادم وقواعد البيانات",
      tools: "الأدوات",
    },
    skillsSection: {
      heading: "مصفوفة المهارات",
      subtitle:
        "اسحب أي مكعب ثلاثي الأبعاد لتدويره. مرّر المؤشر أو انقر على البطاقة لمعرفة كيف أستخدمها في الإنتاج.",
      filterAriaLabel: "تصفية المهارات حسب الفئة",
      inProductionLabel: "في بيئة الإنتاج",
      cubeAriaSuffix: "شعار ثلاثي الأبعاد، اسحب للتدوير",
    },
    defaultSelectedSkill: "postgresql",
    skills: [
      {
        id: "javascript",
        name: "JavaScript",
        abbr: "JS",
        category: "frontend",
        color: "#FACC15",
        productionNote:
          "الأداة اليومية لمنطق الواجهات وحلقات التحريك والأدوات. أحافظ على مسارات التصيير خفيفة من حيث تخصيص الذاكرة لضمان ثبات معدل الإطارات في العارضات التفاعلية.",
      },
      {
        id: "typescript",
        name: "TypeScript",
        abbr: "TS",
        category: "frontend",
        color: "#60A5FA",
        productionNote:
          "تنميط صارم عبر المكونات وعقود API وحالة المشهد ثلاثي الأبعاد، لتبقى عمليات إعادة الهيكلة في العارضات الإنتاجية آمنة وموثوقة.",
      },
      {
        id: "css-tailwind",
        name: "CSS / Tailwind CSS",
        abbr: "CSS",
        category: "frontend",
        color: "#22D3EE",
        productionNote:
          "تصميمات معتمدة على متغيرات التصميم، وشبكات متجاوبة، وانتقالات مسرّعة عبر GPU تحافظ على سلاسة الواجهة بجانب لوحة العرض الحية.",
      },
      {
        id: "html5",
        name: "HTML5",
        abbr: "H5",
        category: "frontend",
        color: "#FB923C",
        productionNote:
          "وسوم دلالية ميسّرة الوصول، إلى جانب واجهات Canvas والوسائط كأساس لتضمينات الويب ثلاثية الأبعاد التفاعلية.",
      },
      {
        id: "react",
        name: "React",
        abbr: "Re",
        category: "frontend",
        color: "#67E8F9",
        productionNote:
          "معمارية مكونات حول لوحة ثلاثية الأبعاد: يعيش كود المشهد الأمري داخل refs و effects، بينما تبقى حالة الواجهة تصريحية.",
      },
      {
        id: "nextjs",
        name: "Next.js",
        abbr: "Nx",
        category: "frontend",
        color: "#F4F4F5",
        productionNote:
          "App Router ومكونات الخادم و SSR لسرعة الرسم الأولي، مع تحميل اللوحة ثلاثية الأبعاد بشكل كسول من جهة العميل.",
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        abbr: "Pg",
        category: "backend",
        color: "#818CF8",
        productionNote:
          "تصميم مخططات علائقية بجداول مُطبّعة ومفاتيح أجنبية وقيود سلامة، مع الفهرسة وتحسين الاستعلامات استناداً إلى خطط EXPLAIN.",
      },
      {
        id: "sql",
        name: "SQL",
        abbr: "SQL",
        category: "backend",
        color: "#A78BFA",
        productionNote:
          "استخدام Joins و CTEs ودوال النوافذ للتقارير، مع مراجعة خطط التنفيذ لضمان بقاء المسارات الحرجة سريعة مع نمو البيانات.",
      },
      {
        id: "git",
        name: "Git",
        abbr: "Git",
        category: "tools",
        color: "#F87171",
        productionNote:
          "مسارات عمل معتمدة على الفروع، والتزامات مركزة، ومراجعات طلبات السحب كجزء أساسي من دورة الإطلاق الإنتاجي.",
      },
    ],
    projectsSection: {
      heading: "أبرز المشاريع",
      liveDemoLabel: "معاينة حية ↖",
    },
    projects: [
      {
        id: "ijewel3d-studio",
        title: "iJewel3D Studio — مصمم الخواتم ثلاثي الأبعاد",
        description:
          "مصمم مجوهرات فاخر ثلاثي الأبعاد يتيح التخصيص الفوري للمعادن والأحجار الكريمة وقصّات الألماس وتصميم الرأس والإطار مع أدوات تحكم بالكاميرا على نماذج GLB ثلاثية الأبعاد.",
        side: "left",
        stack: ["Next.js", "TypeScript", "3D Web / WebGL", "Tailwind"],
        previewLabel: "مصمم خواتم ثلاثي الأبعاد · shapediver.vercel.app",
        thumbnail: "/projects/ijewel3d-studio.jpg",
        liveDemoUrl: "https://shapediver.vercel.app/",
      },
      {
        id: "accounting-inventory-erp",
        title: "النظام المحاسبي والمخزني المتكامل",
        description:
          "نظام محاسبي ومخزني متكامل متعدد العملات مع فصل تام للعملات وقيد مزدوج متوازن، يشمل دليل الحسابات والصناديق والعهد والترحيل الفوري وعمليات وتقارير المخزون.",
        side: "right",
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
        previewLabel: "نظام محاسبي ومخزني متعدد العملات",
        thumbnail: "/projects/accounting-inventory-erp.png",
        liveDemoUrl: "https://stock-management-alpha-flax.vercel.app/",
      },
      {
        id: "alwajeb-platform",
        title: "الواجب — منصة المناهج السعودية",
        description:
          "منصة تعليمية شاملة لمقررات المنهج السعودي من الأول الابتدائي حتى الثالث الثانوي، تضم شروحات فيديو وملفات PDF منظمة، مع تتبع تقدم الطلاب عبر Google وبوابة تقديم للمعلمين.",
        side: "left",
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
        previewLabel: "منصة تعليمية · alwajeb.net",
        thumbnail: "/projects/alwajeb-platform.jpg",
        liveDemoUrl: "https://alwajeb.net/",
      },
      {
        id: "traumwerk-3d-configurator",
        title: "Traumwerk — مصمم خواتم ثلاثي الأبعاد",
        description:
          "مصمم خواتم فاخر ثلاثي الأبعاد يقدّم تصييراً واقعياً بالزمن الحقيقي وخيارات تخصيص فورية مباشرة داخل المتصفح عبر مختلف الأجهزة.",
        side: "right",
        stack: ["React", "TypeScript", "3D Web / WebGL", "Tailwind"],
        previewLabel: "مصمم خواتم ثلاثي الأبعاد · grown-brilliance.vercel.app",
        thumbnail: "/projects/traumwerk-3d-configurator.jpg",
        liveDemoUrl: "https://grown-brilliance.vercel.app/",
      },
    ],
    contact: {
      heading: "لنبنِ شيئاً مميزاً.",
      subtext:
        "متاح لفرص العمل والمشاريع في تطوير الويب المتكامل وتجارب الويب ثلاثية الأبعاد. يسعدني تواصلك.",
      cvPdfUrl: "#",
      downloadCvLabel: "تحميل السيرة الذاتية PDF",
      emailLabel: "البريد الإلكتروني",
      phoneLabel: "الهاتف",
      locationLabel: "الموقع",
      githubFieldLabel: "GitHub",
      linkedinFieldLabel: "LinkedIn",
      copyButtonLabel: "نسخ",
      copyAriaLabel: "نسخ البريد الإلكتروني إلى الحافظة",
      copiedToast: "تم نسخ البريد الإلكتروني إلى الحافظة",
      email: "ebrahim27071998@gmail.com",
      phone: "+967 773 624 577",
      location: "تعز، اليمن",
      githubLabel: "github.com/Ebrahim3030",
      githubUrl: "https://github.com/Ebrahim3030",
      linkedinLabel: "linkedin.com/in/ebrahim-ali-2609892a7",
      linkedinUrl: "https://www.linkedin.com/in/ebrahim-ali-2609892a7/",
    },
  },
};

export const cvData: CvData = cvDataByLocale.en;
