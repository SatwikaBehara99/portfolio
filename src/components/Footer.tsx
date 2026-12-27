"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FileText, Mail } from "lucide-react";
import { PROFILE, RESUME_PATH } from "@/data/portfolio";
import { scrollToHashTarget } from "@/lib/navigation";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function Footer() {
  const prefersReduced = useReducedMotion();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 py-10">
      <div className="site-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold text-[var(--text-primary)]">{PROFILE.name}</p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {PROFILE.positioning} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[var(--text-secondary)]">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToHashTarget("#projects");
            }}
            className="link-underline inline-flex items-center py-1.5 hover:text-[var(--text-primary)]"
          >
            Projects
          </a>
          <a
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              scrollToHashTarget("#experience");
            }}
            className="link-underline inline-flex items-center py-1.5 hover:text-[var(--text-primary)]"
          >
            Experience
          </a>
          <a
            href="#skills"
            onClick={(e) => {
              e.preventDefault();
              scrollToHashTarget("#skills");
            }}
            className="link-underline inline-flex items-center py-1.5 hover:text-[var(--text-primary)]"
          >
            Skills
          </a>
          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-1 py-1.5 hover:text-[var(--accent-primary)]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          {[
            { href: PROFILE.github, label: "GitHub Profile", Icon: GitHubIcon, external: true },
            { href: PROFILE.linkedin, label: "LinkedIn Profile", Icon: LinkedInIcon, external: true },
            { href: `mailto:${PROFILE.email}`, label: "Email Behara Satwika", Icon: Mail, external: false },
          ].map(({ href, label, Icon, external }) => (
            <motion.a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={label}
              whileHover={prefersReduced ? undefined : { y: -3, scale: 1.06 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <Icon className="h-4 w-4" />
            </motion.a>
          ))}
        </div>
      </div>

      <div className="site-container mt-6 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-muted)]">
        © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion.
      </div>
    </footer>
  );
}
