"use client";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

/** Floating button: jumps to the bottom while you are in the top half of the page, back to the top after that. */
export function ScrollToggle() {
  const [dir, setDir] = useState<"down" | "up" | null>(null);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setDir(max < 400 ? null : window.scrollY > max / 2 ? "up" : "down");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  if (!dir) return null;
  const smooth = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const go = () => window.scrollTo({ top: dir === "up" ? 0 : document.documentElement.scrollHeight, behavior: smooth });
  const label = dir === "up" ? "Scroll To Top" : "Scroll To Bottom";
  return (
    <button type="button" onClick={go} aria-label={label} title={label} className="fixed bottom-5 right-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-hair bg-srf/90 text-txt shadow-lg backdrop-blur transition hover:border-sky hover:text-sky print:hidden">
      {dir === "up" ? <ArrowUp className="h-5 w-5" aria-hidden="true" /> : <ArrowDown className="h-5 w-5" aria-hidden="true" />}
    </button>
  );
}
