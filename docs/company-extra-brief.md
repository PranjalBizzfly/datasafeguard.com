# Brief: expanding the company pages

The company pages in `content/company/*.ts` run 400–600 words. The rest of the site runs 1,000–1,600. Your job is to bring every assigned page to **at least 1,000 words of main content** by writing expansion content, without changing the original files.

## Output
Create `content/company/extra/<same-file-name>.ts`:
```ts
import type { Extra } from "../../types";
export const extra: Record<string, Extra> = {
  "/about/leadership": { sections: [ { heading: "...", body: ["...", "..."], bullets: ["..."] } ], faqs: [ { q: "...", a: "..." } ] },
  ...
};
```
Use the page's exact `path` from the source file as the key. Read the source file first; paths may have been renamed (e.g. `/legal/privacy-policy`).

## Per page
- Add 3–4 NEW sections. Each section needs 2–3 substantial paragraphs (60–110 words each), and bullets where they help. Add 3–4 new FAQs with answers of 40–80 words.
- Do NOT repeat headings, questions or points the page already has. Read the page and add new angles. For example: how the process works step by step, what to prepare, common mistakes, how this relates to backups and data protection in general, how it connects to the product's verified features, who to contact and what happens next, and good-practice checklists.
- Every page must stay distinct. Do not paste the same boilerplate across pages.

## Rules (strict)
Follow `content/WRITER-BRIEF.md` and `docs/company-pages-spec.md`:
- No invented facts: no people, dates, addresses, numbers, customers, awards, certifications, discounts, legal terms, SLAs, response times or emails.
- When a page describes something not yet published, keep saying so honestly and add useful general guidance around it.
- Only the verified product facts in the brief may be stated as Data Safeguard facts. Anything else is written as general good practice.

## Done
Run `npx tsc --noEmit --strict --skipLibCheck --ignoreConfig content/company/extra/<file>.ts` and fix any errors. Reply in 2 lines only: the page count and any concerns.
