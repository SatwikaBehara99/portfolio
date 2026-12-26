"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Download, Smartphone } from "lucide-react";
import { EASE_CURVE } from "./MotionPrimitives";

export interface AndroidScreenSpec {
  id: string;
  tabLabel: string;
  screenTitle: string;
  routeFile: string;
  summary: string;
  modules: string[];
  nativeScreenshotPath?: string;
}

interface AndroidMockupProps {
  appName: string;
  packageName: string;
  roleLabel: string;
  accentColor: "blue" | "indigo" | "emerald";
  description: string;
  screens: AndroidScreenSpec[];
  apkHref: string;
  apkLabel: string;
  testIdPrefix: string;
}

const ACCENT_MAP = {
  blue: {
    pill: "border-blue-500/35 bg-blue-500/15 text-blue-300",
    header: "from-blue-600 to-blue-700",
    button: "bg-blue-600 hover:bg-blue-500 text-white",
    activeTab: "text-blue-400 border-blue-500/50 bg-blue-500/15",
    dot: "bg-blue-400",
  },
  indigo: {
    pill: "border-indigo-500/35 bg-indigo-500/15 text-indigo-300",
    header: "from-indigo-600 to-slate-800",
    button: "bg-indigo-600 hover:bg-indigo-500 text-white",
    activeTab: "text-indigo-300 border-indigo-500/50 bg-indigo-500/15",
    dot: "bg-indigo-400",
  },
  emerald: {
    pill: "border-emerald-500/35 bg-emerald-500/15 text-emerald-300",
    header: "from-emerald-600 to-teal-700",
    button: "bg-emerald-600 hover:bg-emerald-500 text-white",
    activeTab: "text-emerald-400 border-emerald-500/50 bg-emerald-500/15",
    dot: "bg-emerald-400",
  },
};

export function AndroidIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.637.637 0 0 0-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67a.643.643 0 0 0-.87-.2c-.28.18-.37.54-.22.83L6.4 9.48A10.81 10.81 0 0 0 1 18h22a10.81 10.81 0 0 0-5.4-8.52ZM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z" />
    </svg>
  );
}

export function AndroidMockup({
  appName,
  packageName,
  roleLabel,
  accentColor,
  description,
  screens,
  apkHref,
  apkLabel,
  testIdPrefix,
}: AndroidMockupProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const styles = ACCENT_MAP[accentColor];
  const current = screens[activeIndex] || screens[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + screens.length) % screens.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % screens.length);
  };

  return (
    <motion.div
      data-testid={`${testIdPrefix}-card`}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: EASE_CURVE }}
      className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-md transition-colors hover:border-[var(--border-strong)]"
    >
      <div>
        {/* App Header & Identity */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-tech text-[11px] font-semibold ${styles.pill}`}
          >
            <AndroidIcon className="h-3.5 w-3.5" />
            {roleLabel}
          </span>
          <span className="font-tech text-[11px] text-[var(--text-muted)]">{packageName}</span>
        </div>

        <h4 className="mt-3 text-lg font-bold text-[var(--text-primary)]">{appName}</h4>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>

        {/* Interactive Screen Switcher Pills */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div
            role="tablist"
            aria-label={`${appName} screens`}
            className="flex flex-wrap gap-1.5"
          >
            {screens.map((screen, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={screen.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    selected
                      ? styles.activeTab
                      : "border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {screen.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous ${appName} screen`}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="px-1 font-tech text-[10px] text-[var(--text-muted)]">
              {activeIndex + 1}/{screens.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next ${appName} screen`}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Interactive Android Smartphone Frame */}
        <div className="mx-auto mt-4 w-full max-w-[264px]">
          <div className="relative rounded-[2.1rem] border-[5px] border-slate-700/90 bg-slate-950 p-2 shadow-2xl">
            <div className="relative overflow-hidden rounded-[1.55rem] bg-[#0b1120]">
              {/* Status Bar + Camera Punch-Hole */}
              <div className="flex items-center justify-between bg-[#070b14] px-4 py-1.5 text-[10px] font-medium text-slate-300">
                <span className="font-tech">9:41</span>
                <span
                  className="h-2.5 w-2.5 rounded-full bg-slate-800 ring-1 ring-slate-700"
                  aria-hidden="true"
                />
                <span className="font-tech">5G</span>
              </div>

              {current.nativeScreenshotPath ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -10 }}
                    transition={{ duration: 0.22, ease: EASE_CURVE }}
                    className="relative aspect-[9/15.5] w-full"
                  >
                    <Image
                      src={current.nativeScreenshotPath}
                      alt={`${appName} — ${current.screenTitle}`}
                      fill
                      sizes="256px"
                      className="object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>
              ) : (
                /* Interactive UI Structure Preview based on actual Expo Router screen modules */
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -12 }}
                    transition={{ duration: 0.22, ease: EASE_CURVE }}
                    className="flex aspect-[9/14.8] flex-col justify-between p-3 text-left"
                  >
                    <div>
                      <div className={`rounded-xl bg-gradient-to-br ${styles.header} p-3 text-white shadow-sm`}>
                        <div className="flex items-center justify-between">
                          <span className="font-tech text-[9px] uppercase tracking-wider opacity-85">
                            {current.routeFile}
                          </span>
                          <Smartphone className="h-3.5 w-3.5 opacity-90" aria-hidden="true" />
                        </div>
                        <p className="mt-1 text-sm font-bold leading-tight">
                          {current.screenTitle}
                        </p>
                      </div>

                      <p className="mt-2.5 text-[11px] leading-snug text-slate-300">
                        {current.summary}
                      </p>

                      <ul className="mt-2.5 space-y-1.5">
                        {current.modules.map((mod) => (
                          <li
                            key={mod}
                            className="flex items-start gap-2 rounded-lg border border-slate-800 bg-[#111827] px-2.5 py-2 text-[11px] leading-snug text-slate-100"
                          >
                            <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`} />
                            <span>{mod}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-lg border border-dashed border-slate-700 bg-[#0d1424] px-2 py-1.5 text-center font-tech text-[9px] text-slate-400">
                      Interactive Screen Preview · Native APK Build
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}

              {/* Interactive Bottom Android Tab Bar */}
              <div className="grid grid-cols-4 border-t border-slate-800 bg-[#070b14] px-1 py-1.5">
                {screens.map((screen, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={`tab-${screen.id}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`truncate px-1 py-0.5 text-center font-tech text-[9px] font-semibold transition-colors ${
                        selected ? "text-white" : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {screen.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Android Gesture Navigation Pill */}
              <div className="flex justify-center bg-[#070b14] pb-2 pt-0.5">
                <span className="h-1 w-16 rounded-full bg-slate-600/70" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Prominent Android APK Download Button */}
      <div className="mt-5 pt-2">
        <motion.a
          href={apkHref}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={prefersReduced ? undefined : { scale: 1.02 }}
          whileTap={prefersReduced ? undefined : { scale: 0.98 }}
          className={`btn-shimmer flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold shadow-sm transition-colors sm:text-sm ${styles.button}`}
        >
          <AndroidIcon className="h-4 w-4" />
          <span>{apkLabel}</span>
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
        </motion.a>
      </div>
    </motion.div>
  );
}
