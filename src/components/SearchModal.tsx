"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, LayoutGrid, Search } from "lucide-react";
import { pickText } from "@/lib/md";
import { useSiteContent } from "./md";

type Item = { path: string; title: string; group: string };

const START_HERE: Item[] = [
  { path: "/features", title: "Features", group: "Main" },
  { path: "/how-it-works", title: "How It Works", group: "Main" },
  { path: "/integrations", title: "Integrations", group: "Main" },
  { path: "/pricing", title: "Pricing", group: "Main" },
  { path: "/security", title: "Security", group: "Main" },
  { path: "/contact/contact-sales", title: "Sales", group: "Contact" },
];

let cache: Promise<Item[]> | null = null;
const loadIndex = () =>
  (cache ??= fetch("/search-index.json").then((r) => r.json() as Promise<Item[]>).catch(() => { cache = null; return []; }));

/** Header search trigger + command-palette modal. Opens on click, "/" or Ctrl/Cmd+K. */
export function SearchModal() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [index, setIndex] = useState<Item[]>([]);
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const router = useRouter();
  const site = useSiteContent();

  const show = useCallback(() => { setOpen(true); loadIndex().then(setIndex); }, []);
  const close = useCallback(() => { setOpen(false); setQ(""); setActive(0); }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
      if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) { e.preventDefault(); show(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => input.current?.focus());
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return START_HERE;
    return index.filter((i) => { const h = `${i.title} ${i.group} ${i.path}`.toLowerCase(); return terms.every((t) => h.includes(t)); }).slice(0, 40);
  }, [q, index]);

  useEffect(() => { list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" }); }, [active]);

  const go = (path: string) => { close(); router.push(path); };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter" && results[active]) { e.preventDefault(); go(results[active].path); }
  };

  return (
    <>
      <button type="button" onClick={show} aria-label="Search the site" className="flex h-10 items-center gap-2 rounded-full border border-hair px-3.5 text-sm font-semibold text-txt transition hover:border-sky/40">
        <Search className="h-4 w-4" aria-hidden="true" />
        <span className="hidden xl:inline">Search</span>
        <kbd className="ml-1 hidden h-5 min-w-5 place-items-center rounded-md border border-hair px-1 font-sans text-[11px] font-medium text-mut xl:grid">/</kbd>
      </button>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-[10vh] backdrop-blur-sm" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div role="dialog" aria-modal="true" aria-label="Search" onKeyDown={onKeyDown} className="w-full max-w-2xl overflow-hidden rounded-2xl border border-hair bg-srf shadow-[0_40px_100px_-20px_var(--shadow-deep)]">
            <div className="flex items-center gap-3 rounded-t-2xl border border-sky/70 px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-mut" aria-hidden="true" />
              <input
                ref={input}
                value={q}
                onChange={(e) => { setQ(e.target.value); setActive(0); }}
                placeholder={pickText(site.header?.search_placeholder, "Search features, solutions, guides...")}
                aria-label="Search"
                role="combobox"
                aria-expanded="true"
                aria-controls="search-results"
                aria-activedescendant={results[active] ? `sr-${active}` : undefined}
                className="min-w-0 flex-1 bg-transparent text-lg text-txt placeholder:text-faint focus:outline-none"
                style={{ outline: "none" }}
              />
              <button type="button" onClick={close} className="rounded-lg border border-hair bg-bg px-2.5 py-1 text-xs font-semibold text-mut hover:text-txt">Esc</button>
            </div>
            <div className="max-h-[55vh] overflow-y-auto px-3 py-4">
              <p className="px-3 pb-2 text-xs font-bold uppercase tracking-[0.14em] text-sky">{q ? `${results.length} Result${results.length === 1 ? "" : "s"}` : "Start Here"}</p>
              <ul ref={list} id="search-results" role="listbox">
                {results.map((r, i) => (
                  <li key={r.path} id={`sr-${i}`} role="option" aria-selected={i === active} data-i={i}>
                    <Link href={r.path} onClick={close} onMouseEnter={() => setActive(i)} className={`flex items-center justify-between gap-4 rounded-xl px-3 py-3 font-semibold transition ${i === active ? "bg-sky/10 text-sky" : "text-txt"}`}>
                      <span className="min-w-0 truncate">{r.title}{q && <span className="ml-2 text-xs font-medium text-faint">{r.group}</span>}</span>
                      <ArrowRight className={`h-4 w-4 shrink-0 ${i === active ? "text-sky" : "text-mut"}`} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              {q && !results.length && <p className="px-3 py-6 text-sm text-mut">No pages match &ldquo;{q}&rdquo;.</p>}
              {!q && <p className="px-3 pt-4 text-sm text-mut">Type to search every page on the site. Use ↑ ↓ to move, Enter to open.</p>}
            </div>
            <Link href="/explore" onClick={close} className="flex items-center justify-between border-t border-hair px-5 py-4 text-sm transition hover:bg-srf2">
              <span className="flex items-center gap-2.5 font-semibold text-txt"><LayoutGrid className="h-4 w-4 text-sky" aria-hidden="true" />Explore All Pages</span>
              <span className="flex items-center gap-1.5 text-mut">{index.length ? `${index.length} Pages` : "All Pages"}<ArrowRight className="h-4 w-4 text-sky" aria-hidden="true" /></span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
