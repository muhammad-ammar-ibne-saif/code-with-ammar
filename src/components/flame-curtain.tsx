"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import logo from "../../brand/logo-portrait.svg";

type Curtain = { cover: (whenHidden: () => void) => void; lift: () => void };

/** Tongues of flame along the top edge, a full body, and a ragged lower edge. */
const fire =
  "M0 60C6 52 8 36 7 20C16 30 20 44 25 50C31 40 34 20 32 0C44 14 47 36 52 46C58 38 61 24 60 10C69 22 72 38 77 48C82 42 85 32 84 22C92 32 95 48 100 58V252C92 262 90 274 84 262C78 250 72 256 66 272C60 286 54 262 47 256C40 250 36 268 29 280C22 290 18 262 12 254C8 250 4 256 0 264Z";

/**
 * Plays between pages. Only plain clicks on links inside the site are caught; new tabs,
 * the Back button, outside links and reduced motion work as they always do.
 */
export function FlameCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const curtain = useRef<Curtain | null>(null);
  const covered = useRef(false);
  const rescue = useRef<ReturnType<typeof setTimeout>>(undefined);

  // The new page is in place: let the fire rise away.
  useEffect(() => {
    if (!covered.current) return;
    covered.current = false;
    clearTimeout(rescue.current);
    curtain.current?.lift();
  }, [pathname]);

  useEffect(() => {
    let gone = false;
    let undo: (() => void) | undefined;

    import("gsap").then(({ default: gsap }) => {
      const el = root.current;
      if (gone || !el) return;
      const layers = el.querySelectorAll("svg");
      const mark = el.querySelector("img");
      curtain.current = {
        cover: (whenHidden) => {
          gsap.killTweensOf([layers, mark]);
          gsap
            .timeline()
            .set(el, { visibility: "visible" })
            .fromTo(layers, { yPercent: 0 }, { yPercent: -66, duration: 0.42, ease: "power2.inOut", stagger: 0.05 })
            .fromTo(mark, { autoAlpha: 0, scale: 0.7, rotate: -8 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.2, ease: "back.out(2)" }, 0.3)
            // The old page is out of sight by now, so the next one loads while the fire finishes.
            .call(whenHidden, [], 0.4);
        },
        lift: () => {
          gsap
            .timeline({ onComplete: () => void gsap.set(el, { visibility: "hidden" }) })
            .to(mark, { autoAlpha: 0, scale: 0.85, duration: 0.12 }, 0.12)
            .to([...layers].reverse(), { yPercent: -142, duration: 0.5, ease: "power2.inOut", stagger: 0.05 }, 0.12);
        },
      };

      const onClick = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = (event.target as Element).closest?.("a");
        if (!link || link.target || link.hasAttribute("download") || link.origin !== location.origin) return;
        if (link.pathname === location.pathname || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        event.preventDefault();
        event.stopPropagation();
        if (covered.current) return;
        covered.current = true;
        const href = link.pathname + link.search + link.hash;
        curtain.current?.cover(() => router.push(href));
        // A page that never arrives must not leave the visitor behind the curtain.
        rescue.current = setTimeout(() => {
          covered.current = false;
          curtain.current?.lift();
        }, 5000);
      };
      document.addEventListener("click", onClick, true);
      undo = () => document.removeEventListener("click", onClick, true);
    });

    return () => {
      gone = true;
      undo?.();
      clearTimeout(rescue.current);
    };
  }, [router]);

  return (
    <div ref={root} className="curtain" aria-hidden="true">
      {["#c8421c", "#ee6a26", "var(--flame)"].map((color) => (
        <svg key={color} viewBox="0 0 100 290" preserveAspectRatio="none">
          <path d={fire} fill={color} />
        </svg>
      ))}
      <Image src={logo} alt="" unoptimized />
    </div>
  );
}
