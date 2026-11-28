"use client";
import { toTitleCase } from "@content/title-case";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronUp, Search } from "lucide-react";
import type { DirSection } from "@/lib/directory";

/** Filterable, collapsible directory of every page on the site. */
export function ExploreDirectory({ sections }: { sections: DirSection[] }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const total = sections.reduce((n, s) => n + s.pages.length, 0);

  const visible = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return sections
      .filter((s) => filter === "all" || s.id === filter)
      .map((s) => ({ ...s, pages: terms.length ? s.pages.filter((p) => terms.every((t) => `${p.title} ${p.path}`.toLowerCase().includes(t))) : s.pages }))
      .filter((s) => s.pages.length);
  }, [sections, filter, q]);
  const shown = visible.reduce((n, s) => n + s.pages.length, 0);

  const allCollapsed = visible.length > 0 && visible.every((s) => collapsed.has(s.id));
  const toggleAll = () => setCollapsed(allCollapsed ? new Set() : new Set(visible.map((s) => s.id)));
  const toggle = (id: string) => setCollapsed((c) => { const n = new Set(c); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  const chip = (id: string, label: string, count: number) => (
    <button key={id} type="button" onClick={() => setFilter(id)} aria-pressed={filter === id}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${filter === id ? "border-sky bg-sky/10 text-txt" : "border-hair text-txt hover:border-sky/40"}`}>
      {label}<span className="text-xs font-medium text-mut">{count}</span>
    </button>
  );

  return (
    <>
      <div className="rounded-3xl border border-hair bg-srf/70 p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <label className="relative block flex-1">
            <span className="sr-only">Search pages</span>
            <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-mut" aria-hidden="true" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pages..." className="w-full rounded-full border border-hair bg-bg/60 py-3.5 pl-12 pr-5 text-base text-txt placeholder:text-faint focus:border-sky focus:outline-none" />
          </label>
          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <span className="text-sm font-bold uppercase tracking-[0.14em] text-txt" aria-live="polite">{shown} Pages</span>
            <button type="button" onClick={toggleAll} className="border-b-2 border-sky pb-0.5 text-sm font-semibold text-txt hover:text-sky">{allCollapsed ? "Expand All" : "Collapse All"}</button>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {chip("all", "All", total)}
          {sections.map((s) => chip(s.id, s.label, s.pages.length))}
        </div>
      </div>

      {visible.map((s) => {
        const isOpen = !collapsed.has(s.id);
        return (
          <section key={s.id} id={s.id} className="mt-16 scroll-mt-24">
            <div className="flex items-end justify-between gap-4 border-b border-hair pb-5">
              <div>
                <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">{toTitleCase(s.label)}</h2>
                <span className="mt-3 block h-1 w-12 rounded-full bg-sky" aria-hidden="true" />
              </div>
              <button type="button" onClick={() => toggle(s.id)} aria-expanded={isOpen} aria-controls={`${s.id}-list`} className="flex items-center gap-1.5 text-sm font-semibold text-txt hover:text-sky">
                {s.pages.length} Pages<ChevronUp className={`h-4 w-4 transition ${isOpen ? "" : "rotate-180"}`} aria-hidden="true" />
              </button>
            </div>
            {isOpen && (
              <ul id={`${s.id}-list`} className="grid gap-x-8 gap-y-1 pt-6 sm:grid-cols-2 lg:grid-cols-3">
                {s.pages.map((p) => (
                  <li key={p.path}><Link href={p.path} className="block py-3 font-semibold text-txt transition hover:text-sky">{p.title}</Link></li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
      {!visible.length && <p className="mt-16 text-center text-mut">No pages match &ldquo;{q}&rdquo;.</p>}
    </>
  );
}
