"use client";
import { useEffect, useState } from "react";
import { LogoMark } from "./chrome-logo";

/**
 * Full-screen intro shown once per browser session: logo, then the tagline rising in letter by letter with a light
 * sweep, then the whole screen lifts away (about 6.4s). Pure CSS animation (globals.css, .ds-intro*).
 * - Hidden before first paint on repeat views in the session and for prefers-reduced-motion (inline script in layout).
 * - While it plays, the page underneath is scroll-locked and its own entrance animations are held (html.intro-playing),
 *   then released as the intro lifts away, so the hero animates in as it is revealed.
 * - Click, tap or any key skips it. Decorative only: hidden from screen readers.
 */
const LINES = ["Back Up Everything.", "Secure It All."];
const LIFT_AT = 5600; // ms: when .ds-intro starts lifting away (matches the CSS)
const END_AT = 6400;
const SKIP_MS = 450;

export function SiteIntro() {
  const [gone, setGone] = useState(false);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("intro-seen")) { setGone(true); return; } // eslint-disable-line react-hooks/set-state-in-effect -- reads a pre-paint flag
    try { sessionStorage.setItem("ds-intro", "1"); } catch {}
    const overflow = html.style.overflow;
    html.style.overflow = "hidden";
    const release = () => { html.classList.remove("intro-playing"); html.style.overflow = overflow; };
    const timers = [window.setTimeout(release, LIFT_AT), window.setTimeout(() => setGone(true), END_AT)];
    const skipNow = () => {
      timers.forEach(clearTimeout);
      setSkip(true); release();
      window.setTimeout(() => setGone(true), SKIP_MS);
    };
    window.addEventListener("keydown", skipNow, { once: true });
    window.addEventListener("pointerdown", skipNow, { once: true });
    window.addEventListener("wheel", skipNow, { once: true, passive: true });
    return () => {
      timers.forEach(clearTimeout); release();
      window.removeEventListener("keydown", skipNow); window.removeEventListener("pointerdown", skipNow); window.removeEventListener("wheel", skipNow);
    };
  }, []);

  if (gone) return null;
  let i = 0;
  return (
    <div className={`ds-intro${skip ? " ds-intro--skip" : ""}`} aria-hidden="true">
      <div className="ds-intro__stage">
        <div className="ds-intro__logo"><LogoMark size={72} /><span>Data Safeguard</span></div>
        <p className="ds-intro__text">
          {LINES.map((line, li) => (
            <span key={line} className="ds-intro__line">
              {line.split(" ").map((word, wi) => (
                <span key={wi} className="ds-intro__word">
                  {[...word].map((ch) => <span key={i} className="ds-intro__mask"><span className="ds-intro__char" style={{ "--i": i++, "--l": li } as React.CSSProperties}>{ch}</span></span>)}
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>
      <span className="ds-intro__hint"><span className="ds-intro__hint-mouse">Click Or Press Any Key To Skip</span><span className="ds-intro__hint-touch">Tap To Skip</span></span>
    </div>
  );
}
