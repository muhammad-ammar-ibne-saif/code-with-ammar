"use client";

import { type ReactNode, useRef } from "react";

/** Moves the hero's pool of light to the pointer. Touch and reduced motion keep it still. */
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
    <section ref={stage} onPointerMove={follow} className="velvet hero-stage">
      {children}
    </section>
  );
}
