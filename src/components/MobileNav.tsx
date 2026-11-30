"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X, ChevronDown } from "lucide-react";

import type { NavGroup as Group } from "@/lib/nav";

/**
 * Mobile menu: a side drawer about 85% wide (max 360px) over a dimmed backdrop, not a full-screen sheet.
 * Tap the backdrop, press Esc or pick a link to close. The drawer scrolls on its own and the page behind it is locked.
 * Rendered in a portal because the header's backdrop-filter would otherwise trap position: fixed.
 */
export function MobileNav({ groups, login, signup }: { groups: Group[]; login: string; signup: string }) {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const close = () => { setOpen(false); toggle.current?.focus(); };

  // eslint-disable-next-line react-hooks/set-state-in-effect -- portal target only exists after hydration
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    panel.current?.querySelector<HTMLElement>("button, a")?.focus();
    return () => { document.body.style.overflow = overflow; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const drawer = (
    <div className={`fixed inset-0 z-[60] xl:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <button type="button" tabIndex={-1} aria-label="Close Menu" onClick={close} className={`absolute inset-0 h-full w-full bg-black/55 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`} />
      <div
        ref={panel} id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" inert={!open}
        className={`absolute right-0 top-0 flex max-h-dvh w-[85vw] max-w-[360px] flex-col rounded-bl-2xl border-b border-l border-hair bg-bg shadow-2xl transition-transform duration-200 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-hair px-4">
          <span className="font-semibold">Menu</span>
          <button type="button" onClick={close} aria-label="Close Menu" className="rounded-lg p-2 text-txt hover:bg-srf"><X className="h-5 w-5" /></button>
        </div>
        <nav aria-label="Mobile" className="min-h-0 shrink overflow-y-auto overscroll-contain px-3 py-2">
          <Link href="/" onClick={close} className="block rounded-lg px-2 py-3 font-medium">Home</Link>
          {groups.map((g) => {
            const isOpen = openGroup === g.label;
            return (
              <div key={g.label} className="border-t border-hair">
                <button type="button" aria-expanded={isOpen} onClick={() => setOpenGroup(isOpen ? null : g.label)} className="flex w-full items-center justify-between px-2 py-3 text-left font-medium">
                  {g.label}<ChevronDown aria-hidden="true" className={`h-4 w-4 text-faint transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && g.sections.map((s) => (
                  <div key={s.title} className="mb-3">
                    {s.href
                      ? <Link href={s.href} onClick={close} className="block px-2 py-1 text-xs font-semibold uppercase tracking-wider text-sky">{s.title}</Link>
                      : <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-faint">{s.title}</p>}
                    <ul>
                      {s.items.map((i) => <li key={i.href}><Link href={i.href} onClick={close} className="block rounded-lg px-2 py-2 text-sm text-mut hover:bg-srf">{i.label}</Link></li>)}
                    </ul>
                  </div>
                ))}
              </div>
            );
          })}
        </nav>
        <div className="grid shrink-0 gap-2 border-t border-hair p-4">
          <a href={signup} className="btn-fx rounded-xl bg-sky px-4 py-3 text-center font-medium text-bg">Get Started</a>
          <a href={login} className="rounded-xl border border-hair px-4 py-3 text-center">Sign In</a>
        </div>
      </div>
    </div>
  );

  return (
    <div className="xl:hidden">
      <button ref={toggle} type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Open Menu" className="rounded-lg p-2 text-txt">
        <Menu className="h-6 w-6" />
      </button>
      {mounted && createPortal(drawer, document.body)}
    </div>
  );
}
