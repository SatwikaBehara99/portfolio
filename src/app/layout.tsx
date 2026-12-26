import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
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

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('satwika-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored === 'light' || stored === 'dark' ? stored : (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
