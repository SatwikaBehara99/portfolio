# Behara Satwika — Developer Portfolio

Personal portfolio for **Behara Satwika** (`Generative AI & LLM Developer | Full-Stack Developer`), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, and **Resend**.

---

## Key Features

- **Unified Dark Design System** with cohesive charcoal/navy surfaces, restrained cobalt-blue accents, and Framer Motion choreography (`prefers-reduced-motion` aware).
- **Continuous Technology Ticker & Categorized Skills** featuring three infinite horizontal marquee rows alongside a compact categorized stack.
- **Interactive Android Product Showcases** for QuickPick (Customer App + Merchant App) and SpendWise AI (Android Companion) with clickable screen galleries and APK download buttons.
- **Exact Featured Project Order (01 → 05)**:
  1. **QuickPick** — Integrated Local Commerce & Pre-Order Ecosystem (Customer Web, Merchant Portal, Admin Console, Customer & Merchant Android APKs, shared NestJS + PostgreSQL backend).
  2. **SpendWise AI** — AI-Powered Personal Finance Platform (Next.js Web + React Native Android APK + Supabase RLS + Google Gemini insights).
  3. **BuyBasket** — Full-Stack E-Commerce Platform (Next.js, Prisma ORM, NextAuth.js, variant pricing, coupons, admin analytics).
  4. **AI-Driven Learning Management System** — Collaborative Academic Team Project (`Repository Access Restricted`) with an interactive **RAG Pipeline Architecture Diagram** (`Multer` → `pdf-parse` → `Chunking` → `Gemini Embeddings` → `pgvector HNSW` → `Context-Grounded Generation`).
  5. **Mental Health Emotion Detector** — NLP & Supervised ML Streamlit application with non-diagnosis notice.
- **Additional Engineering Work** section highlighting internal engineering contributions at **Jiff Bike** (`Jiff CRM` and `Jiff Bike Rental Platform`).
- **Replaceable Resume PDF System** at `public/resume/Behara-Satwika-Resume.pdf` with `no-cache, no-store, must-revalidate` HTTP headers.
- **Server-Side Contact Form (`POST /api/contact`)** powered by Zod validation, honeypot + rate-limit spam protection, and Resend email delivery.
- **SEO & Accessibility**: Metadata API, dynamic Open Graph image (`src/app/opengraph-image.tsx`), SVG icon (`src/app/icon.svg`), `sitemap.xml`, `robots.txt`, keyboard navigation, and `prefers-reduced-motion` support.

---

## Replaceable Resume Workflow (Zero Code Changes)

All View/Download Resume buttons across the Navigation bar, Hero section, About section, Contact section, and Footer point to:

```text
/resume/Behara-Satwika-Resume.pdf
```

To update your resume at any time:
1. Export your new resume as a PDF.
2. Replace `public/resume/Behara-Satwika-Resume.pdf` using the **exact same filename**.
3. Commit and deploy (or restart local server). Both `next.config.ts` and `vercel.json` configure `Cache-Control: no-cache, no-store, max-age=0, must-revalidate` on `/resume/*` so visitors never receive an outdated cached PDF.

---

## Contact Form Setup (Resend)

The contact endpoint (`src/app/api/contact/route.ts`) sends emails server-side to `satwikabehara99@gmail.com` via **Resend**.

1. Create a free account at [resend.com](https://resend.com) and generate an API key.
2. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
3. Fill in your credentials in `.env.local`:
   ```env
   RESEND_API_KEY=re_xxxxxxxxxxxxx
   CONTACT_FROM_EMAIL="Portfolio Contact <onboarding@resend.dev>"
   CONTACT_TO_EMAIL=satwikabehara99@gmail.com
   NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
   ```
4. For production custom-domain sending, verify your domain in the Resend dashboard and update `CONTACT_FROM_EMAIL` (e.g., `Portfolio <hello@yourdomain.com>`).
5. In Vercel Project Settings → **Environment Variables**, add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, and `NEXT_PUBLIC_SITE_URL`.

> If `RESEND_API_KEY` is not set, `POST /api/contact` returns HTTP `503` with a clear configuration message rather than faking delivery.

---

## Local Development & Verification

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run ESLint & TypeScript checks
npm run lint
npx tsc --noEmit

# Build & run production server
npm run build
npm run start
```

---

## Deployment (Vercel)

1. Push the `main` branch to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework preset is auto-detected as **Next.js**.
4. Configure the environment variables from `.env.example`.
5. Deploy — `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/resume/Behara-Satwika-Resume.pdf`, and `/api/contact` are all handled natively.
