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
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-section)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Languages, frameworks & AI stack"
          subtitle="Core technologies applied across Generative AI pipelines, full-stack web platforms, and React Native Android builds."
          prominent
        />

        {/* Continuous Infinite Horizontal Technology Ticker */}
        <div className="mb-12 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 shadow-md sm:p-7">
          <TechTicker />
        </div>

        {/* Categorized Skills Grid */}
        <StaggerContainer className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <StaggerItem key={category.id}>
                <motion.article
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="surface-card group rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5">
                    <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                      {category.title}
                    </h3>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-blue-400 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-slate-700/80 bg-[#0d1422] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400 hover:text-white sm:text-[0.82rem]"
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
