/** npm run lighthouse -- http://localhost:3000/   (run against `npm start`, not `npm run dev`) */
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";

const url = new URL(process.argv[2] ?? "http://localhost:3000/").href;
const dir = path.join(import.meta.dirname, "output");
mkdirSync(dir, { recursive: true });
const report = path.join(dir, "lighthouse.json");
const run = spawnSync(
  `npx -y lighthouse@13 "${url}" --quiet --output=json --output-path="${report}" --chrome-flags="--headless=new"`,
  { shell: true, stdio: "inherit" },
);
const { categories, audits } = JSON.parse(readFileSync(report, "utf8"));
for (const c of Object.values(categories)) console.log(`${Math.round(c.score * 100)}`.padStart(4), c.title);
for (const id of ["largest-contentful-paint", "total-blocking-time", "cumulative-layout-shift"])
  console.log(`     ${audits[id].title}: ${audits[id].displayValue}`);
if (run.status) console.log("Lighthouse exited with", run.status, "(on Windows this can be temp-folder cleanup after a complete report)");
