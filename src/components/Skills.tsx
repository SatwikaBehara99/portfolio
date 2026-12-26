"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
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
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="skills"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Languages, frameworks & AI stack"
          subtitle="Core technologies used across production web platforms, mobile clients, and RAG/NLP pipelines."
        />

        <StaggerContainer className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <StaggerItem key={category.id}>
                <motion.article
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="surface-card group rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <ul className="mt-3.5 flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <motion.li
                        key={skill}
                        whileHover={prefersReduced ? undefined : { y: -2 }}
                        transition={{ duration: 0.15 }}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                      >
                        {skill}
                      </motion.li>
                    ))}
                  </ul>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
