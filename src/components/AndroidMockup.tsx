"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Home,
  LayoutDashboard,
  MapPin,
  Package,
  PieChart,
  QrCode,
  Receipt,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Wallet,
} from "lucide-react";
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
    pill: "border-[#3B82F6]/40 bg-[#2563EB]/15 text-[#93C5FD]",
    header: "from-[#2563EB] to-[#1D4ED8]",
    button: "bg-[#2563EB] hover:bg-[#3B82F6] text-white",
    activeTab: "text-[#F8FAFC] border-[#3B82F6]/70 bg-[#2563EB]/25",
    dot: "bg-[#38BDF8]",
    navActive: "text-[#38BDF8]",
    badge: "border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]",
  },
  indigo: {
    pill: "border-[#818CF8]/40 bg-[#818CF8]/15 text-[#C7D2FE]",
    header: "from-[#4F46E5] to-[#1E293B]",
    button: "bg-[#4F46E5] hover:bg-[#6366F1] text-white",
    activeTab: "text-[#F8FAFC] border-[#818CF8]/70 bg-[#818CF8]/25",
    dot: "bg-[#818CF8]",
    navActive: "text-[#818CF8]",
    badge: "border-[#818CF8]/30 bg-[#818CF8]/12 text-[#C7D2FE]",
  },
  emerald: {
    pill: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
    header: "from-emerald-600 to-teal-700",
    button: "bg-emerald-600 hover:bg-emerald-500 text-white",
    activeTab: "text-emerald-100 border-emerald-500/70 bg-emerald-500/20",
    dot: "bg-emerald-400",
    navActive: "text-emerald-400",
    badge: "border-emerald-500/30 bg-emerald-500/12 text-emerald-300",
  },
};

export function AndroidIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.637.637 0 0 0-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67a.643.643 0 0 0-.87-.2c-.28.18-.37.54-.22.83L6.4 9.48A10.81 10.81 0 0 0 1 18h22a10.81 10.81 0 0 0-5.4-8.52ZM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z" />
    </svg>
  );
}

function getTabIcon(screenId: string) {
  switch (screenId) {
    case "qp-c-home":
      return Home;
    case "qp-c-catalog":
      return Store;
    case "qp-c-cart":
      return ShoppingBag;
    case "qp-c-orders":
      return QrCode;
    case "qp-m-overview":
      return LayoutDashboard;
    case "qp-m-orders":
      return Clock;
    case "qp-m-products":
      return Package;
    case "qp-m-verify":
      return ShieldCheck;
    case "sw-dashboard":
      return Wallet;
    case "sw-transactions":
      return Receipt;
    case "sw-budgets":
      return PieChart;
    case "sw-insights":
      return Sparkles;
    default:
      return BarChart3;
  }
}

/**
 * Renders structured product UI blocks grounded strictly in the real Expo screen flows
 * (without inventing user account balances, order counts, or fake store screenshots).
 */
function ScreenProductVisual({
  screen,
  accentColor,
}: {
  screen: AndroidScreenSpec;
  accentColor: "blue" | "indigo" | "emerald";
}) {
  const styles = ACCENT_MAP[accentColor];

  const visualSurface = (() => {
    switch (screen.id) {
      case "qp-c-home":
        return (
          <div className="space-y-2">
            <div className="flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0d1526] px-2.5 py-1.5 text-[10px] text-slate-400">
              <Search className="h-3 w-3 text-blue-400" aria-hidden="true" />
              <span className="truncate">Search items, shops, categories...</span>
            </div>
            <div className="flex items-center gap-1.5 text-[9px]">
              <span className="inline-flex items-center gap-1 rounded-md border border-blue-500/35 bg-blue-500/15 px-2 py-0.5 text-blue-300">
                <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
                City Filter
              </span>
              <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                Open Now
              </span>
            </div>
          </div>
        );

      case "qp-c-catalog":
        return (
          <div className="space-y-1.5">
            <div className="flex gap-1 text-[9px]">
              {["All", "Grocery", "Bakery", "Pharmacy"].map((cat, idx) => (
                <span
                  key={cat}
                  className={`rounded-md px-2 py-0.5 ${
                    idx === 0
                      ? "bg-blue-600 font-semibold text-white"
                      : "border border-slate-700/70 bg-[#0d1526] text-slate-400"
                  }`}
                >
                  {cat}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {["Live Stock", "Pre-Order Bag"].map((tag) => (
                <div
                  key={tag}
                  className="rounded-lg border border-slate-800 bg-[#0e1628] px-2 py-1.5 text-[9px] text-slate-300"
                >
                  <div className="h-1.5 w-10 rounded-full bg-blue-500/40" />
                  <p className="mt-1 font-medium">{tag}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case "qp-c-cart":
        return (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#0e1628] px-2.5 py-1.5 text-[9.5px] text-slate-200">
              <span>Pickup Basket</span>
              <span className="rounded bg-blue-500/20 px-1.5 py-0.5 font-tech text-[8.5px] text-blue-300">
                0 Delivery Fee
              </span>
            </div>
            <div className="rounded-lg bg-blue-600/90 py-1.5 text-center text-[10px] font-semibold text-white">
              Submit Store Pre-Order →
            </div>
          </div>
        );

      case "qp-c-orders":
        return (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-1 text-[8.5px] font-semibold">
              {["Pending", "Preparing", "Ready"].map((st, idx) => (
                <span
                  key={st}
                  className={`flex-1 rounded-md py-1 text-center ${
                    idx === 2
                      ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                      : "bg-[#111a2e] text-slate-300"
                  }`}
                >
                  {st}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-center gap-1.5 rounded-lg border border-blue-500/30 bg-[#0d1528] py-1.5 font-tech text-[10px] tracking-[0.22em] text-blue-300">
              <span>6-DIGIT OTP PASS</span>
            </div>
          </div>
        );

      case "qp-m-overview":
        return (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between rounded-lg border border-indigo-500/30 bg-[#10182d] px-2.5 py-1.5 text-[9.5px]">
              <span className="font-medium text-slate-200">Store Availability</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 font-tech text-[8.5px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                OPEN
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[9px]">
              <div className="rounded-lg border border-slate-800 bg-[#0f1628] px-2 py-1.5 text-slate-300">
                Queue Monitor
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0f1628] px-2 py-1.5 text-slate-300">
                Counter Pickup
              </div>
            </div>
          </div>
        );

      case "qp-m-orders":
        return (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#10182d] px-2.5 py-1.5 text-[9.5px] text-slate-200">
              <span>Pre-Order Queue</span>
              <span className="font-tech text-[8.5px] text-indigo-300">Live Sync</span>
            </div>
            <div className="flex gap-1.5 text-[9px] font-semibold">
              <span className="flex-1 rounded-md bg-indigo-600 py-1 text-center text-white">
                Mark Preparing
              </span>
              <span className="flex-1 rounded-md border border-slate-700 bg-[#0f1628] py-1 text-center text-slate-300">
                Ready
              </span>
            </div>
          </div>
        );

      case "qp-m-products":
        return (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#10182d] px-2.5 py-1.5 text-[9.5px] text-slate-200">
              <span>Catalog Items</span>
              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-tech text-[8.5px] text-emerald-300">
                In Stock
              </span>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#0f1628] px-2.5 py-1.5 text-[9px] text-slate-400">
              Price · Category · Stock Sync
            </div>
          </div>
        );

      case "qp-m-verify":
        return (
          <div className="space-y-2">
            <div className="flex justify-center gap-1">
              {[1, 2, 3, 4, 5, 6].map((slot) => (
                <span
                  key={slot}
                  className="flex h-6 w-6 items-center justify-center rounded-md border border-indigo-500/40 bg-[#0d1528] font-tech text-[10px] text-indigo-300"
                >
                  •
                </span>
              ))}
            </div>
            <div className="rounded-lg bg-indigo-600 py-1.5 text-center text-[9.5px] font-semibold text-white">
              Verify &amp; Complete Pickup
            </div>
          </div>
        );

      case "sw-dashboard":
        return (
          <div className="space-y-2">
            <div className="grid grid-cols-2 rounded-lg bg-[#0d1526] p-0.5 text-[9px] font-semibold">
              <span className="rounded-md bg-emerald-600/90 py-1 text-center text-white">
                Personal
              </span>
              <span className="py-1 text-center text-slate-400">Family Space</span>
            </div>
            <div className="space-y-1.5 rounded-lg border border-slate-800 bg-[#0f172a] p-2">
              <div className="flex items-center justify-between text-[9px] text-slate-300">
                <span>Available Budget</span>
                <span className="font-tech text-[8.5px] text-emerald-400">Tracked</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-3/4 rounded-full bg-emerald-500" />
              </div>
              <div className="flex items-center justify-between pt-0.5 text-[9px] text-slate-400">
                <span>Reserved Savings</span>
                <span className="font-tech text-[8.5px] text-sky-400">Separated</span>
              </div>
            </div>
          </div>
        );

      case "sw-transactions":
        return (
          <div className="space-y-1.5">
            <div className="flex gap-1 text-[9px]">
              {["All", "Income", "Expense"].map((t, i) => (
                <span
                  key={t}
                  className={`flex-1 rounded-md py-1 text-center font-medium ${
                    i === 0
                      ? "bg-emerald-600/90 text-white"
                      : "border border-slate-800 bg-[#0f172a] text-slate-400"
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#0f172a] px-2.5 py-1.5 text-[9px] text-slate-300">
              INR Ledger · Category &amp; Receipt Storage
            </div>
          </div>
        );

      case "sw-budgets":
        return (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-[9px]">
              <span className="flex-1 rounded-md border border-emerald-500/35 bg-emerald-500/15 py-1 text-center text-emerald-300">
                Healthy
              </span>
              <span className="flex-1 rounded-md border border-amber-500/35 bg-amber-500/15 py-1 text-center text-amber-300">
                Warning
              </span>
              <span className="flex-1 rounded-md border border-rose-500/35 bg-rose-500/15 py-1 text-center text-rose-300">
                Exceeded
              </span>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#0f172a] px-2.5 py-1.5 text-[9px] text-slate-300">
              Monthly Cap &amp; Category Thresholds
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-[9.5px] font-medium text-emerald-300">
              <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Gemini AI Spending Summary</span>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#0f172a] px-2.5 py-1.5 text-[9px] text-slate-300">
              Server-side POST /api/ai/insights · RLS
            </div>
          </div>
        );
    }
  })();

  return (
    <div className="flex aspect-[9/14.2] flex-col justify-between p-3 text-left">
      <div className="space-y-2.5">
        <div className={`rounded-xl bg-gradient-to-br ${styles.header} p-2.5 text-white shadow-sm`}>
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-tech text-[8.5px] uppercase tracking-wider opacity-85">
              {screen.routeFile}
            </span>
            <CheckCircle2 className="h-3 w-3 shrink-0 opacity-90" aria-hidden="true" />
          </div>
          <p className="mt-1 text-xs font-bold leading-snug sm:text-[13px]">
            {screen.screenTitle}
          </p>
        </div>

        {/* Source-grounded UI structure */}
        {visualSurface}

        {/* Verified module behaviors */}
        <ul className="space-y-1">
          {screen.modules.slice(0, 2).map((mod) => (
            <li
              key={mod}
              className="flex items-start gap-1.5 rounded-lg border border-slate-800/90 bg-[#0e1526] px-2 py-1.5 text-[10px] leading-snug text-slate-200"
            >
              <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`} />
              <span>{mod}</span>
            </li>
          ))}
        </ul>
      </div>

      <div
        className={`rounded-md border px-2 py-1 text-center font-tech text-[8.5px] tracking-wide ${styles.badge}`}
      >
        Expo App Flow Preview · Native APK
      </div>
    </div>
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

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  return (
    <m.div
      data-testid={`${testIdPrefix}-card`}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: EASE_CURVE }}
      className="flex h-full flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#111726] p-4 shadow-md transition-colors hover:border-[#334155] sm:p-6"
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

        <h4 className="mt-3 text-lg font-bold text-[var(--text-primary)] sm:text-xl">
          {appName}
        </h4>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>

        {/* Single-Row 4-Column Interactive Screen Switcher + Counter */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Screen Explorer
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={`Previous ${appName} screen`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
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
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            role="tablist"
            aria-label={`${appName} screens`}
            onKeyDown={handleTabKeyDown}
            className="flex flex-wrap gap-1.5 sm:grid sm:grid-cols-4 sm:gap-1"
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
                  className={`whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-center text-[11px] font-semibold transition-colors sm:px-1.5 ${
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
        </div>

        {/* Realistic Android Smartphone Hardware Frame */}
        <div className="mx-auto mt-4 w-full max-w-[292px]">
          <div className="relative">
            {/* Hardware side volume & power buttons (right bezel) */}
            <span
              aria-hidden="true"
              className="absolute -right-[3px] top-20 h-9 w-[3px] rounded-r-sm bg-slate-600/90"
            />
            <span
              aria-hidden="true"
              className="absolute -right-[3px] top-32 h-6 w-[3px] rounded-r-sm bg-slate-600/90"
            />

            <div className="relative rounded-[2.15rem] border-[5px] border-[#334155] bg-[#06080F] p-2 shadow-2xl">
              <div className="relative overflow-hidden rounded-[1.6rem] bg-[#070b14]">
                {current.nativeScreenshotPath ? (
                  <m.div
                    key={current.id}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0.65 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.16, ease: EASE_CURVE }}
                    className="relative aspect-[9/20] w-full bg-[#06080F]"
                  >
                    <Image
                      src={current.nativeScreenshotPath}
                      alt={`${appName} — ${current.screenTitle}`}
                      fill
                      sizes="(max-width: 767px) 292px, 292px"
                      quality={85}
                      loading="lazy"
                      className="object-contain"
                    />
                  </m.div>
                ) : (
                  <>
                    {/* Android Status Bar + Punch-Hole Camera for structural previews */}
                    <div className="flex items-center justify-between bg-[#060911] px-4 py-1.5 text-[10px] font-medium text-slate-300">
                      <span className="font-tech">9:41</span>
                      <span
                        className="h-2.5 w-2.5 rounded-full bg-slate-800 ring-1 ring-slate-700"
                        aria-hidden="true"
                      />
                      <span className="font-tech">5G</span>
                    </div>

                    <AnimatePresence mode="wait">
                      <m.div
                        key={current.id}
                        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -10 }}
                        transition={{ duration: 0.2, ease: EASE_CURVE }}
                      >
                        <ScreenProductVisual screen={current} accentColor={accentColor} />
                      </m.div>
                    </AnimatePresence>

                    {/* Interactive Bottom Android Icon Navigation Bar */}
                    <div className="grid grid-cols-4 border-t border-slate-800 bg-[#060911] px-1 py-1.5">
                      {screens.map((screen, idx) => {
                        const selected = idx === activeIndex;
                        const TabIcon = getTabIcon(screen.id);
                        return (
                          <button
                            key={`tab-${screen.id}`}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            className={`flex flex-col items-center gap-0.5 truncate px-1 py-0.5 text-center font-tech text-[8.5px] font-semibold transition-colors ${
                              selected
                                ? styles.navActive
                                : "text-slate-500 hover:text-slate-300"
                            }`}
                          >
                            <TabIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="truncate">{screen.tabLabel}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Android Gesture Navigation Pill */}
                    <div className="flex justify-center bg-[#060911] pb-2 pt-0.5">
                      <span className="h-1 w-16 rounded-full bg-slate-600/70" aria-hidden="true" />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Authentic Active Screen Caption + Dot Indicators */}
        <div className="mx-auto mt-3.5 max-w-[310px] space-y-2 text-center">
          <div className="flex items-center justify-center gap-1.5">
            {screens.map((screen, idx) => (
              <button
                key={`dot-${screen.id}`}
                type="button"
                aria-label={`View ${screen.tabLabel}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeIndex ? `w-5 ${styles.dot}` : "w-1.5 bg-[#334155] hover:bg-[#64748B]"
                }`}
              />
            ))}
          </div>
          <p className="text-xs font-semibold text-[#F8FAFC]">{current.screenTitle}</p>
          <p className="text-[11px] leading-relaxed text-[#94A3B8]">{current.summary}</p>
          {current.nativeScreenshotPath ? (
            <span
              className={`inline-block rounded-full border px-2.5 py-0.5 font-tech text-[10px] font-medium ${styles.badge}`}
            >
              Genuine Android Capture · Expo APK
            </span>
          ) : null}
        </div>
      </div>

      {/* Prominent Android APK Download Button */}
      <div className="mt-5 pt-2">
        <m.a
          href={apkHref}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={prefersReduced ? undefined : { scale: 1.02 }}
          whileTap={prefersReduced ? undefined : { scale: 0.98 }}
          className={`btn-shimmer flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold shadow-sm transition-colors sm:text-sm ${styles.button}`}
        >
          <AndroidIcon className="h-4 w-4" />
          <span>{apkLabel}</span>
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
        </m.a>
      </div>
    </m.div>
  );
}
