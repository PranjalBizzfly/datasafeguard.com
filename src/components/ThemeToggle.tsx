"use client";
import "@/lib/md";

import { Moon, Sun } from "lucide-react";

/** Flips <html data-theme>. Initial value is set pre-paint by the inline script in layout.tsx. */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("ds-theme", next); } catch {}
    window.__md?.setMode?.(next === "light" ? "light" : "dark");
  };
  return (
    <button type="button" onClick={toggle} aria-label="Toggle light and dark theme" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-hair text-mut transition hover:border-teal/50 hover:text-txt">
      <Sun className="theme-sun h-4 w-4" aria-hidden="true" />
      <Moon className="theme-moon h-4 w-4" aria-hidden="true" />
    </button>
  );
}
