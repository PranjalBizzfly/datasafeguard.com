"use client";

/*
 * Site content from Master Dashboard (Surfaces → Data Safeguard → Site content), drawn over the
 * header's and footer's own built-in values. Every part keeps the site's own look; when Master
 * Dashboard has nothing (or is unreachable, or Site content is off) the built-in part shows as today.
 */
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, Mail, Phone } from "lucide-react";
import { isPlaceholder, pickText, type MdContent, type MdLink, type MdSite, type MdSitePage, type MdSocial } from "@/lib/md";

export function useMdSite(): MdSite | null {
  const [site, setSite] = useState<MdSite | null>(null);
  useEffect(() => {
    const on = (e: Event) => setSite((e as CustomEvent<MdSite | null>).detail || null);
    window.addEventListener("md:site", on);
    queueMicrotask(() => setSite(window.__md?.site?.() || null)); // md.js may have loaded first
    return () => window.removeEventListener("md:site", on);
  }, []);
  return site;
}
export function useSiteContent(): MdContent {
  return useMdSite()?.content || {};
}
function useMdSocials(): MdSocial[] {
  useMdSite(); // re-render on md:site
  return typeof window === "undefined" ? [] : window.__md?.socials?.() || [];
}

const ext = (u?: string | null) => !!u && /^https?:/.test(u);
function A({ href, newTab, className, children, label }: { href: string; newTab?: boolean; className?: string; children: ReactNode; label?: string }) {
  return ext(href) || href.startsWith("mailto:") || href.startsWith("tel:")
    ? <a href={href} className={className} aria-label={label} {...(newTab || ext(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>
    : <Link href={href} className={className} aria-label={label}>{children}</Link>;
}

/* ───────── Footer ───────── */

/** One text value: Master Dashboard's (brand.description, brand.copyright, …) else the built-in one. */
export function MdText({ field, fallback }: { field: "description" | "copyright" | "name" | "tagline" | "disclaimer" | "note" | "banner"; fallback: string }) {
  const c = useSiteContent();
  return <>{pickText(c.brand?.[field], fallback)}</>;
}

export type BuiltInSocial = { network: string; name: string; href: string; d: string; brand: string };
/** Socials merged network by network: Master Dashboard's link replaces the built-in one; built-in networks it has no link for stay. */
export function MdSocials({ builtIn }: { builtIn: BuiltInSocial[] }) {
  const md = useMdSocials();
  const byNet = new Map(md.map((s) => [s.network, s]));
  const merged = [
    ...md.map((s) => {
      const b = builtIn.find((x) => x.network === s.network);
      return { network: s.network, name: s.label, href: s.url ?? b?.href ?? null, d: s.icon, brand: b?.brand ?? "var(--color-sky)" };
    }),
    ...builtIn.filter((b) => !byNet.has(b.network)),
  ];
  const tile = "group relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl border border-hair bg-srf2/60 text-mut shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-txt)_6%,transparent)] transition duration-300 hover:-translate-y-1 hover:border-transparent hover:text-white hover:shadow-[0_12px_24px_-10px_var(--b)] focus-visible:-translate-y-1 focus-visible:text-white";
  return (
    <ul className="mt-3 flex flex-wrap gap-3">
      {merged.map((s) => {
        const inner = <>
          <span className="absolute inset-0 scale-50 rounded-xl opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100" style={{ background: "var(--b)" }} aria-hidden="true" />
          <svg viewBox="0 0 24 24" className="relative h-4.5 w-4.5 transition duration-300 group-hover:scale-110" fill="currentColor" aria-hidden="true"><path d={s.d} /></svg>
        </>;
        const style = { "--b": s.brand } as React.CSSProperties;
        return (
          <li key={s.network}>
            {s.href
              ? <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Data Safeguard on ${s.name}`} title={s.name} style={style} className={tile}>{inner}</a>
              : <span role="img" aria-label={s.name} title={s.name} style={style} className={tile}>{inner}</span>}
          </li>
        );
      })}
    </ul>
  );
}

/** Highlight cards: Master Dashboard's list when it has one, else the built-in cards (children). */
export function MdCards({ children, card }: { children: ReactNode; card: string }) {
  const c = useSiteContent();
  if (!c.cards?.length) return <>{children}</>;
  return (
    <div className="mt-6 space-y-2.5">
      {c.cards.map((x, i) => {
        const body = <>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-sky/10 text-sky"><ArrowRight className="h-4.5 w-4.5" aria-hidden="true" /></span>
          <span className="min-w-0 flex-1">
            {x.eyebrow && <span className="block text-[10px] font-semibold uppercase tracking-wider text-faint">{x.eyebrow}</span>}
            <span className="block text-sm font-semibold text-txt">{x.title}</span>
            {x.subtitle && <span className="block truncate text-xs text-mut">{x.subtitle}</span>}
          </span>
          {x.badge && <span className="rounded-full bg-sky/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky">{x.badge}</span>}
        </>;
        const cls = `${card} flex items-center gap-3 p-3.5 transition hover:border-sky/40`;
        return x.url ? <A key={i} href={x.url} className={cls}>{body}</A> : <div key={i} className={cls}>{body}</div>;
      })}
    </div>
  );
}

/** Trust badges ("Why Data Safeguard" list): Master Dashboard's list, else the built-in one. */
export function MdBadges({ children, card }: { children: ReactNode; card: string }) {
  const c = useSiteContent();
  if (!c.badges?.length) return <>{children}</>;
  return (
    <ul className="space-y-2.5">
      {c.badges.map((b) => <li key={b} className={`${card} flex items-start gap-3 p-3.5 text-sm font-semibold leading-snug text-txt`}><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />{b}</li>)}
    </ul>
  );
}

/** Call-to-action button (and the band's heading/text when Master Dashboard sets them). */
export function MdCta({ label, url }: { label: string; url: string }) {
  const c = useSiteContent();
  const b = c.cta?.button;
  const href = b?.url && !isPlaceholder(b.url) ? b.url : url;
  return (
    <>
      {c.cta?.heading && !isPlaceholder(c.cta.heading) && <p className="mt-6 text-base font-semibold text-txt">{c.cta.heading}</p>}
      {c.cta?.text && !isPlaceholder(c.cta.text) && <p className="mt-1 text-sm text-mut">{c.cta.text}</p>}
      <A href={href} className="btn-fx mt-3 flex items-center justify-between rounded-full bg-gradient-to-r from-teal to-brand px-6 py-4 font-bold uppercase tracking-wider text-white shadow-[0_14px_40px_-14px_color-mix(in_srgb,var(--color-teal)_80%,transparent)] transition hover:-translate-y-px">
        {pickText(b?.label, label)}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </A>
    </>
  );
}

function LinkItem({ l }: { l: MdLink }) {
  return l.url
    ? <A href={l.url} newTab={l.new_tab} className="text-sm leading-snug text-mut transition hover:text-sky">{l.label}</A>
    : <span className="text-sm leading-snug text-mut">{l.label}</span>; // "coming soon": drawn plain, as the footer does
}
/** Link columns: Master Dashboard's groups when it has them, else the built-in directory (children). */
export function MdGroups({ children }: { children: ReactNode }) {
  const c = useSiteContent();
  if (!c.groups?.length) return <>{children}</>;
  return (
    <nav aria-label="Site directory" className="grid items-start gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {c.groups.map((g) => (
        <div key={g.title}>
          <div className="relative mb-4 border-b border-hair pb-3">
            {g.url ? <A href={g.url} className="hover:text-sky"><span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-txt">{g.title}</span></A>
              : <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-txt">{g.title}</span>}
            <span className="absolute -bottom-px left-0 h-0.5 w-7 rounded-full bg-sky" aria-hidden="true" />
          </div>
          <ul className="space-y-2.5">{g.links.map((l, i) => <li key={l.label + i}><LinkItem l={l} /></li>)}</ul>
        </div>
      ))}
    </nav>
  );
}

/** Contact details, shown only when Master Dashboard has them (the built-in footer has none). */
export function MdContact() {
  const c = useSiteContent().contact;
  const phone = c?.phone?.number && !isPlaceholder(c.phone.number) ? `${c.phone.code ?? ""} ${c.phone.number}`.trim() : "";
  const email = c?.support_email && !isPlaceholder(c.support_email) ? c.support_email : "";
  if (!phone && !email) return null;
  return (
    <div className="mt-4 space-y-1.5 text-sm text-mut">
      {phone && <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-sky"><Phone className="h-4 w-4 text-sky" aria-hidden="true" />{phone}</a>}
      {email && <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-sky"><Mail className="h-4 w-4 text-sky" aria-hidden="true" />{email}</a>}
    </div>
  );
}

/** Payment logo row: Master Dashboard's row, drawing the site's own icon for names it knows. */
export function MdPayments({ title, builtIn }: { title: string; builtIn: { name: string; svg: ReactNode }[] }) {
  const g = useSiteContent().payment_groups?.[0];
  const items = g?.items?.length ? g.items : builtIn.map((b) => ({ label: b.name, image: undefined as string | undefined }));
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-txt">{pickText(g?.title, title)}</span>
      <ul className="flex flex-wrap gap-2">
        {items.map((p) => {
          const known = builtIn.find((b) => b.name.toLowerCase() === p.label.toLowerCase());
          return (
            <li key={p.label} title={p.label}>
              {known ? <svg viewBox="0 0 48 30" className="h-8 w-[52px] rounded-md bg-white ring-1 ring-black/5" role="img" aria-label={p.label}>{known.svg}</svg>
                : p.image ? <img src={p.image} alt={p.label} className="h-8 w-[52px] rounded-md bg-white object-contain ring-1 ring-black/5" />
                : <span className="grid h-8 place-items-center rounded-md bg-white px-2 text-[11px] font-bold text-[#1A1F71] ring-1 ring-black/5">{p.label}</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Bottom-bar links: each built-in legal link updated by the Master Dashboard page with the same slug, then any further pages it lists. */
export function MdBottomLinks({ links, slugs }: { links: [string, string][]; slugs: Record<string, string> }) {
  const site = useMdSite();
  const pages = site?.pages ?? [];
  const used = new Set<string>();
  const out: [string, string | null][] = links.map(([t, h]) => {
    const p = pages.find((x) => x.slug === slugs[h]);
    if (!p) return [t, h];
    used.add(p.slug);
    return [p.title || t, p.mode === "link" && p.url ? p.url : h];
  });
  for (const p of pages) if (!used.has(p.slug) && p.mode !== "action") out.push([p.title, p.mode === "link" && p.url ? p.url : `/legal/${p.slug}`]);
  return <>
    {out.map(([t, h], i) => (
      <span key={t + i} className="flex items-center gap-3">{i > 0 && <span className="h-1 w-1 rounded-full bg-faint" aria-hidden="true" />}{h ? <A href={h} className="hover:text-sky">{t}</A> : t}</span>
    ))}
  </>;
}

/* ───────── Header ───────── */

/** Strip above the header, only when Master Dashboard sets one. */
export function MdTopbar() {
  const t = useSiteContent().header?.topbar;
  if (!t?.text || isPlaceholder(t.text)) return null;
  return (
    <div className="bg-gradient-to-r from-teal to-brand px-4 py-1.5 text-center text-xs font-semibold text-white">
      {t.text}{t.link?.url && <> · <A href={t.link.url} className="underline underline-offset-2">{t.link.label}</A></>}
    </div>
  );
}

/** Main menu: Master Dashboard's nav when present, else the built-in mega menu (children). */
export function MdNav({ children }: { children: ReactNode }) {
  const nav = useSiteContent().header?.nav;
  if (!nav?.length) return <>{children}</>;
  const item = "relative flex items-center gap-1 rounded-lg px-2 py-2 2xl:px-2.5 text-sm font-semibold text-txt hover:text-sky";
  return (
    <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
      {nav.map((n) => n.children?.length ? (
        <div key={n.label} className="group relative">
          <button type="button" className={item} aria-haspopup="true">{n.label}<ChevronDown className="h-3.5 w-3.5 text-mut transition group-hover:rotate-180" aria-hidden="true" /></button>
          <div className="invisible absolute left-0 top-full min-w-56 pt-2 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
            <ul className="rounded-2xl border border-hair bg-srf p-3 shadow-[0_30px_80px_-20px_var(--shadow-deep)]">
              {n.children.map((c) => <li key={c.label}>{c.url ? <A href={c.url} newTab={c.new_tab} className="block rounded-md px-2 py-1.5 text-sm text-mut transition hover:bg-txt/5 hover:text-txt">{c.label}</A> : <span className="block px-2 py-1.5 text-sm text-mut">{c.label}</span>}</li>)}
            </ul>
          </div>
        </div>
      ) : n.url ? <A key={n.label} href={n.url} newTab={n.new_tab} className={item}>{n.label}</A> : <span key={n.label} className={item}>{n.label}</span>)}
    </nav>
  );
}

/** Buttons beside the menu. A missing list keeps the built-in ones; an empty list draws none. */
export function MdHeaderButtons({ children }: { children: ReactNode }) {
  const h = useSiteContent().header;
  const socials = useMdSocials();
  const contact = useSiteContent().contact;
  const extras = <>
    {h?.show_socials && socials.filter((s) => s.url).map((s) => <a key={s.network} href={s.url!} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="hidden h-10 w-10 place-items-center rounded-full text-mut hover:text-sky 2xl:grid"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d={s.icon} /></svg></a>)}
    {h?.show_contact && contact?.support_email && !isPlaceholder(contact.support_email) && <a href={`mailto:${contact.support_email}`} className="hidden text-sm font-semibold text-txt hover:text-sky 2xl:block">{contact.support_email}</a>}
  </>;
  if (h?.buttons === undefined) return <>{extras}{children}</>;
  return <>
    {extras}
    {h.buttons.map((b) => {
      const cls = b.primary
        ? "hidden h-10 shrink-0 items-center whitespace-nowrap rounded-full bg-sky px-5 text-sm font-semibold text-bg transition hover:bg-teal 2xl:flex"
        : b.plain ? "hidden whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-txt hover:text-sky 2xl:block"
        : "hidden h-10 shrink-0 items-center whitespace-nowrap rounded-full border border-hair px-5 text-sm font-semibold text-txt transition hover:border-sky/50 2xl:flex";
      return b.url ? <A key={b.label} href={b.url} className={cls}>{b.label}</A> : <span key={b.label} className={cls}>{b.label}</span>;
    })}
  </>;
}

/* ───────── Legal pages ───────── */

/** A legal page from Master Dashboard: its text, a redirect to its URL, or (null) the site's own page. */
export function MdLegalPage({ slug, children }: { slug: string; children: ReactNode }) {
  const [page, setPage] = useState<MdSitePage | null>(null);
  const site = useMdSite();
  useEffect(() => {
    let live = true;
    window.__md?.sitePage?.(slug).then((p) => { if (!live) return; if (p?.mode === "link" && p.url) window.location.replace(p.url); else setPage(p?.mode === "text" && p.html ? p : null); }).catch(() => {});
    return () => { live = false; };
  }, [slug, site]);
  if (!page) return <>{children}</>;
  return (
    <section className="site-container py-16">
      <h1 className="text-3xl font-semibold text-txt sm:text-4xl">{page.title}</h1>
      {page.updated && <p className="mt-2 text-sm text-faint">Last updated {page.updated}</p>}
      {/* Already sanitized by Master Dashboard: rendered as given. */}
      <div className="prose-ds mt-8" dangerouslySetInnerHTML={{ __html: page.html! }} />
    </section>
  );
}
