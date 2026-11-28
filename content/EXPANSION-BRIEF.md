# Expansion brief: make every page full of content

Read `content/WRITER-BRIEF.md` first. **All of its hard rules still apply**: no invented product facts, only the verified list, general knowledge written as general knowledge, "Contact sales to confirm" for unknowns, no statistics, no customers, no compliance claims.

## What you produce
You do **not** edit the existing content files. You write ONE new file under `content/extra/`. It adds new sections and FAQs to existing pages, and these are merged in at build time:

```ts
import type { Extra } from "../types";
export const extra: Record<string, Extra> = {
  "<key>": {
    sections: [ { heading: "...", body: ["para", "para"], bullets: ["..."] }, ... ],
    faqs: [ { q: "...", a: "..." }, ... ],
  },
  ...
};
```
`Extra` = `{ sections: Section[]; faqs?: FAQ[] }`. The key is the page's slug; your assignment states the exact key format.

## Rules for the new material
- **Read the existing entry first.** Do NOT repeat its headings or restate its points. Add genuinely new angles, such as worked examples, step-by-step procedures, checklists, decision criteria, common mistakes, how the topic fits the verified Data Safeguard features, comparisons with related concepts, and "questions to ask your team".
- Headings must not duplicate any existing heading on the same page. FAQ questions must not duplicate existing ones.
- Meet the per-page word target in your assignment. Count only the words you add, across section bodies, bullets and FAQ answers. Paragraphs should be 60–120 words, and each section should have 2–3 paragraphs and usually bullets.
- Product claims must be limited to the verified list. Example: you may say "Data Safeguard's Restore Guide walks your team through recovery". You may NOT say how a restore works internally.
- Each page's new content must be specific to that page's topic. Do not paste the same boilerplate across pages.
- Write valid TypeScript with double-quoted strings and properly escaped quotes. Write in chunks if needed (create the file, then append with Edit), but the end result must be one valid module.

## Verify before reporting
1. Run `npx tsc --noEmit -p .` from the project root (the full project typecheck must pass; `content/extra/*.ts` is included).
2. Run a quick node word-count over your file per key. Report the min, average and any key under target, and fix those before finishing.
3. Confirm every required key is present: compare against the slug list from the source file.
Report briefly: keys written, min/avg words added, anything you couldn't do. Do not edit any file except your own `content/extra/<file>.ts`.
