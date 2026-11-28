import type { Article, Extra } from "@content/types";
import { features, integrations, modules, plans, comparisons, planSlug } from "@content/core";
import { glossary as glossaryBase } from "@content/glossary";
import { learnA } from "@content/learn-a";
import { learnB } from "@content/learn-b";
import { guides as guidesBase } from "@content/guides";
import { cronPages as cronBase } from "@content/cron";
import { useCases as useCasesBase } from "@content/use-cases";
import { industries as industriesBase } from "@content/industries";
import { faqTopics as faqBase } from "@content/faq-topics";
import { extra as xGlossary1 } from "@content/extra/glossary-1";
import { extra as xGlossary2 } from "@content/extra/glossary-2";
import { extra as xLearnA } from "@content/extra/learn-a";
import { extra as xLearnB } from "@content/extra/learn-b";
import { extra as xGuides } from "@content/extra/guides";
import { extra as xCron } from "@content/extra/cron";
import { extra as xFaq } from "@content/extra/faq";
import { extra as xUseCases } from "@content/extra/use-cases";
import { extra as xIndustries } from "@content/extra/industries";
import { extra as xCoreA } from "@content/extra/core-a";
import { extra as xCoreB } from "@content/extra/core-b";
import { extra as xHubs } from "@content/extra/hubs";
import { sitePages } from "@content/company";
import { toTitleCase } from "@content/title-case";

/** Page names, H1s and section headings are shown in Title Case (rule: headings and menu items use Title Case). */
const titledSection = <S extends { heading: string }>(s: S): S => ({ ...s, heading: toTitleCase(s.heading) });
const titled = <T extends Article>(a: T): T => ({ ...a, title: toTitleCase(a.title), h1: toTitleCase(a.h1), sections: a.sections.map(titledSection) });

/** Appends expansion sections/FAQs (content/extra/*) to base articles, keyed by slug. */
function merge<T extends Article>(items: T[], ...extras: Record<string, Extra>[]): T[] {
  const x: Record<string, Extra> = Object.assign({}, ...extras);
  return items.map((raw) => {
    const a = titled(raw);
    const e = x[a.slug];
    if (!e) return a;
    const seenH = new Set(a.sections.map((s) => s.heading));
    const seenQ = new Set((a.faqs ?? []).map((f) => f.q));
    return { ...a, sections: [...a.sections, ...e.sections.map(titledSection).filter((s) => !seenH.has(s.heading))], faqs: [...(a.faqs ?? []), ...(e.faqs ?? []).filter((f) => !seenQ.has(f.q))] };
  });
}

export const glossary = merge(glossaryBase, xGlossary1, xGlossary2);
export const learn = merge([...learnA, ...learnB], xLearnA, xLearnB);
export const guides = merge(guidesBase, xGuides);
export const cronPages = merge(cronBase, xCron);
export const useCases = merge(useCasesBase, xUseCases);
export const industries = merge(industriesBase, xIndustries);
export const faqTopics = merge(faqBase, xFaq);
export { features, integrations, modules, plans, comparisons, planSlug, sitePages };

const coreExtra: Record<string, Extra> = { ...xCoreA, ...xCoreB, ...xHubs };
/** Long-form expansion for product/static pages, keyed by route path (e.g. "/features/tenant-isolation"). */
export const pageExtra = (path: string): Extra | undefined => { const e = coreExtra[path]; return e && { ...e, sections: e.sections.map(titledSection) }; };

export const STATIC_ROUTES: { path: string; title: string }[] = [
  { path: "/", title: "Home" },
  { path: "/features", title: "Features" },
  { path: "/how-it-works", title: "How It Works" },
  { path: "/pricing", title: "Pricing" },
  { path: "/security", title: "Security" },
  { path: "/integrations", title: "Integrations" },
  { path: "/product", title: "Product" },
  { path: "/glossary", title: "Glossary" },
  { path: "/learn", title: "Learn" },
  { path: "/guides", title: "Guides" },
  { path: "/cron", title: "Cron" },
  { path: "/use-cases", title: "Use Cases" },
  { path: "/industries", title: "Industries" },
  { path: "/faq", title: "FAQ" },
  { path: "/compare", title: "Compare" },
  { path: "/contact", title: "Contact" },
  { path: "/get-started", title: "Get Started" },
  { path: "/explore", title: "Explore" },
  { path: "/search", title: "Search" },
];

export const compareSlug = (a: string, b: string) => `${a}-vs-${b}`;

/** Every route on the site, with a display title. Single source of truth for the sitemap, search and link checks. */
export function allRoutes(): { path: string; title: string; group: string }[] {
  return [
    ...STATIC_ROUTES.map((r) => ({ ...r, group: "Site" })),
    ...features.map((f) => ({ path: `/features/${f.slug}`, title: f.name, group: "Features" })),
    ...integrations.map((i) => ({ path: `/integrations/${i.slug}`, title: i.name, group: "Integrations" })),
    ...modules.map((m) => ({ path: `/product/${m.slug}`, title: m.name, group: "Product" })),
    ...plans.map((p) => ({ path: `/pricing/${planSlug(p)}`, title: `${p.name} Plan`, group: "Pricing" })),
    ...comparisons.map(([a, b]) => ({ path: `/compare/${compareSlug(a, b)}`, title: `${planName(a)} vs ${planName(b)}`, group: "Compare" })),
    ...glossary.map((g) => ({ path: `/glossary/${g.slug}`, title: g.title, group: "Glossary" })),
    ...learn.map((g) => ({ path: `/learn/${g.slug}`, title: g.title, group: "Learn" })),
    ...guides.map((g) => ({ path: `/guides/${g.slug}`, title: g.title, group: "Guides" })),
    ...cronPages.map((g) => ({ path: `/cron/${g.slug}`, title: g.title, group: "Cron" })),
    ...useCases.map((g) => ({ path: `/use-cases/${g.slug}`, title: g.title, group: "Use cases" })),
    ...industries.map((g) => ({ path: `/industries/${g.slug}`, title: g.title, group: "Industries" })),
    ...faqTopics.map((g) => ({ path: `/faq/${g.slug}`, title: g.title, group: "FAQ" })),
    ...sitePages.map((p) => ({ path: p.path, title: p.title, group: "Company" })),
  ];
}
const planName = (s: string) => plans.find((p) => p.slug === s)?.name ?? s;

/** The page name for an internal path (exact title used in its H1 area, breadcrumb, menus and URL slug). */
let names: Map<string, string> | undefined;
export const pageName = (href: string): string | undefined => (names ??= new Map(allRoutes().map((r) => [r.path, r.title]))).get(href.split("#")[0].split("?")[0]);
