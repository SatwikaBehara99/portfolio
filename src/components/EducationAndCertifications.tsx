"use client";

import React from "react";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";
import { Reveal, SectionHeader, StaggerContainer, StaggerItem } from "./MotionPrimitives";

export function EducationAndCertifications() {
  return (
    <section
      id="education"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credentials"
          title="Education &"
          accent="Certifications"
          subtitle="Academic foundation in Artificial Intelligence & Machine Learning paired with verified data and SQL credentials."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Education Column */}
          <div className="space-y-4 lg:col-span-7">
            <h3 className="font-tech text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Academic Background
            </h3>

            <StaggerContainer className="space-y-4">
              {EDUCATION.map((edu) => (
                <StaggerItem key={edu.institution}>
                  <article className="surface-card rounded-2xl p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                          <GraduationCap className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h4 className="text-lg font-bold text-[var(--text-primary)]">
                            {edu.institution}
                          </h4>
                          <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                            {edu.degree}
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-tech text-xs font-semibold text-[var(--accent-secondary)]">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {edu.focus}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-4 font-tech text-xs text-[var(--text-muted)]">
                      <span>{edu.period}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {edu.location}
                      </span>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Certifications Column */}
          <div id="certifications" className="space-y-4 lg:col-span-5">
            <h3 className="font-tech text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Verified Certifications
            </h3>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <Reveal key={cert.title} delay={idx * 0.08}>
                  <article className="surface-card rounded-2xl p-6">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="font-tech text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                          {cert.issuer} · {cert.category}
                        </span>
                        <h4 className="mt-1 text-base font-bold text-[var(--text-primary)]">
                          {cert.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {cert.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
