# Design System

Tokens are defined in `src/app/globals.css` (`@theme`) and used as Tailwind utilities (`bg-srf`, `text-mut`, `border-hair`, `text-sky`, …). Values come from brand-analysis.md.

- **Layout:** `Container` is max-w-6xl with 16/24px gutters. Long-form pages use a two-column layout (content plus a 300px sticky aside) that collapses to one column below `lg`.
- **Type scale:** H1 is 3xl→5xl (6xl on home); H2 is 2xl→4xl in sections and xl in articles; body is base/lg; meta text is sm/xs in faint.
- **Surfaces:** cards are `rounded-2xl border-hair bg-srf`, with a hover lift of 0.5 and a sky border. The CTA block uses a gradient srf2→bg with a radial glow.
- **Buttons:** primary is sky fill with dark text and hovers to teal. Secondary is hairline outline and hovers to a sky border.
- **Effects:** `.glow` (radial brand blue), `.grid-bg` (masked grid) and `.grad-text` (sky→teal). These are used sparingly. `.float` animation runs only under `prefers-reduced-motion: no-preference`.
- **Focus:** a global `:focus-visible` 2px sky outline.
- **Prose:** `.prose-ds` styles article sections.
