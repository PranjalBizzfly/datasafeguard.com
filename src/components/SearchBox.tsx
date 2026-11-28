"use client";
import Link from "next/link";
import { startTransition, useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";

type Item = { path: string; title: string; group: string };

export function SearchBox({ index }: { index: Item[] }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  // Keep anything typed before hydration finished (slow devices) instead of dropping it.
  useEffect(() => {
    const typed = input.current?.value;
    if (typed) startTransition(() => setQ(typed));
  }, []);
  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return index.filter((i) => { const h = `${i.title} ${i.group} ${i.path}`.toLowerCase(); return terms.every((t) => h.includes(t)); }).slice(0, 50);
  }, [q, index]);
  return (
    <div>
      <label className="relative block">
        <span className="sr-only">Search</span>
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-faint" aria-hidden="true" />
        <input ref={input} autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “postgresql restore” or “retention”" className="w-full rounded-2xl border border-hair bg-srf py-4 pl-12 pr-4 text-lg focus:border-sky focus:outline-none" />
      </label>
      <p className="mt-3 text-sm text-faint" aria-live="polite">{q ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Start typing to search."}</p>
      <ul className="mt-4 divide-y divide-hair rounded-2xl border border-hair bg-srf empty:hidden">
        {results.map((r) => <li key={r.path}><Link href={r.path} className="block px-5 py-3 hover:bg-srf2"><span className="text-xs text-faint">{r.group}</span><span className="block text-txt">{r.title}</span></Link></li>)}
      </ul>
    </div>
  );
}
