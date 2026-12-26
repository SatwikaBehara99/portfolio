"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileText,
  Layers,
  MapPin,
  Send,
  Smartphone,
} from "lucide-react";
import { PORTRAIT_PATH, PROFILE, RESUME_PATH } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function Hero({ hasPortrait }: { hasPortrait: boolean }) {
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 right-0 h-[420px] w-[420px] rounded-full bg-[var(--accent-primary)] opacity-[0.06] blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        {/* Primary Content Column */}
        <div className="min-w-0 lg:col-span-7">
          <motion.div
            {...fadeUp(0)}
            className="mb-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs sm:rounded-full"
          >
            <span className="inline-flex items-center gap-2 font-medium text-[var(--accent-primary)]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Open to AI &amp; Full-Stack Opportunities
            </span>
            <span className="hidden h-3 w-px bg-[var(--border-subtle)] sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </motion.div>

          <motion.p
            {...fadeUp(0.05)}
            className="text-sm font-semibold tracking-wide text-[var(--accent-primary)]"
          >
            {PROFILE.name} · {PROFILE.positioning}
          </motion.p>

          <motion.h1
            {...fadeUp(0.1)}
            className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[3.05rem] lg:leading-[1.12]"
          >
            {PROFILE.heroHeading}
          </motion.h1>

          <motion.p
            {...fadeUp(0.15)}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.06rem]"
          >
            {PROFILE.heroSummary}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            {...fadeUp(0.2)}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <span>View My Work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={RESUME_PATH}
              download="Behara-Satwika-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Let&apos;s Connect</span>
            </a>
          </motion.div>

          {/* Secondary Profile Links */}
          <motion.div
            {...fadeUp(0.25)}
            className="mt-7 flex flex-wrap items-center gap-5 text-sm text-[var(--text-secondary)]"
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>
            <span className="h-3.5 w-px bg-[var(--border-subtle)]" aria-hidden="true" />
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--text-primary)]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>
            <span className="h-3.5 w-px bg-[var(--border-subtle)]" aria-hidden="true" />
            <a
              href={RESUME_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--accent-primary)]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Resume</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Real Portrait (if provided) OR Compact Engineering Snapshot */}
        <motion.div {...fadeUp(0.14)} className="min-w-0 lg:col-span-5">
          {hasPortrait ? (
            <div className="surface-card mx-auto max-w-sm overflow-hidden rounded-3xl p-3">
              <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
                <Image
                  src={PORTRAIT_PATH}
                  alt="Behara Satwika — Generative AI and Full-Stack Developer"
                  fill
                  priority
                  sizes="(max-width: 768px) 88vw, 380px"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 py-1 text-xs">
                <span className="font-semibold text-[var(--text-primary)]">{PROFILE.name}</span>
                <span className="font-tech text-[var(--text-muted)]">AI &amp; Full-Stack</span>
              </div>
            </div>
          ) : (
            <div className="surface-card rounded-3xl p-6">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <p className="font-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    Engineering Profile
                  </p>
                  <p className="mt-1 text-base font-bold text-[var(--text-primary)]">
                    Core Focus &amp; Capabilities
                  </p>
                </div>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-tech text-xs font-semibold text-[var(--text-primary)]">
                  CGPA 8.88
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  {
                    icon: Cpu,
                    title: "Generative AI & RAG",
                    detail: "Google Gemini, pgvector HNSW, chunking & grounded Q&A",
                  },
                  {
                    icon: Layers,
                    title: "Full-Stack Web Apps",
                    detail: "Next.js, React, TypeScript, NestJS, Express.js",
                  },
                  {
                    icon: Smartphone,
                    title: "Cross-Platform Mobile",
                    detail: "React Native & Expo Android apps with shared backends",
                  },
                  {
                    icon: Database,
                    title: "Databases & Auth",
                    detail: "PostgreSQL, Supabase RLS, Prisma ORM, JWT & NextAuth",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 p-3.5"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
