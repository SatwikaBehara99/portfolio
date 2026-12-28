"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { m, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE, RESUME_DOWNLOAD_NAME, RESUME_PATH } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const ResumePreviewModal = dynamic(
  () => import("./ResumePreviewModal").then((mod) => mod.ResumePreviewModal),
  { ssr: false }
);

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

type SubmitStatus =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success"; text: string }
  | { kind: "error"; text: string };

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<SubmitStatus>({ kind: "idle" });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are denied
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.kind === "loading") return;
    setStatus({ kind: "loading" });

    if (form.fullName.trim().length < 2) {
      setStatus({ kind: "error", text: "Please enter your full name (at least 2 characters)." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus({ kind: "error", text: "Please enter a valid email address." });
      return;
    }
    if (form.subject.trim().length < 3) {
      setStatus({ kind: "error", text: "Please enter a subject (at least 3 characters)." });
      return;
    }
    const trimmedMessage = form.message.trim();
    if (trimmedMessage.length === 0) {
      setStatus({ kind: "error", text: "Please enter a message." });
      return;
    }
    if (trimmedMessage.length > 5000) {
      setStatus({ kind: "error", text: "Message must be 5000 characters or fewer." });
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; error?: string }
        | null;

      if (!response.ok || !data?.ok) {
        setStatus({
          kind: "error",
          text:
            data?.error ||
            "Unable to send message right now. Please email satwikabehara99@gmail.com directly.",
        });
        return;
      }

      setStatus({
        kind: "success",
        text: data.message || "Message sent successfully!",
      });
      setForm(INITIAL_FORM);
    } catch {
      setStatus({
        kind: "error",
        text: "Network error while sending message. Please try again or email satwikabehara99@gmail.com directly.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-4 pb-18 pt-14 sm:pb-22 sm:pt-16"
    >
      <div className="site-container">
        <SectionHeader
          eyebrow="Let's Connect"
          title="Contact & Resume"
          subtitle="Open to Generative AI, LLM Engineering, and Full-Stack Developer opportunities. Send a message below or connect directly."
        />

        <div className="grid gap-8 lg:grid-cols-12 xl:gap-10">
          {/* Direct Contact + Resume */}
          <Reveal direction="right" className="min-w-0 space-y-5 lg:col-span-5">
            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="type-card font-bold text-[var(--text-primary)]">
                  Direct Contact
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Available for Roles
                </span>
              </div>
              <p className="type-body mt-2 text-[var(--text-secondary)]">
                Reach out directly for interviews, engineering roles, or project discussions.
              </p>

              <div className="mt-5 space-y-3 text-sm sm:text-base">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-3.5 transition-colors hover:border-[var(--accent-primary)]">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 flex-1 items-center gap-3"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span className="truncate font-medium text-[var(--text-primary)]">
                      {PROFILE.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-tech text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-blue-400 hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <m.a
                  href="tel:+916303685190"
                  whileHover={prefersReduced ? undefined : { x: 3 }}
                  className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-3.5 transition-colors hover:border-[var(--accent-primary)]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span className="font-medium text-[var(--text-primary)]">{PROFILE.phone}</span>
                </m.a>

                <div className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-3.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                  <span className="text-[var(--text-secondary)]">{PROFILE.location}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <m.a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-blue-300 sm:text-sm"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </m.a>
                <m.a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-blue-300 sm:text-sm"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </m.a>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-tech text-xs font-semibold uppercase tracking-wider text-blue-400">
                    Curriculum Vitae
                  </p>
                  <h3 className="type-card mt-1 font-bold text-[var(--text-primary)]">
                    Resume
                  </h3>
                </div>
                <FileText className="h-5 w-5 text-blue-400" aria-hidden="true" />
              </div>
              <p className="type-body mt-2 text-[var(--text-secondary)]">
                View in browser or download the latest PDF directly.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5 sm:gap-3">
                <m.button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#334155] bg-[#161E31] px-3.5 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8] sm:text-sm"
                >
                  <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Preview</span>
                </m.button>
                <m.a
                  href={RESUME_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[#38BDF8] sm:text-sm"
                >
                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Open Resume</span>
                </m.a>
                <m.a
                  href={RESUME_PATH}
                  download={RESUME_DOWNLOAD_NAME}
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  className="btn-shimmer inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-95 sm:w-auto sm:flex-1 sm:text-sm"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Download</span>
                </m.a>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal direction="left" delay={0.08} className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-8"
            >
              <h3 className="type-card font-bold text-[var(--text-primary)]">
                Send a Message
              </h3>
              <p className="type-body mt-1.5 text-[var(--text-secondary)]">
                Have a project in mind or an opportunity to discuss? I&apos;d love to hear from you.
              </p>

              <input
                type="text"
                name="website"
                value={form.website}
                onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none sm:text-base"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none sm:text-base"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Generative AI / Full-Stack Opportunity"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none sm:text-base"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Share details about the role, team, or project..."
                  className="w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none sm:text-base"
                />
              </div>

              {status.kind === "success" && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/15 p-3.5 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.kind === "error" && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/15 p-3.5 text-sm text-rose-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{status.text}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[var(--text-muted)] sm:text-sm">
                  Messages are delivered directly to {PROFILE.email}.
                </p>
                <m.button
                  type="submit"
                  disabled={status.kind === "loading"}
                  aria-busy={status.kind === "loading"}
                  whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  className="btn-shimmer inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-shadow hover:shadow-md disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                >
                  {status.kind === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </m.button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>

      {resumeOpen ? (
        <ResumePreviewModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      ) : null}
    </section>
  );
}
