"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  Globe,
  Lock,
  Monitor,
  ShieldAlert,
  Smartphone,
  Store,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { FEATURED_PROJECTS, FeaturedProject, ProjectLink } from "@/data/portfolio";
import { LmsArchitectureDiagram } from "./LmsArchitectureDiagram";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export interface OptionalProjectAssets {
  quickpickCustomerAndroid: boolean;
  quickpickMerchantAndroid: boolean;
  spendwiseAndroid: boolean;
  buybasketScreens: string[];
}

function getLinkIcon(kind: ProjectLink["kind"]) {
  switch (kind) {
    case "github":
      return GitHubIcon;
    case "apk":
    case "apk-customer":
    case "apk-merchant":
      return Download;
    case "merchant":
      return Store;
    case "admin":
      return ShieldAlert;
    default:
      return Globe;
  }
}

function ProjectActionButtons({ links }: { links: ProjectLink[] }) {
  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2.5">
      {links.map((link, idx) => {
        const Icon = getLinkIcon(link.kind);
        const isPrimary = idx === 0;
        const isApk = link.kind.startsWith("apk");
        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all hover:-translate-y-0.5 sm:text-sm ${
              isPrimary
                ? "bg-[var(--accent-primary)] text-white shadow-sm hover:opacity-95"
                : isApk
                  ? "border border-[var(--accent-secondary)]/40 bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] hover:border-[var(--accent-secondary)]"
                  : "border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{link.label}</span>
            <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

function QuickPickShowcase({
  project,
  assets,
}: {
  project: FeaturedProject;
  assets: OptionalProjectAssets;
}) {
  const surfaces = project.surfaces || [];
  const [activeSurfaceId, setActiveSurfaceId] = useState(surfaces[0]?.id || "customer-web");
  const prefersReduced = useReducedMotion();
  const activeSurface = surfaces.find((s) => s.id === activeSurfaceId) || surfaces[0];

  return (
    <article
      id={project.slug}
      data-project-order="1"
      className="surface-card overflow-hidden rounded-3xl border-2 border-[var(--accent-primary)]/25 p-6 sm:p-8 lg:p-10"
    >
      {/* Flagship Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-7 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[var(--accent-primary)] px-3 py-1 font-tech text-xs font-bold text-white">
              PROJECT {project.index}
            </span>
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-tech text-xs font-medium text-[var(--text-secondary)]">
              {project.category}
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
            {project.title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {project.tagline}
          </p>
        </div>

        {/* Ecosystem Surface Summary Badges */}
        <div className="grid shrink-0 grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
          {[
            "Customer Web",
            "Merchant Portal",
            "Admin Console",
            "Customer Android",
            "Merchant Android",
            "NestJS + Postgres",
          ].map((surface) => (
            <span
              key={surface}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-center font-tech text-[11px] font-medium text-[var(--text-primary)]"
            >
              {surface}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Surface Switcher */}
      <div className="mt-7">
        <div
          role="tablist"
          aria-label="QuickPick Application Surfaces"
          className="flex flex-wrap gap-2"
        >
          {surfaces.map((surface) => {
            const active = surface.id === activeSurfaceId;
            return (
              <button
                key={surface.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveSurfaceId(surface.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-sm"
                    : "border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {surface.id === "android-apps" ? (
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{surface.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Surface Visual + Breakdown */}
        {activeSurface && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSurface.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-center"
            >
              {/* Visual Frame */}
              <div className="lg:col-span-7">
                {activeSurface.id !== "android-apps" && activeSurface.imagePath ? (
                  <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] shadow-sm">
                    <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                      </div>
                      <span className="font-tech text-[11px] text-[var(--text-muted)]">
                        {activeSurface.link?.href.replace("https://", "")}
                      </span>
                      <span className="font-tech text-[10px] uppercase text-[var(--accent-secondary)]">
                        Live Capture
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={activeSurface.imagePath}
                        alt={activeSurface.imageAlt || activeSurface.title}
                        fill
                        sizes="(max-width: 1024px) 92vw, 680px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                ) : (
                  /* Dual Android App Showcase */
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-tech text-xs font-semibold text-[var(--accent-primary)]">
                          CUSTOMER APP
                        </span>
                        <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 font-tech text-[10px] text-[var(--text-muted)]">
                          com.quickpick.customer
                        </span>
                      </div>
                      {assets.quickpickCustomerAndroid ? (
                        <div className="relative mx-auto aspect-[9/17] max-w-[200px] overflow-hidden rounded-2xl border border-[var(--border-strong)]">
                          <Image
                            src="/images/projects/quickpick/customer-android.png"
                            alt="QuickPick Customer Android application screen"
                            fill
                            sizes="220px"
                            className="object-cover object-top"
                          />
                        </div>
                      ) : (
                        <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 text-left">
                          <p className="text-xs font-semibold text-[var(--text-primary)]">
                            Customer Android Client
                          </p>
                          <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
                            <li>• Nearby shop discovery &amp; live inventory</li>
                            <li>• Cart &amp; scheduled pickup checkout</li>
                            <li>• 6-digit pickup code tracker</li>
                          </ul>
                          <a
                            href="https://expo.dev/artifacts/eas/g3SuCZdwWTvMgDo1n_CAX-INrxWDvrK22C5Eb8_PzAk.apk"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1.5 font-tech text-[11px] font-semibold text-[var(--accent-secondary)] hover:underline"
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            Download Customer APK
                          </a>
                        </div>
                      )}
                    </div>

                    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-tech text-xs font-semibold text-[var(--accent-secondary)]">
                          MERCHANT APP
                        </span>
                        <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 font-tech text-[10px] text-[var(--text-muted)]">
                          com.quickpick.merchant
                        </span>
                      </div>
                      {assets.quickpickMerchantAndroid ? (
                        <div className="relative mx-auto aspect-[9/17] max-w-[200px] overflow-hidden rounded-2xl border border-[var(--border-strong)]">
                          <Image
                            src="/images/projects/quickpick/merchant-android.png"
                            alt="QuickPick Merchant Android application screen"
                            fill
                            sizes="220px"
                            className="object-cover object-top"
                          />
                        </div>
                      ) : (
                        <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 text-left">
                          <p className="text-xs font-semibold text-[var(--text-primary)]">
                            Merchant Android Client
                          </p>
                          <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
                            <li>• Real-time incoming order alerts</li>
                            <li>• Stock &amp; store open/close controls</li>
                            <li>• Pickup OTP verification workflow</li>
                          </ul>
                          <a
                            href="https://expo.dev/artifacts/eas/FrWHKcxEsrb9Z-jAwwQ8T2eHO8Me9cPN0YmzuTYUaNI.apk"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1.5 font-tech text-[11px] font-semibold text-[var(--accent-secondary)] hover:underline"
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            Download Merchant APK
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Surface Description */}
              <div className="space-y-4 lg:col-span-5">
                <h4 className="text-xl font-bold text-[var(--text-primary)]">
                  {activeSurface.title}
                </h4>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeSurface.description}
                </p>
                <ul className="space-y-2">
                  {activeSurface.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {activeSurface.link && (
                  <div className="pt-1">
                    <a
                      href={activeSurface.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-tech text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                    >
                      <span>{activeSurface.link.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Shared Backend & Full Links */}
      <div className="mt-8 space-y-5 border-t border-[var(--border-subtle)] pt-6">
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-tech text-xs text-[var(--text-primary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <ProjectActionButtons links={project.links} />
      </div>
    </article>
  );
}

function StandardProjectCard({
  project,
  assets,
}: {
  project: FeaturedProject;
  assets: OptionalProjectAssets;
}) {
  const isLms = project.slug === "ai-driven-lms";
  const isBuyBasket = project.slug === "buybasket";
  const isSpendWise = project.slug === "spendwise-ai";

  return (
    <article
      id={project.slug}
      data-project-order={Number(project.index)}
      className="surface-card overflow-hidden rounded-3xl p-6 sm:p-8"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1 font-tech text-xs font-bold text-[var(--accent-primary)]">
            PROJECT {project.index}
          </span>
          <span className="font-tech text-xs text-[var(--text-muted)]">
            {project.category}
          </span>
        </div>

        {project.accessBadge && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 font-tech text-xs font-medium text-amber-600 dark:text-amber-300">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            {project.accessBadge}
          </span>
        )}
      </div>

      <h3 className="mt-4 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
        {project.title}
      </h3>
      <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
        {project.tagline}
      </p>

      {/* Main Split Content */}
      <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Visual / Architecture Pane */}
        <div className={isLms ? "lg:col-span-12" : "lg:col-span-6"}>
          {isLms ? (
            <LmsArchitectureDiagram />
          ) : project.screenshot ? (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-tech text-[11px] text-[var(--text-muted)]">
                    {project.screenshot.caption}
                  </span>
                </div>
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={project.screenshot.path}
                    alt={project.screenshot.alt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 560px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {isSpendWise && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]">
                      <Smartphone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        React Native &amp; Expo Android Companion
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Shares Supabase PostgreSQL, Auth &amp; RLS policies with the Next.js web app.
                      </p>
                    </div>
                  </div>
                  {assets.spendwiseAndroid && (
                    <span className="font-tech text-[11px] text-[var(--accent-secondary)]">
                      Android screen attached
                    </span>
                  )}
                </div>
              )}
            </div>
          ) : isBuyBasket && assets.buybasketScreens.length > 0 ? (
            <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={`/images/projects/buybasket/${assets.buybasketScreens[0]}`}
                  alt="BuyBasket Full-Stack E-Commerce Platform screenshot"
                  fill
                  sizes="(max-width: 1024px) 92vw, 560px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          ) : (
            /* Honest BuyBasket Architecture & Storefront Preview when deployment URL is SSO-protected */
            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/70 p-5">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <span className="font-tech text-xs font-semibold text-[var(--accent-primary)]">
                  E-COMMERCE SYSTEM OVERVIEW
                </span>
                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-tech text-[10px] text-[var(--text-muted)]">
                  Next.js · Prisma · NextAuth
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                {[
                  {
                    title: "Storefront & Variants",
                    desc: "Variant-level pricing, inventory counts, search & category filters.",
                  },
                  {
                    title: "Cart, Wishlist & Coupons",
                    desc: "Persistent cart state, coupon validation, and transactional checkout.",
                  },
                  {
                    title: "Auth & Password Reset",
                    desc: "NextAuth.js sessions with server-side route authorization.",
                  },
                  {
                    title: "Admin Analytics",
                    desc: "Revenue summaries, customer metrics, and stock monitoring.",
                  },
                ].map((block) => (
                  <div
                    key={block.title}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5"
                  >
                    <p className="font-semibold text-[var(--text-primary)]">{block.title}</p>
                    <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                      {block.desc}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3.5 font-tech text-[11px] leading-relaxed text-[var(--text-muted)]">
                Live deployment URL requires Vercel workspace sign-in; drop local screenshots in{" "}
                <span className="text-[var(--text-primary)]">
                  public/images/projects/buybasket/
                </span>{" "}
                to display storefront captures directly.
              </p>
            </div>
          )}
        </div>

        {/* Details Pane */}
        <div className={`space-y-5 ${isLms ? "lg:col-span-12" : "lg:col-span-6"}`}>
          {project.teamNote && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>{project.teamNote}</span>
            </div>
          )}

          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.96rem]">
            {project.description}
          </p>

          <div>
            <p className="mb-2.5 font-tech text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {isLms ? "My Individual Contributions (4-Member Team)" : "Key Engineering Highlights"}
            </p>
            <ul className={`grid gap-2 ${isLms ? "sm:grid-cols-2" : ""}`}>
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.disclaimer && (
            <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              {project.disclaimer}
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-tech text-xs text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <ProjectActionButtons links={project.links} />
        </div>
      </div>
    </article>
  );
}

export function FeaturedProjects({ assets }: { assets: OptionalProjectAssets }) {
  const [quickpick, ...otherProjects] = FEATURED_PROJECTS;

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Five Production &"
          accent="AI Engineering Systems"
          subtitle="Presented in architectural priority—from multi-client commerce and cross-platform AI finance to grounded RAG pipelines and NLP classification."
        />

        <div className="space-y-8">
          <Reveal>
            <QuickPickShowcase project={quickpick} assets={assets} />
          </Reveal>

          {otherProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.04}>
              <StandardProjectCard project={project} assets={assets} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
