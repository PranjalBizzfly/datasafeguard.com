"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { COUNTRIES, countryByCode, matchCountry } from "@/lib/countries";

/**
 * Searchable country dial-code picker (combobox + listbox). Type a name or a code ("ind", "+91", "91"),
 * use Arrow keys / Home / End, Enter to choose, Esc to close. Closes on outside click. No library needed.
 */
export function CountrySelect({ value, onChange, invalid, describedBy }: { value: string; onChange: (code: string) => void; invalid?: boolean; describedBy?: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const current = countryByCode(value) ?? COUNTRIES[0];
  const items = useMemo(() => COUNTRIES.filter((c) => matchCountry(c, q)), [q]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    input.current?.focus();
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  useEffect(() => { list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" }); }, [active, open]);

  const openList = () => { setQ(""); setActive(Math.max(0, COUNTRIES.indexOf(current))); setOpen(true); };
  const choose = (code: string) => { onChange(code); setOpen(false); document.getElementById(`${id}-btn`)?.focus(); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(items.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(items.length - 1); }
    else if (e.key === "Enter") { e.preventDefault(); if (items[active]) choose(items[active].code); }
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); document.getElementById(`${id}-btn`)?.focus(); }
    else if (e.key === "Tab") setOpen(false);
  };

  return (
    <div ref={wrap} className="relative">
      <button
        id={`${id}-btn`} type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={`Country code: ${current.name} +${current.dial}`}
        data-invalid={invalid || undefined} aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); openList(); } }}
        className="flex h-full min-h-12 w-full items-center gap-1.5 rounded-xl border border-hair bg-bg px-3 text-sm text-txt focus:border-sky focus:outline-none"
      >
        <span aria-hidden="true" className="text-lg leading-none">{current.flag}</span>
        <span className="tabular-nums">+{current.dial}</span>
        <ChevronDown aria-hidden="true" className="ml-auto h-4 w-4 text-faint" />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-30 mt-1 w-[min(20rem,calc(100vw-3rem))] rounded-xl border border-hair bg-srf p-2 shadow-2xl">
          <input
            ref={input} type="text" role="combobox" aria-expanded="true" aria-controls={`${id}-list`} aria-activedescendant={items[active] ? `${id}-${items[active].code}` : undefined}
            aria-label="Search country or code" placeholder="Search country or code" value={q} autoComplete="off"
            onChange={(e) => { setQ(e.target.value); setActive(0); }} onKeyDown={onKey}
            className="w-full rounded-lg border border-hair bg-bg px-3 py-2 text-sm text-txt placeholder:text-faint focus:border-sky focus:outline-none"
          />
          <ul ref={list} id={`${id}-list`} role="listbox" aria-label="Countries" className="mt-2 max-h-60 overflow-y-auto overscroll-contain">
            {items.length === 0 && <li className="px-3 py-2 text-sm text-faint">No country matches “{q}”.</li>}
            {items.map((c, i) => (
              <li
                key={c.code} id={`${id}-${c.code}`} data-i={i} role="option" aria-selected={c.code === current.code}
                onPointerDown={(e) => e.preventDefault()} onClick={() => choose(c.code)} onPointerMove={() => setActive(i)}
                className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm ${i === active ? "bg-sky/15 text-txt" : "text-mute"}`}
              >
                <span aria-hidden="true" className="text-lg leading-none">{c.flag}</span>
                <span className="min-w-0 flex-1 truncate">{c.name}</span>
                <span className="tabular-nums text-faint">+{c.dial}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
