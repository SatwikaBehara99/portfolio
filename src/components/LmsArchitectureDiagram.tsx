"use client";

import React, { useState } from "react";
import { ArrowRight, Database, FileUp, Lock, SearchCheck, Sparkles, Split } from "lucide-react";

const RAG_STAGES = [
  {
    id: "ingest",
    step: "01",
    title: "PDF Upload & Extraction",
    tools: "Multer · pdf-parse",
    detail:
      "Course PDFs uploaded via Express.js Multer middleware are parsed into clean text streams with pdf-parse before normalization.",
    icon: FileUp,
  },
  {
    id: "chunk",
    step: "02",
    title: "Chunking & Embeddings",
    tools: "Sliding Window · Google Gemini",
    detail:
      "Extracted text is split into semantically coherent overlapping chunks and converted into dense vector embeddings via the Google Gemini embedding model.",
    icon: Split,
  },
  {
    id: "vector",
    step: "03",
    title: "Vector Indexing",
    tools: "PostgreSQL · pgvector · HNSW",
    detail:
      "Embeddings and document metadata are persisted in Supabase PostgreSQL with pgvector HNSW indexing for fast approximate nearest-neighbor lookup.",
    icon: Database,
  },
  {
    id: "retrieve",
    step: "04",
    title: "Semantic Retrieval",
    tools: "Cosine Similarity · Top-K",
    detail:
      "Student queries are embedded at request time and matched against indexed course chunks to fetch the highest-relevance context passages.",
    icon: SearchCheck,
  },
  {
    id: "generate",
    step: "05",
    title: "Grounded Generation",
    tools: "Gemini LLM · Hallucination Control",
    detail:
      "Retrieved context is injected into a constrained prompt so answers remain grounded in actual syllabus material with RBAC & JWT enforcement.",
    icon: Sparkles,
  },
];

export function LmsArchitectureDiagram() {
  const [selectedId, setSelectedId] = useState<string>("ingest");
  const activeStage = RAG_STAGES.find((s) => s.id === selectedId) || RAG_STAGES[0];

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-tech text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
            Interactive RAG Pipeline Architecture
          </p>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            End-to-End Document Ingestion to Context-Grounded Student Q&amp;A
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-tech text-[11px] text-[var(--text-secondary)]">
          <Lock className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
          JWT + 4-Role RBAC · Redis · Docker
        </span>
      </div>

      {/* Pipeline Nodes */}
      <div className="grid gap-2.5 sm:grid-cols-5">
        {RAG_STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const isSelected = stage.id === selectedId;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedId(stage.id)}
              className={`group relative flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                isSelected
                  ? "border-[var(--accent-primary)] bg-[var(--bg-elevated)] shadow-sm"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span className="font-tech text-[10px] font-bold text-[var(--accent-primary)]">
                  {stage.step}
                </span>
                <Icon
                  className={`h-4 w-4 ${
                    isSelected ? "text-[var(--accent-primary)]" : "text-[var(--text-muted)]"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 text-xs font-semibold text-[var(--text-primary)]">
                {stage.title}
              </p>
              <p className="mt-1 font-tech text-[10px] text-[var(--text-muted)]">
                {stage.tools}
              </p>
              {idx < RAG_STAGES.length - 1 && (
                <ArrowRight
                  className="pointer-events-none absolute -right-2.5 top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)] sm:block"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail */}
      <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-tech text-xs font-semibold text-[var(--accent-primary)]">
            STAGE {activeStage.step} · {activeStage.title}
          </span>
          <span className="rounded-md bg-[var(--accent-primary-soft)] px-2 py-0.5 font-tech text-[11px] text-[var(--accent-primary)]">
            {activeStage.tools}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {activeStage.detail}
        </p>
      </div>

      {/* Platform Infrastructure Layer */}
      <div className="mt-3 grid gap-2 text-xs sm:grid-cols-3">
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 px-3 py-2">
          <span className="font-tech text-[10px] uppercase text-[var(--text-muted)]">Frontend &amp; Portals</span>
          <p className="mt-0.5 font-medium text-[var(--text-primary)]">
            Next.js 14 · TypeScript · Student / Trainer / Admin / Super-Admin
          </p>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 px-3 py-2">
          <span className="font-tech text-[10px] uppercase text-[var(--text-muted)]">API &amp; Caching</span>
          <p className="mt-0.5 font-medium text-[var(--text-primary)]">
            Express.js · JWT Auth · RBAC Middleware · Redis
          </p>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 px-3 py-2">
          <span className="font-tech text-[10px] uppercase text-[var(--text-muted)]">Data &amp; Runtime</span>
          <p className="mt-0.5 font-medium text-[var(--text-primary)]">
            Supabase PostgreSQL · pgvector HNSW · Docker
          </p>
        </div>
      </div>
    </div>
  );
}
