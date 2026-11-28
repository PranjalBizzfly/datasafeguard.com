// Initial JS per page (script tags in HTML), and whether three.js is in the initial payload.
// Run: node scripts/jsweight.mjs http://localhost:PORT /path1 /path2 ...
const base = process.argv[2];
const paths = ["/", "/security", "/how-it-works", "/learn/3-2-1-backup-rule", "/features/tenant-isolation", "/glossary/rpo", "/pricing"];
const cache = new Map();
for (const p of paths) {
  const html = await (await fetch(base + p)).text();
  const srcs = [...new Set([...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]))];
  let bytes = 0, three = false;
  for (const s of srcs) {
    if (!cache.has(s)) { const t = await (await fetch(base + s)).text(); cache.set(s, t); }
    const t = cache.get(s); bytes += t.length; if (/WebGLRenderer|THREE\.|three\.module/.test(t) && t.length > 100000) three = true;
  }
  console.log(p.padEnd(40), `${srcs.length} scripts`, `${Math.round(bytes / 1024)} KB raw`, three ? "three.js in initial JS!" : "no three.js in initial JS");
}
