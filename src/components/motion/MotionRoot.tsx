"use client";
import { useEffect } from "react";

/**
 * One small, global client script that powers the motion layer for every page:
 * - [data-reveal]: fades and lifts elements into view (IntersectionObserver)
 * - .depth: perspective tilt and spotlight that follow the pointer (delegated, rAF-throttled)
 * - [data-count]: count-up numbers when visible
 * - .progress: reading progress bar
 * Elements added later (route changes) are picked up by a MutationObserver.
 * Everything is skipped under prefers-reduced-motion. Content is visible without JS
 * because a <noscript> rule disables the reveal styles.
 */
export function MotionRoot() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    root.classList.add("js");

    const reveal = (el: Element) => el.classList.add("is-in");
    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target) || el.dataset.done) return;
      el.dataset.done = "1";
      if (reduce) { el.textContent = target.toLocaleString(); return; }
      const start = performance.now();
      const dur = 1200;
      const step = (t: number) => {
        const k = Math.min(1, (t - start) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))).toLocaleString();
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        if (el.hasAttribute("data-count")) countUp(el); else reveal(el);
        io.unobserve(el);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    const scan = (node: ParentNode) => {
      node.querySelectorAll("[data-reveal]:not(.is-in), [data-count]:not([data-done])").forEach((el) => (reduce && !el.hasAttribute("data-count") ? reveal(el) : io.observe(el)));
    };
    scan(document);
    const mo = new MutationObserver((muts) => { for (const m of muts) m.addedNodes.forEach((n) => n instanceof HTMLElement && scan(n.parentElement ?? n)); });
    mo.observe(document.body, { childList: true, subtree: true });

    // Pointer tilt for .depth cards (desktop pointers only)
    let raf = 0;
    let last: HTMLElement | null = null;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (ev: PointerEvent) => {
      if (reduce || !fine) return;
      const card = (ev.target as Element).closest?.(".depth") as HTMLElement | null;
      if (last && last !== card) { last.style.removeProperty("--rx"); last.style.removeProperty("--ry"); }
      last = card;
      if (!card) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        card.style.setProperty("--ry", `${(x - 0.5) * 7}deg`);
        card.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
      });
    };
    const onLeave = () => { if (last) { last.style.removeProperty("--rx"); last.style.removeProperty("--ry"); last = null; } };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    // Reading progress
    const onScroll = () => {
      const bar = document.querySelector<HTMLElement>(".progress");
      if (!bar) return;
      const max = root.scrollHeight - root.clientHeight;
      bar.style.setProperty("--p", String(max > 0 ? root.scrollTop / max : 0));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => { io.disconnect(); mo.disconnect(); window.removeEventListener("pointermove", onMove); document.removeEventListener("pointerleave", onLeave); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
