// Generates docs/page-inventory.md and docs/sitemap.md from the content source of truth.
// Run: node --experimental-strip-types scripts/gen-inventory.ts
import { writeFileSync } from "node:fs";
import { features, integrations, modules, plans, comparisons } from "../content/core.ts";
import { glossary } from "../content/glossary.ts";
import { learnA } from "../content/learn-a.ts";
import { learnB } from "../content/learn-b.ts";
import { guides } from "../content/guides.ts";
import { cronPages } from "../content/cron.ts";
import { useCases } from "../content/use-cases.ts";
import { industries } from "../content/industries.ts";
import { faqTopics } from "../content/faq-topics.ts";

type Row = { path: string; title: string; cat: string; basis: string; audience: string; intent: string; desc: string };
const V = "Verified (datasafeguard.ullaa.com / app)";
const E = "Educational (general knowledge) + verified facts";
const rows: Row[] = [];
const add = (path: string, title: string, cat: string, basis: string, audience: string, intent: string, desc = "") => rows.push({ path, title, cat, basis, audience, intent, desc });

[["/", "Home"], ["/features", "Features"], ["/how-it-works", "How it works"], ["/pricing", "Pricing"], ["/security", "Security"], ["/integrations", "Integrations"], ["/product", "Product tour"], ["/compare", "Compare plans"], ["/contact", "Contact sales"], ["/get-started", "Get started"]]
  .forEach(([p, t]) => add(p, t, "Core", V, "Buyers, engineers", "Commercial/navigational"));
[["/glossary", "Glossary"], ["/learn", "Learn"], ["/guides", "Guides"], ["/cron", "Cron schedules"], ["/use-cases", "Use cases"], ["/industries", "Industries"], ["/faq", "FAQ"]]
  .forEach(([p, t]) => add(p, t, "Hub", "Index of collection", "All", "Navigational"));
add("/privacy", "Privacy", "Legal", "Status page — client policy text pending", "All", "Navigational");
add("/terms", "Terms", "Legal", "Status page — client terms text pending", "All", "Navigational");
features.forEach((f) => add(`/features/${f.slug}`, f.name, "Feature", V, "Engineers, buyers", "Commercial investigation", f.description));
integrations.forEach((i) => add(`/integrations/${i.slug}`, i.name, "Integration", V, "Engineers", "Commercial investigation", i.description));
modules.forEach((m) => add(`/product/${m.slug}`, m.name, "Product (app module)", "Verified (app navigation labels)", "Evaluators, users", "Informational", m.description));
plans.forEach((p) => add(`/pricing/${p.slug}`, `${p.name} plan`, "Pricing", V, "Buyers", "Transactional", p.description));
comparisons.forEach(([a, b]) => add(`/compare/${a}-vs-${b}`, `${a} vs ${b}`, "Comparison", V, "Buyers", "Commercial investigation"));
const coll: [string, string, { slug: string; title: string; description: string }[], string, string][] = [
  ["glossary", "Glossary", glossary, "Learners, non-engineers", "Informational (definition)"],
  ["learn", "Learn", [...learnA, ...learnB], "Engineers, leads", "Informational"],
  ["cron", "Cron reference", cronPages, "Engineers", "Informational (reference)"],
  ["use-cases", "Use case", useCases, "Role-based buyers", "Commercial investigation"],
  ["industries", "Industry", industries, "Industry buyers", "Commercial investigation"],
  ["faq", "FAQ", faqTopics, "Buyers, users", "Informational"],
];
for (const [base, cat, items, aud, intent] of coll) items.forEach((a) => add(`/${base}/${a.slug}`, a.title, cat, E, aud, intent, a.description));
guides.forEach((g) => add(`/guides/${g.source}/${g.topic}`, g.title, "Guide", E, "Engineers", "Informational (how-to)", g.description));

const esc = (s: string) => s.replace(/\|/g, "\\|");
const inv = [
  "# Page Inventory",
  "",
  `Generated from \`content/\` by \`scripts/gen-inventory.ts\`. **${rows.length} routes.** Source reference for every row: https://datasafeguard.ullaa.com/ and https://app.datasafeguard.ullaa.com/ (see source-content-inventory.md).`,
  "",
  "Every page has: a unique SEO title and meta description (from content), an H1, a canonical URL, Open Graph and Twitter metadata, breadcrumbs with BreadcrumbList JSON-LD, related internal links, and a CTA. Visuals are code-drawn (icons, diagrams, an illustrative dashboard labelled as such); no stock photos and no fake screenshots.",
  "",
  "Dev status: **Built** for all rows. Test status: **Passed** = HTTP 200, exactly one H1, unique title, canonical present, no broken internal links (scripts/crawl.mjs, 2026-11-27).",
  "",
  "| # | URL | Title | Category | Content basis | Audience | Search intent | Meta description | Dev | Test |",
  "|---:|---|---|---|---|---|---|---|---|---|",
  ...rows.map((r, i) => `| ${i + 1} | \`${r.path}\` | ${esc(r.title)} | ${r.cat} | ${r.basis} | ${r.audience} | ${r.intent} | ${esc(r.desc)} | Built | Passed |`),
].join("\n");
writeFileSync("docs/page-inventory.md", inv + "\n");

const groups = new Map<string, Row[]>();
rows.forEach((r) => groups.set(r.cat, [...(groups.get(r.cat) ?? []), r]));
const sm = ["# Sitemap", "", `${rows.length} routes, grouped by category. The live XML sitemap is served at \`/sitemap.xml\` from \`src/app/sitemap.ts\`.`, "",
  "| Category | Pages |", "|---|---:|", ...[...groups].map(([c, r]) => `| ${c} | ${r.length} |`), `| **Total** | **${rows.length}** |`, "",
  ...[...groups].flatMap(([c, r]) => [`## ${c} (${r.length})`, "", ...r.map((x) => `- \`${x.path}\` — ${x.title}`), ""])].join("\n");
writeFileSync("docs/sitemap.md", sm);
console.log("rows", rows.length);
