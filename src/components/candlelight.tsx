"use client";

import { type ReactNode, useRef } from "react";
import { Flame } from "@/components/marks";

/**
 * The hero stage. On wide screens it stays put for one extra screen of scrolling while
 * the flame grows over it; see heroFlame in src/motion/scenes.ts.
 *
 * Moves the hero's pool of light to the pointer. Touch and reduced motion keep it still.
 */
export function Candlelight({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLElement>(null);

  function follow(event: React.PointerEvent) {
    const el = stage.current;
    if (!el || event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = el.getBoundingClientRect();
    el.style.setProperty("--lx", `${event.clientX - box.left}px`);
    el.style.setProperty("--ly", `${event.clientY - box.top}px`);
  }

  return (
    <div className="hero-track velvet">
      <section ref={stage} onPointerMove={follow} className="velvet hero-stage">
        {children}
        <div className="burst" aria-hidden="true">
          <Flame />
          <p>
            <span>From first sketch</span>
            <span>to live product</span>
          </p>
        </div>
      </section>
    </div>
  );
}
