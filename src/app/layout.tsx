import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://behara-satwika.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Behara Satwika | Generative AI & Full-Stack Developer",
  description:
    "Portfolio of Behara Satwika — Generative AI & LLM Developer and Full-Stack Engineer building RAG pipelines, Google Gemini workflows, Next.js web platforms, and React Native Android applications.",
  keywords: [
    "Behara Satwika",
    "Generative AI Developer",
    "LLM Developer",
    "Full-Stack Developer",
    "RAG Engineer",
    "Next.js",
    "TypeScript",
    "React Native",
    "Google Gemini",
    "pgvector",
  ],
  authors: [{ name: "Behara Satwika", url: SITE_URL }],
  creator: "Behara Satwika",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Behara Satwika | Generative AI & Full-Stack Developer",
    description:
      "Generative AI, LLM/RAG engineering, Next.js full-stack systems, and cross-platform Android applications by Behara Satwika.",
    siteName: "Behara Satwika Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Behara Satwika | Generative AI & Full-Stack Developer",
    description:
      "Generative AI, LLM/RAG engineering, Next.js full-stack systems, and cross-platform Android applications by Behara Satwika.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
