// Responsive check: loads key pages at phone/tablet/desktop widths in light + dark, reports horizontal overflow
// and the elements causing it, and saves screenshots to .scratch/responsive/.
// Usage: next start -p 3100, then: node scripts/responsive-check.cjs [baseUrl]
const { chromium } = require("playwright");
const fs = require("fs");
const BASE = process.argv[2] || "http://localhost:3100";
const PAGES = ["/", "/features", "/pricing", "/about", "/legal/privacy-policy", "/ecosystem/business-ecosystem", "/ecosystem/business-ecosystem/resellers", "/deals/black-friday", "/learn", "/contact"];
const SIZES = [["phone", 360, 780], ["phone-l", 414, 896], ["tablet", 768, 1024], ["tablet-l", 1024, 768], ["laptop", 1280, 800], ["laptop-l", 1366, 768], ["wide", 1536, 864], ["desktop", 1920, 1080]];
fs.mkdirSync(".scratch/responsive", { recursive: true });

(async () => {
  const browser = await chromium.launch();
  let problems = 0;
  for (const theme of ["dark", "light"]) {
    for (const [name, w, h] of SIZES) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
      await ctx.addInitScript((t) => { try { localStorage.setItem("ds-theme", t); } catch {} }, theme);
      const page = await ctx.newPage();
      for (const p of PAGES) {
        const res = await page.goto(BASE + p, { waitUntil: "networkidle" }).catch((e) => ({ status: () => String(e.message).slice(0, 60) }));
        const status = res.status();
        const r = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          const over = document.documentElement.scrollWidth - vw;
          const culprits = [];
          if (over > 1) for (const el of document.querySelectorAll("body *")) {
            const b = el.getBoundingClientRect();
            if (b.width && b.right > vw + 1 && getComputedStyle(el).position !== "fixed" && !el.closest("[aria-hidden=true]")) {
              culprits.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ").slice(0, 3).join(".")} (+${Math.round(b.right - vw)}px)`);
              if (culprits.length >= 4) break;
            }
          }
          return { over, culprits };
        });
        if (status !== 200 || r.over > 1) { problems++; console.log(`✗ ${theme} ${name} ${p} status=${status} overflow=${r.over}px ${r.culprits.join(" | ")}`); }
        if (p === "/" || p === "/ecosystem/business-ecosystem/resellers") await page.screenshot({ path: `.scratch/responsive/${theme}-${name}${p.replace(/\//g, "_")}.png`, fullPage: p !== "/" });
      }
      await ctx.close();
    }
  }
  // Footer close-up on phone, both themes
  for (const theme of ["dark", "light"]) {
    const ctx = await browser.newContext({ viewport: { width: 375, height: 800 } });
    await ctx.addInitScript((t) => { try { localStorage.setItem("ds-theme", t); } catch {} }, theme);
    const page = await ctx.newPage();
    await page.goto(BASE + "/about", { waitUntil: "networkidle" });
    await page.locator("footer").screenshot({ path: `.scratch/responsive/footer-phone-${theme}.png` });
    await ctx.close();
  }
  await browser.close();
  console.log(problems ? `${problems} problem(s)` : `OK: ${PAGES.length} pages × ${SIZES.length} sizes × 2 themes, no overflow`);
})();
