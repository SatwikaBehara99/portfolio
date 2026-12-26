"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Database, Layers, Smartphone } from "lucide-react";
import { PROFILE, RESUME_PATH } from "@/data/portfolio";
import { Reveal, SectionHeader, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const PILLAR_ICONS = [Cpu, Layers, Smartphone, Database];

export function About() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="border-b border-[var(--border-subtle)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Building practical AI & full-stack software"
          subtitle="Combining Generative AI, Retrieval-Augmented Generation, full-stack web engineering, and cross-platform mobile development."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <Reveal direction="right" className="min-w-0 space-y-4 lg:col-span-6">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[var(--text-secondary)]"
              >
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <motion.a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                View Resume
              </motion.a>
              <a
                href="#projects"
                className="link-underline inline-flex items-center gap-2 px-2 py-2 text-sm font-semibold text-[var(--accent-primary)]"
              >
                Explore Featured Projects →
              </a>
            </div>
          </Reveal>

          <StaggerContainer className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-6">
            {PROFILE.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <StaggerItem key={pillar.title}>
                  <motion.div
                    whileHover={prefersReduced ? undefined : { y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="surface-card group rounded-2xl p-5"
                  >
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
