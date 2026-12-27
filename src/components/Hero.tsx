"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Download,
  ExternalLink,
  Eye,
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
import { ResumePreviewModal } from "./ResumePreviewModal";

const FOCUS_TICKER = [
  "Generative AI & RAG Pipelines",
  "Full-Stack Next.js & NestJS Systems",
  "Cross-Platform React Native Android Apps",
];

const QUICK_SCAN_ITEMS = [
  { label: "AI & RAG Focus", value: "Google Gemini · pgvector · HNSW" },
  { label: "Full-Stack Web", value: "Next.js · NestJS · PostgreSQL · Prisma" },
  { label: "Mobile Builds", value: "3 React Native Android APKs" },
  { label: "Background", value: "B.Tech AI & ML (8.88) · 2 Internships" },
];

export function Hero({ hasPortrait }: { hasPortrait: boolean }) {
  const prefersReduced = useReducedMotion();
  const [tickerIndex, setTickerIndex] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { scrollY } = useScroll();
  const rightParallaxY = useTransform(scrollY, [0, 500], [0, 20]);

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
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.42, delay, ease: EASE_CURVE },
        };

  return (
    <>
      <section
        id="hero"
        className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-subtle-grid"
      >
        {/* Subtle Restrained Ambient Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 right-8 h-[420px] w-[420px] rounded-full bg-[#2563EB]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-6 h-[320px] w-[320px] rounded-full bg-[#38BDF8]/6 blur-3xl"
        />

        <div className="site-container relative grid items-center gap-8 pb-8 pt-7 sm:pb-12 sm:pt-12 lg:grid-cols-12 lg:gap-12 lg:pb-14 lg:pt-16 xl:gap-16">
          {/* Left Content Column */}
          <div className="min-w-0 lg:col-span-7 xl:col-span-7">
            {/* Availability + Location Pill */}
            <motion.div
              {...fadeUp(0)}
              className="mb-4 inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl border border-[#1E293B] bg-[#111726] px-4 py-1.5 text-xs shadow-xs sm:mb-5 sm:rounded-full sm:text-sm"
            >
              <span className="inline-flex items-center gap-2 font-semibold text-[#38BDF8]">
                <span className="relative flex h-2 w-2">
                  {!prefersReduced ? (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  ) : null}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to AI &amp; Full-Stack Opportunities
              </span>
              <span className="hidden h-3.5 w-px bg-[#1E293B] sm:inline-block" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-[#CBD5E1]">
                <MapPin className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </motion.div>

            {/* Mobile First-Fold Identity + Compact Natural Portrait Lockup (< lg) */}
            <div className="flex items-start justify-between gap-4 lg:block">
              <div className="min-w-0 flex-1">
                <motion.h1
                  {...fadeUp(0.05)}
                  className="type-hero font-extrabold text-[#F8FAFC]"
                >
                  {PROFILE.name}
                </motion.h1>

                {/* Distinct Professional Role Badges */}
                <motion.div
                  {...fadeUp(0.1)}
                  className="mt-3.5 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-3"
                >
                  <span className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3 py-1.5 text-xs font-bold text-[#38BDF8] sm:px-3.5 sm:py-2 sm:text-base xl:px-4 xl:py-2.5 xl:text-[1.06rem]">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                    <span>Generative AI &amp; LLM Developer</span>
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-xl border border-[#818CF8]/40 bg-[#818CF8]/12 px-3 py-1.5 text-xs font-bold text-[#C7D2FE] sm:px-3.5 sm:py-2 sm:text-base xl:px-4 xl:py-2.5 xl:text-[1.06rem]">
                    <Code2 className="h-3.5 w-3.5 shrink-0 text-[#818CF8] sm:h-4 sm:w-4" aria-hidden="true" />
                    <span>Full-Stack Developer</span>
                  </span>
                </motion.div>
              </div>

              {hasPortrait ? (
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.42, delay: 0.08, ease: EASE_CURVE }}
                  className="shrink-0 lg:hidden"
                >
                  <div className="overflow-hidden rounded-2xl border border-[#334155] bg-[#111726] p-1 shadow-lg">
                    <div className="relative h-24 w-20 overflow-hidden rounded-xl bg-[#0B0F19] sm:h-32 sm:w-28">
                      <Image
                        src={PORTRAIT_PATH}
                        alt="Behara Satwika — Portrait"
                        fill
                        priority
                        sizes="(max-width: 640px) 84px, 116px"
                        className="object-cover object-[46%_20%] scale-[1.28] origin-[46%_22%]"
                      />
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </div>

            {/* Strong Value Statement */}
            <motion.p
              {...fadeUp(0.14)}
              className="type-hero-headline mt-4 max-w-3xl font-semibold text-[#E2E8F0] sm:mt-5"
            >
              {PROFILE.heroHeading}
            </motion.p>

            {/* Animated Focus Ticker */}
            <motion.div
              {...fadeUp(0.18)}
              className="mt-3.5 flex items-center gap-2.5 text-sm font-medium text-[#F8FAFC] sm:mt-4"
            >
              <motion.span
                initial={prefersReduced ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.45, delay: 0.2, ease: EASE_CURVE }}
                style={{ transformOrigin: "left" }}
                className="h-[2px] w-7 shrink-0 rounded-full bg-[#38BDF8]"
                aria-hidden="true"
              />
              <div className="relative h-6 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={tickerIndex}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.26, ease: EASE_CURVE }}
                    className="block font-tech text-xs font-medium text-[#38BDF8] sm:text-sm"
                  >
                    {FOCUS_TICKER[tickerIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              {...fadeUp(0.22)}
              className="type-body mt-3.5 max-w-2xl text-[#CBD5E1] sm:mt-4"
            >
              {PROFILE.heroSummary}
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              {...fadeUp(0.26)}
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
                className="btn-shimmer group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:w-auto"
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
                className="group inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#334155] bg-[#111726] px-4 py-3 text-[13px] font-semibold text-[#F8FAFC] transition-colors hover:border-[#3B82F6] hover:text-[#38BDF8] sm:flex-initial sm:px-5 sm:text-sm"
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
                className="group inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#1E293B] bg-[#161E31] px-4 py-3 text-[13px] font-semibold text-[#F8FAFC] transition-colors hover:border-[#334155] sm:flex-initial sm:px-5 sm:text-sm"
              >
                <Send
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>Let&apos;s Connect</span>
              </motion.a>
            </motion.div>

            {/* Secondary Profile Links + Resume Quick Preview Trigger */}
            <motion.div
              {...fadeUp(0.3)}
              className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#CBD5E1] sm:mt-6 sm:gap-x-5"
            >
              <motion.a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReduced ? undefined : { y: -1 }}
                className="link-underline inline-flex items-center gap-1.5 py-1 font-medium transition-colors hover:text-[#F8FAFC]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
              </motion.a>
              <span className="h-3.5 w-px bg-[#1E293B]" aria-hidden="true" />
              <motion.a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReduced ? undefined : { y: -1 }}
                className="link-underline inline-flex items-center gap-1.5 py-1 font-medium transition-colors hover:text-[#F8FAFC]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
              </motion.a>
              <span className="h-3.5 w-px bg-[#1E293B]" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="link-underline inline-flex items-center gap-1.5 py-1 font-medium text-[#38BDF8] transition-colors hover:text-white"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Quick Preview Resume</span>
              </button>
              <span className="hidden h-3.5 w-px bg-[#1E293B] sm:inline-block" aria-hidden="true" />
              <motion.a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReduced ? undefined : { y: -1 }}
                className="link-underline inline-flex items-center gap-1.5 py-1 font-medium transition-colors hover:text-[#3B82F6]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open PDF</span>
              </motion.a>
            </motion.div>

            {/* Compact Academic Identity Strip */}
            <motion.div
              {...fadeUp(0.34)}
              className="mt-5 inline-flex items-start gap-3 rounded-2xl border border-[#1E293B] bg-[#111726]/95 px-4 py-3 sm:mt-6"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[#38BDF8]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="text-xs leading-relaxed sm:text-sm">
                <p className="font-semibold text-[#F8FAFC]">
                  {PROFILE.heroEducation.degree}
                </p>
                <p className="text-[#CBD5E1]">
                  {PROFILE.heroEducation.institution} ·{" "}
                  <span className="font-semibold text-[#38BDF8]">
                    {PROFILE.heroEducation.cgpa}
                  </span>
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column Desktop Portrait (Clean Warm-to-Cool Edge Framing, Zero Text Overlays) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_CURVE }}
            style={prefersReduced ? undefined : { y: rightParallaxY }}
            className="hidden min-w-0 lg:col-span-5 lg:block xl:col-span-5"
          >
            {hasPortrait ? (
              <InteractiveTiltCard className="group/tilt ml-auto max-w-[460px] rounded-3xl xl:max-w-[500px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-b from-[#2563EB]/16 via-[#38BDF8]/8 to-transparent opacity-70 blur-xl"
                />
                <div className="surface-card relative overflow-hidden rounded-3xl border-[#334155] p-2.5 shadow-2xl">
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0B0F19]">
                    <Image
                      src={PORTRAIT_PATH}
                      alt="Behara Satwika — Generative AI and Full-Stack Developer"
                      fill
                      priority
                      sizes="(max-width: 1280px) 440px, 500px"
                      className="object-cover object-[46%_22%] scale-[1.34] origin-[46%_24%] transition-transform duration-500 ease-out group-hover/tilt:scale-[1.38]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10"
                    />
                  </div>
                </div>
              </InteractiveTiltCard>
            ) : null}
          </motion.div>
        </div>

        {/* Factual Recruiter Quick-Scan Engineering Bar */}
        <div className="border-t border-[#1E293B] bg-[#0B0F19]/90">
          <div className="site-container grid grid-cols-2 gap-3 py-4 sm:gap-4 lg:grid-cols-4">
            {QUICK_SCAN_ITEMS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#1E293B] bg-[#111726]/80 px-3.5 py-2.5"
              >
                <p className="font-tech text-[10px] font-bold uppercase tracking-wider text-[#38BDF8] sm:text-[11px]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#F8FAFC] sm:text-sm">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ResumePreviewModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
