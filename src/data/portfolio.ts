export interface SkillCategory {
  id: string;
  title: string;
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
    "Computer Science Engineering (AI & ML) graduate building Generative AI applications, Retrieval-Augmented Generation pipelines, full-stack web platforms, and cross-platform Android applications.",
  aboutParagraphs: [
    "I am a Computer Science Engineering graduate specializing in Artificial Intelligence and Machine Learning at Raghu Institute of Technology, Visakhapatnam (CGPA 8.88/10). I enjoy taking ideas from database schema design and API architecture all the way to responsive web and Android interfaces.",
    "Across production web platforms, cross-platform mobile apps, and internal CRM tools, I work with Next.js, TypeScript, React Native, NestJS, Express.js, PostgreSQL, Prisma ORM, and Supabase—combining reliable backend engineering with practical AI workflows powered by Google Gemini and pgvector.",
  ],
  pillars: [
    {
      title: "Generative AI & RAG",
      description:
        "PDF ingestion, chunking, Google Gemini embeddings, pgvector HNSW indexing, and context-grounded generation.",
    },
    {
      title: "Full-Stack Web",
      description:
        "Type-safe Next.js, React, NestJS, and Express.js applications with PostgreSQL, Prisma ORM, JWT, and RBAC.",
    },
    {
      title: "Cross-Platform Mobile",
      description:
        "React Native and Expo Android applications sharing live databases and REST APIs with web portals.",
    },
    {
      title: "Data & Security",
      description:
        "Supabase Row-Level Security, server-side secret isolation, transactional writes, and Zod validation.",
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    skills: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    id: "genai",
    title: "Generative AI & LLM",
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
    title: "Backend & Auth",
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
    title: "Databases & Tools",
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
    location: "Product & CRM Engineering",
    summary:
      "Developed and maintained features across a customer-facing bike rental platform and an internal CRM system.",
    highlights: [
      "Built CRM modules for lead management and structured sales pipeline tracking.",
      "Developed interactive Kanban boards and operational analytics dashboards.",
      "Implemented Excel and CSV data export workflows for sales and operations reporting.",
      "Integrated frontend UI components with backend REST APIs and resolved UI and data-handling defects.",
      "Worked with Git, GitHub, feature branches, and systematic debugging.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "REST APIs", "Git", "GitHub"],
  },
  {
    id: "skilldzire",
    company: "SkillDzire",
    role: "Machine Learning Intern",
    period: "May 2025 – June 2025",
    location: "NLP & Classification",
    summary:
      "Built a supervised Natural Language Processing pipeline for multi-class emotion classification.",
    highlights: [
      "Implemented NLP preprocessing including tokenization and stop-word removal.",
      "Built TF-IDF vectorization pipelines for text feature extraction.",
      "Trained supervised emotion classification models across six emotion categories.",
      "Evaluated models using precision, recall, and F1-score, achieving 85%+ validation accuracy on 10,000+ labeled text samples.",
    ],
    stack: ["Python", "Scikit-Learn", "NLP", "TF-IDF", "Model Evaluation"],
  },
];

/**
 * MANDATORY PROJECT ORDER:
 * 01: QuickPick
 * 02: SpendWise AI
 * 03: BuyBasket
 * 04: AI-Driven Learning Management System
 * 05: Mental Health Emotion Detector
 */
export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    index: "01",
    slug: "quickpick",
    title: "QuickPick — Local Commerce & Pre-Order Platform",
    shortTitle: "QuickPick",
    category: "Flagship Multi-App Ecosystem",
    tagline:
      "Connecting neighborhood shops with local buyers across Customer Web, Merchant Dashboard, Admin Portal, Customer Android App, and Merchant Android App over one shared NestJS + PostgreSQL backend.",
    description:
      "QuickPick enables local brick-and-mortar shops to accept digital pre-orders for in-store pickup without delivery commissions. Customers discover nearby shops, browse live stock, and place pickup orders, while merchants manage catalogs, fulfillment queues, and pickup verification from either web or Android.",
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
      "Merchant inventory, order management, and pickup verification workflows",
      "Role-based access across Customer, Merchant, and Admin portals",
      "Centralized NestJS + PostgreSQL + Prisma API powering web and both Android APKs",
    ],
    links: [
      { label: "Customer Website", href: "https://quickpick-platform.vercel.app", kind: "live" },
      { label: "Merchant Website", href: "https://quickpick-platform.vercel.app/merchant", kind: "merchant" },
      { label: "Admin Portal", href: "https://quickpick-platform.vercel.app/admin", kind: "admin" },
      { label: "GitHub Repository", href: "https://github.com/SatwikaBehara99/quickpick-platform", kind: "github" },
      { label: "Customer Android APK", href: "https://expo.dev/artifacts/eas/g3SuCZdwWTvMgDo1n_CAX-INrxWDvrK22C5Eb8_PzAk.apk", kind: "apk-customer" },
      { label: "Merchant Android APK", href: "https://expo.dev/artifacts/eas/FrWHKcxEsrb9Z-jAwwQ8T2eHO8Me9cPN0YmzuTYUaNI.apk", kind: "apk-merchant" },
    ],
    surfaces: [
      {
        id: "customer-web",
        label: "Customer Web",
        title: "Customer Shop Discovery & Pre-Order Storefront",
        description:
          "Buyers search nearby stores naturally, inspect real-time inventory, and place pre-orders for express store pickup.",
        imagePath: "/images/projects/quickpick/customer-web.png",
        imageAlt: "QuickPick Customer Web interface showing shop discovery and nearby stores",
        highlights: [
          "City-aware shop discovery & natural-language item search",
          "Live catalog availability and pre-order cart checkout",
          "6-digit pickup verification code for store collection",
        ],
        link: { label: "Open Customer Website", href: "https://quickpick-platform.vercel.app", kind: "live" },
      },
      {
        id: "merchant-web",
        label: "Merchant Portal",
        title: "Merchant Order Management & Store Operations",
        description:
          "Store owners manage incoming pre-orders, catalog items, stock counts, and pickup fulfillment from a dedicated portal.",
        imagePath: "/images/projects/quickpick/merchant-web.png",
        imageAlt: "QuickPick Merchant Portal interface",
        highlights: [
          "Incoming pre-order queue and status progression",
          "Store catalog, custom categories, and stock management",
          "Counter pickup OTP verification",
        ],
        link: { label: "Open Merchant Portal", href: "https://quickpick-platform.vercel.app/merchant", kind: "merchant" },
      },
      {
        id: "admin-portal",
        label: "Admin Portal",
        title: "Platform Governance & Shop Approvals",
        description:
          "Restricted administrative console for merchant onboarding review, product moderation, and platform oversight.",
        imagePath: "/images/projects/quickpick/admin-portal.png",
        imageAlt: "QuickPick Admin Governance Console",
        highlights: [
          "Role-gated admin sign-in (public registration disabled)",
          "Merchant onboarding approval workflow",
          "Catalog moderation and operational governance",
        ],
        link: { label: "Open Admin Portal", href: "https://quickpick-platform.vercel.app/admin", kind: "admin" },
      },
      {
        id: "mobile-ecosystem",
        label: "Customer & Merchant Android",
        title: "Two Dedicated React Native / Expo Android Applications",
        description:
          "Separate Customer and Merchant Android apps synced in real time with the web portals via the shared NestJS API.",
        highlights: [
          "Customer APK (com.quickpick.customer): browse local shops, pre-order, track pickup codes",
          "Merchant APK (com.quickpick.merchant): manage store availability, fulfill incoming orders, verify pickups",
          "Unified PostgreSQL + Prisma data model across all 5 clients",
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
      "SpendWise AI tracks income, expenses, monthly spending caps, and category budgets with clear calculation of available budget and reserved savings. Server-side Google Gemini APIs generate spending insights and personalized recommendations while keeping API keys off client devices.",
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
      "Income & expense tracking with monthly and category-based budgets",
      "Available-budget calculations, savings tracking, and financial analytics",
      "Server-side Google Gemini financial summaries and personalized recommendations",
      "Supabase authentication, PostgreSQL Row-Level Security, and Zod validation",
    ],
    links: [
      { label: "Live Website", href: "https://spend-wise-ai-2z5l.vercel.app", kind: "live" },
      { label: "GitHub Repository", href: "https://github.com/SatwikaBehara99/SpendWiseAI", kind: "github" },
      { label: "Download Android APK", href: "https://expo.dev/artifacts/eas/kbHhoWWXYLG5Ka42Ql2_7kuphTfIMOiOKd1bspgNqHk.apk", kind: "apk" },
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
      "Full-stack e-commerce platform with product discovery, variant-level inventory, cart, wishlist, coupons, NextAuth authentication, and an admin management dashboard.",
    description:
      "BuyBasket delivers end-to-end online shopping and catalog management. Shoppers browse 250+ products with search, category filters, and multi-variant pricing, while server-side NextAuth sessions, Prisma transactions, and an admin console handle orders, inventory, and revenue analytics.",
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
      "Product catalog with variant-level pricing, inventory tracking, search, and filtering",
      "Shopping cart, wishlist, coupon discounts, and transactional Prisma order placement",
      "Secure NextAuth.js authentication, password-reset flows, and server-side authorization",
      "Admin dashboard for product/variant management, revenue analytics, and inventory monitoring",
    ],
    links: [
      { label: "Live Website", href: "https://buy-basket-3emmk9nlg-satwika.vercel.app/", kind: "live" },
      { label: "GitHub Repository", href: "https://github.com/SatwikaBehara99/BuyBasket", kind: "github" },
    ],
    surfaces: [
      {
        id: "homepage",
        label: "Storefront",
        title: "BuyBasket Storefront Homepage",
        description: "Clean e-commerce storefront with search bar, category navigation, and account access.",
        imagePath: "/images/projects/buybasket/01-homepage.png",
        imageAlt: "BuyBasket storefront homepage",
        highlights: ["Hero storefront & quick product search", "Category and deal navigation"],
      },
      {
        id: "catalog",
        label: "Product Listing",
        title: "Catalog Filtering & Search",
        description: "Paginated catalog browsing across categories, subcategories, and sorting options.",
        imagePath: "/images/projects/buybasket/02-catalog.png",
        imageAlt: "BuyBasket product listing catalog",
        highlights: ["250+ products with category & subcategory filters", "Wishlist quick-actions & discount badges"],
      },
      {
        id: "product-detail",
        label: "Product Variants",
        title: "Variant-Level Pricing & Stock",
        description: "Product detail views supporting multiple variants with independent stock and pricing.",
        imagePath: "/images/projects/buybasket/03-product-detail.png",
        imageAlt: "BuyBasket product detail page with variants",
        highlights: ["Interactive variant selector (Black, White, Blue)", "Live in-stock status and tax-inclusive pricing"],
      },
      {
        id: "cart",
        label: "Cart & Savings",
        title: "Shopping Cart & Price Breakdown",
        description: "Persistent cart management with quantity adjustments, discounts, and order summary.",
        imagePath: "/images/projects/buybasket/04-cart.png",
        imageAlt: "BuyBasket shopping cart and price summary",
        highlights: ["Quantity controls & save-for-later", "Automatic subtotal, discount, and delivery calculation"],
      },
      {
        id: "admin",
        label: "Admin Dashboard",
        title: "Admin Product & Variant Management",
        description: "Administrative interface for creating, editing, and monitoring products and variant stock.",
        imagePath: "/images/projects/buybasket/05-admin-products.png",
        imageAlt: "BuyBasket admin manage products dashboard",
        highlights: ["Category hierarchy & variant stock tracking", "Edit, delete, and add product workflows"],
      },
    ],
  },
  {
    index: "04",
    slug: "ai-driven-lms",
    title: "AI-Driven Learning Management System",
    shortTitle: "AI-Driven LMS",
    category: "Generative AI · RAG Pipeline",
    tagline:
      "Multi-role Learning Management System supporting student, trainer, admin, and super-admin workflows with a Retrieval-Augmented Generation (RAG) study assistant.",
    description:
      "Developed collaboratively as a four-member academic final-year project. Within the team, I designed and built the RAG chatbot pipeline, student dashboard chatbot integration, and JWT/RBAC authentication workflows so students receive answers grounded in uploaded course PDFs.",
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
      "PDF upload via Multer, text extraction via pdf-parse, and document chunking",
      "Google Gemini embeddings stored in PostgreSQL pgvector with HNSW indexing",
      "Semantic similarity retrieval and context-grounded answer generation",
      "Student dashboard chatbot integration, JWT authentication, RBAC workflows, and RAG testing",
    ],
    links: [],
    accessBadge: "Academic Team Project | Repository Access Restricted",
    teamNote:
      "Four-member academic final-year team project. The repository is private under team ownership, so source links and live deployment claims are intentionally omitted.",
  },
  {
    index: "05",
    slug: "mental-health-emotion-detector",
    title: "Mental Health Emotion Detector",
    shortTitle: "Emotion Detector",
    category: "NLP & Machine Learning · Streamlit",
    tagline:
      "NLP and Machine Learning web application that classifies emotional states from user text input with calibrated confidence insights.",
    description:
      "Processes user-entered text through a clean NLP preprocessing pipeline, transforms text with TF-IDF vectorization, predicts emotional states using Scikit-Learn supervised models, and displays probability insights inside an interactive Streamlit interface.",
    techStack: ["Python", "Streamlit", "NLP", "Scikit-Learn"],
    highlights: [
      "Text normalization, tokenization, and NLP preprocessing",
      "TF-IDF feature extraction and supervised emotion classification",
      "Model evaluation with precision, recall, and F1-score metrics",
      "Interactive Streamlit web interface",
    ],
    links: [
      { label: "Live Demo", href: "https://mental-health-predictor-7cnaov2v2p9q7qz3upeckx.streamlit.app/", kind: "live" },
      { label: "GitHub Repository", href: "https://github.com/satwikabehara99/mental-health-predictor", kind: "github" },
    ],
    screenshot: {
      path: "/images/projects/emotion-detector/streamlit-app.png",
      alt: "Mental Health Emotion Detector Streamlit application interface",
      caption: "Live Streamlit App — NLP Emotion Classification & Confidence Calibration",
    },
    disclaimer:
      "For educational and self-reflection text analysis only; this application does not perform medical diagnosis.",
  },
];

export const ADDITIONAL_ENGINEERING: AdditionalWorkItem[] = [
  {
    id: "jiff-crm",
    title: "Jiff CRM — Internal Sales & Operations Web Application",
    organization: "Jiff Bike (Internship Work)",
    roleContext: "Independently developed from an initial HTML-based implementation",
    summary:
      "Expanded an initial HTML prototype into a multi-module internal CRM supporting lead tracking, deal stages, pricing estimation, and reporting.",
    contributions: [
      "Lead management workflows and sales pipeline tracking",
      "Interactive Kanban boards for stage updates",
      "ROI calculator, bike pricing, and activity log modules",
      "Operational analytics and Excel/CSV export workflows",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "REST APIs", "Excel/CSV Export"],
  },
  {
    id: "jiff-bike-platform",
    title: "Jiff Bike Rental Platform — Frontend & API Integration",
    organization: "Jiff Bike (Internship Work)",
    roleContext: "Contributor to customer-facing rental web application",
    summary:
      "Contributed frontend features, REST API integrations, and defect resolution across the bike rental web application.",
    contributions: [
      "Frontend UI feature development and layout refinements",
      "Backend REST API integration and client data handling",
      "Systematic debugging of UI and data-handling defects",
      "Collaborative Git and GitHub branch workflows",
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
    focus: "Artificial Intelligence, Machine Learning, Natural Language Processing, Databases, and Software Engineering.",
  },
  {
    institution: "Narayana Junior College",
    degree: "Intermediate (MPC)",
    location: "Vizianagaram, Andhra Pradesh",
    period: "2020 – 2022",
    scoreLabel: "Percentage",
    scoreValue: "87%",
    focus: "Mathematics, Physics, and Chemistry.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Career Essentials in Data Analysis",
    issuer: "Microsoft and LinkedIn Learning",
    category: "Data Analysis",
  },
  {
    title: "Python",
    issuer: "Infosys Springboard",
    category: "Programming",
  },
  {
    title: "Machine Learning",
    issuer: "edX",
    category: "AI & ML",
  },
  {
    title: "Introduction to SQL",
    issuer: "edX",
    category: "Databases",
  },
];
