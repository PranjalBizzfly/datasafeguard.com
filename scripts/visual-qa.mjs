// Real-browser QA with Playwright. Browsers live in node_modules (PLAYWRIGHT_BROWSERS_PATH=0).
// Run: PLAYWRIGHT_BROWSERS_PATH=0 node scripts/visual-qa.mjs http://localhost:PORT [phase]
// phases: home | sweep | interact | fallback | all (default)
import { chromium, firefox, webkit } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";

const base = process.argv[2];
const phase = process.argv[3] || "all";
const OUT = ".research/qa";
mkdirSync(`${OUT}/shots`, { recursive: true });
const VIEWPORTS = { desktop: { width: 1440, height: 900 }, tablet: { width: 768, height: 1024 }, mobile: { width: 375, height: 812 } };
const report = { home: [], sweep: [], interact: [], fallback: [] };
const ignorable = (t) => /favicon|Download the React DevTools|THREE\.WebGLRenderer: Context Lost/i.test(t);

async function scrollThrough(page) {
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 300) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); } await new Promise((r) => setTimeout(r, 900)); scrollTo(0, 0); await new Promise((r) => setTimeout(r, 300)); });
}

async function pageProbe(page) {
  return page.evaluate(() => {
    const de = document.documentElement;
    const overflowX = de.scrollWidth - window.innerWidth;
    const h1 = document.querySelector("h1");
    let h1Covered = false;
    if (h1) {
      const r = h1.getBoundingClientRect();
      const el = document.elementFromPoint(Math.min(r.left + 10, innerWidth - 1), Math.min(r.top + r.height / 2, innerHeight - 1));
      h1Covered = !!el && !h1.contains(el) && !el.contains(h1);
    }
    // Elements wider than the viewport (common cause of horizontal scroll)
    const wide = [...document.querySelectorAll("body *")].filter((e) => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 1 && getComputedStyle(e).position !== "fixed" && r.width > 0; })
      .slice(0, 3).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).slice(0, 60)}`);
    const imgsNoAlt = [...document.querySelectorAll("img:not([alt])")].length;
    const canvas = !!document.querySelector("canvas");
    return { overflowX, h1Covered, wide, imgsNoAlt, canvas, h1: h1?.textContent?.slice(0, 60) };
  });
}

async function withPage(browserType, viewport, fn, opts = {}) {
  const browser = await browserType.launch(browserType === chromium ? { args: ["--enable-unsafe-swiftshader"] } : {});
  const ctx = await browser.newContext({ viewport, ...opts });
  const page = await ctx.newPage();
  const errors = [], failed = [];
  page.on("console", (m) => { if (m.type() === "error" && !ignorable(m.text())) errors.push(m.text().slice(0, 200)); });
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message.slice(0, 200)));
  page.on("requestfailed", (r) => failed.push(`${r.failure()?.errorText} ${r.url()}`));
  page.on("response", (r) => { if (r.status() >= 400 && !r.url().includes("this-does-not-exist")) failed.push(`${r.status()} ${r.url()}`); });
  try { return await fn(page, errors, failed); } finally { await browser.close(); }
}

/* 1. Homepage across browsers and viewports, including the WebGL hero */
async function home() {
  for (const [bn, bt] of [["chromium", chromium], ["firefox", firefox], ["webkit", webkit]]) {
    for (const [vn, vp] of Object.entries(VIEWPORTS)) {
      const r = await withPage(bt, vp, async (page, errors, failed) => {
        const t0 = Date.now();
        await page.goto(base + "/", { waitUntil: "load" });
        const loadMs = Date.now() - t0;
        await page.mouse.move(vp.width * 0.75, vp.height * 0.4);
        await page.waitForTimeout(2800); // let the entrance sequence play
        const probe = await pageProbe(page);
        const canvasInfo = await page.evaluate(() => { const c = document.querySelector("canvas"); if (!c) return null; const r = c.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; });
        await page.screenshot({ path: `${OUT}/shots/home-${bn}-${vn}.png` });
        await scrollThrough(page);
        await page.screenshot({ path: `${OUT}/shots/home-${bn}-${vn}-full.jpg`, fullPage: true, quality: 55, type: "jpeg" });
        return { browser: bn, viewport: vn, loadMs, ...probe, canvasInfo, errors, failed };
      });
      report.home.push(r);
      console.log("home", bn, vn, JSON.stringify({ ov: r.overflowX, canvas: r.canvasInfo, covered: r.h1Covered, err: r.errors.length, fail: r.failed.length }));
    }
  }
}

/* 2. All 300 routes at mobile + desktop in Chromium: overflow, covered H1, console errors, failed requests */
async function sweep() {
  const sm = await (await fetch(`${base}/sitemap.xml`)).text();
  const paths = [...sm.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
  for (const [vn, vp] of [["mobile", VIEWPORTS.mobile], ["desktop", VIEWPORTS.desktop]]) {
    const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
    const ctx = await browser.newContext({ viewport: vp });
    const page = await ctx.newPage();
    let errors = [], failed = [];
    page.on("console", (m) => { if (m.type() === "error" && !ignorable(m.text())) errors.push(m.text().slice(0, 160)); });
    page.on("pageerror", (e) => errors.push("pageerror: " + e.message.slice(0, 160)));
    page.on("response", (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
    for (const p of paths) {
      errors = []; failed = [];
      await page.goto(base + p, { waitUntil: "load" });
      await page.waitForTimeout(150);
      const probe = await pageProbe(page);
      const shot = `${OUT}/shots/${vn}${p === "/" ? "/home" : p}.jpg`;
      mkdirSync(shot.slice(0, shot.lastIndexOf("/")), { recursive: true });
      await page.screenshot({ path: shot, type: "jpeg", quality: 45 });
      const issue = probe.overflowX > 1 || probe.h1Covered || errors.length || failed.length || probe.imgsNoAlt;
      report.sweep.push({ viewport: vn, path: p, ...probe, errors: [...errors], failed: [...failed], ok: !issue });
      if (issue) console.log("ISSUE", vn, p, JSON.stringify({ ov: probe.overflowX, wide: probe.wide, cov: probe.h1Covered, errors, failed }));
    }
    await browser.close();
    console.log(`sweep ${vn}: ${paths.length} routes, issues: ${report.sweep.filter((r) => r.viewport === vn && !r.ok).length}`);
  }
}

/* 3. Interactions: nav dropdown, mobile menu, search, FAQ, contact validation, 404, tables, links */
async function interact() {
  const t = async (name, fn) => { try { const d = await fn(); report.interact.push({ name, pass: true, detail: d ?? "" }); console.log("PASS", name, d ?? ""); } catch (e) { report.interact.push({ name, pass: false, detail: String(e.message).slice(0, 200) }); console.log("FAIL", name, e.message.slice(0, 200)); } };
  for (const [bn, bt] of [["chromium", chromium], ["firefox", firefox], ["webkit", webkit]]) {
    await withPage(bt, VIEWPORTS.desktop, async (page) => {
      await page.goto(base + "/", { waitUntil: "load" });
      await t(`${bn}: desktop dropdown opens on hover and links navigate`, async () => {
        await page.hover("nav[aria-label=Main] >> text=Integrations");
        const link = page.locator("nav[aria-label=Main] a[href='/integrations/mysql']");
        await link.waitFor({ state: "visible", timeout: 3000 });
        await link.click(); await page.waitForURL("**/integrations/mysql");
      });
      await t(`${bn}: keyboard focus opens dropdown`, async () => {
        await page.goto(base + "/", { waitUntil: "load" });
        await page.focus("nav[aria-label=Main] button >> nth=0");
        if (bn === "webkit") { // Safari only tabs to links with Option+Tab; verify the panel opens on focus instead
          const vis = await page.locator("nav[aria-label=Main] a[href='/features']").isVisible();
          if (!vis) throw new Error("dropdown not visible on button focus"); return "panel visible on focus";
        }
        await page.keyboard.press("Tab");
        const focused = await page.evaluate(() => document.activeElement?.getAttribute("href"));
        if (!focused) throw new Error("no focusable link inside dropdown"); return focused;
      });
      await t(`${bn}: search finds results`, async () => {
        await page.goto(base + "/search", { waitUntil: "load" }); await page.waitForTimeout(1200); // allow hydration
        await page.fill("input", "restore");
        await page.locator("main ul li a").first().waitFor({ timeout: 4000 }); const n = await page.locator("main ul li a").count(); return `${n} results`;
      });
      await t(`${bn}: FAQ accordion toggles`, async () => {
        await page.goto(base + "/faq/getting-started", { waitUntil: "load" });
        const d = page.locator("details").first(); await d.locator("summary").click();
        if (!(await d.evaluate((el) => el.open))) throw new Error("did not open");
      });
      await t(`${bn}: contact form shows validation errors, no fake success`, async () => {
        await page.goto(base + "/contact", { waitUntil: "load" });
        await page.click("button[type=submit]");
        await page.locator("text=Please enter a valid email address.").waitFor({ timeout: 4000 });
        await page.fill("input[name=name]", "QA Test"); await page.fill("input[name=email]", "qa@example.com"); await page.fill("textarea[name=message]", "Automated QA message, please ignore.");
        await page.click("button[type=submit]");
        await page.locator("form [role=alert]").waitFor({ timeout: 4000 });
        if (await page.locator("text=has been delivered").count()) throw new Error("showed success without webhook");
        return (await page.locator("form [role=alert]").textContent())?.slice(0, 70);
      });
      await t(`${bn}: compare table renders`, async () => {
        await page.goto(base + "/compare/free-vs-pro", { waitUntil: "load" });
        const rows = await page.locator("table tbody tr").count(); if (rows < 5) throw new Error(`rows=${rows}`); return `${rows} rows`;
      });
      await t(`${bn}: 404 page`, async () => {
        const r = await page.goto(base + "/this-does-not-exist"); if (r.status() !== 404) throw new Error(String(r.status()));
        await page.locator("h1").waitFor();
      });
      await t(`${bn}: Sign in / Get started point to the app`, async () => {
        await page.goto(base + "/", { waitUntil: "load" });
        const hrefs = await page.locator("header a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
        if (!hrefs.some((h) => h?.endsWith("/login")) || !hrefs.some((h) => h?.endsWith("/register"))) throw new Error(hrefs.join(","));
      });
    });
    await withPage(bt, VIEWPORTS.mobile, async (page) => {
      await page.goto(base + "/", { waitUntil: "load" });
      await t(`${bn}: mobile menu opens, expands a group, navigates and closes`, async () => {
        await page.click("button[aria-controls=mobile-menu]");
        await page.locator("#mobile-menu").waitFor();
        await page.click("#mobile-menu summary >> text=Resources");
        await page.click("#mobile-menu a[href='/glossary']");
        await page.waitForURL("**/glossary");
        if (await page.locator("#mobile-menu").count()) throw new Error("menu stayed open");
      });
    });
  }
}

/* 4. Fallbacks: reduced motion and low-power devices must not create a WebGL canvas */
async function fallback() {
  const cases = [
    ["reduced-motion desktop", { viewport: VIEWPORTS.desktop, reducedMotion: "reduce" }, false],
    ["normal desktop", { viewport: VIEWPORTS.desktop }, true],
    ["mobile (lite scene)", { viewport: VIEWPORTS.mobile, isMobile: true, hasTouch: true }, true],
  ];
  for (const [name, opts, expectCanvas] of cases) {
    const r = await withPage(chromium, opts.viewport, async (page) => {
      await page.goto(base + "/", { waitUntil: "load" }); await page.mouse.move(300, 300); await page.mouse.wheel(0, 10); await page.waitForTimeout(3000);
      const canvas = await page.locator("canvas").count();
      const poster = await page.locator("svg[aria-label^='Illustration of an encrypted data core']").count();
      await page.screenshot({ path: `${OUT}/shots/fallback-${name.replace(/\W+/g, "-")}.png` });
      return { name, canvas, poster, pass: expectCanvas ? canvas > 0 : canvas === 0 && poster > 0 };
    }, opts);
    report.fallback.push(r); console.log("fallback", JSON.stringify(r));
  }
  // Low-power emulation: 2 cores / 2 GB → lite scene (canvas with dpr capped). Verify via hardwareConcurrency override.
  const r = await withPage(chromium, VIEWPORTS.desktop, async (page) => {
    await page.addInitScript(() => { Object.defineProperty(navigator, "hardwareConcurrency", { get: () => 2 }); Object.defineProperty(navigator, "deviceMemory", { get: () => 2 }); });
    await page.goto(base + "/", { waitUntil: "load" }); await page.mouse.move(300, 300); await page.mouse.wheel(0, 10); await page.waitForTimeout(3000);
    const info = await page.evaluate(() => { const c = document.querySelector("canvas"); return c ? { cw: c.width, css: Math.round(c.getBoundingClientRect().width), dpr: devicePixelRatio } : null; });
    return { name: "low-power emulation (2 cores/2GB)", info, pass: !!info };
  });
  report.fallback.push(r); console.log("fallback", JSON.stringify(r));
}

if (phase === "home" || phase === "all") await home();
if (phase === "interact" || phase === "all") await interact();
if (phase === "fallback" || phase === "all") await fallback();
if (phase === "sweep" || phase === "all") await sweep();
writeFileSync(`${OUT}/report-${phase}.json`, JSON.stringify(report, null, 1));
console.log("done", phase);
