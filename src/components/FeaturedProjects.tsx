"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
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
import { FEATURED_PROJECTS, FeaturedProject, ProjectLink } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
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

function ProjectLinksBar({ links }: { links: ProjectLink[] }) {
  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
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
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all hover:-translate-y-0.5 sm:text-sm ${
              isPrimary
                ? "bg-[var(--accent-primary)] text-white shadow-sm hover:opacity-95"
                : isApk
                  ? "border border-[var(--accent-secondary)]/35 bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] hover:border-[var(--accent-secondary)]"
                  : "border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{link.label}</span>
            <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
          </a>
        );
      })}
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
    <div className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2">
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
      <div className={`relative ${aspectClass} w-full bg-[var(--bg-subtle)]`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 92vw, 620px"
          className="object-cover object-top"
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
  const surfaces = project.surfaces || [];
  const [activeId, setActiveId] = useState(surfaces[0]?.id || "customer-web");
  const prefersReduced = useReducedMotion();
  const active = surfaces.find((s) => s.id === activeId) || surfaces[0];

  return (
    <article
      id={project.slug}
      data-project-order="1"
      className="surface-card rounded-3xl border-[var(--accent-primary)]/30 p-6 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--accent-primary)] px-3 py-1 font-tech text-xs font-bold text-white">
              PROJECT {project.index}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              {project.category}
            </span>
          </div>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
            {project.tagline}
          </p>
        </div>
      </div>

      {/* Interactive Surface Tabs */}
      <div className="mt-6">
        <div
          role="tablist"
          aria-label="QuickPick Application Surfaces"
          className="flex flex-wrap gap-2"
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
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  selected
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                    : "border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {surface.id === "mobile-ecosystem" ? (
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{surface.label}</span>
              </button>
            );
          })}
        </div>

        {active && (
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-center"
            >
              <div className="min-w-0 lg:col-span-7">
                {active.imagePath ? (
                  <BrowserFrame
                    src={active.imagePath}
                    alt={active.imageAlt || active.title}
                    caption={active.link?.href.replace("https://", "")}
                  />
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4">
                      <div className="flex items-center justify-between">
                        <span className="font-tech text-xs font-bold text-[var(--accent-primary)]">
                          CUSTOMER ANDROID APP
                        </span>
                        <Smartphone className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      </div>
                      {assets.quickpickCustomerAndroid ? (
                        <div className="relative mx-auto mt-3 aspect-[9/16] max-w-[180px] overflow-hidden rounded-xl border border-[var(--border-strong)]">
                          <Image
                            src="/images/projects/quickpick/customer-android.png"
                            alt="QuickPick Customer Android screen"
                            fill
                            sizes="200px"
                            className="object-cover object-top"
                          />
                        </div>
                      ) : (
                        <div className="mt-3 space-y-2 text-xs text-[var(--text-secondary)]">
                          <p className="font-semibold text-[var(--text-primary)]">
                            com.quickpick.customer
                          </p>
                          <p>Shop discovery, live inventory browsing, pre-order checkout, and 6-digit pickup codes.</p>
                          <a
                            href="https://expo.dev/artifacts/eas/g3SuCZdwWTvMgDo1n_CAX-INrxWDvrK22C5Eb8_PzAk.apk"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 pt-1 font-semibold text-[var(--accent-primary)] hover:underline"
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            Download Customer APK
                          </a>
                        </div>
                      )}
                    </div>

                    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4">
                      <div className="flex items-center justify-between">
                        <span className="font-tech text-xs font-bold text-[var(--accent-secondary)]">
                          MERCHANT ANDROID APP
                        </span>
                        <Store className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                      </div>
                      {assets.quickpickMerchantAndroid ? (
                        <div className="relative mx-auto mt-3 aspect-[9/16] max-w-[180px] overflow-hidden rounded-xl border border-[var(--border-strong)]">
                          <Image
                            src="/images/projects/quickpick/merchant-android.png"
                            alt="QuickPick Merchant Android screen"
                            fill
                            sizes="200px"
                            className="object-cover object-top"
                          />
                        </div>
                      ) : (
                        <div className="mt-3 space-y-2 text-xs text-[var(--text-secondary)]">
                          <p className="font-semibold text-[var(--text-primary)]">
                            com.quickpick.merchant
                          </p>
                          <p>Incoming order alerts, catalog &amp; stock updates, fulfillment states, and pickup OTP checks.</p>
                          <a
                            href="https://expo.dev/artifacts/eas/FrWHKcxEsrb9Z-jAwwQ8T2eHO8Me9cPN0YmzuTYUaNI.apk"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 pt-1 font-semibold text-[var(--accent-secondary)] hover:underline"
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
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    <span>{active.link.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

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
        <ProjectLinksBar links={project.links} />
      </div>
    </article>
  );
}

function MultiSurfaceProjectCard({ project }: { project: FeaturedProject }) {
  const surfaces = project.surfaces || [];
  const [activeId, setActiveId] = useState(surfaces[0]?.id || "");
  const active = surfaces.find((s) => s.id === activeId) || surfaces[0];

  return (
    <article
      id={project.slug}
      data-project-order={Number(project.index)}
      className="surface-card rounded-3xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1 font-tech text-xs font-bold text-[var(--accent-primary)]">
          PROJECT {project.index}
        </span>
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {project.category}
        </span>
      </div>

      <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
        {project.title}
      </h3>
      <p className="mt-2 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
        {project.tagline}
      </p>

      <div className="mt-6 grid gap-7 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 space-y-3 lg:col-span-6">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={`${project.shortTitle} views`}>
            {surfaces.map((surface) => {
              const selected = surface.id === activeId;
              return (
                <button
                  key={surface.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveId(surface.id)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                    selected
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                      : "border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {surface.label}
                </button>
              );
            })}
          </div>

          {active && active.imagePath ? (
            <BrowserFrame
              src={active.imagePath}
              alt={active.imageAlt || active.title}
              caption={active.title}
              aspectClass="aspect-[2.16/1]"
            />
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
  const isSpendWise = project.slug === "spendwise-ai";

  return (
    <article
      id={project.slug}
      data-project-order={Number(project.index)}
      className="surface-card rounded-3xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1 font-tech text-xs font-bold text-[var(--accent-primary)]">
            PROJECT {project.index}
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {project.category}
          </span>
        </div>

        {project.accessBadge ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 font-tech text-xs font-medium text-amber-700 dark:text-amber-300">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            {project.accessBadge}
          </span>
        ) : null}
      </div>

      <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
        {project.title}
      </h3>
      <p className="mt-2 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
        {project.tagline}
      </p>

      <div className="mt-6 grid gap-7 lg:grid-cols-12 lg:items-start">
        {isLms ? (
          <>
            <div className="min-w-0 space-y-4 lg:col-span-7">
              {project.teamNote ? (
                <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{project.teamNote}</span>
                </div>
              ) : null}

              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.96rem]">
                {project.description}
              </p>

              <div>
                <p className="mb-2 font-tech text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  My Contributions (4-Member Team)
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
              </div>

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
            </div>

            {/* Clean, compact RAG pipeline illustration */}
            <div className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-5 lg:col-span-5">
              <p className="font-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                RAG Chatbot Pipeline
              </p>
              <div className="mt-3 space-y-2.5">
                {[
                  { step: "1", title: "PDF Upload & Extraction", meta: "Multer · pdf-parse" },
                  { step: "2", title: "Chunking & Embeddings", meta: "Google Gemini Embeddings" },
                  { step: "3", title: "Vector Search", meta: "PostgreSQL pgvector · HNSW" },
                  { step: "4", title: "Context-Grounded Answer", meta: "JWT · RBAC · Student Portal" },
                ].map((stage, idx, arr) => (
                  <div key={stage.step}>
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary-soft)] font-tech text-xs font-bold text-[var(--accent-primary)]">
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
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="min-w-0 space-y-3 lg:col-span-6">
              {project.screenshot ? (
                <BrowserFrame
                  src={project.screenshot.path}
                  alt={project.screenshot.alt}
                  caption={project.screenshot.caption}
                />
              ) : null}

              {isSpendWise ? (
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]">
                      <Smartphone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        Android Companion App (React Native + Expo)
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Shares Supabase PostgreSQL, Auth &amp; Row-Level Security with the web app.
                      </p>
                    </div>
                  </div>
                  {assets.spendwiseAndroid ? (
                    <span className="font-tech text-[11px] text-[var(--accent-primary)]">
                      Mobile capture ready
                    </span>
                  ) : null}
                </div>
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

              {project.disclaimer ? (
                <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {project.disclaimer}
                </p>
              ) : null}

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
          </>
        )}
      </div>
    </article>
  );
}

export function FeaturedProjects({ assets }: { assets: OptionalProjectAssets }) {
  const [quickpick, spendwise, buybasket, lms, emotionDetector] = FEATURED_PROJECTS;

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Selected engineering work"
          subtitle="Five primary projects spanning multi-client local commerce, AI personal finance, full-stack e-commerce, RAG pipelines, and NLP classification."
        />

        <div className="space-y-7">
          <Reveal>
            <QuickPickCard project={quickpick} assets={assets} />
          </Reveal>
          <Reveal delay={0.03}>
            <StandardProjectCard project={spendwise} assets={assets} />
          </Reveal>
          <Reveal delay={0.03}>
            <MultiSurfaceProjectCard project={buybasket} />
          </Reveal>
          <Reveal delay={0.03}>
            <StandardProjectCard project={lms} assets={assets} />
          </Reveal>
          <Reveal delay={0.03}>
            <StandardProjectCard project={emotionDetector} assets={assets} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
