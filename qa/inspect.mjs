/**
 * Opens each route at desktop, tablet and mobile sizes, plus reduced motion, in the
 * installed Chrome. Reports console errors, failed requests, sideways overflow, layout
 * shift and axe violations, and saves screenshots to qa/output.
 *
 *   npm run qa -- http://localhost:3000 type about/team
 *
 * The home page is always included. Leave out the leading slash: Git Bash turns "/type" into a file path.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { AxeBuilder } from "@axe-core/playwright";
import { chromium } from "playwright-core";

const [base = "http://localhost:3000", ...given] = process.argv.slice(2);
const routes = ["/", ...given.map((route) => `/${route.replace(/^\//, "")}`)];
const output = path.join(import.meta.dirname, "output");
const views = [
  { name: "desktop", viewport: { width: 1440, height: 900 } },
  { name: "tablet", viewport: { width: 820, height: 1180 }, hasTouch: true },
  { name: "mobile", viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
  { name: "reduced", viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" },
];

await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: process.env.QA_CHANNEL ?? "chrome" });

async function inspect(route, { name, ...options }) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  const problems = [];
  page.on("console", (m) => m.type() === "error" && problems.push(`console: ${m.text()}`));
  page.on("pageerror", (e) => problems.push(`exception: ${e.message}`));
  page.on("response", (r) => r.status() >= 400 && problems.push(`${r.status()}: ${r.url()}`));
  await page.addInitScript(() => {
    window.__cls = 0;
    window.__shifted = new Set();
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.hadRecentInput) continue;
        window.__cls += entry.value;
        for (const { node } of entry.sources)
          window.__shifted.add(`${node?.nodeName ?? "removed"} "${node?.textContent?.trim().slice(0, 24) ?? ""}"`);
      }
    }).observe({ type: "layout-shift", buffered: true });
  });

  await page.goto(new URL(route, base).href, { waitUntil: "load" });
  await page.waitForTimeout(1800);
  const file = `${name}${route.replaceAll("/", "_")}`;
  await page.screenshot({ path: path.join(output, `${file}.png`) });

  // Scroll the way a visitor does, so scroll-linked work actually runs.
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += options.viewport.height * 0.7) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(180);
  }
  await page.waitForTimeout(1200);

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  if (overflow > 0) problems.push(`overflows sideways by ${overflow}px`);
  const squeezed = await page.evaluate(
    () => [...document.querySelectorAll("main p, main h1, main h2, main h3")]
      .filter((el) => el.offsetParent && el.textContent.length > 60 && el.parentElement.clientWidth < screen.width * 0.5 && screen.width < 600)
      .map((el) => el.textContent.slice(0, 40)),
  );
  if (squeezed.length) problems.push(`text squeezed under half the screen: ${squeezed.join(" | ")}`);
  const cls = await page.evaluate(() => window.__cls);
  if (cls > 0.05) {
    const shifted = await page.evaluate(() => [...window.__shifted].slice(0, 4).join(", "));
    problems.push(`layout shift ${cls.toFixed(3)}: ${shifted}`);
  }
  const hidden = await page.evaluate(
    () => [...document.querySelectorAll("[data-reveal]")].filter((el) => getComputedStyle(el).opacity < 0.99).length,
  );
  if (hidden) problems.push(`${hidden} revealed elements never became visible`);

  const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  for (const v of axe.violations) problems.push(`axe ${v.impact} ${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`);

  await page.screenshot({ path: path.join(output, `${file}_full.png`), fullPage: true });
  await context.close();
  return { route, view: name, cls: cls.toFixed(3), problems };
}

const jobs = routes.flatMap((route) => views.map((view) => () => inspect(route, view)));
const results = [];
// One at a time: two pages at once ran an 8 GB machine out of memory.
await Promise.all([0].map(async () => {
  for (let job = jobs.shift(); job; job = jobs.shift()) results.push(await job());
}));
await browser.close();

for (const r of results) {
  console.log(`${r.problems.length ? "FAIL" : "ok  "} ${r.view.padEnd(8)} ${r.route}  shift ${r.cls}`);
  for (const p of r.problems) console.log(`       ${p}`);
}
process.exitCode = results.some((r) => r.problems.length) ? 1 : 0;
