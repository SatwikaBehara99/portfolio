"use client";

import React from "react";
import { Cpu, Database, Layers, Smartphone } from "lucide-react";
import { PROFILE, RESUME_PATH } from "@/data/portfolio";
import { Reveal, SectionHeader, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const PILLAR_ICONS = [Cpu, Layers, Smartphone, Database];

export function About() {
  return (
    <section id="about" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering AI systems that ship as"
          accent="complete products"
          subtitle="Combining Generative AI, Retrieval-Augmented Generation, full-stack web architecture, and cross-platform mobile development."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="space-y-5 lg:col-span-6">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.03rem]"
              >
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                View Full Resume
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary-soft)]"
              >
                Explore 5 Featured Systems →
              </a>
            </div>
          </Reveal>

          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {PROFILE.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <StaggerItem key={pillar.title}>
                  <div className="surface-card flex h-full flex-col rounded-2xl p-5">
                    <div className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
