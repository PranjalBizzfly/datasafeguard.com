// Content QA: route count, duplicate metadata, broken internal links, banned claims.
// Run: node --experimental-strip-types scripts/validate-content.ts  (Node >= 22.6)
import { features, integrations, modules, plans, comparisons } from "../content/core.ts";
import { glossary } from "../content/glossary.ts";
import { learnA } from "../content/learn-a.ts";
import { learnB } from "../content/learn-b.ts";
import { guides } from "../content/guides.ts";
import { cronPages } from "../content/cron.ts";
import { useCases } from "../content/use-cases.ts";
import { industries } from "../content/industries.ts";
import { faqTopics } from "../content/faq-topics.ts";

const STATIC = ["/", "/features", "/how-it-works", "/pricing", "/security", "/integrations", "/product", "/glossary", "/learn", "/guides", "/cron", "/use-cases", "/industries", "/faq", "/compare", "/contact", "/get-started", "/privacy", "/terms"];
const collections = { glossary, learn: [...learnA, ...learnB], cron: cronPages, "use-cases": useCases, industries, faq: faqTopics };

const routes = new Set<string>(STATIC);
features.forEach((f) => routes.add(`/features/${f.slug}`));
integrations.forEach((f) => routes.add(`/integrations/${f.slug}`));
modules.forEach((f) => routes.add(`/product/${f.slug}`));
plans.forEach((f) => routes.add(`/pricing/${f.slug}`));
comparisons.forEach(([a, b]) => routes.add(`/compare/${a}-vs-${b}`));
guides.forEach((g) => routes.add(`/guides/${g.source}/${g.topic}`));
for (const [base, items] of Object.entries(collections)) items.forEach((a) => routes.add(`/${base}/${a.slug}`));

const problems: string[] = [];
const articles = [...Object.values(collections).flat(), ...guides];
const expected = STATIC.length + features.length + integrations.length + modules.length + plans.length + comparisons.length + articles.length;
if (routes.size !== expected) problems.push(`Duplicate routes: ${expected - routes.size}`);

const seen = { seoTitle: new Map<string, string>(), description: new Map<string, string>() };
const extraUtility = new Set(["/search", "/sitemap.xml"]);
const banned = [/12M\+/, /99\.99%/, /SOC 2 ready/i, /HIPAA[- ]compliant/i, /GDPR[- ]compliant/i, /lorem ipsum/i];
for (const a of articles) {
  for (const k of ["seoTitle", "description"] as const) {
    const prev = seen[k].get(a[k]);
    if (prev) problems.push(`Duplicate ${k}: "${a[k]}" (${prev} & ${a.slug})`);
    seen[k].set(a[k], a.slug);
  }
  if (a.seoTitle.length > 60) problems.push(`seoTitle > 60: ${a.slug}`);
  if (a.description.length < 110 || a.description.length > 165) problems.push(`description length ${a.description.length}: ${a.slug}`);
  for (const r of a.related ?? []) if (!routes.has(r) && !extraUtility.has(r)) problems.push(`Broken related link ${r} in ${a.slug}`);
  // Questions may legitimately name a claim ("Is it HIPAA compliant?"); answers and body text may not assert it.
  const text = JSON.stringify({ ...a, faqs: (a.faqs ?? []).map((f) => f.a) });
  for (const b of banned) if (b.test(text)) problems.push(`Banned claim ${b} in ${a.slug}`);
}
for (const f of features) for (const h of f.learn) if (!routes.has(h)) problems.push(`Broken feature link ${h}`);
for (const m of modules) for (const h of m.related) if (!routes.has(h)) problems.push(`Broken module link ${h}`);

const counts = { static: STATIC.length, features: features.length, integrations: integrations.length, product: modules.length, plans: plans.length, compare: comparisons.length, guides: guides.length, ...Object.fromEntries(Object.entries(collections).map(([k, v]) => [k, v.length])) };
console.log(counts);
console.log(`TOTAL ROUTES: ${routes.size}`);
console.log(problems.length ? `PROBLEMS (${problems.length}):\n` + problems.join("\n") : "No problems found.");
process.exit(routes.size === 300 && !problems.length ? 0 : 1);
