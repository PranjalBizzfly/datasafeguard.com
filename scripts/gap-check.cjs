// Finds large empty vertical bands at phone width: rows of the page where no text, image, svg or control is painted.
// Usage: node scripts/gap-check.cjs [baseUrl] [minGapPx=120]
const { chromium } = require("playwright");
const BASE = process.argv[2] || "http://localhost:3300", MIN = Number(process.argv[3] || 120);
const PAGES = ["/", "/features", "/pricing", "/about", "/contact", "/learn", "/ecosystem/business-ecosystem/resellers", "/deals/black-friday", "/use-cases/startups"];
(async () => {
  const b = await chromium.launch();
  const page = await (await b.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: "reduce" })).newPage();
  for (const p of PAGES) {
    await page.goto(BASE + p, { waitUntil: "networkidle" });
    const gaps = await page.evaluate((MIN) => {
      const H = document.documentElement.scrollHeight, filled = new Uint8Array(H + 1);
      const mark = (r) => { const t = Math.max(0, Math.floor(r.top + scrollY)), bt = Math.min(H, Math.ceil(r.bottom + scrollY)); for (let y = t; y < bt; y++) filled[y] = 1; };
      for (const el of document.querySelectorAll("body *")) {
        const cs = getComputedStyle(el);
        if (cs.visibility === "hidden" || cs.display === "none" || el.closest("[aria-hidden=true]:not(svg)")) continue;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height || r.right < 0 || r.left > innerWidth) continue;
        const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
        if (own || /^(IMG|SVG|CANVAS|INPUT|BUTTON|VIDEO|TEXTAREA|SELECT)$/i.test(el.tagName) || (cs.backgroundImage !== "none" && r.height < 400) || cs.borderTopWidth !== "0px") mark(r);
      }
      const out = []; let s = -1;
      for (let y = 0; y <= H; y++) { if (!filled[y] && s < 0) s = y; if ((filled[y] || y === H) && s >= 0) { if (y - s >= MIN) out.push([s, y - s]); s = -1; } }
      // Describe what sits right above each gap.
      return out.map(([y, h]) => {
        const above = document.elementFromPoint(20, Math.max(0, y - 4 - scrollY));
        let el = null; for (const e of document.querySelectorAll("section, main > *, footer, header")) { const r = e.getBoundingClientRect(); if (r.top + scrollY <= y && r.bottom + scrollY >= y + h / 2) el = e; }
        return `y=${y} h=${h}px in <${el?.tagName.toLowerCase()} class="${String(el?.className || "").slice(0, 90)}">`;
      });
    }, MIN);
    console.log(p, gaps.length ? "\n  " + gaps.join("\n  ") : "ok");
  }
  await b.close();
})();
