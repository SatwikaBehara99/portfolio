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
      className="scroll-mt-4 border-b border-[var(--border-subtle)] bg-[var(--bg-section)] py-16 sm:py-20"
    >
      <div className="site-container">
        <SectionHeader
          eyebrow="Core Capabilities"
          title="Technical Skills"
          subtitle="Languages, frameworks & AI stack applied across Generative AI pipelines, full-stack web platforms, and React Native Android builds."
        />

        {/* Continuous Infinite Horizontal Technology Ticker */}
        <div className="mb-12 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3.5 shadow-md sm:p-7">
          <TechTicker />
        </div>

        {/* Balanced Responsive Categorized Skills Grid (3x2 desktop, 2x3 tablet/laptop, 1x6 compact mobile) */}
        <StaggerContainer className="grid gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-3 xl:gap-6">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <StaggerItem key={category.id} className="flex">
                <motion.article
                  whileHover={prefersReduced ? undefined : { y: -3 }}
                  transition={{ duration: 0.22 }}
                  className="surface-card group flex w-full flex-col rounded-2xl p-4 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-3.5 sm:pb-4">
                    <div>
                      <h3 className="type-card font-bold text-[var(--text-primary)]">
                        {category.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)] sm:text-base">
                        {category.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <ul className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-[#1E293B] bg-[#161E31] px-2.5 py-1 text-[13px] font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8] hover:text-white sm:px-3.5 sm:py-1.5 sm:text-sm"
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
