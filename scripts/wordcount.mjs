// Visible-text word count per page from the running server. Run: node scripts/wordcount.mjs http://localhost:PORT [min]
const base = process.argv[2];
const min = Number(process.argv[3] || 600);
const sm = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...sm.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
const res = [];
for (const p of paths) {
  let h = await (await fetch(base + p)).text();
  h = h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<header[\s\S]*?<\/header>/, " ").replace(/<footer[\s\S]*?<\/footer>/, " ")
    .replace(/<aside[\s\S]*?<\/aside>/g, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " ");
  res.push([p, h.split(/\s+/).filter((w) => /[A-Za-z]/.test(w)).length]);
}
const groups = {};
for (const [p, n] of res) { const g = p.split("/")[1] || "home"; (groups[g] ??= []).push(n); }
for (const [g, a] of Object.entries(groups)) console.log(g.padEnd(14), "pages", String(a.length).padStart(3), "min", Math.min(...a), "avg", Math.round(a.reduce((x, y) => x + y) / a.length), "under", min, ":", a.filter((n) => n < min).length);
console.log("TOTAL under", min, ":", res.filter(([, n]) => n < min).length, "of", res.length);
