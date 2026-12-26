export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "live" | "merchant" | "admin" | "github" | "apk-customer" | "apk-merchant" | "apk";
}

export interface ProjectSurface {
  id: string;
  label: string;
  title: string;
  description: string;
  imagePath?: string;
  imageAlt?: string;
  placeholderNote?: string;
  highlights: string[];
  link?: ProjectLink;
}

export interface FeaturedProject {
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  description: string;
  techStack: string[];
  highlights: string[];
  links: ProjectLink[];
  surfaces?: ProjectSurface[];
  screenshot?: {
    path: string;
    alt: string;
    caption: string;
  };
  accessBadge?: string;
  disclaimer?: string;
  teamNote?: string;
}

export interface AdditionalWorkItem {
  id: string;
  title: string;
  organization: string;
  roleContext: string;
  summary: string;
  contributions: string[];
  technologies: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  focus: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
  description: string;
}

export const RESUME_PATH = "/resume/Behara-Satwika-Resume.pdf";
export const PORTRAIT_PATH = "/images/profile/satwika-portrait.jpg";

export const PROFILE = {
  name: "Behara Satwika",
  monogram: "BS",
  positioning: "Generative AI & LLM Developer | Full-Stack Developer",
  location: "Andhra Pradesh, India",
  email: "satwikabehara99@gmail.com",
  phone: "+91 6303685190",
  github: "https://github.com/SatwikaBehara99",
  linkedin: "https://linkedin.com/in/satwika-behara-457578353",
  heroHeading: "Building Intelligent Experiences with AI & Full-Stack Engineering.",
  heroSummary:
    "Computer Science Engineering (AI & ML) graduate building production Generative AI workflows, Retrieval-Augmented Generation pipelines, full-stack web platforms, and cross-platform Android applications.",
  aboutParagraphs: [
    "I am a Computer Science Engineering graduate specializing in Artificial Intelligence and Machine Learning at Raghu Institute of Technology, Visakhapatnam (CGPA 8.88/10). My work sits at the intersection of applied AI engineering and full-stack product delivery.",
    "Across production web platforms, cross-platform mobile apps, and internal enterprise tools, I design end-to-end systems—from PostgreSQL schemas, Row-Level Security, and NestJS/Express APIs to Google Gemini integrations, pgvector semantic search, and responsive React, Next.js, and React Native interfaces.",
    "Whether shipping a multi-surface local commerce ecosystem with Customer, Merchant, Admin, and Android clients or engineering grounded RAG pipelines with citation-backed answers, I focus on clean architecture, data integrity, and software built for real users.",
  ],
  pillars: [
    {
      title: "Generative AI & RAG Systems",
      description:
        "Document ingestion, chunking, Google Gemini embeddings, pgvector HNSW indexing, and context-grounded generation designed to minimize hallucinations.",
    },
    {
      title: "Full-Stack Web Engineering",
      description:
        "Type-safe Next.js, React, NestJS, and Express.js architectures backed by PostgreSQL, Prisma ORM, Supabase, JWT/RBAC, and Zod validation.",
    },
    {
      title: "Cross-Platform Mobile Apps",
      description:
        "React Native and Expo Android applications sharing unified cloud APIs and live databases with web portals for seamless multi-device parity.",
    },
    {
      title: "Data Integrity & Security",
      description:
        "PostgreSQL Row-Level Security, server-side secret isolation, transactional writes, and structured validation across client and API boundaries.",
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Core typed and scripting languages used across web, mobile, and ML.",
    skills: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    id: "genai",
    title: "Generative AI & LLM",
    subtitle: "Applied LLM orchestration, retrieval pipelines, and grounded generation.",
    skills: [
      "Generative AI",
      "LLMs",
      "Google Gemini API",
      "Prompt Engineering",
      "RAG",
      "Document Processing",
      "PDF Extraction",
      "Document Chunking",
      "Vector Embeddings",
      "Vector Search",
      "Semantic Search",
      "Context-Grounded Generation",
      "Hallucination Mitigation",
    ],
  },
  {
    id: "aiml",
    title: "AI & Machine Learning",
    subtitle: "Classical NLP feature engineering, classification, and quantitative evaluation.",
    skills: [
      "Machine Learning",
      "NLP",
      "Text Classification",
      "Emotion Analysis",
      "Scikit-Learn",
      "Model Evaluation",
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Mobile",
    subtitle: "Responsive web interfaces and cross-platform Android applications.",
    skills: [
      "React.js",
      "Next.js",
      "React Native",
      "Expo",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    id: "backend",
    title: "Backend & Security",
    subtitle: "Modular API services, authentication flows, and role-based access control.",
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
      "JWT Authentication",
      "RBAC",
      "NextAuth.js",
    ],
  },
  {
    id: "databases",
    title: "Databases & Tooling",
    subtitle: "Relational storage, vector indexing, caching, containerization, and shipping.",
    skills: [
      "PostgreSQL",
      "MySQL",
      "Supabase",
      "pgvector",
      "HNSW",
      "Prisma ORM",
      "Redis",
      "Docker",
      "Git",
      "GitHub",
      "Vercel",
      "Multer",
      "pdf-parse",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "jiff-bike",
    company: "Jiff Bike",
    role: "Full Stack Web Developer Intern",
    period: "June 2026 – November 2026",
    location: "Remote / Product Engineering",
    summary:
      "Built and maintained customer-facing rental workflows and internal sales operations tooling across web interfaces and REST APIs.",
    highlights: [
      "Developed and maintained features across a customer-facing bike rental platform and internal CRM system.",
      "Built CRM modules for lead management and structured sales pipeline tracking.",
      "Developed interactive Kanban boards and operational analytics dashboards.",
      "Implemented Excel and CSV data export workflows for sales and operations reporting.",
      "Integrated frontend UI components with backend REST APIs and resolved UI and data-handling defects.",
      "Collaborated using Git, GitHub, feature-branch workflows, and systematic debugging.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "REST APIs", "Git", "GitHub"],
  },
  {
    id: "skilldzire",
    company: "SkillDzire",
    role: "Machine Learning Intern",
    period: "May 2025 – June 2025",
    location: "AI & NLP Track",
    summary:
      "Engineered a supervised Natural Language Processing pipeline for multi-class emotion classification on large text datasets.",
    highlights: [
      "Implemented end-to-end NLP preprocessing including tokenization and stop-word removal.",
      "Engineered TF-IDF vectorization pipelines for text feature extraction.",
      "Trained and tuned supervised emotion classification models across six emotion categories.",
      "Evaluated model performance rigorously using precision, recall, and F1-score metrics.",
      "Achieved 85%+ validation accuracy across 10,000+ labeled text samples.",
    ],
    stack: ["Python", "Scikit-Learn", "NLP", "TF-IDF", "Model Evaluation"],
  },
];

/**
 * NON-NEGOTIABLE PROJECT ORDER:
 * 01: QuickPick
 * 02: SpendWise AI
 * 03: BuyBasket
 * 04: AI-Driven Learning Management System
 * 05: Mental Health Emotion Detector
 * Do NOT reorder or sort this array.
 */
export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    index: "01",
    slug: "quickpick",
    title: "QuickPick — Local Commerce & Pre-Order Platform",
    shortTitle: "QuickPick",
    category: "Integrated Multi-App Ecosystem · Flagship Project",
    tagline:
      "Connecting neighborhood shops with local buyers across Customer Web, Merchant Dashboard, Admin Portal, and two native Android applications backed by one shared NestJS + PostgreSQL API.",
    description:
      "QuickPick is one integrated local-commerce and express-pickup ecosystem built to help brick-and-mortar shops accept digital pre-orders without delivery commissions. Customers discover nearby stores using natural-language search, check live stock, and place pickup orders verified via 6-digit codes, while merchants manage inventory and fulfillment from web or Android.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "React Native",
      "Expo",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "JWT",
    ],
    highlights: [
      "Customer shop discovery, live catalog browsing, and pickup pre-orders",
      "Merchant order queues, store availability toggles, and inventory management",
      "Role-based workflows across Customer, Merchant, and Platform Admin surfaces",
      "Shared NestJS + PostgreSQL + Prisma backend architecture with centralized REST APIs",
      "Dedicated Customer and Merchant React Native / Expo Android applications",
    ],
    links: [
      {
        label: "Customer Website",
        href: "https://quickpick-platform.vercel.app",
        kind: "live",
      },
      {
        label: "Merchant Website",
        href: "https://quickpick-platform.vercel.app/merchant",
        kind: "merchant",
      },
      {
        label: "Admin Portal",
        href: "https://quickpick-platform.vercel.app/admin",
        kind: "admin",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/SatwikaBehara99/quickpick-platform",
        kind: "github",
      },
      {
        label: "Customer Android APK",
        href: "https://expo.dev/artifacts/eas/g3SuCZdwWTvMgDo1n_CAX-INrxWDvrK22C5Eb8_PzAk.apk",
        kind: "apk-customer",
      },
      {
        label: "Merchant Android APK",
        href: "https://expo.dev/artifacts/eas/FrWHKcxEsrb9Z-jAwwQ8T2eHO8Me9cPN0YmzuTYUaNI.apk",
        kind: "apk-merchant",
      },
    ],
    surfaces: [
      {
        id: "customer-web",
        label: "Customer Web",
        title: "Customer Shop Discovery & Pre-Order Storefront",
        description:
          "City-aware shop discovery with natural-language search prompts, live inventory badges, category filters, and pickup pre-order checkout.",
        imagePath: "/images/projects/quickpick/customer-web.png",
        imageAlt: "QuickPick Customer Web Interface showing shop discovery and nearby stores",
        highlights: [
          "Natural-language item & shop discovery",
          "City & neighborhood pickup filtering",
          "Cart, pre-order checkout, and 6-digit pickup verification",
        ],
        link: {
          label: "Open Customer Site",
          href: "https://quickpick-platform.vercel.app",
          kind: "live",
        },
      },
      {
        id: "merchant-web",
        label: "Merchant Portal",
        title: "Merchant Order Management & Storefront Operations",
        description:
          "Dedicated merchant portal for catalog updates, incoming pre-order acceptance, status progression, and express pickup code verification.",
        imagePath: "/images/projects/quickpick/merchant-web.png",
        imageAlt: "QuickPick Merchant Portal login and store management console",
        highlights: [
          "Incoming pre-order queue & fulfillment states",
          "Catalog, stock availability, and custom categories",
          "Pickup OTP verification at store counter",
        ],
        link: {
          label: "Open Merchant Portal",
          href: "https://quickpick-platform.vercel.app/merchant",
          kind: "merchant",
        },
      },
      {
        id: "admin-portal",
        label: "Admin Console",
        title: "Platform Governance, Shop Approvals & Moderation",
        description:
          "Restricted administrative console for reviewing merchant onboarding requests, moderating listed inventory, and overseeing platform operations.",
        imagePath: "/images/projects/quickpick/admin-portal.png",
        imageAlt: "QuickPick Admin Governance Console",
        highlights: [
          "Role-gated admin authentication (self-registration disabled)",
          "Shop onboarding review & approval pipeline",
          "Catalog moderation & platform analytics",
        ],
        link: {
          label: "Open Admin Portal",
          href: "https://quickpick-platform.vercel.app/admin",
          kind: "admin",
        },
      },
      {
        id: "android-apps",
        label: "Android Apps (2 APKs)",
        title: "Customer & Merchant React Native / Expo Android Applications",
        description:
          "Two separate Android builds—com.quickpick.customer for buyers and com.quickpick.merchant for shopkeepers—connected to the exact same NestJS + PostgreSQL backend.",
        imagePath: "/images/projects/quickpick/customer-android.png",
        imageAlt: "QuickPick Customer and Merchant Android applications",
        placeholderNote:
          "Dedicated Android builds compiled via Expo EAS. Drop mobile screen captures in public/images/projects/quickpick/ to display device screenshots directly here.",
        highlights: [
          "Customer APK: Browse nearby stores, build cart, track pickup codes",
          "Merchant APK: Manage incoming orders & verify pickups on the go",
          "Real-time parity with Next.js Customer and Merchant web portals",
        ],
      },
    ],
  },
  {
    index: "02",
    slug: "spendwise-ai",
    title: "SpendWise AI — AI-Powered Personal Finance Platform",
    shortTitle: "SpendWise AI",
    category: "Cross-Platform Web & Android · Generative AI",
    tagline:
      "A Next.js web application and React Native Android app sharing a Supabase PostgreSQL backend with Row-Level Security and server-side Google Gemini insights.",
    description:
      "SpendWise AI helps individuals and families track income, expenses, monthly spending caps, and category budgets with clear separation between Available Budget and Reserved Savings. Server-side Google Gemini endpoints analyze aggregated spending patterns to deliver actionable recommendations without exposing API keys to clients.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "React Native",
      "Expo",
      "Supabase",
      "PostgreSQL",
      "Google Gemini",
      "Zod",
    ],
    highlights: [
      "Income & expense tracking with category-level and overall monthly budgets",
      "Available-budget and reserved-savings calculations with real-time analytics",
      "Server-side Google Gemini financial summaries and personalized recommendations",
      "Supabase authentication, PostgreSQL Row-Level Security (RLS), and Zod validation",
      "Cross-platform parity across Next.js web app and React Native Android APK",
    ],
    links: [
      {
        label: "Live Website",
        href: "https://spend-wise-ai-2z5l.vercel.app",
        kind: "live",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/SatwikaBehara99/SpendWiseAI",
        kind: "github",
      },
      {
        label: "Download Android APK",
        href: "https://expo.dev/artifacts/eas/kbHhoWWXYLG5Ka42Ql2_7kuphTfIMOiOKd1bspgNqHk.apk",
        kind: "apk",
      },
    ],
    screenshot: {
      path: "/images/projects/spendwise/web-hero.png",
      alt: "SpendWise AI Personal and Family Finance Intelligence web application",
      caption: "Live Next.js Web Application — Personal & Family Finance Workspace",
    },
  },
  {
    index: "03",
    slug: "buybasket",
    title: "BuyBasket — Full-Stack E-Commerce Platform",
    shortTitle: "BuyBasket",
    category: "Full-Stack E-Commerce · Next.js & Prisma",
    tagline:
      "Complete online shopping and store administration platform featuring product variants, coupons, NextAuth authentication, Prisma transactions, and revenue analytics.",
    description:
      "BuyBasket delivers a production-structured e-commerce experience with dynamic product catalogs, variant-level pricing and stock tracking, persistent cart and wishlist workflows, coupon redemptions, password-reset security, and an administrative dashboard for revenue and inventory oversight.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "NextAuth.js",
      "Tailwind CSS",
    ],
    highlights: [
      "Product catalogs with multi-variant pricing, stock levels, search, and filtering",
      "Shopping cart, wishlist, coupon codes, and transactional order placement via Prisma",
      "NextAuth.js authentication, password-reset workflows, and server-side authorization",
      "Admin dashboard with revenue analytics, customer insights, and inventory monitoring",
      "Optimized server-side data fetching and paginated catalog queries",
    ],
    links: [
      {
        label: "Live Website",
        href: "https://buy-basket-3emmk9nlg-satwika.vercel.app/",
        kind: "live",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/SatwikaBehara99/BuyBasket",
        kind: "github",
      },
    ],
  },
  {
    index: "04",
    slug: "ai-driven-lms",
    title: "AI-Driven Learning Management System",
    shortTitle: "AI-Driven LMS",
    category: "Generative AI · RAG Architecture · Academic Team Project",
    tagline:
      "Multi-role Learning Management System featuring an end-to-end Retrieval-Augmented Generation (RAG) study assistant built with Gemini embeddings and PostgreSQL pgvector.",
    description:
      "Developed collaboratively as a four-member academic final-year project supporting Student, Trainer, Admin, and Super-Admin roles. I engineered the complete RAG chatbot pipeline—from PDF ingestion and semantic vector search to context-grounded LLM responses—alongside student dashboard integration and RBAC authentication workflows.",
    techStack: [
      "Next.js 14",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Supabase",
      "pgvector",
      "Google Gemini",
      "Redis",
      "Docker",
    ],
    highlights: [
      "PDF upload (Multer), text extraction (pdf-parse), and overlapping document chunking",
      "Google Gemini vector embedding generation stored in PostgreSQL pgvector with HNSW indexing",
      "Semantic similarity retrieval and context-grounded answer generation to reduce hallucinations",
      "Student dashboard chatbot integration, JWT authentication, and RBAC authorization",
      "End-to-end RAG pipeline testing across academic course materials",
    ],
    links: [],
    accessBadge: "Academic Team Project | Repository Access Restricted",
    teamNote:
      "4-Member Academic Final-Year Team Project — Repository is private under team ownership; architecture and individual contributions are documented transparently below.",
  },
  {
    index: "05",
    slug: "mental-health-emotion-detector",
    title: "Mental Health Emotion Detector",
    shortTitle: "Emotion Detector",
    category: "NLP & Supervised Machine Learning · Streamlit",
    tagline:
      "Interactive NLP classification application that analyzes emotional tone in user text using TF-IDF feature extraction and supervised machine learning.",
    description:
      "Built to explore practical text emotion classification, this application cleans raw text input, transforms phrases using TF-IDF vectorization, predicts emotional categories using Scikit-Learn models, and visualizes confidence distributions in a clean Streamlit interface.",
    techStack: ["Python", "Streamlit", "NLP", "Scikit-Learn"],
    highlights: [
      "Text normalization, tokenization, and NLP preprocessing pipeline",
      "TF-IDF feature extraction and supervised multi-class emotion classification",
      "Interactive Streamlit web interface with probability/confidence insights",
      "Quantitative model evaluation using precision, recall, and F1-score",
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://mental-health-predictor-7cnaov2v2p9q7qz3upeckx.streamlit.app/",
        kind: "live",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/satwikabehara99/mental-health-predictor",
        kind: "github",
      },
    ],
    screenshot: {
      path: "/images/projects/emotion-detector/streamlit-app.png",
      alt: "Mental Health Emotion Detector Streamlit application interface",
      caption: "Live Streamlit App — NLP Emotion Classification & Confidence Calibration",
    },
    disclaimer:
      "Note: Designed for educational and self-reflection text analysis only; this application does not perform medical or clinical diagnosis.",
  },
];

export const ADDITIONAL_ENGINEERING: AdditionalWorkItem[] = [
  {
    id: "jiff-crm",
    title: "Jiff CRM — Internal Sales & Operations Web Application",
    organization: "Jiff Bike (Internship Engineering Work)",
    roleContext: "Independently evolved from an initial HTML-based prototype",
    summary:
      "Independently architected and expanded the internal CRM web application to streamline sales team lead tracking, deal progression, pricing estimation, and operational reporting.",
    contributions: [
      "Lead management workflows and structured sales pipeline tracking",
      "Interactive Kanban boards for visual stage transitions",
      "ROI calculator, bike pricing modules, and activity audit logs",
      "Operational analytics views and Excel / CSV export functionality",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "REST APIs", "CSV/Excel Export"],
  },
  {
    id: "jiff-bike-platform",
    title: "Jiff Bike Rental Platform — Frontend & API Integration",
    organization: "Jiff Bike (Internship Engineering Work)",
    roleContext: "Core contributor on customer-facing rental web application",
    summary:
      "Contributed production frontend features, API integrations, and defect fixes across the customer-facing bike rental platform during the internship.",
    contributions: [
      "Frontend feature implementation and responsive UI refinements",
      "Backend REST API integration and client-side data handling",
      "Systematic debugging and resolution of UI and API edge-case defects",
      "Collaborative Git and GitHub branch-based delivery workflow",
    ],
    technologies: ["Frontend UI", "JavaScript", "REST APIs", "Git", "GitHub"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Raghu Institute of Technology",
    degree: "B.Tech in Computer Science and Engineering (AI & ML)",
    location: "Visakhapatnam, Andhra Pradesh",
    period: "November 2022 – April 2026",
    scoreLabel: "CGPA",
    scoreValue: "8.88 / 10",
    focus:
      "Artificial Intelligence, Machine Learning, Natural Language Processing, Database Management Systems, and Full-Stack Software Engineering.",
  },
  {
    institution: "Narayana Junior College",
    degree: "Intermediate (MPC)",
    location: "Vizianagaram, Andhra Pradesh",
    period: "2020 – 2022",
    scoreLabel: "Percentage",
    scoreValue: "87%",
    focus: "Mathematics, Physics, and Chemistry foundation.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Career Essentials in Data Analysis",
    issuer: "Microsoft and LinkedIn Learning",
    category: "Data & Analytics",
    description:
      "Verified foundational training covering data analytics workflows, data literacy, and structured decision-making.",
  },
  {
    title: "Introduction to SQL",
    issuer: "edX",
    category: "Databases & Querying",
    description:
      "Relational database querying, filtering, aggregations, and schema comprehension using SQL.",
  },
];
