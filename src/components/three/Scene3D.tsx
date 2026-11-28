"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import type { SceneVariant } from "./SecurityScene";
import { ScenePoster } from "./ScenePoster";

const SecurityScene = dynamic(() => import("./SecurityScene"), { ssr: false });

/** If the WebGL scene throws (driver/context failure), fall back to the poster instead of a blank box. */
class SceneBoundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

/**
 * Lazy WebGL wrapper (starts after first interaction + idle). The static SVG poster is painted first and stays visible until the WebGL scene
 * reports that it has actually rendered (onReady), so a failed or slow WebGL start never leaves an empty
 * box. The scene only mounts when near the viewport, WebGL is available, motion is allowed and Save-Data
 * is off; small/low-power devices get a lighter scene; context loss or errors revert to the poster.
 */
export function Scene3D({ variant = "home", className = "" }: { variant?: SceneVariant; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"poster" | "full" | "lite">("poster");
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    let webgl = false;
    try { const c = document.createElement("canvas"); webgl = !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { webgl = false; }
    if (reduce || !webgl || nav.connection?.saveData) return;
    const small = window.innerWidth < 768 || (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "200px" });
    if (ref.current) io.observe(ref.current);
    // Start WebGL only once the page has loaded and the main thread is idle, so shader compilation never
    // competes with first paint, hydration or the first interaction (keeps TBT and INP low).
    type IdleWin = Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const w = window as IdleWin;
    let idleId = 0, timer = 0;
    const start = () => {
      const go = () => setMode(small ? "lite" : "full");
      if (w.requestIdleCallback) idleId = w.requestIdleCallback(go, { timeout: 2500 }); else timer = window.setTimeout(go, 1200);
    };
    // ...and only after the visitor's first interaction. The animated SVG poster covers the gap, so the
    // ~240 KB scene never runs during page load (big TBT win on low-end phones).
    const events = ["pointermove", "pointerdown", "wheel", "touchstart", "keydown", "scroll"] as const;
    let started = false;
    const onFirst = () => {
      if (started) return;
      started = true;
      events.forEach((e) => window.removeEventListener(e, onFirst));
      if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });
    };
    events.forEach((e) => window.addEventListener(e, onFirst, { passive: true }));
    return () => { io.disconnect(); events.forEach((e) => window.removeEventListener(e, onFirst)); window.removeEventListener("load", start); if (idleId) w.cancelIdleCallback?.(idleId); window.clearTimeout(timer); };
  }, []);

  const mount = mode !== "poster" && visible && !failed;
  const showScene = mount && ready;
  const fail = () => { setFailed(true); setReady(false); };
  return (
    <div ref={ref} className={`relative ${className}`}>
      <div className={`absolute inset-0 transition-opacity duration-700 ${showScene ? "opacity-0" : "opacity-100"}`}><ScenePoster variant={variant} /></div>
      {mount && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <SceneBoundary onFail={fail}>
            <SecurityScene variant={variant} lite={mode === "lite"} onReady={() => setReady(true)} onLost={fail} />
          </SceneBoundary>
        </div>
      )}
    </div>
  );
}
