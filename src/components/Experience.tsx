"use client";

import React from "react";
import { m, useReducedMotion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { EASE_CURVE, Reveal, SectionHeader } from "./MotionPrimitives";

export function Experience() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="scroll-mt-4 border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="site-container">
        <SectionHeader
          eyebrow="Career History"
          title="Professional Experience"
          subtitle="Formal industry internships delivering customer-facing web platforms, REST API integrations, and supervised NLP classification."
        />

        <div className="relative space-y-8 pl-5 sm:pl-10">
          <m.div
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE_CURVE }}
            style={{ transformOrigin: "top" }}
            className="absolute bottom-2 left-1.5 top-2 w-[2px] rounded-full bg-[var(--border-strong)] sm:left-4"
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
                className="absolute -left-[1.28rem] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-blue-400 bg-[var(--bg-primary)] sm:-left-[2.22rem]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              </div>

              <m.article
                whileHover={prefersReduced ? undefined : { y: -3 }}
                transition={{ duration: 0.22 }}
                className="surface-card rounded-3xl p-6 sm:p-8 xl:p-9"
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
                    <h3 className="mt-2.5 text-xl font-semibold text-blue-400 sm:text-[1.35rem]">
                      {exp.role}
                    </h3>
                    <p className="type-body mt-2.5 max-w-3xl text-[var(--text-secondary)]">
                      {exp.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#334155] bg-[#161E31] px-4 py-1.5 font-tech text-xs font-semibold text-[#F8FAFC] sm:text-sm">
                      <Calendar className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                      {exp.period}
                    </span>
                    <span className="font-tech text-xs text-[var(--text-muted)] sm:text-sm">
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul
                  className={
                    exp.highlights.length === 3
                      ? "mt-5 space-y-3"
                      : "mt-5 grid gap-3.5 sm:grid-cols-2"
                  }
                >
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[0.98rem] leading-relaxed text-slate-200 sm:text-[1.06rem]"
                    >
                      <CheckCircle2
                        className="mt-1.5 h-4 w-4 shrink-0 text-blue-400"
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
                      className="rounded-lg border border-[#1E293B] bg-[#161E31] px-3.5 py-1.5 font-tech text-xs font-medium text-[#F8FAFC] sm:text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </m.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
