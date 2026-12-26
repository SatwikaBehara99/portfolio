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
    label: "Generative AI & ML",
    direction: "left",
    duration: "36s",
    items: [
      "Generative AI",
      "Google Gemini API",
      "LLMs",
      "RAG",
      "Prompt Engineering",
      "pgvector",
      "HNSW",
      "Vector Embeddings",
      "Semantic Search",
      "Context-Grounded Generation",
      "Hallucination Mitigation",
      "Scikit-Learn",
      "NLP",
    ],
  },
  {
    id: "languages-web-mobile",
    label: "Languages, Web & Mobile",
    direction: "right",
    duration: "32s",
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
    label: "Backend, Data & Infrastructure",
    direction: "left",
    duration: "38s",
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

function TickerChip({ name, muted = false }: { name: string; muted?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm ${
        muted
          ? "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/50 hover:text-[var(--text-primary)]"
          : "border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-soft)]"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
      <span>{name}</span>
    </span>
  );
}

export function TechTicker() {
  return (
    <div id="tech-ticker" aria-label="Continuous Technology Stack Ticker" className="space-y-4">
      {TICKER_ROWS.map((row, rowIdx) => {
        const trackClass = row.direction === "left" ? "ticker-track-left" : "ticker-track-right";
        return (
          <div key={row.id} className="space-y-1.5">
            <div className="flex items-center gap-2 px-1">
              <span className="font-tech text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                {row.label}
              </span>
              <span className="h-px flex-1 bg-[var(--border-subtle)]" aria-hidden="true" />
            </div>

            <div className="ticker-viewport py-1">
              <div
                className={`${trackClass} gap-3`}
                style={{ "--ticker-duration": row.duration } as React.CSSProperties}
              >
                <div className="flex shrink-0 items-center gap-3">
                  {row.items.map((tech) => (
                    <TickerChip key={`${row.id}-a-${tech}`} name={tech} muted={rowIdx === 1} />
                  ))}
                </div>
                <div className="ticker-duplicate flex shrink-0 items-center gap-3" aria-hidden="true">
                  {row.items.map((tech) => (
                    <TickerChip key={`${row.id}-b-${tech}`} name={tech} muted={rowIdx === 1} />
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
