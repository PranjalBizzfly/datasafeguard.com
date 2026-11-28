# Testing Report — 2026-11-28

| Check | Tool | Result |
|---|---|---|
| TypeScript (strict) | `npx tsc --noEmit` | ✅ 0 errors |
| ESLint (eslint-config-next) | `npx eslint .` | ✅ 0 problems |
| Production build | `npx next build` | ✅ success, all routes SSG |
| Route count, duplicate titles/descriptions, related links, banned claims | `node --experimental-strip-types scripts/validate-content.ts` | ✅ 300 routes, no problems |
| Live crawl: every sitemap URL returns 200, one H1, unique `<title>`, canonical, meta description, no noindex, img alt; all internal hrefs resolve; unknown URL returns 404 | `node scripts/crawl.mjs http://localhost:PORT` | ✅ 300 URLs, 305 unique internal links, all passed |
| Contact API: invalid input | curl | ✅ 422 with per-field errors |
| Contact API: no webhook configured | curl | ✅ 503 with honest "not sent" message (no fake success) |
| Redirect /login → app | curl | ✅ |
| Visible words per page (header/footer/sidebar excluded) | `node scripts/wordcount.mjs http://localhost:PORT 600` | ✅ 295/300 pages ≥ 600 words; exceptions: /privacy, /terms (pending client legal text) and 3 hub indexes (507–549) |

## Not yet tested (needs a browser environment)
- Visual and responsive checks at 320, 768, 1024, 1440 and 1920px. The layouts use responsive grids and `overflow-x-auto` tables, but they have not been looked at in a browser.
- Cross-browser testing (Chrome, Safari, Firefox, Edge).
- Lighthouse performance and accessibility scores, and an axe audit.
- Keyboard walkthrough of the dropdowns and mobile menu.
- Contact form with a real webhook.
