# 3D Redesign Report — 2026-11-28

## 1. Audit (pre-change)
- **Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind v4, lucide-react. All 300 routes are SSG; the only API is `POST /api/contact`.
- **Routes:** 300 (inventory in page-inventory.md; source of truth `allRoutes()` in src/lib/content.ts).
- **Brand:** dark palette from datasafeguard.ullaa.com (bg `#0A0E16`, sky `#7DD3FC`, teal `#5EEAD4`, indigo `#A5B4FC`, brand blue `#1577C8`), Inter.
- **Functionality preserved:** navigation and mobile menu, search, contact form (validation and the honest not-configured state), FAQ accordions, sign-in/sign-up links to the app, redirects, sitemap, robots, JSON-LD, breadcrumbs, canonicals.

## 2. What changed

### Global 3D design system (every page)
| Piece | File | Notes |
|---|---|---|
| Ambient depth background (perspective grid floor, blurred orbs) | globals.css `.ambient`, layout.tsx | CSS only, fixed layer |
| Glass surfaces | `.glass` | Used for cards, nav panels, FAQs, TOC |
| Depth cards: pointer tilt and spotlight | `.depth` and MotionRoot | Desktop fine pointers only; off under reduced motion |
| Scroll reveal | `[data-reveal]` and MotionRoot | One IntersectionObserver site-wide; content visible with JS off |
| Count-up numbers | `[data-count]` | Verified facts only: 6 sources, AES-256, 1 isolated DB per org, $0 start |
| Hero intro sequence | `.intro-1/2/3` | Heading, then text, then CTAs; never blocks content |
| Reading progress bar | `.progress` | Article layouts |
| Glass header and mega menu | chrome.tsx | Same items and destinations; two-column panel for large groups |
| CTA with 3D orbit rings | ui.tsx `CTA` | SVG, no WebGL |
| Footer light edge | chrome.tsx | All links preserved |

### WebGL (Three.js and React Three Fiber), used on only 3 pages
`src/components/three/SecurityScene.tsx` is an extruded shield, an icosahedral encrypted core, three protection rings, a node network and particles, with mouse-responsive parallax. The entrance runs in stages: particles, then core and shield, then the network. Variants: `home`, `security`, `flow` (no shield). Used on `/`, `/security` and `/how-it-works`.

`Scene3D.tsx` is the loader:
- Paints an SVG poster first. The poster is also the fallback for reduced motion, no WebGL, and Save-Data.
- Mounts the canvas only when it is near the viewport, and unmounts it when scrolled away.
- Uses a lighter scene (fewer particles, lower DPR, no antialiasing) on screens under 768px and on devices with ≤4 cores or ≤4 GB memory.
- Is loaded through `next/dynamic` with `ssr: false`.

### Per-template visuals (server SVG, zero JS)
| Template | Visual |
|---|---|
| /features/* | `FeatureVisual`: a distinct isometric scene per feature (timeline, retention layers, isolated DBs, vault and lock, role graph, alert ripples) |
| /integrations/*, /guides/* | `DataFlowVisual`: source, then AES-256-GCM, then vault, with animated flow |
| /product/* | `ModuleVisual`: floating 3D glass panels themed by app group |
| /use-cases/*, /industries/* | `OrbitVisual`: seeded orbit composition, different on each page |
| /glossary/*, /cron/*, /faq/* | `TopicGlyph`: light seeded isometric stack |
| /learn/* | No illustration (reading first). Adds a table of contents and progress bar |
| /pricing, /compare/* | Depth pricing cards; glass comparison table with row hover |

## 3. QA results
| Check | Result |
|---|---|
| `tsc --noEmit` | ✅ |
| `eslint .` | ✅ |
| `next build` | ✅ 306 static outputs (300 routes plus system routes) |
| validate-content.ts | ✅ 300 routes, no duplicate metadata, no broken related links, no banned claims |
| crawl.mjs (all 300 URLs) | ✅ 200, one H1, unique titles, canonical, description, no noindex, 305 internal links resolve, 404 works |
| Word count per page | Unchanged: 295/300 ≥ 600 words (see content-gap-report.md) |
| Initial JS on every sampled page | About 571–579 KB raw (Next/React runtime plus app). **three.js is not in initial JS on any page** |
| Lazy 3D chunk | 927 KB raw / **238 KB gzip**, fetched only on /, /security and /how-it-works, and only on capable devices with motion allowed |
| Reduced motion | All animations and transitions are neutralised; WebGL is replaced by the static poster |

## 4. Not verified (no browser available in this environment)
- Visual checks at 320, 768, 1024, 1440 and 1920px; WebGL rendering on real GPUs; Safari and Firefox behaviour of `backdrop-filter` and the 3D transforms.
- Lighthouse and Core Web Vitals scores; axe accessibility audit; console errors at runtime in a browser.
- These need a manual pass, or a CI job with Playwright and Lighthouse, before launch.

## 5. Not done, by design
- **No GLB/Blender assets.** The scene is procedural geometry, which loads nothing extra and stays crisp at any size. Swap in a designed GLB later if the brand team supplies one.
- **No GSAP or Framer Motion.** IntersectionObserver plus CSS covers reveals, tilt and count-ups at a fraction of the size.
- **No fabricated statistics.** The "statistics" band uses only published product facts.

---

# Visual QA & Optimisation — 2026-11-28 (real browsers)

> This section supersedes §4 above: browser testing has now been performed.

**Tooling (actually run):** Playwright with Chromium 1255, Firefox 1572 and WebKit 2388, installed inside the project (`PLAYWRIGHT_BROWSERS_PATH=0`). Lighthouse 12 runs on the same Chromium. The scripts are `scripts/visual-qa.mjs` and `scripts/lighthouse.mjs`, and the screenshots are in `.research/qa/shots/`. Headless browsers render WebGL in software (SwiftShader) because there is no GPU. Real Safari and Chrome on physical phones were **not** tested.

## Browser and viewport results (homepage)
| | Desktop 1440 | Tablet 768 | Mobile 375 |
|---|---|---|---|
| Chromium | ✅ WebGL scene (527px) | ✅ (420px) | ✅ lite scene (300px) |
| Firefox | ✅ | ✅ | ✅ |
| WebKit (Safari engine) | ✅ | ✅ | ✅ |

In all 9 runs: 0 console errors, 0 failed requests, 0 horizontal overflow, and the H1 is never covered by the 3D canvas.

## 300-route sweep (Chromium at 375px and 1440px: 600 page loads)
The sweep checked for horizontal overflow, a covered H1, console errors, failed requests and images without alt text, and took a screenshot of every route. **1 issue found, now fixed:** `/glossary/connection-string` overflowed by 177px on mobile because of an unbreakable connection string. All other 599 checks passed.

## Interaction tests (9 per browser, 27 in total)
The tests cover:
- desktop dropdown hover and navigation, and keyboard focus opening the dropdown
- search and the FAQ accordion
- contact form validation, with no fake success when no webhook is configured
- the comparison table and the 404 page
- Sign in and Get started pointing to the app
- the mobile menu: open, expand, navigate, close

**27/27 pass in Chromium, Firefox and WebKit** (confirmed in 3 consecutive clean runs). WebKit note: Safari only tabs to links with Option+Tab, so for WebKit the test checks that the panel opens on focus.

## Fallbacks
| Case | Result |
|---|---|
| prefers-reduced-motion | ✅ no canvas; static poster shown |
| Normal desktop | ✅ WebGL canvas |
| Mobile (touch, 375px) | ✅ lite scene |
| Low-power emulation (2 cores / 2 GB) | ✅ lite scene, DPR capped at 1 |

## Issues found and fixed
1. **Blank hero when WebGL fails to start.** The poster faded out before WebGL had rendered. Now the poster stays until the scene has drawn 2 frames, and an error boundary plus a `webglcontextlost` handler revert to the poster.
2. **Mobile horizontal scroll** on long tokens: added global `overflow-wrap` rules.
3. **Search dropped input typed before hydration** (seen in WebKit): the pre-hydration value is now picked up.
4. **LCP delayed by the H1 intro animation** (opacity 0 + blur): the H1 now only slides in and is visible from the first frame.
5. **Costly ambient background:** large `filter: blur(60px)` orbs on a fixed, animated layer caused the main-thread blocking on article pages. Under a 4× CPU throttle it was 591 ms, and 0 ms with the layer disabled. They were replaced by static radial gradients, and the layer is isolated (`contain: strict`).
6. **3D scene competed with page load:** WebGL now starts after the visitor's first interaction and then idle time. The animated SVG poster shows until then.
7. **Accessibility:** "faint" text contrast was 4.21:1 and is now ≥4.5:1 in both themes. Inline links now have underlines. Screen-reader-only H2s fix heading order on feature and pricing pages.
8. The shield is now translucent so the data core shows through (the opaque shield hid it in light mode).
9. Print: revealed content prints and the canvas is hidden.

## Lighthouse (8 representative pages × mobile and desktop = 16 audits)
| Category | Before fixes | After fixes |
|---|---|---|
| Accessibility | 91–96 | **100 on all 16** |
| Best practices | 100 | **100 on all 16** |
| SEO | 100 | **100 on all 16** |
| CLS | 0 | **0** |
| LCP | 0.9–1.2 s mobile / 0.3–0.7 s desktop | 0.9–1.0 s mobile / 0.2–0.5 s desktop |
| Performance, mobile | 70–85 | 71–100 across runs |
| Performance, desktop | 65–100 | 66–100 across runs (most 94–100) |

**Caveat on performance:** scores were noisy on this machine. The same unchanged page (/pricing, mobile) scored 100 in one run and 71 in the next, because about ten local Next.js servers and test browsers were competing for CPU, and WebGL runs on a software renderer. Treat these as lab indications. Re-measure on a clean machine or with PageSpeed Insights after deploying before quoting numbers.

## Final verification status — IMPORTANT
During the last step of this QA, **another session or person was editing the project at the same time**:
- New files: `ExploreDirectory.tsx`, `HomeLink.tsx`, `SearchModal.tsx`.
- Changed files: `MobileNav.tsx`, `chrome.tsx`, `ThemeToggle.tsx`.
- Earlier: a palette change and a light theme.
- `.next` was rebuilt at 13:25.

That rebuild removed chunks from under the running test server, so the last crawl attempt returned 500s. Those errors come from the stale server, not from the site.
- Everything above was verified against the build that included all of my fixes.
- On the current working tree, `tsc` passes and lint reports 1 warning, which is in the other session's code.
- **One full re-run is still needed once the concurrent edits are finished:**
  ```
  npx tsc --noEmit && npx eslint . && npx next build && npx next start -p 3000
  node scripts/crawl.mjs http://localhost:3000
  node --experimental-strip-types scripts/validate-content.ts
  PLAYWRIGHT_BROWSERS_PATH=0 node scripts/visual-qa.mjs http://localhost:3000 all
  node scripts/lighthouse.mjs http://localhost:3000
  ```

## Verified routes
All 300 routes listed in `docs/sitemap.md` and `docs/page-inventory.md` loaded in Chromium at both 375px and 1440px during the sweep. All returned 200 and all passed after fix 2.

## Remaining issues
- A final re-verification is needed after the concurrent edits (above).
- No testing on physical devices or real GPUs (iPhone Safari, Android Chrome).
- Performance scores need a clean-machine measurement.
- React Three Fiber's three.js triggers a harmless deprecation warning ("THREE.Clock … use THREE.Timer"), which will be fixed upstream.
