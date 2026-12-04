import { features, integrations, modules, plans, comparisons, useCases, industries, learn, cronPages, faqTopics, guides, glossary, compareSlug, planSlug, pageName } from "@/lib/content";
import { pageByPath, childrenOf } from "@content/company";
import { resolveActiveGroup, type NavIndex } from "./nav-active";

export type NavLink = { href: string; label: string };
export type NavSection = { title: string; href?: string; items: NavLink[] };
export type NavGroup = { label: string; sections: NavSection[]; cols: number };

const short = (t: string) => t.replace(/^Backups (for|in|and) /, "").replace(/ FAQ$/, "");
const planName = (s: string) => plans.find((p) => p.slug === s)?.name ?? s;

/** Links to company pages by path, labelled with the page title; paths without a page are dropped. */
export const pick = (...paths: string[]): NavLink[] => paths.flatMap((p) => { const pg = pageByPath(p); return pg ? [{ href: p, label: pg.title }] : []; });
/** A hub plus all its direct children. */
export const hub = (path: string): NavLink[] => [...pick(path), ...childrenOf(path).map((c) => ({ href: c.path, label: c.title }))];

/** Company mega menu: section 1 of the site architecture sheet. */
const COMPANY: NavGroup = { label: "Company", cols: 4, sections: [
  { title: "About", href: "/about", items: hub("/about") },
  { title: "Customers", href: "/customers", items: pick("/products", "/services", "/solutions", "/customers", "/case-studies", "/testimonials", "/success-stories") },
  { title: "Corporate", items: pick("/careers", "/news", "/media-and-press", "/investor-information", "/sustainability", "/esg-overview", "/csr-and-community", "/governance") },
  { title: "Trust centre", href: "/trust", items: hub("/trust") },
  { title: "Partners", href: "/partners", items: [...hub("/partners"), ...pick("/affiliates", "/affiliates/join-the-affiliate-programme")] },
  { title: "Vendors", href: "/vendors", items: hub("/vendors") },
  { title: "Support & contact", href: "/support", items: pick("/support", "/support/help-centre", "/support/contact-support", "/contact/contact-sales", "/contact/media-enquiries", "/contact/partnership-enquiries", "/feedback") },
  { title: "Ecosystem", href: "/ecosystem", items: [...hub("/ecosystem"), { href: "/our-other-products", label: "Our Other Products" }] },
] };

/** Header mega menu: every hub plus the key pages of each cluster. Built from content so new pages appear automatically. */
const RAW_NAV: NavGroup[] = [
  { label: "Product", cols: 3, sections: [
    { title: "Features", href: "/features", items: features.map((f) => ({ href: `/features/${f.slug}`, label: f.name })) },
    { title: "Product modules", href: "/product", items: modules.map((m) => ({ href: `/product/${m.slug}`, label: m.name })) },
    { title: "Overview", items: [
      { href: "/product", label: "Product tour" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/security", label: "Security" },
      { href: "/pricing", label: "Pricing" },
      { href: "/get-started", label: "Get started" },
    ] },
  ] },
  { label: "Integrations", cols: 2, sections: [
    { title: "Sources & destinations", href: "/integrations", items: integrations.map((i) => ({ href: `/integrations/${i.slug}`, label: i.name })) },
    { title: "Setup guides", href: "/guides", items: integrations.flatMap((i) => guides.filter((g) => g.source === i.slug).slice(0, 1)).map((g) => ({ href: `/guides/${g.slug}`, label: g.title })) },
  ] },
  { label: "Solutions", cols: 2, sections: [
    { title: "Use cases", href: "/use-cases", items: useCases.map((u) => ({ href: `/use-cases/${u.slug}`, label: short(u.title) })) },
    { title: "Industries", href: "/industries", items: industries.map((u) => ({ href: `/industries/${u.slug}`, label: short(u.title) })) },
  ] },
  { label: "Resources", cols: 3, sections: [
    { title: "Learn", href: "/learn", items: learn.slice(0, 10).map((a) => ({ href: `/learn/${a.slug}`, label: a.title })) },
    { title: "FAQ topics", href: "/faq", items: faqTopics.map((a) => ({ href: `/faq/${a.slug}`, label: short(a.title) })) },
    { title: "Library", href: "/resources", items: [...pick("/resources", "/blog", "/insights", "/research-reports", "/whitepapers", "/webinars-and-demos", "/events"),
      { href: "/guides", label: "Setup guides" },
      { href: "/cron", label: "Cron schedules" },
      { href: "/glossary", label: "Glossary" },
      { href: "/compare", label: "Compare plans" },
      { href: "/search", label: "Search all pages" },
      { href: "/contact", label: "Contact" },
    ] },
  ] },
  COMPANY,
  { label: "Pricing", cols: 2, sections: [
    { title: "Plans", href: "/pricing", items: plans.map((p) => ({ href: `/pricing/${planSlug(p)}`, label: `${p.name} Plan` })) },
    { title: "Compare plans", href: "/compare", items: comparisons.map(([a, b]) => ({ href: `/compare/${compareSlug(a, b)}`, label: `${planName(a)} vs ${planName(b)}` })) },
  ] },
];

/** Footer directory: broader than the header, capped per column so it stays scannable. */
export const FOOTER: NavSection[] = [
  { title: "Features", href: "/features", items: features.map((f) => ({ href: `/features/${f.slug}`, label: f.name })) },
  { title: "Product", href: "/product", items: modules.map((m) => ({ href: `/product/${m.slug}`, label: m.name })) },
  { title: "Integrations", href: "/integrations", items: integrations.map((i) => ({ href: `/integrations/${i.slug}`, label: i.name })) },
  { title: "Use cases", href: "/use-cases", items: useCases.map((u) => ({ href: `/use-cases/${u.slug}`, label: short(u.title) })) },
  { title: "Industries", href: "/industries", items: industries.map((u) => ({ href: `/industries/${u.slug}`, label: short(u.title) })) },
  { title: "Learn", href: "/learn", items: learn.slice(0, 20).map((a) => ({ href: `/learn/${a.slug}`, label: a.title })) },
  { title: "Cron schedules", href: "/cron", items: cronPages.slice(0, 14).map((c) => ({ href: `/cron/${c.slug}`, label: c.title.replace(/ for Backups$/, "") })) },
  { title: "Learn more", href: "/learn", items: learn.slice(20, 40).map((a) => ({ href: `/learn/${a.slug}`, label: a.title })) },
  { title: "Setup guides", href: "/guides", items: guides.slice(0, 16).map((g) => ({ href: `/guides/${g.slug}`, label: g.title })) },
  { title: "Glossary", href: "/glossary", items: glossary.slice(0, 16).map((g) => ({ href: `/glossary/${g.slug}`, label: g.title })) },
  { title: "FAQ", href: "/faq", items: faqTopics.map((a) => ({ href: `/faq/${a.slug}`, label: short(a.title) })) },
  { title: "Pricing", href: "/pricing", items: [
    ...plans.map((p) => ({ href: `/pricing/${planSlug(p)}`, label: `${p.name} plan` })),
    ...comparisons.map(([a, b]) => ({ href: `/compare/${compareSlug(a, b)}`, label: `${planName(a)} vs ${planName(b)}` })),
  ] },
  { title: "Company", items: [
    { href: "/how-it-works", label: "How it works" },
    { href: "/security", label: "Security" },
    { href: "/faq", label: "FAQ" },
    { href: "/glossary", label: "Glossary" },
    { href: "/guides", label: "Setup guides" },
    { href: "/contact", label: "Contact sales" },
    { href: "/get-started", label: "Get started" },
    { href: "/search", label: "Search" },
  ] },
];

/** Second footer band, below the product directory: company, trust, business, support, legal and campaign pages. */
export const FOOTER_COMPANY: NavSection[] = [
  { title: "About", href: "/about", items: hub("/about") },
  { title: "Offerings & customers", href: "/products", items: pick("/products", "/services", "/solutions", "/customers", "/case-studies", "/testimonials", "/success-stories") },
  { title: "Resources", href: "/resources", items: pick("/resources", "/blog", "/insights", "/research-reports", "/whitepapers", "/webinars-and-demos", "/events") },
  { title: "Partners & affiliates", href: "/partners", items: [...hub("/partners"), ...hub("/affiliates")] },
  { title: "Vendors", href: "/vendors", items: hub("/vendors") },
  { title: "Corporate", items: pick("/careers", "/news", "/media-and-press", "/investor-information", "/sustainability", "/esg-overview", "/csr-and-community", "/governance") },
  { title: "Trust centre", href: "/trust", items: hub("/trust") },
  { title: "Support", href: "/support", items: [...pick("/support", "/support/help-centre", "/support/contact-support"), ...hub("/feedback")] },
  { title: "Contact", href: "/contact", items: pick("/contact/contact-sales", "/contact/media-enquiries", "/contact/partnership-enquiries", "/contact/location-contact-information") },
  { title: "Speak up", href: "/speak-up", items: hub("/speak-up") },
  { title: "Legal", href: "/legal", items: hub("/legal") },
  { title: "Deals", href: "/deals", items: hub("/deals") },
  { title: "Ecosystem", href: "/ecosystem", items: hub("/ecosystem") },
];

/** Menu rule: every menu link (and linked section title) shows the exact name of the page it opens. */
const named = (sections: NavSection[]): NavSection[] => sections.map((s) => ({
  ...s,
  title: (s.href && pageName(s.href)) || s.title,
  items: s.items.map((i) => ({ ...i, label: pageName(i.href) ?? i.label })),
}));
export const NAV: NavGroup[] = RAW_NAV.map((g) => ({ ...g, sections: named(g.sections) }));

/** The one top-level menu to highlight for a path: the group holding the longest matching link, else a section fallback. */
const FALLBACK: [string[], string][] = [
  [["features", "product", "how-it-works", "security", "get-started"], "Product"], [["integrations", "guides"], "Integrations"],
  [["use-cases", "industries", "solutions"], "Solutions"],
  [["learn", "faq", "glossary", "cron", "resources", "blog", "insights", "research-reports", "whitepapers", "webinars-and-demos", "events", "search", "explore"], "Resources"],
  [["pricing", "compare"], "Pricing"],
];
export const NAV_INDEX: NavIndex = {
  links: NAV.flatMap((g) => g.sections.flatMap((s) => [s.href, ...s.items.map((i) => i.href)].filter((h): h is string => !!h).map((h): [string, string] => [h, g.label]))),
  fallback: FALLBACK,
};
export const activeGroup = (path: string) => resolveActiveGroup(path, NAV_INDEX);
