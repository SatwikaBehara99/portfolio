"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";
import { Reveal, SectionHeader, StaggerContainer, StaggerItem } from "./MotionPrimitives";

export function EducationAndCertifications() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="education"
      className="scroll-mt-4 border-b border-[var(--border-subtle)] bg-[var(--bg-section)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic & Credentials"
          title="Education & Certifications"
          subtitle="Computer Science Engineering foundation in AI & ML paired with verified technical certifications."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Education Column */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <h3 className="font-tech text-sm font-bold uppercase tracking-wider text-blue-400 sm:text-base">
              Education
            </h3>

            <StaggerContainer className="space-y-5">
              {EDUCATION.map((edu) => (
                <StaggerItem key={edu.institution}>
                  <motion.article
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    transition={{ duration: 0.22 }}
                    className="surface-card rounded-2xl p-6 sm:p-7"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3.5">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-blue-400">
                          <GraduationCap className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h4 className="type-institution font-bold text-white">
                            {edu.institution}
                          </h4>
                          <p className="mt-1.5 text-base font-semibold text-slate-200 sm:text-[1.08rem]">
                            {edu.degree}
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full border border-blue-500/35 bg-blue-500/15 px-3.5 py-1.5 font-tech text-xs font-bold text-blue-300 sm:text-sm">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>

                    <p className="type-body mt-3.5 text-[var(--text-secondary)]">
                      {edu.focus}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-5 font-tech text-xs text-[var(--text-secondary)] sm:text-sm">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                        {edu.location}
                      </span>
                    </div>
                  </motion.article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Certifications Column */}
          <div id="certifications" className="scroll-mt-4 min-w-0 space-y-5 lg:col-span-5">
            <h3 className="font-tech text-sm font-bold uppercase tracking-wider text-blue-400 sm:text-base">
              Certifications
            </h3>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <Reveal key={`${cert.issuer}-${cert.title}`} direction="left" delay={idx * 0.06}>
                  <motion.article
                    whileHover={prefersReduced ? undefined : { x: 3 }}
                    transition={{ duration: 0.2 }}
                    className="surface-card flex items-start gap-4 rounded-2xl p-5 sm:p-6"
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-secondary-soft)] text-indigo-300">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="font-tech text-xs font-bold uppercase tracking-wider text-blue-400">
                        {cert.issuer} · {cert.category}
                      </span>
                      <h4 className="type-cert mt-1.5 font-bold text-white">
                        {cert.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)] sm:text-[0.95rem]">
                        {cert.credentialDetail}
                      </p>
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
