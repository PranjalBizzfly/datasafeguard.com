import Link from "next/link";
import { Activity, ArrowRight, ArrowUpRight, CheckCircle2, FileText, LifeBuoy, Mail, ShieldCheck } from "lucide-react";
import { LOGIN_URL } from "@content/core";
import { features, integrations, modules, plans, comparisons, useCases, industries, learn, guides, glossary, cronPages, faqTopics, compareSlug, planSlug, pageName } from "@/lib/content";
import { hub, pick } from "@/lib/nav";
import { LogoMark } from "./chrome";

/* ───────── Config the business should fill in ───────── */
/** Replace with the real profile URLs. Platform home pages are placeholders until then. */
const SOCIAL = [
  { name: "Facebook", href: "https://www.facebook.com/", d: "M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v7h4v-7H16l.5-4h-3V9c0-.6.4-1 1-1z" },
  { name: "Instagram", href: "https://www.instagram.com/", d: "M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM17 6a1.1 1.1 0 1 0 0 2.2A1.1 1.1 0 0 0 17 6zM16.5 2h-9A5.5 5.5 0 0 0 2 7.5v9A5.5 5.5 0 0 0 7.5 22h9a5.5 5.5 0 0 0 5.5-5.5v-9A5.5 5.5 0 0 0 16.5 2zm3.7 14.5a3.7 3.7 0 0 1-3.7 3.7h-9a3.7 3.7 0 0 1-3.7-3.7v-9a3.7 3.7 0 0 1 3.7-3.7h9a3.7 3.7 0 0 1 3.7 3.7z" },
  { name: "LinkedIn", href: "https://www.linkedin.com/", d: "M6.5 8.5h-3V20h3zM5 3.5A1.8 1.8 0 1 0 5 7a1.8 1.8 0 0 0 0-3.5zM20.5 13.3c0-3-1.6-4.9-4.2-4.9-1.5 0-2.5.8-3 1.6V8.5h-3V20h3v-6c0-1.6.8-2.6 2.1-2.6 1.2 0 2 .9 2 2.6v6h3.1z" },
  { name: "X", href: "https://x.com/", d: "M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" },
  { name: "YouTube", href: "https://www.youtube.com/", d: "M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" },
];
/** Official brand colours, used only for the hover fill. */
const BRAND: Record<string, string> = {
  Facebook: "#1877F2",
  Instagram: "radial-gradient(circle at 30% 107%, #FDF497 0%, #FD5949 45%, #D6249F 60%, #285AEB 90%)",
  LinkedIn: "#0A66C2",
  X: "#000000",
  YouTube: "#FF0000",
};

/* ───────── Data ───────── */
type L = { href: string; label: string };
type Col = { title: string; href?: string; items: L[]; total?: number };

const short = (t: string) => t.replace(/^Backups (for|in|and) /, "").replace(/ FAQ$/, "").replace(/ for Backups$/, "");
const planName = (s: string) => plans.find((p) => p.slug === s)?.name ?? s;
const ACR: Record<string, string> = { esg: "ESG", csr: "CSR", dpa: "DPA", api: "API", faq: "FAQ" };
/** Short footer labels from the last path segment: "/about/our-story" → "Our Story". */
const lbl = (l: L): L => {
  const seg = l.href.split("/").pop() ?? "";
  return { href: l.href, label: ACR[seg] ?? seg.split("-").map((w) => (w === "11" ? w : w[0].toUpperCase() + w.slice(1))).join(" ").replace("11 11 Singles Day", "11.11 Singles' Day").replace("Valentines", "Valentine's").replace("Founders", "Founders'") };
};
const col = (title: string, href: string | undefined, all: L[], max = 8): Col => ({ title, href, items: all.slice(0, max), total: all.length });

const GRID: Col[] = [
  col("Features", "/features", features.map((f) => ({ href: `/features/${f.slug}`, label: f.name }))),
  col("Product", "/product", modules.map((m) => ({ href: `/product/${m.slug}`, label: m.name }))),
  col("Integrations", "/integrations", integrations.map((i) => ({ href: `/integrations/${i.slug}`, label: i.name }))),
  col("Pricing", "/pricing", [...plans.map((p) => ({ href: `/pricing/${planSlug(p)}`, label: `${p.name} plan` })), ...comparisons.map(([a, b]) => ({ href: `/compare/${compareSlug(a, b)}`, label: `${planName(a)} vs ${planName(b)}` }))]),
  col("Use cases", "/use-cases", useCases.map((u) => ({ href: `/use-cases/${u.slug}`, label: short(u.title) }))),
  col("Cron schedules", "/cron", cronPages.map((c) => ({ href: `/cron/${c.slug}`, label: short(c.title) }))),
  col("Learn", "/learn", learn.map((a) => ({ href: `/learn/${a.slug}`, label: a.title }))),
  col("Guides", "/guides", guides.map((g) => ({ href: `/guides/${g.slug}`, label: g.title }))),
  col("Resources", "/resources", [...pick("/resources", "/blog", "/insights", "/research-reports", "/whitepapers", "/webinars-and-demos", "/events"), { href: "/how-it-works", label: "How it works" }]),
  col("Glossary", "/glossary", glossary.map((g) => ({ href: `/glossary/${g.slug}`, label: g.title }))),
  col("FAQ", "/faq", faqTopics.map((a) => ({ href: `/faq/${a.slug}`, label: short(a.title) }))),
  col("Industries", "/industries", industries.map((u) => ({ href: `/industries/${u.slug}`, label: short(u.title) }))),
];
const INSIGHTS = col("Insights", "/learn", learn.slice(40).map((a) => ({ href: `/learn/${a.slug}`, label: a.title })));
const SOLUTIONS = col("Solutions", "/solutions", [...pick("/solutions", "/products", "/services"), ...useCases.slice(0, 5).map((u) => ({ href: `/use-cases/${u.slug}`, label: short(u.title) }))]);

const FEATURE_CARDS = [
  { href: "/features/scheduled-hands-free-backups", icon: Activity, title: "Scheduled Backups", sub: "Cron, Retention, Verified", badge: "Backups" },
  { href: "/features/alerts-and-reports", icon: FileText, title: "Reports And Alerts", sub: "Failures, Quotas, Weekly Digest", badge: "Reports" },
  { href: "/security", icon: ShieldCheck, title: "Security", sub: "AES-256-GCM, Isolated Tenants", badge: "Secure" },
  { href: "/support/help-centre", icon: LifeBuoy, title: "Help Centre", sub: "Guides And Answers", badge: "Support" },
];
const WHY = [
  { href: "/features/scheduled-hands-free-backups", t: "Scheduled, Verified Backups" },
  { href: "/features/encrypted-vaults", t: "AES-256-GCM Encryption At Rest" },
  { href: "/features/tenant-isolation", t: "An Isolated Database Per Organization" },
  { href: "/features/roles-rbac-and-audit", t: "Roles, Permissions And A Full Audit Log" },
];

/** Ecosystem site names are listed as plain text (they all live on one page, so they are not separate links). */
/** One page per planned subdomain: /ecosystem/<group>-ecosystem/<name>. */
const sites = (group: string, names: string[]): L[] => names.map((n) => ({ href: `/ecosystem/${group}-ecosystem/${n.toLowerCase()}`, label: n }));
/** Second band: five stacked columns. Reporting subdomains (sheet section 6) are intentionally excluded. */
const BAND: Col[][] = [
  [
    { title: "Products And Solutions", items: pick("/products", "/services", "/solutions").map(lbl).concat({ href: "/industries", label: "Industries" }) },
    { title: "Affiliates", href: "/affiliates", items: hub("/affiliates").map(lbl) },
    { title: "Deals", href: "/deals", items: hub("/deals").slice(1).map(lbl) },
  ],
  [
    { title: "Trust And Security", href: "/trust", items: hub("/trust").map(lbl) },
    { title: "Legal", href: "/legal", items: hub("/legal").map(lbl) },
    { title: "Business Sites", href: "/ecosystem/business-ecosystem", items: sites("business", ["Partners", "Vendors", "Affiliates", "Resellers", "Marketplace", "Procurement"]) },
  ],
  [
    { title: "About", href: "/about", items: hub("/about").map(lbl) },
    { title: "Partners", href: "/partners", items: hub("/partners").map(lbl) },
    { title: "Customer Sites", href: "/ecosystem/customer-ecosystem", items: sites("customer", ["Account", "Portal", "Support", "Community", "Academy", "Billing", "Onboarding", "Feedback"]) },
    { title: "Corporate Sites", href: "/ecosystem/corporate-ecosystem", items: sites("corporate", ["Careers", "Trust", "Media", "Investors", "Sustainability"]) },
  ],
  [
    { title: "Corporate", items: pick("/careers", "/news", "/media-and-press", "/investor-information", "/sustainability", "/esg-overview", "/csr-and-community", "/governance").map(lbl) },
    { title: "Customers", href: "/customers", items: pick("/customers", "/case-studies", "/testimonials", "/success-stories").map(lbl) },
    { title: "Vendors", href: "/vendors", items: hub("/vendors").map(lbl) },
    { title: "Developer Sites", href: "/ecosystem/technology-ecosystem", items: sites("technology", ["Developers", "Docs", "API", "Status", "Integrations", "Sandbox", "Labs", "Changelog"]) },
  ],
  [
    { title: "Resources", href: "/resources", items: [...pick("/resources", "/blog", "/insights").map(lbl), { href: "/guides", label: "Guides" }, ...pick("/research-reports", "/whitepapers", "/webinars-and-demos", "/events").map(lbl)] },
    { title: "Support", href: "/support", items: [...pick("/support", "/support/help-centre").map(lbl), { href: "/faq", label: "FAQ" }, { href: "/support/contact-support", label: "Contact" }] },
    { title: "Contact", href: "/contact", items: [{ href: "/contact", label: "Contact" }, ...pick("/contact/contact-sales", "/contact/media-enquiries", "/contact/partnership-enquiries", "/contact/location-contact-information").map(lbl)] },
    { title: "Feedback And Reporting", items: [...hub("/feedback"), ...hub("/speak-up")].map(lbl).map((l) => (l.href === "/speak-up" ? { ...l, label: "Speak Up" } : l)) },
  ],
];

/* ───────── Link rules ─────────
 * Every footer link shows the exact name of the page it opens, and each page is linked once only
 * (first occurrence in reading order wins; a repeated column heading becomes plain text). */
const named = (l: L): L => ({ ...l, label: (l.href && pageName(l.href)) || l.label });
const seen = new Set<string>(["/"]);
const once = (l: L) => !l.href || (!seen.has(l.href) && !!seen.add(l.href));
const dedupeCol = (c: Col): Col => {
  const href = c.href && !seen.has(c.href) ? (seen.add(c.href), c.href) : undefined;
  const items = c.items.map(named).filter(once);
  return { ...c, title: href ? pageName(href) ?? c.title : c.title, href, items };
};
const D_FEATURE_CARDS = FEATURE_CARDS.map((x) => ({ ...x, title: pageName(x.href) ?? x.title })).filter((x) => once({ href: x.href, label: "" }));
const D_SUPPORT = once({ href: "/support/contact-support", label: "" });
const D_INSIGHTS = dedupeCol(INSIGHTS);
const D_GRID = GRID.map(dedupeCol);
const D_WHY = WHY.map((w) => ({ ...w, t: pageName(w.href) ?? w.t })).filter((w) => once({ href: w.href, label: "" }));
const D_SALES = once({ href: "/contact/contact-sales", label: "" });
const D_SOLUTIONS = dedupeCol(SOLUTIONS);
/* Balanced packing: estimate each block's height in link-rows (long labels wrap in the narrow columns),
 * then put each block, in reading order, into whichever of the 4 middle stacks or the right column is shortest.
 * Done at build time, so every column ends at roughly the same line with no client JS. */
const rows = (c: Col, wrapAt: number) => 2.5 /* heading */ + 3 /* gap below block */ + (c.total ? 1.6 : 0) /* "All N" pill */ +
  c.items.reduce((n, i) => n + (i.label.length > wrapAt ? 1.9 : 1), 0);
const RIGHT_BASE = 2.5 + D_WHY.reduce((n, w) => n + (w.t.length > 26 ? 2.6 : 1.9), 0) + (D_SALES ? 2.2 : 0) + 2.6 + 1.5 + rows(D_SOLUTIONS, 26);
const STACKS: { blocks: Col[]; h: number }[] = [0, 1, 2, 3].map(() => ({ blocks: [], h: 0 }));
const GRID_RIGHT: Col[] = [];
{
  let rightH = RIGHT_BASE;
  for (const c of D_GRID.filter((x) => x.items.length)) {
    const s = STACKS.reduce((a, b) => (b.h < a.h ? b : a));
    if (rightH < s.h) { GRID_RIGHT.push(c); rightH += rows(c, 26); }
    else { s.blocks.push(c); s.h += rows(c, 30); }
  }
}
const D_BAND = BAND.map((stack) => stack.map(dedupeCol));
const D_BOTTOM = [["Privacy", "/legal/privacy-policy"], ["Terms", "/legal/terms-of-service"], ["Cookies", "/legal/cookies"], ["Search", "/search"]].filter(([, h]) => once({ href: h, label: "" })).map(([t, h]) => [pageName(h) ?? t, h]);

/* ───────── Pieces ───────── */
function Heading({ title, href }: { title: string; href?: string }) {
  const t = <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-txt">{title}</span>;
  return (
    <div className="relative mb-4 border-b border-hair pb-3">
      {href ? <Link href={href} className="hover:text-sky">{t}</Link> : t}
      <span className="absolute -bottom-px left-0 h-0.5 w-7 rounded-full bg-sky" aria-hidden="true" />
    </div>
  );
}
function LinkList({ items }: { items: L[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((i, n) => <li key={i.href + i.label + n}>{i.href ? <Link href={i.href} className="text-sm leading-snug text-mut transition hover:text-sky">{i.label}</Link> : <span className="text-sm leading-snug text-mut">{i.label}</span>}</li>)}
    </ul>
  );
}
function Block({ c }: { c: Col }) {
  // After de-duplication a column can lose every link; render nothing rather than an orphan heading.
  if (!c.items.length) return null;
  return <div><Heading title={c.title} href={c.href} /><LinkList items={c.items} /></div>;
}

const PAY: { name: string; svg: React.ReactNode }[] = [
  { name: "Mastercard", svg: <><rect width="48" height="30" rx="4" fill="#1A1F71" opacity="0" /><circle cx="20" cy="15" r="8" fill="#EB001B" /><circle cx="28" cy="15" r="8" fill="#F79E1B" fillOpacity=".9" /></> },
  { name: "Maestro", svg: <><circle cx="20" cy="15" r="8" fill="#0099DF" /><circle cx="28" cy="15" r="8" fill="#ED0006" fillOpacity=".85" /></> },
  { name: "Diners Club", svg: <><circle cx="24" cy="15" r="9" fill="none" stroke="#0079BE" strokeWidth="2.5" /><path d="M21 9.5v11M27 9.5v11" stroke="#0079BE" strokeWidth="2.5" /></> },
  { name: "PayPal", svg: <><path d="M20 7h6.5c3 0 4.6 1.6 4.1 4.3-.5 3-2.6 4.4-5.6 4.4h-1.8l-.9 5.3h-3.6z" fill="#003087" /><path d="M23 10h3.6c2.4 0 3.6 1.3 3.2 3.4-.4 2.4-2.1 3.5-4.4 3.5h-1.4l-.8 4.6h-2.8z" fill="#0079C1" /></> },
  { name: "American Express", svg: <><rect x="2" y="2" width="44" height="26" rx="3" fill="#2E77BC" /><text x="24" y="19" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">AMEX</text></> },
  { name: "Visa", svg: <text x="24" y="20" textAnchor="middle" fontSize="13" fontWeight="800" fontStyle="italic" fill="#1A1F71" fontFamily="Arial, sans-serif">VISA</text> },
];

/* ───────── Footer ───────── */
export function Footer() {
  const card = "glass rounded-xl border border-hair";
  return (
    <footer className="relative mt-6 sm:mt-24 border-t border-hair bg-bg">
      {/* Tagline tab on the top edge */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-px">
        <p className="whitespace-nowrap rounded-b-2xl bg-gradient-to-r from-teal to-brand px-6 py-2.5 text-sm font-semibold italic text-white shadow-[0_12px_30px_-10px_color-mix(in_srgb,var(--color-teal)_70%,transparent)] sm:px-9 sm:text-base">Back Up Everything. Secure It All.</p>
      </div>

      <div className="mx-auto max-w-[1840px] px-4 pb-10 pt-16 sm:pt-24 sm:px-8 lg:px-16">
        {/* ── Band 1: brand · directory · why ── */}
        <div className="grid items-start gap-12 xl:grid-cols-[340px_minmax(0,1fr)_230px] xl:gap-10">
          {/* Left */}
          <div className="xl:border-r xl:border-hair xl:pr-10">
            <Link href="/" className="inline-flex items-center gap-2.5 text-lg font-semibold text-txt"><LogoMark size={32} />Data Safeguard</Link>
            <p className="mt-5 leading-relaxed text-mut">Automated, encrypted, multi-tenant backups for your databases, repositories and cloud storage, in one place for every organization you manage.</p>
            <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.08em] text-txt">Follow Us</p>
            <ul className="mt-3 flex gap-3">
              {SOCIAL.map((s) => (
                <li key={s.name}>
                  {/* Neutral glass tile at rest; fills with the platform's brand colour, lifts and glows on hover/focus. */}
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Data Safeguard on ${s.name}`} title={s.name}
                    style={{ "--b": BRAND[s.name] } as React.CSSProperties}
                    className="group relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl border border-hair bg-srf2/60 text-mut shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-txt)_6%,transparent)] transition duration-300 hover:-translate-y-1 hover:border-transparent hover:text-white hover:shadow-[0_12px_24px_-10px_var(--b)] focus-visible:-translate-y-1 focus-visible:text-white">
                    <span className="absolute inset-0 scale-50 rounded-xl opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100" style={{ background: "var(--b)" }} aria-hidden="true" />
                    <svg viewBox="0 0 24 24" className="relative h-4.5 w-4.5 transition duration-300 group-hover:scale-110" fill="currentColor" aria-hidden="true"><path d={s.d} /></svg>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2.5">
              {D_FEATURE_CARDS.map(({ href, icon: Icon, title, sub, badge }) => (
                <Link key={href} href={href} className={`${card} flex items-center gap-3 p-3.5 transition hover:border-sky/40`}>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-sky/10 text-sky"><Icon className="h-4.5 w-4.5" aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-txt">{title}</span><span className="block truncate text-xs text-mut">{sub}</span></span>
                  <span className="rounded-full bg-sky/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky">{badge}</span>
                </Link>
              ))}
            </div>
            {D_SUPPORT && <Link href="/support/contact-support" className="mt-6 flex items-center gap-3 border-y border-hair py-4 text-txt hover:text-sky"><Mail className="h-4 w-4 text-sky" aria-hidden="true" />{pageName("/support/contact-support")}</Link>}
            <div className="mt-8"><Block c={D_INSIGHTS} /></div>
          </div>

          {/* Middle directory */}
          <nav aria-label="Site directory" className="grid items-start gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {STACKS.map((s, i) => (
              <div key={i} className="space-y-12">{s.blocks.map((c) => <Block key={c.title} c={c} />)}</div>
            ))}
          </nav>

          {/* Right */}
          <div className="xl:border-l xl:border-hair xl:pl-10">
            <Heading title="Why Data Safeguard" />
            <ul className="space-y-2.5">
              {D_WHY.map((w) => (
                <li key={w.href}><Link href={w.href} className={`${card} flex items-start gap-3 p-3.5 text-sm font-semibold leading-snug text-txt transition hover:border-sky/40`}><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />{w.t}</Link></li>
              ))}
            </ul>
            {D_SALES && <Link href="/contact/contact-sales" className="mt-4 flex items-center justify-center gap-2 rounded-full border border-hair py-3 text-sm font-semibold text-txt transition hover:border-sky/60">
              <span className="h-2 w-2 rounded-full bg-sky" aria-hidden="true" />{pageName("/contact/contact-sales")}<ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>}
            <a href={LOGIN_URL} className="btn-fx mt-3 flex items-center justify-between rounded-full bg-gradient-to-r from-teal to-brand px-6 py-4 font-bold uppercase tracking-wider text-white shadow-[0_14px_40px_-14px_color-mix(in_srgb,var(--color-teal)_80%,transparent)] transition hover:-translate-y-px">
              Sign In<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <div className="mt-10"><Block c={D_SOLUTIONS} /></div>
            {/* The last directory blocks live here so this column fills the height of the middle directory instead of leaving a gap. */}
            {GRID_RIGHT.map((c) => <div key={c.title} className="mt-12"><Block c={c} /></div>)}
          </div>
        </div>

        {/* ── Band 2: company, trust, legal, deals, ecosystem ── */}
        {/* Balanced column flow: blocks pack top-to-bottom so no column is left with a tall empty gap. */}
        <nav aria-label="Company directory" className="mt-16 border-t border-hair pt-14" style={{ columnGap: "2.5rem" }}>
          <div className="columns-1 sm:columns-2 md:columns-3 xl:columns-5" style={{ columnGap: "2.5rem" }}>
            {D_BAND.flat().filter((c) => c.items.length).map((c) => (
              <div key={c.title} className="mb-12 break-inside-avoid" style={{ breakInside: "avoid" }}>
                <Block c={c} />
              </div>
            ))}
          </div>
        </nav>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-hair bg-srf/40">
        <div className="mx-auto flex max-w-[1840px] flex-col gap-5 px-4 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-16">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-mut">
            {[...D_BOTTOM, ["Sitemap", "/sitemap.xml"]].map(([t, h], i) => (
              <span key={h} className="flex items-center gap-3">{i > 0 && <span className="h-1 w-1 rounded-full bg-faint" aria-hidden="true" />}<Link href={h} className="hover:text-sky">{t}</Link></span>
            ))}
            <span className="h-1 w-1 rounded-full bg-faint" aria-hidden="true" /><a href={LOGIN_URL} className="hover:text-sky">Sign In</a>
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-txt">We Accept</span>
            <ul className="flex flex-wrap gap-2">
              {PAY.map((p) => (
                <li key={p.name} title={p.name}><svg viewBox="0 0 48 30" className="h-8 w-[52px] rounded-md bg-white ring-1 ring-black/5" role="img" aria-label={p.name}>{p.svg}</svg></li>
              ))}
            </ul>
          </div>
        </div>
        <p className="border-t border-hair px-4 py-4 text-center text-sm text-mut">© {new Date().getFullYear()} Data Safeguard. All Rights Reserved.<span className="ml-4 font-semibold text-txt">Made With <a href="https://mengo.si" target="_blank" rel="noopener" className="text-sky underline underline-offset-2 hover:text-teal">mengo.si</a></span></p>
      </div>
    </footer>
  );
}
