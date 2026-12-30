"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

declare global {
  interface Window {
    __motion?: boolean;
  }
}

/** Counts a number up to the text already in the page, keeping commas and plus signs. */
function countUp(el: HTMLElement) {
  const final = el.textContent ?? "";
  const target = Number(final.replace(/[^\d]/g, ""));
  if (!target) return;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / 1400);
    const value = Math.round(target * (1 - (1 - t) ** 4));
    el.textContent = t < 1 ? final.replace(/[\d,]+/, value.toLocaleString("en")) : final;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/**
 * Plays each [data-reveal] element once, when it comes into view. The hidden starting
 * state only exists while <html data-motion> is set, so without scripts, or with
 * reduced motion, everything is simply visible.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    window.__motion = true;
    if (!("motion" in document.documentElement.dataset)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          (target as HTMLElement).dataset.seen = "";
          target.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    const watch = () => document.querySelectorAll("[data-reveal]:not([data-seen])").forEach((el) => observer.observe(el));
    watch();

    // GSAP is large, so it loads after the page is usable.
    let stop: (() => void) | undefined;
    let left = false;
    import("@/motion/scenes").then(({ startScenes }) => {
      if (!left) stop = startScenes();
    });

    // Project cards come and go with the filter.
    const added = new MutationObserver(watch);
    added.observe(document.body, { childList: true, subtree: true });
    return () => {
      left = true;
      stop?.();
      added.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}

// Runs before first paint. If the page's scripts never arrive, everything is shown after 4 seconds.
export const motionScript = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches){var h=document.documentElement;h.dataset.motion="";setTimeout(function(){if(!window.__motion)delete h.dataset.motion},4000)}`;
