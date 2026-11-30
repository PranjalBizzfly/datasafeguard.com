import { TypeText } from "./motion/TypeText";
import Link from "next/link";
import { CheckCircle2, ChevronDown, ChevronRight, ArrowRight, CalendarClock, Timer, Boxes, LockKeyhole, UserCog, BellRing, Database, GitBranch, Cloud, HardDrive, type LucideIcon } from "lucide-react";
import type { FAQ, Section } from "@content/types";
import { SIGNUP_URL } from "@content/core";
import { SITE_URL } from "@/lib/site";
import { allRoutes, pageExtra, pageName } from "@/lib/content";
import { toTitleCase } from "@content/title-case";
import { FaqAccordion } from "./FaqAccordion";

const icons: Record<string, LucideIcon> = { CalendarClock, Timer, Boxes, LockKeyhole, UserCog, BellRing, Database, GitBranch, Cloud, HardDrive };
export function Icon({ name, className }: { name: string; className?: string }) {
  const C = icons[name] ?? Database;
  return <C className={className} aria-hidden="true" />;
}
export const kindIcon: Record<string, string> = { Database: "Database", Repository: "GitBranch", Cloud: "Cloud", Storage: "HardDrive" };

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`site-container ${className}`}>{children}</div>;
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  // Each crumb shows the exact page name of its URL (falls back to the given text for non-page links).
  const all = [{ name: "Home", href: "/" }, ...items].map((c) => ({ ...c, name: pageName(c.href) ?? toTitleCase(c.name) }));
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-faint">
        <ol className="flex flex-wrap items-center gap-1">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
              {i === all.length - 1 ? <span aria-current="page" className="text-mut">{c.name}</span> : <Link href={c.href} className="hover:text-sky">{c.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE_URL}${c.href === "/" ? "" : c.href}` })) }} />
    </>
  );
}

export function PageHero({ eyebrow, title, intro, crumbs, children, visual }: { eyebrow?: string; title: string; intro?: string; crumbs: { name: string; href: string }[]; children?: React.ReactNode; visual?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-hair">
      <div className="glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <Container className={`relative pt-8 pb-8 sm:py-20 ${visual ? "grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" : ""}`}>
        <div className="min-w-0">
          <Breadcrumbs items={crumbs} />
          {eyebrow && <p className="intro-1 mt-6 inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/5 px-3 py-1 text-xs font-medium uppercase tracking-widest text-teal">{toTitleCase(eyebrow)}</p>}
          <h1 className="intro-2 mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl"><TypeText text={toTitleCase(title)} /></h1>
          {intro && <p className="intro-3 mt-5 max-w-2xl text-lg leading-relaxed text-mut">{intro}</p>}
          {children}
        </div>
        {visual && <div className="intro-3 hidden sm:block">{visual}</div>}
      </Container>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, sub, center }: { eyebrow?: string; title: string; sub?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="text-sm font-medium uppercase tracking-widest text-teal">{toTitleCase(eyebrow)}</p>}
      <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-4xl"><TypeText text={toTitleCase(title)} /></h2>
      {sub && <p className="mt-4 text-mut leading-relaxed">{sub}</p>}
    </div>
  );
}

export function Card({ href, title, body, icon, meta }: { href?: string; title: string; body: string; icon?: string; meta?: string }) {
  const inner = (
    <>
      {icon && <span className="lift mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky/20 to-brand/10 text-sky ring-1 ring-sky/25 shadow-[0_10px_30px_-10px_color-mix(in_srgb,var(--color-sky)_60%,transparent)]"><Icon name={icon} className="h-5 w-5" /></span>}
      {meta && <p className="mb-2 text-xs font-medium uppercase tracking-wider text-faint">{meta}</p>}
      <h3 className="font-semibold text-txt">{toTitleCase(title)}</h3>
      <p className="mt-2 text-sm leading-relaxed text-mut">{body}</p>
      {href && <span className="mt-4 inline-flex items-center gap-1 text-sm text-sky">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" /></span>}
    </>
  );
  const cls = "depth glass group block h-full rounded-2xl p-6";
  return href ? <Link href={href} className={cls} data-reveal>{inner}</Link> : <div className={cls} data-reveal>{inner}</div>;
}

export function FaqList({ faqs, withSchema = true }: { faqs: FAQ[]; withSchema?: boolean }) {
  if (!faqs.length) return null;
  return (
    <>
      <FaqAccordion faqs={faqs} />
      {withSchema && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />}
    </>
  );
}

/** FAQ block used everywhere: centred title, centred column with a readable max width, single-open accordion. */
export function FaqSection({ faqs, title = "Frequently Asked Questions", className = "" }: { faqs: FAQ[]; title?: string; className?: string }) {
  if (!faqs.length) return null;
  return (
    <section className={`mx-auto w-full max-w-3xl ${className}`}>
      <h2 className="mb-6 text-center text-2xl font-semibold tracking-tight"><TypeText text={toTitleCase(title)} /></h2>
      <FaqList faqs={faqs} />
    </section>
  );
}

export function Sections({ sections }: { sections: Section[] }) {
  return (
    <div className="prose-ds">
      {sections.map((s) => (
        <section key={s.heading}>
          <h2 id={slugify(s.heading)}><TypeText text={toTitleCase(s.heading)} /></h2>
          {s.body.map((p, i) => <p key={i}>{p}</p>)}
          {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
        </section>
      ))}
    </div>
  );
}

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function RelatedLinks({ hrefs, title = "Related" }: { hrefs: string[]; title?: string }) {
  const routes = new Map(allRoutes().map((r) => [r.path, r]));
  const items = [...new Set(hrefs)].map((h) => routes.get(h)).filter((r): r is NonNullable<typeof r> => Boolean(r));
  if (!items.length) return null;
  return (
    <aside className="glass rounded-2xl p-5">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-faint"><TypeText text={toTitleCase(title)} /></h2>
      <ul className="mt-3 space-y-2">
        {items.map((r) => (
          <li key={r.path}>
            <Link href={r.path} className="group flex items-start justify-between gap-3 text-sm text-mut hover:text-sky">
              <span><span className="block text-xs text-faint">{r.group}</span>{r.title}</span>
              <ArrowRight className="mt-3 h-4 w-4 shrink-0 opacity-50 group-hover:opacity-100" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function CTA({ title = "Protect your data today", sub = "Set up your first backup in under five minutes. Encrypted, isolated and always protected." }: { title?: string; sub?: string }) {
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-hair bg-gradient-to-br from-srf2 to-bg px-6 py-16 text-center sm:px-12" data-reveal>
          <div className="glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <svg className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-40" viewBox="0 0 900 520" aria-hidden="true">
            <g fill="none"><ellipse className="orbit" cx="450" cy="260" rx="420" ry="110" stroke="var(--color-indigo)" strokeOpacity=".35" /><ellipse className="orbit-rev" cx="450" cy="260" rx="300" ry="80" stroke="var(--color-teal)" strokeOpacity=".35" /><ellipse cx="450" cy="260" rx="180" ry="48" stroke="var(--color-sky)" strokeOpacity=".3" /></g>
            {[[60, 230], [830, 290], [250, 170], [650, 350], [450, 150]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill={i % 2 ? "var(--color-teal)" : "var(--color-sky)"} className="pulse" />)}
          </svg>
          <h2 className="relative text-2xl font-semibold tracking-tight sm:text-4xl"><TypeText text={toTitleCase(title)} /></h2>
          <p className="relative mx-auto mt-4 max-w-xl text-mut">{sub}</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <a href={SIGNUP_URL} className="btn-fx btn-breathe rounded-xl bg-sky px-5 py-3 font-medium text-bg shadow-[0_10px_40px_-10px_color-mix(in_srgb,var(--color-sky)_80%,transparent)] transition hover:-translate-y-0.5 hover:bg-teal">Create Your Organization →</a>
            <Link href="/contact" className="rounded-xl border border-hair px-5 py-3 font-medium text-txt transition hover:border-sky/50">Contact Sales</Link>
          </div>
          <p className="relative mt-4 text-xs text-faint">No credit card · Free plan included</p>
        </div>
      </Container>
    </section>
  );
}

/** Long-form expansion block for product/static pages (content/extra/core-*.ts). */
/** A page's own FAQs plus its expansion FAQs, de-duplicated, for pages that render one combined FAQ list. */
export const withExtraFaqs = (path: string, own: FAQ[]): FAQ[] => {
  const seen = new Set(own.map((f) => f.q.toLowerCase()));
  return [...own, ...(pageExtra(path)?.faqs ?? []).filter((f) => !seen.has(f.q.toLowerCase()))];
};

/** Expansion sections for a static page. Pass `faqs={false}` when the page shows its own FAQ list
 *  (merge them with `withExtraFaqs`) so the page never ends up with two separate FAQ blocks. */
export function ExtraContent({ path, faqs = true }: { path: string; faqs?: boolean }) {
  const x = pageExtra(path);
  if (!x) return null;
  const n = x.sections.length;
  return (
    <section className="relative border-t border-hair py-12 sm:py-20">
      <div className="glow pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <Container className="relative">
        <SectionHeading center eyebrow="In Depth" title="A Closer Look" sub="The practical detail behind this page: how it works, who it suits and how to get started." />
        {/* Each section is a numbered card; an odd last card spans the full row so the grid never ends ragged. */}
        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2">
          {x.sections.map((s, i) => (
            <article key={s.heading} data-reveal className={`depth glass group relative rounded-2xl p-6 sm:p-8 ${n % 2 === 1 && i === n - 1 ? "md:col-span-2" : ""}`}>
              <div className="flex items-start gap-4">
                <span className="lift grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky/20 to-brand/15 font-mono text-sm font-semibold text-sky ring-1 ring-sky/25" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 id={slugify(s.heading)} className="pt-1.5 text-lg font-semibold leading-snug text-txt sm:text-xl">{toTitleCase(s.heading)}</h3>
              </div>
              <div className={`mt-5 space-y-4 text-[15px] leading-7 text-mut ${n % 2 === 1 && i === n - 1 ? "max-w-4xl" : ""}`}>
                {s.body.map((p, j) => <p key={j}>{p}</p>)}
              </div>
              {s.bullets && s.bullets.length > 0 && (
                <ul className="mt-5 grid gap-2.5 border-t border-hair pt-5 sm:grid-cols-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm leading-6 text-txt">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />{b}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
        {faqs && x.faqs && x.faqs.length > 0 && <div className="mx-auto max-w-3xl"><FaqSection faqs={x.faqs} className="mt-14" /></div>}
      </Container>
    </section>
  );
}

/** Standard long-form layout used by glossary, learn, guides, cron, use-case, industry and FAQ pages. */
export function ArticleLayout({ crumbs, eyebrow, h1, intro, children, related, faqs, aside, toc, visual }: { crumbs: { name: string; href: string }[]; eyebrow: string; h1: string; intro: string; children: React.ReactNode; related?: string[]; faqs?: FAQ[]; aside?: React.ReactNode; toc?: string[]; visual?: React.ReactNode }) {
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <PageHero crumbs={crumbs} eyebrow={eyebrow} title={h1} intro={intro} visual={visual} />
      <Container className="grid gap-10 pt-6 pb-8 sm:py-14 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="min-w-0">
          {children}
        </article>
        <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {toc && toc.length > 2 && (
            <nav aria-label="On this page" className="glass hidden rounded-2xl p-5 lg:block">
              <p className="text-sm font-semibold uppercase tracking-wider text-faint">On This Page</p>
              <ol className="mt-3 space-y-1.5 border-l border-hair">
                {toc.map((h) => <li key={h}><a href={`#${slugify(h)}`} className="-ml-px block border-l border-transparent pl-3 text-sm text-mut hover:border-sky hover:text-sky">{h}</a></li>)}
              </ol>
            </nav>
          )}
          {aside}
          {related && <RelatedLinks hrefs={related} />}
          <div className="rounded-2xl border border-sky/20 bg-srf p-5">
            <p className="font-semibold">Back up everything.</p>
            <p className="mt-1 text-sm text-mut">Automated, encrypted backups for databases, repositories and cloud.</p>
            <a href={SIGNUP_URL} className="mt-4 inline-block rounded-lg bg-sky px-4 py-2 text-sm font-medium text-bg hover:bg-teal">Start Free →</a>
          </div>
        </div>
      </Container>
      {faqs && faqs.length > 0 && <Container className="pb-8 sm:pb-14"><FaqSection faqs={faqs} /></Container>}
    </>
  );
}
