"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { EASE_CURVE, Reveal, SectionHeader } from "./MotionPrimitives";

export function Experience() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Professional Experience"
          subtitle="Formal industry internships delivering customer-facing web platforms, REST API integrations, and supervised NLP classification."
        />

        <div className="relative space-y-8 pl-7 sm:pl-11">
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE_CURVE }}
            style={{ transformOrigin: "top" }}
            className="absolute bottom-2 left-2.5 top-2 w-[2px] rounded-full bg-[var(--border-strong)] sm:left-4"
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
                className="absolute -left-[1.55rem] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-blue-400 bg-[var(--bg-primary)] sm:-left-[2.25rem]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              </div>

              <motion.article
                whileHover={prefersReduced ? undefined : { y: -3 }}
                transition={{ duration: 0.22 }}
                className="surface-card rounded-3xl p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-start">
                  <div>
                    <div className="inline-flex items-center gap-2.5">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-blue-400">
                        <Briefcase className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <span className="type-company font-extrabold text-white">
                        {exp.company}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-semibold text-blue-400 sm:text-xl">
                      {exp.role}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {exp.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
                    <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-[#151e31] px-4 py-1.5 font-tech text-xs font-semibold text-slate-100 sm:text-sm">
                      <Calendar className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      {exp.period}
                    </span>
                    <span className="font-tech text-xs text-[var(--text-muted)] sm:text-sm">
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200 sm:text-base"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-blue-400"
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
                      className="rounded-lg border border-slate-700/80 bg-[#0d1422] px-3.5 py-1.5 font-tech text-xs font-medium text-slate-100 sm:text-sm"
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
