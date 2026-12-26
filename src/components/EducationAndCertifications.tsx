"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";
import { Reveal, SectionHeader, StaggerContainer, StaggerItem } from "./MotionPrimitives";

export function EducationAndCertifications() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="education"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic & Credentials"
          title="Education & Certifications"
          subtitle="Computer Science Engineering foundation in AI & ML alongside verified industry credentials."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Education Column */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <h3 className="font-tech text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Education
            </h3>

            <StaggerContainer className="space-y-4">
              {EDUCATION.map((edu) => (
                <StaggerItem key={edu.institution}>
                  <motion.article
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    transition={{ duration: 0.22 }}
                    className="surface-card rounded-2xl p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                          <GraduationCap className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h4 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                            {edu.institution}
                          </h4>
                          <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                            {edu.degree}
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-tech text-xs font-semibold text-[var(--accent-primary)]">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-[var(--text-secondary)]">{edu.focus}</p>

                    <div className="mt-3 flex flex-wrap items-center gap-4 font-tech text-xs text-[var(--text-muted)]">
                      <span>{edu.period}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {edu.location}
                      </span>
                    </div>
                  </motion.article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Certifications Column */}
          <div id="certifications" className="min-w-0 space-y-4 lg:col-span-5">
            <h3 className="font-tech text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Certifications
            </h3>

            <div className="space-y-3">
              {CERTIFICATIONS.map((cert, idx) => (
                <Reveal key={`${cert.issuer}-${cert.title}`} direction="left" delay={idx * 0.06}>
                  <motion.article
                    whileHover={prefersReduced ? undefined : { x: 3 }}
                    transition={{ duration: 0.2 }}
                    className="surface-card flex items-start gap-3.5 rounded-2xl p-4 sm:p-5"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="font-tech text-[11px] font-medium uppercase tracking-wider text-[var(--accent-primary)]">
                        {cert.issuer} · {cert.category}
                      </span>
                      <h4 className="mt-0.5 text-sm font-bold text-[var(--text-primary)] sm:text-base">
                        {cert.title}
                      </h4>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
