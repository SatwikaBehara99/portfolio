"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Building2, CheckCircle2 } from "lucide-react";
import { ADDITIONAL_ENGINEERING } from "@/data/portfolio";
import { SectionHeader, StaggerContainer, StaggerItem } from "./MotionPrimitives";

export function AdditionalEngineering() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="additional-work"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Internship Contributions"
          title="Additional Engineering Work"
          subtitle="Internal operations tooling and web platform features developed during my Jiff Bike internship."
        />

        <StaggerContainer className="grid gap-6 lg:grid-cols-2">
          {ADDITIONAL_ENGINEERING.map((item) => (
            <StaggerItem key={item.id}>
              <motion.article
                whileHover={prefersReduced ? undefined : { y: -4 }}
                transition={{ duration: 0.22 }}
                className="surface-card flex h-full flex-col rounded-2xl p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-tech text-xs font-medium text-[var(--accent-primary)]">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.organization}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    Internal Company Work
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--accent-secondary)]">
                  {item.roleContext}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.contributions.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-tech text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
