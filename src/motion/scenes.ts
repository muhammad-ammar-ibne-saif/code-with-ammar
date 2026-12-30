import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/** The flame grows over the hero until it fills the screen, then the work slides over it. */
function heroFlame() {
  const track = document.querySelector<HTMLElement>(".hero-track");
  const stage = track?.querySelector<HTMLElement>(".hero-stage");
  if (!track || !stage) return;

  // On a phone the hero is taller than the screen, so it stops when its end is reached,
  // just above the bottom menu, rather than at its top.
  const stick = () => {
    const menu = document.querySelector<HTMLElement>(".menu");
    const below = menu && getComputedStyle(menu).position === "fixed" ? menu.offsetHeight : 0;
    return Math.min(76, innerHeight - below - stage.offsetHeight);
  };
  const place = () => track.style.setProperty("--stick", `${stick()}px`);
  place();
  ScrollTrigger.addEventListener("refreshInit", place);

  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: track, start: () => `top ${stick()}px`, end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true },
    })
    .to(".hero-copy", { yPercent: -14, duration: 0.3 }, 0)
    // The headline only fades, so screen readers keep it. The links are fully hidden, so nobody tabs to them unseen.
    .to(".hero-copy h1", { opacity: 0, duration: 0.3 }, 0)
    .to(".hero-copy > :not(h1)", { autoAlpha: 0, duration: 0.3 }, 0)
    .to(".figure", { scale: 1.16, transformOrigin: "50% 100%", duration: 0.45 }, 0)
    .to(".figure", { yPercent: 45, autoAlpha: 0, duration: 0.18, ease: "power1.in" }, 0.45)
    .fromTo(".burst svg", { scale: 0 }, { scale: 1, duration: 0.6, ease: "power2.in" }, 0.08)
    .fromTo(".burst span", { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.18, stagger: 0.07, ease: "power2.out" }, 0.6);

  return () => ScrollTrigger.removeEventListener("refreshInit", place);
}

/** Pictures drift a little slower than the page, which gives the plates depth. */
function depth() {
  gsap.utils.toArray<HTMLElement>(".depth").forEach((layer) => {
    gsap.fromTo(layer, { yPercent: 5 }, { yPercent: -5, ease: "none", scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });
}

function toolBand() {
  gsap.utils.toArray<HTMLElement>(".band-rows p").forEach((row, index) => {
    const from = index % 2 ? -28 : 0;
    gsap.fromTo(row, { xPercent: from }, { xPercent: from ? 0 : -28, ease: "none", scrollTrigger: { trigger: row.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 } });
  });
}

/** Section headings arrive word by word. */
function headings() {
  gsap.utils.toArray<HTMLElement>("main h2.text-step-3").forEach((heading) => {
    if (heading.getBoundingClientRect().top < innerHeight * 0.88) return;
    SplitText.create(heading, {
      type: "words",
      mask: "words",
      wordsClass: "word",
      onSplit: (split) =>
        gsap.from(split.words, { yPercent: 110, rotate: 3, duration: 0.9, ease: "expo.out", stagger: 0.06, onComplete: () => split.revert(), scrollTrigger: { trigger: heading, start: "top 88%", once: true } }),
    });
  });
}

/** The photo strip leans into fast scrolling and settles again. */
function photoLean() {
  const strips = gsap.utils.toArray<HTMLElement>(".loop-track ul");
  if (!strips.length) return;
  const lean = strips.map((strip) => gsap.quickTo(strip, "skewX", { duration: 0.6, ease: "power3" }));
  const settle = gsap.delayedCall(0.12, () => lean.forEach((to) => to(0))).pause();
  ScrollTrigger.create({
    trigger: ".loop",
    start: "top bottom",
    end: "bottom top",
    onUpdate: (self) => {
      const angle = gsap.utils.clamp(-7, 7, self.getVelocity() / -320);
      lean.forEach((to) => to(angle));
      settle.restart(true);
    },
  });
}

/** Mouse effects are delegated, so cards added by the filter work too. */
function pointer() {
  let card: HTMLElement | null = null;
  const pupils = gsap.utils.toArray<SVGElement>(".pupil").map((pupil) => ({
    pupil,
    x: gsap.quickTo(pupil, "x", { duration: 0.35, ease: "power3" }),
    y: gsap.quickTo(pupil, "y", { duration: 0.35, ease: "power3" }),
  }));

  const flatten = () => {
    if (card) gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.7, ease: "power3", overwrite: "auto" });
    card = null;
  };

  const move = (event: PointerEvent) => {
    const target = event.target as Element;
    const plate = target.closest?.(".card")?.querySelector<HTMLElement>(".plate") ?? null;
    if (plate !== card) flatten();
    if (plate) {
      card = plate;
      const box = plate.getBoundingClientRect();
      const px = gsap.utils.clamp(-0.5, 0.5, (event.clientX - box.left) / box.width - 0.5);
      const py = gsap.utils.clamp(-0.5, 0.5, (event.clientY - box.top) / box.height - 0.5);
      gsap.to(plate, { rotateY: px * 7, rotateX: py * -7, transformPerspective: 1100, duration: 0.5, ease: "power2", overwrite: "auto" });
    }
    const face = pupils[0]?.pupil.ownerSVGElement?.getBoundingClientRect();
    if (face && face.top < innerHeight) {
      const dx = event.clientX - (face.left + face.width * 0.48);
      const dy = event.clientY - (face.top + face.height * 0.44);
      const reach = Math.min(1, Math.hypot(dx, dy) / 260) * 9;
      const angle = Math.atan2(dy, dx);
      pupils.forEach(({ x, y }) => {
        x(Math.cos(angle) * reach);
        y(Math.sin(angle) * reach * 0.7);
      });
    }
  };

  // Buttons lean slightly toward the pointer.
  const buttons = gsap.utils.toArray<HTMLElement>("a.button").map((button) => {
    const pull = (event: PointerEvent) => {
      const box = button.getBoundingClientRect();
      gsap.to(button, { x: (event.clientX - box.left - box.width / 2) * 0.18, y: (event.clientY - box.top - box.height / 2) * 0.28, duration: 0.3, ease: "power2" });
    };
    const release = () => gsap.to(button, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.45)" });
    button.addEventListener("pointermove", pull);
    button.addEventListener("pointerleave", release);
    return () => {
      button.removeEventListener("pointermove", pull);
      button.removeEventListener("pointerleave", release);
    };
  });

  addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerleave", flatten);
  return () => {
    removeEventListener("pointermove", move);
    document.removeEventListener("pointerleave", flatten);
    buttons.forEach((undo) => undo());
  };
}

/** Starts every scene on the current page and returns a function that undoes them. */
export function startScenes() {
  const media = gsap.matchMedia();
  const motion = "(prefers-reduced-motion: no-preference)";
  // Created in page order, so trigger positions are measured in page order.
  // The takeover adds scroll distance, so it only switches on while the visitor is still at the top.
  if (scrollY < 80) document.documentElement.dataset.scenes = "";
  if ("scenes" in document.documentElement.dataset) media.add(motion, heroFlame);
  media.add(motion, () => {
    depth();
    toolBand();
    headings();
    photoLean();
  });
  media.add(`${motion} and (hover: hover) and (pointer: fine)`, pointer);
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  return () => {
    media.revert();
    delete document.documentElement.dataset.scenes;
  };
}
