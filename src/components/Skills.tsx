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
import { TechTicker } from "./TechTicker";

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
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-section)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Languages, frameworks & AI stack"
          subtitle="Continuous overview of technologies applied across Generative AI pipelines, full-stack web apps, and React Native Android builds."
        />

        {/* Continuous Infinite Horizontal Technology Ticker */}
        <div className="mb-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-4 sm:p-6">
          <TechTicker />
        </div>

        {/* Compact Categorized Reference Grid */}
        <StaggerContainer className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <StaggerItem key={category.id}>
                <motion.article
                  whileHover={prefersReduced ? undefined : { y: -3 }}
                  transition={{ duration: 0.22 }}
                  className="surface-card group rounded-2xl p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
                    <h3 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                      {category.title}
                    </h3>
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                      >
                        {skill}
                      </li>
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
