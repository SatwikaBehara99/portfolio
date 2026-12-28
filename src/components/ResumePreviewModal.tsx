"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  Award,
  Briefcase,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  X,
} from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  FEATURED_PROJECTS,
  PROFILE,
  RESUME_DOWNLOAD_NAME,
  RESUME_PATH,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { EASE_CURVE } from "./MotionPrimitives";

interface ResumePreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumePreviewModal({ open, onClose }: ResumePreviewModalProps) {
  const prefersReduced = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown, true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <m.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: EASE_CURVE }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#334155] bg-[#111726] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E293B] bg-[#0B0F19] px-4 py-3.5 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[#38BDF8]">
                  <FileText className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2
                    id="resume-modal-title"
                    className="truncate text-sm font-bold text-[#F8FAFC] sm:text-base"
                  >
                    {PROFILE.name} — Quick Resume Summary
                  </h2>
                  <p className="truncate font-tech text-[11px] text-[#94A3B8]">
                    {RESUME_DOWNLOAD_NAME}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={RESUME_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#334155] bg-[#161E31] px-3.5 py-1.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#38BDF8]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Resume</span>
                </a>
                <a
                  href={RESUME_PATH}
                  download={RESUME_DOWNLOAD_NAME}
                  className="btn-shimmer inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#3B82F6]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download</span>
                </a>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#334155] bg-[#161E31] text-[#CBD5E1] transition-colors hover:border-[#38BDF8] hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Clean Scrollable Resume Summary Sheet */}
            <div className="flex-1 space-y-6 overflow-y-auto bg-[#06080F] p-5 sm:p-8">
              {/* Top Identity Banner */}
              <div className="rounded-2xl border border-[#1E293B] bg-[#111726] p-5">
                <h3 className="text-xl font-extrabold text-[#F8FAFC] sm:text-2xl">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#38BDF8]">
                  {PROFILE.positioning}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#CBD5E1] sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                    {PROFILE.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                    {PROFILE.phone}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#818CF8]" aria-hidden="true" />
                    {PROFILE.location}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  {PROFILE.heroSummary}
                </p>
              </div>

              {/* Experience & Education Grid */}
              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-[#1E293B] bg-[#111726] p-5">
                  <h4 className="flex items-center gap-2 font-tech text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                    Experience
                  </h4>
                  <div className="mt-3.5 space-y-4">
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.id} className="border-l-2 border-[#2563EB] pl-3">
                        <p className="text-sm font-bold text-[#F8FAFC]">{exp.company}</p>
                        <p className="text-xs font-semibold text-[#93C5FD]">{exp.role}</p>
                        <p className="font-tech text-[11px] text-[#94A3B8]">{exp.period}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#1E293B] bg-[#111726] p-5">
                  <h4 className="flex items-center gap-2 font-tech text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    Education
                  </h4>
                  <div className="mt-3.5 space-y-3.5">
                    {EDUCATION.map((edu) => (
                      <div key={edu.institution} className="border-l-2 border-[#38BDF8]/60 pl-3">
                        <p className="text-sm font-bold text-[#F8FAFC]">{edu.institution}</p>
                        <p className="text-xs font-medium text-[#CBD5E1]">{edu.degree}</p>
                        <p className="font-tech text-[11px] text-[#38BDF8]">
                          {edu.scoreLabel}: {edu.scoreValue} · {edu.period}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Featured Projects Compact List */}
              <div className="rounded-2xl border border-[#1E293B] bg-[#111726] p-5">
                <h4 className="flex items-center gap-2 font-tech text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  Key Projects (Ordered)
                </h4>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {FEATURED_PROJECTS.map((proj, idx) => (
                    <div
                      key={proj.slug}
                      className={`rounded-xl border border-[#1E293B] bg-[#161E31] px-3.5 py-2.5 ${
                        idx === FEATURED_PROJECTS.length - 1 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <p className="text-xs font-bold text-[#F8FAFC] sm:text-sm">
                        <span className="mr-1.5 font-tech text-[#38BDF8]">{proj.index}.</span>
                        {proj.shortTitle}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-[#CBD5E1]">{proj.tagline}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Stack & Certifications */}
              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-[#1E293B] bg-[#111726] p-5">
                  <h4 className="font-tech text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                    Core Technical Stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {SKILL_CATEGORIES.flatMap((c) => c.skills.slice(0, 6)).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#1E293B] bg-[#161E31] px-2.5 py-1 text-xs font-medium text-[#CBD5E1]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#1E293B] bg-[#111726] p-5">
                  <h4 className="flex items-center gap-2 font-tech text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    Certifications
                  </h4>
                  <ul className="mt-3 space-y-1.5 text-xs text-[#CBD5E1]">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.title}>
                        <span className="font-semibold text-[#F8FAFC]">{c.title}</span> — {c.issuer}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
