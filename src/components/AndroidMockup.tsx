"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Smartphone } from "lucide-react";

interface AndroidMockupProps {
  appName: string;
  packageName: string;
  roleLabel: string;
  accentColor: "blue" | "indigo" | "emerald";
  description: string;
  screens: string[];
  apkHref: string;
  apkLabel: string;
  nativeScreenshotPath?: string;
}

const ACCENT_MAP = {
  blue: {
    pill: "bg-blue-600/12 text-blue-700 dark:text-blue-300 border-blue-500/30",
    header: "from-blue-600 to-blue-700",
    button: "bg-blue-600 hover:bg-blue-700 text-white",
    dot: "bg-blue-500",
  },
  indigo: {
    pill: "bg-indigo-600/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/30",
    header: "from-indigo-600 to-slate-800",
    button: "bg-indigo-600 hover:bg-indigo-700 text-white",
    dot: "bg-indigo-500",
  },
  emerald: {
    pill: "bg-emerald-600/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    header: "from-emerald-600 to-teal-700",
    button: "bg-emerald-600 hover:bg-emerald-700 text-white",
    dot: "bg-emerald-500",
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
  nativeScreenshotPath,
}: AndroidMockupProps) {
  const prefersReduced = useReducedMotion();
  const styles = ACCENT_MAP[accentColor];

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-xs transition-shadow hover:border-[var(--border-strong)] hover:shadow-md"
    >
      <div>
        {/* App Role Header */}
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

        {/* Realistic Android Smartphone Hardware Frame */}
        <div className="mx-auto mt-5 w-full max-w-[248px]">
          <div className="relative rounded-[2.1rem] border-[5px] border-slate-800 bg-slate-950 p-2 shadow-xl dark:border-slate-700">
            {/* Top Punch-Hole Camera + Status Bar */}
            <div className="relative overflow-hidden rounded-[1.55rem] bg-[var(--bg-primary)]">
              <div className="flex items-center justify-between bg-slate-950 px-4 py-1.5 text-[10px] font-medium text-slate-300">
                <span className="font-tech">9:41</span>
                <span className="h-2.5 w-2.5 rounded-full bg-slate-800 ring-1 ring-slate-700" aria-hidden="true" />
                <span className="font-tech">5G</span>
              </div>

              {nativeScreenshotPath ? (
                <div className="relative aspect-[9/16] w-full">
                  <Image
                    src={nativeScreenshotPath}
                    alt={`${appName} native Android screen`}
                    fill
                    sizes="240px"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                /* Honest React Native / Expo APK Build Preview (not faking a native screenshot) */
                <div className="flex aspect-[9/14.8] flex-col justify-between p-3.5 text-left">
                  <div>
                    <div className={`rounded-xl bg-gradient-to-br ${styles.header} p-3 text-white shadow-xs`}>
                      <div className="flex items-center justify-between">
                        <span className="font-tech text-[9px] uppercase tracking-wider opacity-85">
                          Expo React Native APK
                        </span>
                        <Smartphone className="h-3.5 w-3.5 opacity-90" aria-hidden="true" />
                      </div>
                      <p className="mt-1.5 text-sm font-bold leading-tight">{appName}</p>
                    </div>

                    <p className="mt-3 font-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Key Mobile Workflows
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {screens.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 text-[11px] leading-snug text-[var(--text-primary)]"
                        >
                          <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-center font-tech text-[9px] text-[var(--text-muted)]">
                    Android APK Ready · Installable Build
                  </div>
                </div>
              )}

              {/* Bottom Android Gesture Pill */}
              <div className="flex justify-center bg-[var(--bg-elevated)] py-2">
                <span className="h-1 w-16 rounded-full bg-slate-400/60" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Prominent Android APK Download CTA */}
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
