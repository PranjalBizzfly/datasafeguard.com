/**
 * Typewriter heading text. Server-rendered: every character is a span with an index, and CSS types them in
 * once the heading gets `.is-in` (set by MotionRoot's existing [data-reveal] observer). Words stay
 * unbreakable, so wrapping and layout are final from the first paint and nothing shifts.
 * Screen readers get the plain text; the per-character spans are aria-hidden.
 * Without JS, or with reduced motion, the text simply shows (see `.type` in globals.css).
 */
export function TypeText({ text, speed, delay = 0 }: { text: string; speed?: number; delay?: number }) {
  // Cap the total typing time at ~1.4s, so long headings speed up instead of dragging.
  const step = speed ?? Math.max(12, Math.min(45, Math.round(1400 / Math.max(1, text.length))));
  let i = 0;
  const words = text.split(/(\s+)/);
  return (
    <span className="type" data-reveal style={{ "--step": `${step}ms`, "--d0": `${delay}ms` } as React.CSSProperties}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, wi) =>
          /^\s+$/.test(w)
            ? <span key={wi} className="ch" style={{ "--i": i++ } as React.CSSProperties}> </span>
            // Normal words stay whole; very long tokens (domains, URLs) may break, so they never overflow a phone screen.
            : <span key={wi} className={w.length > 14 ? "break-all" : "whitespace-nowrap"}>{[...w].map((c, ci) => <span key={ci} className="ch" style={{ "--i": i++ } as React.CSSProperties}>{c}</span>)}</span>,
        )}
        <span className="caret" style={{ "--i": i } as React.CSSProperties} />
      </span>
    </span>
  );
}
