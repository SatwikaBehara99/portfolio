"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Database, Layers, Smartphone } from "lucide-react";
import { PROFILE, RESUME_PATH } from "@/data/portfolio";
import { scrollToHashTarget } from "@/lib/navigation";
import { Reveal, SectionHeader, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const PILLAR_ICONS = [Cpu, Layers, Smartphone, Database];

export function About() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="scroll-mt-4 border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering intelligent AI systems and complete full-stack products"
          subtitle="Combining Generative AI, Retrieval-Augmented Generation, full-stack web architecture, and cross-platform Android engineering."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal direction="right" className="min-w-0 space-y-5 lg:col-span-6">
            <p className="type-body-lead font-semibold text-[var(--text-primary)]">
              {PROFILE.aboutLead}
            </p>

            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="type-body text-[var(--text-secondary)]"
              >
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <motion.a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-blue-300"
              >
                View Resume
              </motion.a>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHashTarget("#projects");
                }}
                className="link-underline inline-flex items-center gap-2 px-1 py-2 text-sm font-semibold text-blue-400 sm:text-base"
              >
                Explore Featured Projects →
              </a>
            </div>
          </Reveal>

          <StaggerContainer className="grid min-w-0 gap-5 sm:grid-cols-2 lg:col-span-6">
            {PROFILE.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <StaggerItem key={pillar.title}>
                  <motion.div
                    whileHover={prefersReduced ? undefined : { y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="surface-card group flex h-full flex-col rounded-2xl p-6"
                  >
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-blue-400 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="type-card font-bold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[0.98rem] leading-relaxed text-[var(--text-secondary)] sm:text-[1.04rem]">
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
