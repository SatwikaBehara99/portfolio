"use client";

import React from "react";

interface TickerRow {
  id: string;
  label: string;
  direction: "left" | "right";
  duration: string;
  items: string[];
}

const TICKER_ROWS: TickerRow[] = [
  {
    id: "ai-genai",
    label: "Generative AI & Machine Learning",
    direction: "left",
    duration: "38s",
    items: [
      "Generative AI",
      "Google Gemini API",
      "LLMs",
      "RAG",
      "pgvector",
      "HNSW",
      "Vector Embeddings",
      "Semantic Search",
      "Context-Grounded Generation",
      "Hallucination Mitigation",
      "Prompt Engineering",
      "Scikit-Learn",
      "NLP",
    ],
  },
  {
    id: "languages-web-mobile",
    label: "Languages, Frontend & Mobile",
    direction: "right",
    duration: "34s",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "SQL",
      "React.js",
      "Next.js",
      "React Native",
      "Expo",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "backend-data",
    label: "Backend, Databases & Tooling",
    direction: "left",
    duration: "40s",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "PostgreSQL",
      "Supabase",
      "Prisma ORM",
      "MySQL",
      "Redis",
      "Docker",
      "REST APIs",
      "JWT Authentication",
      "RBAC",
      "NextAuth.js",
      "Git",
      "GitHub",
      "Vercel",
      "Multer",
      "pdf-parse",
    ],
  },
];

function TickerChip({ name, highlight = false }: { name: string; highlight?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors sm:px-5 sm:text-[0.94rem] ${
        highlight
          ? "border-slate-700/90 bg-[#151e31] text-slate-100 hover:border-blue-400 hover:bg-blue-500/15 hover:text-white"
          : "border-slate-700/75 bg-[#121929] text-slate-100 hover:border-blue-400 hover:bg-blue-500/15 hover:text-white"
      }`}
    >
      <span className="h-2 w-2 rounded-full bg-blue-400" aria-hidden="true" />
      <span>{name}</span>
    </span>
  );
}

export function TechTicker() {
  return (
    <div id="tech-ticker" aria-label="Continuous Technology Stack Ticker" className="space-y-5">
      {TICKER_ROWS.map((row, rowIdx) => {
        const trackClass = row.direction === "left" ? "ticker-track-left" : "ticker-track-right";
        return (
          <div key={row.id} className="space-y-2">
            <div className="flex items-center gap-3 px-1">
              <span className="font-tech text-xs font-bold uppercase tracking-[0.14em] text-blue-400">
                {row.label}
              </span>
              <span className="h-px flex-1 bg-[var(--border-subtle)]" aria-hidden="true" />
            </div>

            <div className="ticker-viewport py-1">
              <div
                className={`${trackClass} gap-3.5`}
                style={{ "--ticker-duration": row.duration } as React.CSSProperties}
              >
                <div className="flex shrink-0 items-center gap-3.5">
                  {row.items.map((tech) => (
                    <TickerChip key={`${row.id}-a-${tech}`} name={tech} highlight={rowIdx === 0} />
                  ))}
                </div>
                <div className="ticker-duplicate flex shrink-0 items-center gap-3.5" aria-hidden="true">
                  {row.items.map((tech) => (
                    <TickerChip key={`${row.id}-b-${tech}`} name={tech} highlight={rowIdx === 0} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
