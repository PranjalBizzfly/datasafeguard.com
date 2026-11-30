// Audits every internal link in the built footer: does the page exist, and how much main content does it have?
// Usage: npm run build && node scripts/footer-audit.cjs [minWords=400]
const fs = require("fs"), path = require("path");
const ROOT = ".next/server/app", MIN = Number(process.argv[2] || 400);
const file = (p) => [path.join(ROOT, (p === "/" ? "index" : p) + ".html"), path.join(ROOT, p, "index.html")].find((f) => fs.existsSync(f));
const home = fs.readFileSync(file("/"), "utf8");
const footer = home.slice(home.lastIndexOf("<footer"));
const links = [...new Set([...footer.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1].replace(/\/$/, "") || "/"))].filter((h) => !h.endsWith(".xml"));
const words = (html) => {
  const m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  return (m ? m[1] : "").replace(/<script[\s\S]*?<\/script>/g, "").replace(/<span class="sr-only">[\s\S]*?<\/span>/g, "").replace(/<[^>]+>/g, " ").split(/\s+/).filter((w) => /[a-z]/i.test(w)).length;
};
const rows = links.map((h) => { const f = file(h); return { h, w: f ? words(fs.readFileSync(f, "utf8")) : -1 }; }).sort((a, b) => a.w - b.w);
const missing = rows.filter((r) => r.w < 0), thin = rows.filter((r) => r.w >= 0 && r.w < MIN);
console.log(`footer links: ${rows.length}, missing: ${missing.length}, under ${MIN} words: ${thin.length}`);
for (const r of [...missing, ...thin]) console.log(r.w < 0 ? "MISSING" : String(r.w).padStart(7), r.h);
