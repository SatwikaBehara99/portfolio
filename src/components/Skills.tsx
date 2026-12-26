"use client";

import React from "react";
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Sparkles,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeader, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  genai: Sparkles,
  aiml: BrainCircuit,
  frontend: Layout,
  backend: Server,
  databases: Database,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Capabilities across"
          accent="AI & Full-Stack"
          subtitle="Focused tools and engineering disciplines applied across production web platforms, mobile clients, and RAG/NLP pipelines."
        />

        <StaggerContainer className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <StaggerItem key={category.id}>
                <article className="surface-card flex h-full flex-col rounded-2xl p-6">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        {category.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--accent-primary)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-tech text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
