"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Globe,
  Monitor,
  ShieldAlert,
  Store,
  Users,
} from "lucide-react";
import { FEATURED_PROJECTS, FeaturedProject, ProjectLink } from "@/data/portfolio";
import { scrollToHashTarget } from "@/lib/navigation";
import { AndroidIcon, AndroidMockup, AndroidScreenSpec } from "./AndroidMockup";
import { GitHubIcon } from "./BrandIcons";
import {
  EASE_CURVE,
  ImageClipReveal,
  InteractiveTiltCard,
  Reveal,
  SectionHeader,
} from "./MotionPrimitives";

export interface OptionalProjectAssets {
  quickpickCustomerScreens: Record<string, string>;
  quickpickMerchantScreens: Record<string, string>;
  spendwiseAndroidScreens: Record<string, string>;
  buybasketScreens: string[];
}

function getLinkIcon(kind: ProjectLink["kind"]) {
  switch (kind) {
    case "github":
      return GitHubIcon;
    case "apk":
    case "apk-customer":
    case "apk-merchant":
      return AndroidIcon;
    case "merchant":
      return Store;
    case "admin":
      return ShieldAlert;
    default:
      return Globe;
  }
}

function ProjectHeadingWithGitHub({
  title,
  githubUrl,
  projectName,
}: {
  title: string;
  githubUrl?: string;
  projectName: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-3.5 gap-y-2 md:flex-nowrap">
      <h3 className="type-project min-w-0 font-bold text-[var(--text-primary)]">
        {title}
      </h3>
      {githubUrl ? (
        <m.a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="View GitHub Repository"
          aria-label={`View ${projectName} GitHub Repository`}
          whileHover={prefersReduced ? undefined : { scale: 1.04, y: -1 }}
          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#334155] bg-[#161E31] px-3 py-1.5 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </m.a>
      ) : null}
    </div>
  );
}

function ProjectLinksBar({ links }: { links: ProjectLink[] }) {
  const prefersReduced = useReducedMotion();
  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2.5">
      {links.map((link, idx) => {
        const Icon = getLinkIcon(link.kind);
        const isPrimary = idx === 0;
        const isApk = link.kind.startsWith("apk");
        return (
          <m.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
              isPrimary
                ? "btn-shimmer bg-[var(--accent-primary)] text-white shadow-sm hover:opacity-95"
                : isApk
                  ? "btn-shimmer border border-[var(--accent-secondary)]/40 bg-[var(--accent-secondary-soft)] text-indigo-300 hover:border-[var(--accent-secondary)]"
                  : "border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-blue-300"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{link.label}</span>
            <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
          </m.a>
        );
      })}
    </div>
  );
}

function ProjectHeaderResources({
  items,
}: {
  items: { label: string; href: string; Icon: React.ComponentType<{ className?: string }> }[];
}) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {items.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#1E293B] bg-[#161E31] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#38BDF8] hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
        >
          <Icon className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
          <span>{label}</span>
          <ExternalLink className="h-3 w-3 shrink-0 opacity-60" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

function BrowserFrame({
  src,
  alt,
  caption,
  aspectClass = "aspect-[16/10]",
}: {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
}) {
  return (
    <div className="group/img min-w-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] shadow-md">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[#0b0f19] px-3.5 py-2">
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        {caption ? (
          <span className="min-w-0 truncate pl-2 font-tech text-[11px] text-[var(--text-muted)]">
            {caption}
          </span>
        ) : null}
      </div>
      <div className={`relative ${aspectClass} w-full overflow-hidden bg-[#0b0f19]`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1023px) 92vw, 720px"
          quality={85}
          loading="lazy"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover/img:scale-[1.03]"
        />
      </div>
    </div>
  );
}

function QuickPickCard({
  project,
  assets,
}: {
  project: FeaturedProject;
  assets: OptionalProjectAssets;
}) {
  const webSurfaces = (project.surfaces || []).filter((s) => Boolean(s.imagePath));
  const [activeId, setActiveId] = useState(webSurfaces[0]?.id || "customer-web");
  const [mobileAndroidTab, setMobileAndroidTab] = useState<"customer" | "merchant">("customer");
  const prefersReduced = useReducedMotion();
  const activeIdx = Math.max(
    0,
    webSurfaces.findIndex((s) => s.id === activeId)
  );
  const active = webSurfaces[activeIdx] || webSurfaces[0];

  const handleWebTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (webSurfaces.length === 0) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveId(webSurfaces[(activeIdx + 1) % webSurfaces.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveId(webSurfaces[(activeIdx - 1 + webSurfaces.length) % webSurfaces.length].id);
    }
  };

  const webAndRepoLinks = project.links.filter((l) => !l.kind.startsWith("apk"));

  const customerAndroidScreens: AndroidScreenSpec[] = [
    {
      id: "qp-c-home",
      tabLabel: "Home",
      screenTitle: "Home — Nearby Shop Discovery",
      routeFile: "(customer)/index.tsx",
      summary: "Nearby shop discovery, natural-language AI search, pickup city filter, and popular store categories.",
      modules: [
        "Pickup city & GPS neighborhood selector",
        "AI natural-language item & shop search",
        "Popular categories & open-for-pickup stores",
      ],
      nativeScreenshotPath: assets.quickpickCustomerScreens["qp-c-home"],
    },
    {
      id: "qp-c-cart",
      tabLabel: "Cart",
      screenTitle: "Cart — Pre-Order Checkout",
      routeFile: "(customer)/cart.tsx",
      summary: "Order items, item quantities, pickup date & time scheduling, shopkeeper notes, and payment selection.",
      modules: [
        "Item quantity controls & store line totals",
        "Pickup date & time slot selector",
        "Cash at shop / pay-at-pickup & demo UPI options",
      ],
      nativeScreenshotPath: assets.quickpickCustomerScreens["qp-c-cart"],
    },
    {
      id: "qp-c-orders",
      tabLabel: "Orders",
      screenTitle: "Orders — Customer Order History",
      routeFile: "(customer)/orders.tsx",
      summary: "Customer order history tracking shop names, order totals, fulfillment status badges, and pickup OTP.",
      modules: [
        "Order history cards with status badges",
        "Quick-access 6-digit Pickup OTP display",
        "Live order refresh from NestJS backend",
      ],
      nativeScreenshotPath: assets.quickpickCustomerScreens["qp-c-orders"],
    },
    {
      id: "qp-c-pickup",
      tabLabel: "Pickup Pass",
      screenTitle: "Pickup Pass — Order Detail & OTP",
      routeFile: "(customer)/order/[id].tsx",
      summary: "Order-detail pass displaying 6-digit pickup verification OTP, live tracking steps, and collection instructions.",
      modules: [
        "Highlighted 6-digit pickup verification OTP",
        "Multi-stage status tracking (Accepted → Ready)",
        "Store address & counter collection instructions",
      ],
      nativeScreenshotPath: assets.quickpickCustomerScreens["qp-c-pickup"],
    },
  ];

  const merchantAndroidScreens: AndroidScreenSpec[] = [
    {
      id: "qp-m-overview",
      tabLabel: "Overview",
      screenTitle: "Overview — Merchant Operations Dashboard",
      routeFile: "(merchant)/index.tsx",
      summary: "Approved shop dashboard showing storefront availability, daily summary, and live order stage counts.",
      modules: [
        "Pause/open storefront pickup toggle",
        "Pending, Confirmed, Preparing & Ready counters",
        "Direct shortcut to 6-digit pickup verification",
      ],
      nativeScreenshotPath: assets.quickpickMerchantScreens["qp-m-overview"],
    },
    {
      id: "qp-m-orders",
      tabLabel: "Orders",
      screenTitle: "Orders — Incoming Queue & Management",
      routeFile: "(merchant)/orders.tsx",
      summary: "Searchable incoming order queue filtered by stage with item breakdown and verified pickup OTPs.",
      modules: [
        "Filter pills (All, Pending, Confirmed, Preparing, Ready)",
        "Order items, pickup timing & payment mode",
        "Customer contact details blurred for privacy",
      ],
      nativeScreenshotPath: assets.quickpickMerchantScreens["qp-m-orders"],
    },
    {
      id: "qp-m-verify",
      tabLabel: "Verify",
      screenTitle: "Verify — Six-Digit Pickup Handover",
      routeFile: "(merchant)/verify.tsx",
      summary: "Counter handover workflow verifying the customer's 6-digit Express Pickup Pass against Ready orders.",
      modules: [
        "6-digit counter OTP verification input",
        "Server-side order readiness & store ownership check",
        "Awaiting counter pickup queue list",
      ],
      nativeScreenshotPath: assets.quickpickMerchantScreens["qp-m-verify"],
    },
    {
      id: "qp-m-products",
      tabLabel: "Products",
      screenTitle: "Products — Catalog & Inventory",
      routeFile: "(merchant)/products.tsx",
      summary: "Store product catalog with category filters, live stock quantities, pricing, and quick enable/disable actions.",
      modules: [
        "Searchable & category-filtered catalog list",
        "Stock quantity badges, unit pricing & + Add Product",
        "One-tap Enable/Disable & Edit store controls",
      ],
      nativeScreenshotPath: assets.quickpickMerchantScreens["qp-m-products"],
    },
  ];

  return (
    <InteractiveTiltCard className="group/tilt rounded-3xl">
      <article
        id={project.slug}
        data-project-order="1"
        className="surface-card rounded-3xl border-[var(--accent-primary)]/30 p-6 sm:p-8"
      >
        <div className="border-b border-[var(--border-subtle)] pb-6">
          <div className="w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[var(--accent-primary)] px-3 py-1 font-tech text-xs font-bold text-white">
                PROJECT {project.index}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                {project.category}
              </span>
            </div>
            <ProjectHeadingWithGitHub
              title={project.title}
              githubUrl={project.githubUrl}
              projectName={project.shortTitle}
            />
            <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
              {project.tagline}
            </p>

            {/* Compact Multi-Application Resource Strip */}
            <ProjectHeaderResources
              items={[
                {
                  label: "Customer Website",
                  href: "https://quickpick-platform.vercel.app",
                  Icon: Globe,
                },
                {
                  label: "Merchant Portal",
                  href: "https://quickpick-platform.vercel.app/merchant",
                  Icon: Store,
                },
                {
                  label: "Admin Portal",
                  href: "https://quickpick-platform.vercel.app/admin",
                  Icon: ShieldAlert,
                },
                {
                  label: "GitHub",
                  href: "https://github.com/SatwikaBehara99/quickpick-platform",
                  Icon: GitHubIcon,
                },
              ]}
            />
          </div>
        </div>

        {/* Web Portals Showcase */}
        <div className="mt-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="font-tech text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Web Ecosystem (Customer · Merchant · Admin)
            </p>
          </div>

          <div
            role="tablist"
            aria-label="QuickPick Web Surfaces"
            onKeyDown={handleWebTabKeyDown}
            className="flex flex-wrap gap-2"
          >
            {webSurfaces.map((surface) => {
              const selected = surface.id === activeId;
              return (
                <button
                  key={surface.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveId(surface.id)}
                  className={`relative inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    selected
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-sm"
                      : "border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Monitor className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10">{surface.label}</span>
                </button>
              );
            })}
          </div>

          {active && active.imagePath ? (
            <AnimatePresence mode="wait">
              <m.div
                key={active.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.26, ease: EASE_CURVE }}
                className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-center"
              >
                <div className="min-w-0 lg:col-span-7">
                  <BrowserFrame
                    src={active.imagePath}
                    alt={active.imageAlt || active.title}
                    caption={active.link?.href.replace("https://", "")}
                  />
                </div>

                <div className="min-w-0 space-y-4 lg:col-span-5">
                  <h4 className="text-xl font-bold text-[var(--text-primary)]">{active.title}</h4>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {active.description}
                  </p>
                  <ul className="space-y-2">
                    {active.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {active.link ? (
                    <a
                      href={active.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400"
                    >
                      <span>{active.link.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </m.div>
            </AnimatePresence>
          ) : null}
        </div>

        {/* Dedicated Interactive Android Applications Subsection */}
        <div
          id="quickpick-android"
          className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-section)] p-4 sm:p-6"
        >
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-tech text-xs font-semibold uppercase tracking-wider text-blue-400">
                Dedicated Mobile Clients
              </p>
              <h4 className="mt-1 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                Android Applications
              </h4>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              Genuine screen captures from the published QuickPick Customer &amp; Merchant Android APKs sharing live inventory and OTP pickup verification via the centralized NestJS API.
            </p>
          </div>

          {/* Mobile Customer / Merchant App Toggle (< md) */}
          <div
            role="tablist"
            aria-label="QuickPick Android Applications Switcher"
            className="mb-4 grid grid-cols-2 gap-1.5 rounded-xl border border-[#1E293B] bg-[#06080F] p-1 md:hidden"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileAndroidTab === "customer"}
              onClick={() => setMobileAndroidTab("customer")}
              className={`min-h-[40px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                mobileAndroidTab === "customer"
                  ? "bg-[#2563EB] text-white shadow-sm"
                  : "text-[#94A3B8] hover:text-[#F8FAFC]"
              }`}
            >
              Customer App
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileAndroidTab === "merchant"}
              onClick={() => setMobileAndroidTab("merchant")}
              className={`min-h-[40px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                mobileAndroidTab === "merchant"
                  ? "bg-[#4F46E5] text-white shadow-sm"
                  : "text-[#94A3B8] hover:text-[#F8FAFC]"
              }`}
            >
              Merchant App
            </button>
          </div>

          <div className="md:hidden">
            {mobileAndroidTab === "customer" ? (
              <AndroidMockup
                appName="QuickPick Customer App"
                packageName="com.quickpick.customer"
                roleLabel="Customer Mobile App"
                accentColor="blue"
                description="Customer-facing Android application for neighborhood shop discovery, live catalog browsing, pre-orders, and 6-digit pickup verification."
                screens={customerAndroidScreens}
                apkHref="https://expo.dev/artifacts/eas/g3SuCZdwWTvMgDo1n_CAX-INrxWDvrK22C5Eb8_PzAk.apk"
                apkLabel="Download Customer APK"
                testIdPrefix="quickpick-customer-android-mobile"
              />
            ) : (
              <AndroidMockup
                appName="QuickPick Merchant App"
                packageName="com.quickpick.merchant"
                roleLabel="Merchant Mobile App"
                accentColor="indigo"
                description="Merchant-facing Android application for incoming order management, inventory updates, store availability, and counter pickup OTP verification."
                screens={merchantAndroidScreens}
                apkHref="https://expo.dev/artifacts/eas/FrWHKcxEsrb9Z-jAwwQ8T2eHO8Me9cPN0YmzuTYUaNI.apk"
                apkLabel="Download Merchant APK"
                testIdPrefix="quickpick-merchant-android-mobile"
              />
            )}
          </div>

          {/* Desktop & Tablet Side-by-Side Presentation (>= md) */}
          <div className="hidden gap-5 md:grid md:grid-cols-2">
            <AndroidMockup
              appName="QuickPick Customer App"
              packageName="com.quickpick.customer"
              roleLabel="Customer Mobile App"
              accentColor="blue"
              description="Customer-facing Android application for neighborhood shop discovery, live catalog browsing, pre-orders, and 6-digit pickup verification."
              screens={customerAndroidScreens}
              apkHref="https://expo.dev/artifacts/eas/g3SuCZdwWTvMgDo1n_CAX-INrxWDvrK22C5Eb8_PzAk.apk"
              apkLabel="Download Customer APK"
              testIdPrefix="quickpick-customer-android"
            />

            <AndroidMockup
              appName="QuickPick Merchant App"
              packageName="com.quickpick.merchant"
              roleLabel="Merchant Mobile App"
              accentColor="indigo"
              description="Merchant-facing Android application for incoming order management, inventory updates, store availability, and counter pickup OTP verification."
              screens={merchantAndroidScreens}
              apkHref="https://expo.dev/artifacts/eas/FrWHKcxEsrb9Z-jAwwQ8T2eHO8Me9cPN0YmzuTYUaNI.apk"
              apkLabel="Download Merchant APK"
              testIdPrefix="quickpick-merchant-android"
            />
          </div>
        </div>

        {/* Summary, Tech & Web Links */}
        <div className="mt-6 space-y-4 border-t border-[var(--border-subtle)] pt-5">
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-tech text-xs text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
          <ProjectLinksBar links={webAndRepoLinks} />
        </div>
      </article>
    </InteractiveTiltCard>
  );
}

function SpendWiseCard({
  project,
  assets,
}: {
  project: FeaturedProject;
  assets: OptionalProjectAssets;
}) {
  const webAndRepoLinks = project.links.filter((l) => !l.kind.startsWith("apk"));

  const spendwiseAndroidScreens: AndroidScreenSpec[] = [
    {
      id: "sw-dashboard",
      tabLabel: "Dashboard",
      screenTitle: "Financial Dashboard",
      routeFile: "(tabs)/dashboard.tsx",
      summary: "Personal & shared workspace overview separating Available Budget from Reserved Savings.",
      modules: [
        "Personal & Family workspace switcher",
        "Available Budget vs. Reserved Savings summary",
        "Category breakdown & monthly bar charts",
      ],
      nativeScreenshotPath: assets.spendwiseAndroidScreens["sw-dashboard"],
    },
    {
      id: "sw-transactions",
      tabLabel: "Ledger",
      screenTitle: "Income & Expenses",
      routeFile: "(tabs)/transactions.tsx",
      summary: "Filterable income and expense transaction tracking in INR formatting.",
      modules: [
        "Create, edit & filter income/expense records",
        "Category, type & date-range filtering",
        "Supabase Storage receipt attachment support",
      ],
      nativeScreenshotPath: assets.spendwiseAndroidScreens["sw-transactions"],
    },
    {
      id: "sw-budgets",
      tabLabel: "Budgets",
      screenTitle: "Budget Overview",
      routeFile: "(tabs)/budgets.tsx",
      summary: "Monthly overall spending cap and per-category budget threshold alerts.",
      modules: [
        "Overall monthly spending budget cap",
        "Category-level limits without double-counting",
        "Healthy / warning / exceeded alert states",
      ],
      nativeScreenshotPath: assets.spendwiseAndroidScreens["sw-budgets"],
    },
    {
      id: "sw-insights",
      tabLabel: "Insights",
      screenTitle: "Analytics & Gemini AI",
      routeFile: "(tabs)/analytics.tsx · insights.tsx",
      summary: "Visual spending analytics paired with server-side Google Gemini recommendations.",
      modules: [
        "Server-side POST /api/ai/insights orchestration",
        "Spending pattern summaries & savings tips",
        "Protected by Supabase Auth & PostgreSQL RLS",
      ],
      nativeScreenshotPath: assets.spendwiseAndroidScreens["sw-insights"],
    },
  ];

  return (
    <InteractiveTiltCard className="group/tilt rounded-3xl">
      <article
        id={project.slug}
        data-project-order={Number(project.index)}
        className="surface-card rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1 font-tech text-xs font-bold text-blue-400">
            PROJECT {project.index}
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {project.category}
          </span>
        </div>

        <ProjectHeadingWithGitHub
          title={project.title}
          githubUrl={project.githubUrl}
          projectName={project.shortTitle}
        />
        <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          {project.tagline}
        </p>

        <ProjectHeaderResources
          items={[
            {
              label: "Live Website",
              href: "https://spend-wise-ai-2z5l.vercel.app",
              Icon: Globe,
            },
            {
              label: "GitHub",
              href: "https://github.com/SatwikaBehara99/SpendWiseAI",
              Icon: GitHubIcon,
            },
          ]}
        />

        {/* Dual-Platform Showcase */}
        <div className="mt-6 grid gap-7 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-tech text-xs font-semibold text-[var(--text-primary)]">
                <Monitor className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                Web Application
              </span>
              <span className="font-tech text-[11px] text-[var(--text-muted)]">
                Next.js · Supabase RLS · Gemini
              </span>
            </div>

            {project.screenshot ? (
              <ImageClipReveal>
                <BrowserFrame
                  src={project.screenshot.path}
                  alt={project.screenshot.alt}
                  caption={project.screenshot.caption}
                />
              </ImageClipReveal>
            ) : null}

            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.96rem]">
              {project.description}
            </p>

            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-tech text-xs text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <ProjectLinksBar links={webAndRepoLinks} />
          </div>

          <div className="min-w-0 space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 font-tech text-xs font-semibold text-emerald-300">
                <AndroidIcon className="h-3.5 w-3.5" />
                Android Application
              </span>
              <span className="font-tech text-[11px] text-[var(--text-muted)]">
                React Native · Expo
              </span>
            </div>

            <AndroidMockup
              appName="SpendWise AI Android App"
              packageName="com.satwikabehara99.spendwiseai"
              roleLabel="Android Companion"
              accentColor="emerald"
              description="Cross-platform mobile client synced to the same Supabase PostgreSQL workspace for expense logging, budget tracking, analytics, and Gemini AI insights."
              screens={spendwiseAndroidScreens}
              apkHref="https://expo.dev/artifacts/eas/kbHhoWWXYLG5Ka42Ql2_7kuphTfIMOiOKd1bspgNqHk.apk"
              apkLabel="Download Android APK"
              testIdPrefix="spendwise-android"
            />
          </div>
        </div>
      </article>
    </InteractiveTiltCard>
  );
}

function BuyBasketCard({ project }: { project: FeaturedProject }) {
  const surfaces = project.surfaces || [];
  const [activeId, setActiveId] = useState(surfaces[0]?.id || "");
  const prefersReduced = useReducedMotion();
  const activeIdx = Math.max(
    0,
    surfaces.findIndex((s) => s.id === activeId)
  );
  const active = surfaces[activeIdx] || surfaces[0];

  const handleBuyBasketKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (surfaces.length === 0) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveId(surfaces[(activeIdx + 1) % surfaces.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveId(surfaces[(activeIdx - 1 + surfaces.length) % surfaces.length].id);
    }
  };

  return (
    <InteractiveTiltCard className="group/tilt rounded-3xl">
      <article
        id={project.slug}
        data-project-order={Number(project.index)}
        className="surface-card rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1 font-tech text-xs font-bold text-blue-400">
              PROJECT {project.index}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {project.category}
            </span>
          </div>
          <span className="font-tech text-xs text-[var(--text-muted)]">
            Screen {String(activeIdx + 1).padStart(2, "0")} / {String(surfaces.length).padStart(2, "0")}
          </span>
        </div>

        <ProjectHeadingWithGitHub
          title={project.title}
          githubUrl={project.githubUrl}
          projectName={project.shortTitle}
        />
        <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          {project.tagline}
        </p>

        <ProjectHeaderResources
          items={[
            {
              label: "Live Website",
              href: "https://buy-basket-pi.vercel.app",
              Icon: Globe,
            },
            {
              label: "GitHub",
              href: "https://github.com/SatwikaBehara99/BuyBasket",
              Icon: GitHubIcon,
            },
          ]}
        />

        <div className="mt-6 grid gap-7 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 space-y-3.5 lg:col-span-6">
            <div
              className="flex flex-wrap gap-1.5"
              role="tablist"
              aria-label="BuyBasket screens"
              onKeyDown={handleBuyBasketKeyDown}
            >
              {surfaces.map((surface) => {
                const selected = surface.id === activeId;
                return (
                  <button
                    key={surface.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveId(surface.id)}
                    className={`relative rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      selected
                        ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-sm"
                        : "border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span className="relative z-10">{surface.label}</span>
                  </button>
                );
              })}
            </div>

            {active && active.imagePath ? (
              <AnimatePresence mode="wait">
                <m.div
                  key={active.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.24, ease: EASE_CURVE }}
                >
                  <BrowserFrame
                    src={active.imagePath}
                    alt={active.imageAlt || active.title}
                    caption={active.title}
                    aspectClass="aspect-[2.16/1]"
                  />
                </m.div>
              </AnimatePresence>
            ) : null}

            {active ? (
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                {active.description}
              </p>
            ) : null}
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-6">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.96rem]">
              {project.description}
            </p>

            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-tech text-xs text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <ProjectLinksBar links={project.links} />
          </div>
        </div>
      </article>
    </InteractiveTiltCard>
  );
}

function LmsProjectCard({ project }: { project: FeaturedProject }) {
  const prefersReduced = useReducedMotion();

  return (
    <InteractiveTiltCard className="group/tilt rounded-3xl">
      <article
        id={project.slug}
        data-project-order={Number(project.index)}
        className="surface-card rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1 font-tech text-xs font-bold text-blue-400">
              PROJECT {project.index}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {project.category}
            </span>
          </div>

          {project.projectLabel ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#334155] bg-[#161E31] px-3.5 py-1 font-tech text-xs font-medium text-[#F8FAFC]">
              <Users className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              {project.projectLabel}
            </span>
          ) : null}
        </div>

        <ProjectHeadingWithGitHub
          title={project.title}
          projectName={project.shortTitle}
        />
        <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          {project.tagline}
        </p>

        <div className="mt-6 grid gap-7 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.98rem]">
              {project.description}
            </p>

            <div>
              <p className="mb-2.5 font-tech text-xs font-semibold uppercase tracking-wider text-blue-400">
                Individual Contributions
              </p>
              <ul className="space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-tech text-xs text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-section)] p-5 lg:col-span-5">
            <p className="font-tech text-[11px] font-semibold uppercase tracking-wider text-blue-400">
              RAG Chatbot Pipeline
            </p>
            <div className="mt-3 space-y-2.5">
              {[
                { step: "1", title: "PDF Upload & Extraction", meta: "Multer · pdf-parse" },
                { step: "2", title: "Chunking & Embeddings", meta: "Google Gemini Embeddings" },
                { step: "3", title: "Vector Search", meta: "PostgreSQL pgvector · HNSW" },
                { step: "4", title: "Context-Grounded Answer", meta: "JWT · RBAC · Student Portal" },
              ].map((stage, idx, arr) => (
                <m.div
                  key={stage.step}
                  initial={prefersReduced ? false : { opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.36, delay: idx * 0.08, ease: EASE_CURVE }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 transition-colors hover:border-[var(--accent-primary)]/40">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary-soft)] font-tech text-xs font-bold text-blue-400">
                        {stage.step}
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {stage.title}
                      </span>
                    </div>
                    <span className="font-tech text-[11px] text-[var(--text-muted)]">
                      {stage.meta}
                    </span>
                  </div>
                  {idx < arr.length - 1 ? (
                    <div className="flex justify-center py-0.5 text-[var(--text-muted)]">
                      <ArrowRight className="h-3.5 w-3.5 rotate-90" aria-hidden="true" />
                    </div>
                  ) : null}
                </m.div>
              ))}
            </div>
          </div>
        </div>
      </article>
    </InteractiveTiltCard>
  );
}

function MentalHealthCard({ project }: { project: FeaturedProject }) {
  return (
    <InteractiveTiltCard className="group/tilt rounded-3xl">
      <article
        id={project.slug}
        data-project-order={Number(project.index)}
        className="surface-card rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1 font-tech text-xs font-bold text-blue-400">
            PROJECT {project.index}
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {project.category}
          </span>
        </div>

        <ProjectHeadingWithGitHub
          title={project.title}
          githubUrl={project.githubUrl}
          projectName={project.shortTitle}
        />
        <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          {project.tagline}
        </p>

        <ProjectHeaderResources
          items={[
            {
              label: "Live Demo",
              href: "https://mental-health-predictor-7cnaov2v2p9q7qz3upeckx.streamlit.app/",
              Icon: Globe,
            },
            {
              label: "GitHub",
              href: "https://github.com/satwikabehara99/mental-health-predictor",
              Icon: GitHubIcon,
            },
          ]}
        />

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Larger Featured Streamlit Screenshot */}
          <div className="min-w-0 lg:col-span-7">
            {project.screenshot ? (
              <ImageClipReveal>
                <BrowserFrame
                  src={project.screenshot.path}
                  alt={project.screenshot.alt}
                  caption={project.screenshot.caption}
                />
              </ImageClipReveal>
            ) : null}
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.98rem]">
              {project.description}
            </p>

            <ul className="space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm leading-relaxed text-slate-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-tech text-xs text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.disclaimer ? (
              <p className="rounded-xl border border-[#1E293B] bg-[#161E31] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {project.disclaimer}
              </p>
            ) : null}

            <ProjectLinksBar links={project.links} />
          </div>
        </div>
      </article>
    </InteractiveTiltCard>
  );
}

export function FeaturedProjects({ assets }: { assets: OptionalProjectAssets }) {
  const [quickpick, spendwise, buybasket, lms, emotionDetector] = FEATURED_PROJECTS;

  return (
    <section
      id="projects"
      className="scroll-mt-4 border-b border-[var(--border-subtle)] bg-[var(--bg-section)] py-16 sm:py-20"
    >
      <div className="site-container">
        <SectionHeader
          eyebrow="Portfolio Showcase"
          title="Featured Projects"
          subtitle="Five primary projects spanning multi-client local commerce, AI personal finance, full-stack e-commerce, RAG pipelines, and NLP classification."
        />

        {/* Quick-Jump Project Index (Horizontal Rail on Mobile, Wrap on Desktop) */}
        <nav
          aria-label="Featured projects quick jump"
          className="no-scrollbar mb-8 flex items-center gap-2 overflow-x-auto pb-1 sm:mb-10 sm:flex-wrap sm:overflow-visible"
        >
          {FEATURED_PROJECTS.map((proj) => (
            <a
              key={proj.slug}
              href={`#${proj.slug}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToHashTarget(`#${proj.slug}`);
              }}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#1E293B] bg-[#111726] px-4 py-1.5 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#3B82F6] hover:text-[#F8FAFC] sm:text-sm"
            >
              <span className="font-tech text-[11px] font-bold text-[#38BDF8]">
                {proj.index}
              </span>
              <span>{proj.shortTitle}</span>
            </a>
          ))}
        </nav>

        <div className="space-y-8">
          <Reveal direction="up">
            <QuickPickCard project={quickpick} assets={assets} />
          </Reveal>
          <Reveal direction="scale" delay={0.04}>
            <SpendWiseCard project={spendwise} assets={assets} />
          </Reveal>
          <Reveal direction="up" delay={0.04}>
            <BuyBasketCard project={buybasket} />
          </Reveal>
          <Reveal direction="scale" delay={0.04}>
            <LmsProjectCard project={lms} />
          </Reveal>
          <Reveal direction="up" delay={0.04}>
            <MentalHealthCard project={emotionDetector} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
