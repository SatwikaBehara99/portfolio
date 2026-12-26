"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  ExternalLink,
  MapPin,
  Send,
  Sparkles,
  UserRound,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PORTRAIT_PATH, PROFILE, RESUME_PATH } from "@/data/portfolio";

export function Hero({ hasPortrait }: { hasPortrait: boolean }) {
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-architectural-grid"
    >
      {/* Subtle ambient gradient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[460px] w-[460px] rounded-full bg-[var(--accent-primary)] opacity-[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-10 h-[360px] w-[360px] rounded-full bg-[var(--accent-secondary)] opacity-[0.06] blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <motion.div
            {...fadeUp(0)}
            className="mb-6 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 shadow-xs sm:rounded-full"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-secondary)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-secondary)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
              </span>
              Open to AI &amp; Full-Stack Roles
            </span>
            <span className="hidden h-3 w-px bg-[var(--border-subtle)] sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </motion.div>

          <motion.p
            {...fadeUp(0.06)}
            className="font-tech text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-primary)] sm:text-sm"
          >
            {PROFILE.name} · {PROFILE.positioning}
          </motion.p>

          <motion.h1
            {...fadeUp(0.12)}
            className="mt-4 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.45rem] lg:leading-[1.08]"
          >
            Building{" "}
            <span className="font-editorial font-normal italic text-[var(--accent-primary)]">
              Intelligent Experiences
            </span>{" "}
            with AI &amp; Full-Stack Engineering.
          </motion.h1>

          <motion.p
            {...fadeUp(0.18)}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {PROFILE.heroSummary}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            {...fadeUp(0.24)}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <span>View My Work</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={RESUME_PATH}
              download="Behara-Satwika-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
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

          {/* Direct Links Row */}
          <motion.div
            {...fadeUp(0.3)}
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
              <span>View Resume PDF</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Right Portrait & Technical Spec Composition */}
        <motion.div
          {...fadeUp(0.16)}
          className="lg:col-span-5"
        >
          <div className="surface-card relative mx-auto max-w-md overflow-hidden rounded-3xl p-4 sm:p-5">
            <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
              {hasPortrait ? (
                <Image
                  src={PORTRAIT_PATH}
                  alt="Behara Satwika — Generative AI and Full-Stack Developer"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 420px"
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center">
                  <div className="flex w-full items-center justify-between font-tech text-[11px] text-[var(--text-muted)]">
                    <span>PORTRAIT SLOT</span>
                    <span>4:4.6 · 800×920</span>
                  </div>

                  <div className="flex flex-col items-center gap-4">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-sm">
                      <UserRound className="h-10 w-10 text-[var(--accent-primary)]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-[var(--text-primary)]">
                        {PROFILE.name}
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        Dedicated space for personal portrait
                      </p>
                    </div>
                  </div>

                  <div className="w-full rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2.5 text-left font-tech text-[11px] leading-relaxed text-[var(--text-muted)]">
                    Drop photo at{" "}
                    <span className="text-[var(--text-primary)]">
                      public/images/profile/satwika-portrait.jpg
                    </span>{" "}
                    to render automatically.
                  </div>
                </div>
              )}
            </div>

            {/* Technical Focus Footer Strip */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2.5">
                <p className="font-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Core Focus
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  GenAI · RAG · LLMs
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2.5">
                <p className="font-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Architecture
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[var(--text-primary)]">
                  Web · API · Android
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
