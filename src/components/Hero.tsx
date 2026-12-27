"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { PORTRAIT_PATH, PROFILE, RESUME_PATH } from "@/data/portfolio";
import { scrollToHashTarget } from "@/lib/navigation";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { EASE_CURVE, InteractiveTiltCard } from "./MotionPrimitives";

const FOCUS_TICKER = [
  "Generative AI & RAG Pipelines",
  "Full-Stack Next.js & NestJS Systems",
  "Cross-Platform React Native Android Apps",
];

export function Hero({ hasPortrait }: { hasPortrait: boolean }) {
  const prefersReduced = useReducedMotion();
  const [tickerIndex, setTickerIndex] = useState(0);
  const { scrollY } = useScroll();
  const rightParallaxY = useTransform(scrollY, [0, 500], [0, 22]);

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
      {/* Subtle Ambient Background Washes */}
      {!prefersReduced ? (
        <>
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.07, 1], opacity: [0.07, 0.11, 0.07] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-36 right-6 h-[440px] w-[440px] rounded-full bg-[var(--accent-primary)] blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1.05, 0.96, 1.05], opacity: [0.04, 0.08, 0.04] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            className="pointer-events-none absolute -bottom-32 left-4 h-[340px] w-[340px] rounded-full bg-[var(--accent-secondary)] blur-3xl"
          />
        </>
      ) : null}

      <div className="site-container relative grid items-center gap-8 py-8 sm:gap-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-20 xl:gap-16">
        {/* Left Content Column */}
        <div className="min-w-0 lg:col-span-7 xl:col-span-7">
          <motion.div
            {...fadeUp(0)}
            className="mb-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs shadow-xs sm:rounded-full sm:text-sm"
          >
            <span className="inline-flex items-center gap-2 font-semibold text-blue-400">
              <span className="relative flex h-2 w-2">
                {!prefersReduced ? (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                ) : null}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to AI &amp; Full-Stack Opportunities
            </span>
            <span className="hidden h-3.5 w-px bg-[var(--border-subtle)] sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </motion.div>

          {/* Prominent Developer Identity */}
          <motion.h1
            {...fadeUp(0.06)}
            className="type-hero font-extrabold text-white"
          >
            {PROFILE.name}
          </motion.h1>

          {/* Distinctive Professional Role Designations */}
          <motion.div
            {...fadeUp(0.11)}
            className="mt-4 flex flex-wrap items-center gap-2.5 sm:gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-500/15 px-3.5 py-2 text-sm font-bold text-blue-300 shadow-xs sm:text-base xl:px-4 xl:py-2.5 xl:text-[1.06rem]">
              <Sparkles className="h-4 w-4 text-blue-400" aria-hidden="true" />
              Generative AI &amp; LLM Developer
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/35 bg-indigo-500/12 px-3.5 py-2 text-sm font-bold text-indigo-200 shadow-xs sm:text-base xl:px-4 xl:py-2.5 xl:text-[1.06rem]">
              <Code2 className="h-4 w-4 text-indigo-300" aria-hidden="true" />
              Full-Stack Developer
            </span>
          </motion.div>

          {/* Strong Engineering Value Headline */}
          <motion.p
            {...fadeUp(0.16)}
            className="type-hero-headline mt-5 max-w-3xl font-bold text-slate-100"
          >
            {PROFILE.heroHeading}
          </motion.p>

          {/* Animated Specialty Line */}
          <motion.div
            {...fadeUp(0.19)}
            className="mt-4 flex items-center gap-2.5 text-sm font-medium text-[var(--text-primary)]"
          >
            <motion.span
              initial={prefersReduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE_CURVE }}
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
                  className="block font-tech text-xs font-medium text-indigo-300 sm:text-sm"
                >
                  {FOCUS_TICKER[tickerIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            {...fadeUp(0.22)}
            className="type-body mt-4 max-w-2xl text-[var(--text-secondary)]"
          >
            {PROFILE.heroSummary}
          </motion.p>

          {/* Interactive CTA Buttons */}
          <motion.div
            {...fadeUp(0.25)}
            className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7"
          >
            <motion.a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToHashTarget("#projects");
              }}
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="btn-shimmer group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] sm:w-auto"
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
              className="group inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-blue-300 sm:flex-initial sm:px-5 sm:text-sm"
            >
              <Download
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              <span>Download Resume</span>
            </motion.a>

            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToHashTarget("#contact");
              }}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="group inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] sm:flex-initial sm:px-5 sm:text-sm"
            >
              <Send
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span>Let&apos;s Connect</span>
            </motion.a>
          </motion.div>

          {/* Secondary Profile Links */}
          <motion.div
            {...fadeUp(0.3)}
            className="mt-6 flex flex-wrap items-center gap-5 text-sm text-[var(--text-secondary)]"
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
              className="link-underline inline-flex items-center gap-1.5 font-medium transition-colors hover:text-blue-400"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Resume</span>
            </motion.a>
          </motion.div>

          {/* Compact Academic Identity Strip (Moved cleanly out of photograph) */}
          <motion.div
            {...fadeUp(0.35)}
            className="mt-6 inline-flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 px-4 py-3"
          >
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-blue-400">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="text-xs leading-relaxed sm:text-sm">
              <p className="font-semibold text-[var(--text-primary)]">
                {PROFILE.heroEducation.degree}
              </p>
              <p className="text-[var(--text-secondary)]">
                {PROFILE.heroEducation.institution} ·{" "}
                <span className="font-semibold text-blue-400">{PROFILE.heroEducation.cgpa}</span>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Clean, Natural Personal Photograph (No Overlays or Filters) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: EASE_CURVE }}
          style={prefersReduced ? undefined : { y: rightParallaxY }}
          className="min-w-0 lg:col-span-5 xl:col-span-5"
        >
          {hasPortrait ? (
            <InteractiveTiltCard className="group/tilt mx-auto max-w-[290px] rounded-3xl sm:max-w-[360px] lg:ml-auto lg:mr-0 lg:max-w-[460px] xl:max-w-[500px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-b from-blue-500/18 via-indigo-500/8 to-transparent opacity-65 blur-xl"
              />
              <div className="surface-card relative overflow-hidden rounded-3xl border-[var(--border-strong)] p-2.5 shadow-2xl">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0b101b]">
                  <Image
                    src={PORTRAIT_PATH}
                    alt="Behara Satwika — Generative AI and Full-Stack Developer"
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, (max-width: 1280px) 440px, 500px"
                    className="object-cover object-[46%_22%] scale-[1.34] origin-[46%_24%] transition-transform duration-500 ease-out group-hover/tilt:scale-[1.38]"
                  />
                </div>
              </div>
            </InteractiveTiltCard>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
