@AGENTS.md

# Portfolio of Ammar

- A tech portfolio first. Leadership has its own page; bait-bazi is one line there.
- One look only: velvet for page tops and footer, white for the work. No day and night switch.
- Motion: page entrances are CSS (end of `src/styles/site.css`), scroll and pointer scenes are GSAP in `src/motion/scenes.ts`, loaded late. The fire between pages is `src/components/flame-curtain.tsx`. Never hijack scrolling. Content must stay visible without scripts and with reduced motion.
