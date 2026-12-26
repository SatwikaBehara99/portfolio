"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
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
import { EASE_CURVE, InteractiveTiltCard } from "./MotionPrimitives";

const FOCUS_TICKER = [
  "Generative AI & RAG Pipelines",
  "Full-Stack Next.js & NestJS Systems",
  "Cross-Platform React Native Android Apps",
];

const HERO_PILLARS = [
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
];

export function Hero({ hasPortrait }: { hasPortrait: boolean }) {
  const prefersReduced = useReducedMotion();
  const [tickerIndex, setTickerIndex] = useState(0);
  const { scrollY } = useScroll();
  const rightParallaxY = useTransform(scrollY, [0, 500], [0, 26]);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % FOCUS_TICKER.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const fadeUp = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: EASE_CURVE },
        };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-subtle-grid"
    >
      {/* Subtle Controlled Ambient Gradient Washes */}
      {!prefersReduced ? (
        <>
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.08, 1], opacity: [0.06, 0.1, 0.06] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-40 right-0 h-[440px] w-[440px] rounded-full bg-[var(--accent-primary)] blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1.05, 0.96, 1.05], opacity: [0.04, 0.08, 0.04] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            className="pointer-events-none absolute -bottom-32 left-4 h-[340px] w-[340px] rounded-full bg-[var(--accent-secondary)] blur-3xl"
          />
        </>
      ) : null}

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        {/* Primary Content Column */}
        <div className="min-w-0 lg:col-span-7">
          <motion.div
            {...fadeUp(0)}
            className="mb-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs shadow-xs sm:rounded-full"
          >
            <span className="inline-flex items-center gap-2 font-medium text-[var(--accent-primary)]">
              <span className="relative flex h-2 w-2">
                {!prefersReduced ? (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                ) : null}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to AI &amp; Full-Stack Opportunities
            </span>
            <span className="hidden h-3 w-px bg-[var(--border-subtle)] sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </motion.div>

          <motion.p
            {...fadeUp(0.06)}
            className="text-sm font-semibold tracking-wide text-[var(--accent-primary)]"
          >
            {PROFILE.name} · {PROFILE.positioning}
          </motion.p>

          <motion.h1
            {...fadeUp(0.12)}
            className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[3.1rem] lg:leading-[1.12]"
          >
            {PROFILE.heroHeading}
          </motion.h1>

          {/* Animated Specialty Line */}
          <motion.div
            {...fadeUp(0.16)}
            className="mt-4 flex items-center gap-2.5 text-sm font-medium text-[var(--text-primary)]"
          >
            <motion.span
              initial={prefersReduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.25, ease: EASE_CURVE }}
              style={{ transformOrigin: "left" }}
              className="h-[2px] w-7 shrink-0 rounded-full bg-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <div className="relative h-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={tickerIndex}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: EASE_CURVE }}
                  className="block font-tech text-xs text-[var(--accent-secondary)] sm:text-sm"
                >
                  {FOCUS_TICKER[tickerIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.05rem]"
          >
            {PROFILE.heroSummary}
          </motion.p>

          {/* Interactive CTA Buttons */}
          <motion.div
            {...fadeUp(0.25)}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="#projects"
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="btn-shimmer group inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <span>View My Work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.a>

            <motion.a
              href={RESUME_PATH}
              download="Behara-Satwika-Resume.pdf"
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <Download
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              <span>Download Resume</span>
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <Send
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span>Let&apos;s Connect</span>
            </motion.a>
          </motion.div>

          {/* Secondary Profile Links */}
          <motion.div
            {...fadeUp(0.3)}
            className="mt-7 flex flex-wrap items-center gap-5 text-sm text-[var(--text-secondary)]"
          >
            <motion.a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? undefined : { y: -1 }}
              className="link-underline inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </motion.a>
            <span className="h-3.5 w-px bg-[var(--border-subtle)]" aria-hidden="true" />
            <motion.a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? undefined : { y: -1 }}
              className="link-underline inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--text-primary)]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </motion.a>
            <span className="h-3.5 w-px bg-[var(--border-subtle)]" aria-hidden="true" />
            <motion.a
              href={RESUME_PATH}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? undefined : { y: -1 }}
              className="link-underline inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--accent-primary)]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Resume</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Right Column: Real Portrait OR Interactive Engineering Capabilities */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: EASE_CURVE }}
          style={prefersReduced ? undefined : { y: rightParallaxY }}
          className="min-w-0 lg:col-span-5"
        >
          {hasPortrait ? (
            <InteractiveTiltCard className="group/tilt mx-auto max-w-sm rounded-3xl">
              <div className="surface-card overflow-hidden rounded-3xl p-3">
                <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
                  <Image
                    src={PORTRAIT_PATH}
                    alt="Behara Satwika — Generative AI and Full-Stack Developer"
                    fill
                    priority
                    sizes="(max-width: 768px) 88vw, 380px"
                    className="object-cover object-top transition-transform duration-500 group-hover/tilt:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-2 py-1 text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">{PROFILE.name}</span>
                  <span className="font-tech text-[var(--text-muted)]">AI &amp; Full-Stack</span>
                </div>
              </div>
            </InteractiveTiltCard>
          ) : (
            <InteractiveTiltCard className="group/tilt rounded-3xl">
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

                <div className="mt-4 space-y-2.5">
                  {HERO_PILLARS.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.title}
                        initial={prefersReduced ? false : { opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.42, delay: 0.24 + idx * 0.07, ease: EASE_CURVE }}
                        whileHover={prefersReduced ? undefined : { x: 4 }}
                        className="flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/65 p-3.5 transition-colors hover:border-[var(--accent-primary)]/40 hover:bg-[var(--bg-elevated)]"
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
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </InteractiveTiltCard>
          )}
        </motion.div>
      </div>
    </section>
  );
}
