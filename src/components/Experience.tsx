"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { EASE_CURVE, Reveal, SectionHeader } from "./MotionPrimitives";

export function Experience() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="experience" className="border-b border-[var(--border-subtle)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Professional experience"
          subtitle="Hands-on engineering across bike rental systems, internal CRM tools, and NLP classification pipelines."
        />

        <div className="relative space-y-6 pl-6 sm:pl-9">
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE_CURVE }}
            style={{ transformOrigin: "top" }}
            className="absolute bottom-2 left-2.5 top-2 w-px bg-[var(--border-strong)] sm:left-3.5"
          />

          {EXPERIENCES.map((exp, index) => (
            <Reveal
              key={exp.id}
              direction="left"
              delay={index * 0.1}
              className="relative"
            >
              <div
                aria-hidden="true"
                className="absolute -left-[1.35rem] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-primary)] sm:-left-[1.95rem]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
              </div>

              <motion.article
                whileHover={prefersReduced ? undefined : { y: -3 }}
                transition={{ duration: 0.22 }}
                className="surface-card rounded-2xl p-6 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{exp.company}</span>
                    </div>
                    <h3 className="mt-1 text-xl font-bold text-[var(--text-primary)]">
                      {exp.role}
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
                      {exp.summary}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-tech text-xs font-medium text-[var(--text-primary)]">
                    <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-tech text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
