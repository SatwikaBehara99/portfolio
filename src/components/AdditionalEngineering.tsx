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
      className="scroll-mt-24 border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Supporting Technical Work"
          title="Additional Engineering Contributions"
          subtitle="Independent internal tool builds and supplementary product contributions beyond primary project deliverables."
        />

        <StaggerContainer className="grid gap-6 lg:grid-cols-2">
          {ADDITIONAL_ENGINEERING.map((item) => (
            <StaggerItem key={item.id} className="flex">
              <motion.article
                whileHover={prefersReduced ? undefined : { y: -4 }}
                transition={{ duration: 0.22 }}
                className="surface-card flex w-full flex-col rounded-3xl p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-[#151e31] px-3.5 py-1 font-tech text-xs font-semibold text-blue-300">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.organization}
                  </span>
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    Supporting Work
                  </span>
                </div>

                <h3 className="type-card mt-4 font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-indigo-300">
                  {item.roleContext}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {item.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {item.contributions.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200 sm:text-[0.96rem]"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-700/80 bg-[#0d1422] px-3 py-1.5 font-tech text-xs font-medium text-slate-100 sm:text-sm"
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
