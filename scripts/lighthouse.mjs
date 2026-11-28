// Lighthouse (mobile + desktop) on representative pages using the Playwright-bundled Chromium.
// Run: node scripts/lighthouse.mjs http://localhost:PORT
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import { readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const base = process.argv[2];
const dir = resolve("node_modules/playwright-core/.local-browsers");
const chromiumDir = readdirSync(dir).find((d) => /^chromium-\d+$/.test(d));
const chromePath = resolve(dir, chromiumDir, "chrome-win64", "chrome.exe");
const pages = ["/", "/features/encrypted-vaults", "/integrations/postgresql", "/pricing", "/learn/3-2-1-backup-rule", "/glossary/rpo", "/contact", "/security"];
mkdirSync(".research/qa/lighthouse", { recursive: true });

mkdirSync(".research/qa", { recursive: true });
const profile = resolve(`.research/qa/lh-profile-${Date.now()}`); mkdirSync(profile, { recursive: true });
const chrome = await chromeLauncher.launch({ chromePath, chromeFlags: ["--headless=new", "--no-sandbox", "--enable-unsafe-swiftshader"], userDataDir: profile });
const rows = [];
for (const formFactor of ["mobile", "desktop"]) {
  for (const p of pages) {
    const config = formFactor === "desktop"
      ? { extends: "lighthouse:default", settings: { formFactor: "desktop", screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }, throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 } } }
      : { extends: "lighthouse:default" };
    const r = await lighthouse(base + p, { port: chrome.port, output: "json", logLevel: "error", onlyCategories: ["performance", "accessibility", "best-practices", "seo"] }, config);
    const c = r.lhr.categories, a = r.lhr.audits;
    const row = {
      formFactor, page: p,
      perf: Math.round(c.performance.score * 100), a11y: Math.round(c.accessibility.score * 100), bp: Math.round(c["best-practices"].score * 100), seo: Math.round(c.seo.score * 100),
      LCP: a["largest-contentful-paint"].displayValue, CLS: a["cumulative-layout-shift"].displayValue, TBT: a["total-blocking-time"].displayValue, FCP: a["first-contentful-paint"].displayValue,
      failing: Object.values(a).filter((x) => x.score !== null && x.score < 0.9 && ["binary", "numeric"].includes(x.scoreDisplayMode) && !/metric/.test(x.id)).map((x) => x.id).slice(0, 12),
    };
    rows.push(row);
    console.log(JSON.stringify(row));
    writeFileSync(`.research/qa/lighthouse/${formFactor}${p === "/" ? "-home" : p.replaceAll("/", "-")}.json`, r.report);
  }
}
await chrome.kill();
writeFileSync(".research/qa/lighthouse/summary.json", JSON.stringify(rows, null, 1));
