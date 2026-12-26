"use client";

import React from "react";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function Experience() {
  return (
    <section id="experience" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Industry"
          accent="Engineering Timeline"
          subtitle="Hands-on delivery across customer-facing web platforms, internal CRM systems, and supervised NLP pipelines."
        />

        <div className="relative space-y-8 pl-6 sm:pl-10">
          {/* Vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-[var(--border-strong)] sm:left-4"
          />

          {EXPERIENCES.map((exp, index) => (
            <Reveal key={exp.id} delay={index * 0.08} className="relative">
              {/* Timeline node */}
              <div
                aria-hidden="true"
                className="absolute -left-[1.35rem] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-primary)] sm:-left-[2.05rem]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
              </div>

              <article className="surface-card rounded-3xl p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-start">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{exp.company}</span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                      {exp.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-1.5 font-tech text-xs font-medium text-[var(--text-primary)]">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                      {exp.period}
                    </span>
                    <span className="font-tech text-xs text-[var(--text-muted)]">
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-tech text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
