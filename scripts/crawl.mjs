// Crawl every sitemap URL on a running server; verify 200s, internal links, one H1, unique titles, canonical.
// Run: node scripts/crawl.mjs http://localhost:3123
const base = process.argv[2] || "http://localhost:3000";
const sm = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...sm.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
const problems = [];
const titles = new Map();
const linked = new Set();
for (const p of paths) {
  const r = await fetch(base + p, { redirect: "manual" });
  if (r.status !== 200) { problems.push(`${r.status} ${p}`); continue; }
  const html = await r.text();
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) problems.push(`${h1} h1 on ${p}`);
  const t = html.match(/<title>([^<]*)<\/title>/)?.[1];
  if (!t) problems.push(`no title ${p}`); else if (titles.has(t)) problems.push(`dup title "${t}" ${p} & ${titles.get(t)}`); else titles.set(t, p);
  if (!/<link rel="canonical"/.test(html)) problems.push(`no canonical ${p}`);
  if (/noindex/.test(html)) problems.push(`noindex on ${p}`);
  if (!/<meta name="description"/.test(html)) problems.push(`no description ${p}`);
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) linked.add(m[1]);
  for (const m of html.matchAll(/<img [^>]*>/g)) if (!/alt=/.test(m[0])) problems.push(`img without alt on ${p}`);
}
for (const l of linked) {
  if (l.startsWith("/_next")) continue;
  const r = await fetch(base + l, { redirect: "manual" });
  if (![200, 307, 308].includes(r.status)) problems.push(`broken link ${r.status} ${l}`);
}
const nf = await fetch(base + "/this-does-not-exist");
if (nf.status !== 404) problems.push(`404 page returned ${nf.status}`);
console.log(`Crawled ${paths.length} sitemap URLs; checked ${linked.size} unique internal links.`);
console.log(problems.length ? problems.join("\n") : "All checks passed.");
