import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { LOGIN_URL, SIGNUP_URL } from "@content/core";
import { NAV, NAV_INDEX } from "@/lib/nav";
import { ActiveNav } from "./ActiveNav";
import { Container } from "./ui";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "./ThemeToggle";
import { SearchModal } from "./SearchModal";
import { HomeLink } from "./HomeLink";
import { MenuCloser } from "./MenuCloser";

/** Exact mark from datasafeguard.ullaa.com: 9px-radius tile, 145deg #16B89A → #6366F1, white Tabler "shield-half" glyph at 55%. */
export function LogoMark({ size = 28 }: { size?: number }) {
  const g = size * 0.55;
  return (
    <span aria-hidden="true" className="inline-flex shrink-0 items-center justify-center text-white" style={{ width: size, height: size, borderRadius: 9, background: "linear-gradient(145deg, #16B89A, #6366F1)" }}>
      <svg width={g} height={g} viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.998 2l.032 .002l.086 .005a1 1 0 0 1 .342 .104l.105 .062l.097 .076l.016 .015l.247 .21a11 11 0 0 0 7.189 2.537l.342 -.01a1 1 0 0 1 1.005 .717a13 13 0 0 1 -9.208 16.25a1 1 0 0 1 -.502 0a13 13 0 0 1 -9.209 -16.25a1 1 0 0 1 1.005 -.717a11 11 0 0 0 7.791 -2.75l.046 -.036l.053 -.041a1 1 0 0 1 .217 -.112l.075 -.023l.036 -.01a1 1 0 0 1 .12 -.022l.086 -.005zm.002 2.296l-.176 .135a13 13 0 0 1 -7.288 2.572l-.264 .006l-.064 .31a11 11 0 0 0 1.064 7.175l.17 .314a11 11 0 0 0 6.49 5.136l.068 .019z" />
      </svg>
    </span>
  );
}

export function Logo() {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center gap-[9px] whitespace-nowrap text-base font-semibold text-txt" aria-label="Data Safeguard home">
      <LogoMark />
      <span className="whitespace-nowrap">Data Safeguard</span>
    </Link>
  );
}

export { NAV };

export function Header() {
  return (
    <header data-site-header className="sticky top-0 z-50 border-b border-hair bg-bg/80 backdrop-blur-xl backdrop-saturate-150">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-sky focus:px-3 focus:py-1 focus:text-bg">Skip To Content</a>
      <div className="site-container relative flex items-center gap-4 xl:gap-8" style={{ height: 72 }}>
        <MenuCloser />
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          <HomeLink />
          {NAV.map((g) => (
            <div key={g.label} className="group">
              <button type="button" data-nav-group={g.label} className="relative flex items-center gap-1 rounded-lg px-2 py-2 2xl:px-2.5 text-sm font-semibold text-txt hover:text-sky group-focus-within:text-sky data-[active=true]:bg-sky/10 data-[active=true]:text-sky data-[active=true]:after:absolute data-[active=true]:after:inset-x-2.5 data-[active=true]:after:bottom-0.5 data-[active=true]:after:h-0.5 data-[active=true]:after:rounded-full data-[active=true]:after:bg-sky" aria-haspopup="true">
                {g.label}<ChevronDown className="h-3.5 w-3.5 text-mut transition group-hover:rotate-180" aria-hidden="true" />
              </button>
              {/* Full-width mega panel; pt-2 bridges the hover gap. */}
              <div className="mega-panel invisible absolute inset-x-4 top-full pt-2 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <div className="grid max-h-[calc(100vh-6rem)] border border-hair bg-srf gap-6 overflow-y-auto rounded-2xl p-6 shadow-[0_30px_80px_-20px_var(--shadow-deep)]" style={{ gridTemplateColumns: `repeat(${g.cols}, minmax(0, 1fr))` }}>
                  {g.sections.map((s) => (
                    <div key={s.title}>
                      {s.href
                        ? <Link href={s.href} className="text-xs font-semibold uppercase tracking-wider text-sky underline underline-offset-2 hover:text-teal">{s.title}</Link>
                        : <p className="text-xs font-semibold uppercase tracking-wider text-faint">{s.title}</p>}
                      <ul className={`mt-3 grid gap-x-4 gap-y-0.5 ${s.items.length > 9 && g.cols < 3 ? "grid-cols-2" : ""}`}>
                        {s.items.map((i) => <li key={i.href}><Link href={i.href} className="block rounded-md px-2 py-1.5 text-sm text-mut transition hover:bg-txt/5 hover:text-txt">{i.label}</Link></li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </nav>
        <ActiveNav index={NAV_INDEX} />
        <div className="ml-auto flex items-center gap-2 xl:gap-3">
          <SearchModal />
          <ThemeToggle />
          <Link href="/contact" className="hidden whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-txt hover:text-sky 2xl:block">Contact</Link>
          <a href={LOGIN_URL} className="hidden h-10 shrink-0 items-center whitespace-nowrap rounded-full border border-hair px-5 text-sm font-semibold text-txt transition hover:border-sky/50 2xl:flex">Sign In</a>
          <Link href="/contact/contact-sales" className="btn-fx group/cta hidden shrink-0 items-center gap-3 whitespace-nowrap rounded-full bg-sky text-sm font-semibold text-bg transition hover:bg-teal xl:flex" style={{ height: 44, paddingLeft: 20, paddingRight: 4, boxShadow: "0 0 0 4px color-mix(in srgb, var(--color-sky) 18%, transparent)" }}>
            Contact Sales
            <span className="grid shrink-0 place-items-center rounded-full bg-black/15 transition group-hover/cta:translate-x-0.5" style={{ width: 36, height: 36 }}><ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
          </Link>
          <MobileNav groups={NAV} login={LOGIN_URL} signup={SIGNUP_URL} />
        </div>
      </div>
    </header>
  );
}

/** Illustrative dashboard. Labelled as an illustration, not a product screenshot; figures are placeholders. */
export function DashboardPreview() {
  const rows = [
    { n: "orders-db", k: "PostgreSQL", s: "Verified" },
    { n: "app-repo", k: "GitHub", s: "Verified" },
    { n: "catalog", k: "MongoDB", s: "Running" },
    { n: "billing", k: "MySQL", s: "Verified" },
  ];
  return (
    <figure className="depth glass relative rounded-2xl p-4 shadow-[0_30px_80px_-20px_color-mix(in_srgb,var(--color-brand)_45%,transparent)]">
      <div className="mb-4 flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-faint">Dashboard</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {["Backups", "Storage", "Projects"].map((l) => (
          <div key={l} className="rounded-xl bg-srf2 p-3"><p className="text-xs text-faint">{l}</p><div className="mt-2 h-2 w-3/4 rounded bg-hair" /><div className="mt-1.5 h-2 w-1/2 rounded bg-hair" /></div>
        ))}
      </div>
      <svg viewBox="0 0 400 90" className="mt-4 w-full" aria-hidden="true">
        <defs><linearGradient id="ar" x1="0" x2="0" y1="0" y2="1"><stop stopColor="var(--color-teal)" stopOpacity=".35" /><stop offset="1" stopColor="var(--color-teal)" stopOpacity="0" /></linearGradient></defs>
        <path d="M0,70 L50,52 L100,60 L150,30 L200,42 L250,18 L300,30 L350,12 L400,22 L400,90 L0,90Z" fill="url(#ar)" />
        <path d="M0,70 L50,52 L100,60 L150,30 L200,42 L250,18 L300,30 L350,12 L400,22" fill="none" stroke="var(--color-teal)" strokeWidth="2" />
      </svg>
      <ul className="mt-3 divide-y divide-hair text-sm">
        {rows.map((r) => (
          <li key={r.n} className="flex items-center justify-between py-2">
            <span className="text-txt">{r.n} <span className="text-faint">· {r.k}</span></span>
            <span className={`rounded-full px-2 py-0.5 text-xs ${r.s === "Verified" ? "bg-green/10 text-green" : "bg-sky/10 text-sky"}`}>{r.s}</span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-3 text-center text-[11px] text-faint">Illustration of the dashboard layout · not live data</figcaption>
    </figure>
  );
}
