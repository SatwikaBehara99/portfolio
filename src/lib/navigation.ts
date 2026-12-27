"use client";

let activeScrollRaf: number | null = null;

/**
 * Fast, responsive anchor scroll that lands promptly with exact navbar clearance,
 * keeping subtle micro-glide without multi-second sluggish scrolling across tall pages.
 */
export function scrollToHashTarget(
  href: string,
  options?: {
    updateHash?: boolean;
    onNavigate?: (sectionId: string) => void;
  }
) {
  if (typeof window === "undefined" || !href.startsWith("#")) return;

  const targetId = href.slice(1);
  const el = document.getElementById(targetId);
  if (!el) return;

  if (options?.onNavigate) {
    options.onNavigate(targetId);
  }

  if (options?.updateHash !== false && window.location.hash !== href) {
    window.history.pushState(null, "", href);
  }

  const header = document.querySelector("header");
  const headerHeight = header ? header.getBoundingClientRect().height : 64;
  const paddingTop =
    el.tagName === "SECTION"
      ? Number.parseFloat(window.getComputedStyle(el).paddingTop) || 0
      : 0;
  const visualGapBelowHeader = targetId === "hero" ? 0 : 18;

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );

  const rawTargetY =
    targetId === "hero"
      ? 0
      : el.getBoundingClientRect().top +
        window.scrollY +
        paddingTop -
        (headerHeight + visualGapBelowHeader);

  const targetY = Math.max(0, Math.min(rawTargetY, maxScroll));

  if (activeScrollRaf !== null) {
    window.cancelAnimationFrame(activeScrollRaf);
    activeScrollRaf = null;
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const distance = Math.abs(targetY - window.scrollY);

  if (prefersReduced || distance < 4) {
    window.scrollTo({ top: targetY, behavior: "auto" });
    return;
  }

  // For long jumps (e.g., Hero -> Contact), jump near destination first so navigation
  // is near-instantaneous (~200ms total) and never drags across intermediate sections.
  let startY = window.scrollY;
  if (distance > 520) {
    startY = targetY + (targetY > window.scrollY ? -140 : 140);
    startY = Math.max(0, Math.min(startY, maxScroll));
    window.scrollTo({ top: startY, behavior: "auto" });
  }

  const duration = 180;
  const startTime = performance.now();

  const cancelOnUserInput = () => {
    if (activeScrollRaf !== null) {
      window.cancelAnimationFrame(activeScrollRaf);
      activeScrollRaf = null;
    }
    cleanupListeners();
  };

  const cleanupListeners = () => {
    window.removeEventListener("wheel", cancelOnUserInput);
    window.removeEventListener("touchstart", cancelOnUserInput);
    window.removeEventListener("keydown", cancelOnUserInput);
  };

  window.addEventListener("wheel", cancelOnUserInput, { passive: true, once: true });
  window.addEventListener("touchstart", cancelOnUserInput, { passive: true, once: true });
  window.addEventListener("keydown", cancelOnUserInput, { passive: true, once: true });

  const step = (now: number) => {
    const elapsed = now - startTime;
    const t = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    window.scrollTo({
      top: startY + (targetY - startY) * eased,
      behavior: "auto",
    });

    if (t < 1) {
      activeScrollRaf = window.requestAnimationFrame(step);
    } else {
      activeScrollRaf = null;
      cleanupListeners();
    }
  };

  activeScrollRaf = window.requestAnimationFrame(step);
}
