# Content Gap Report

**Updated:** 2026-11-27

## 1. Scope decision (client direction)
The original brief described a privacy, redaction and fraud suite (ID-PRIVACY, ID-REDACT, ID-MASK, ID-FRAUD, ID-AML, ID-DSL), using datasafeguard.ai as its public reference. During the audit we found that the supplied app (app.datasafeguard.ullaa.com) is a **multi-tenant backup and disaster-recovery platform** (see application-interface-audit.md). The client then directed: *"build 300 pages first using https://datasafeguard.ullaa.com/"*.

As a result, **this site covers only the backup product.** The datasafeguard.ai privacy and fraud suite is **not** on this site. Its audit is kept in reference-website-audit.md in case it is added later.

## 2. How 300 pages were reached without inventing product facts
The verified source is about 400 words on one page. It cannot support 300 product pages on its own, so the site has two layers:

| Layer | Pages | Basis |
|---|---:|---|
| Verified product pages (core, features, integrations, app modules, plans, comparisons, legal status) | 70 | Only facts from datasafeguard.ullaa.com and the app's navigation labels |
| Educational pages (glossary 75, learn 80, guides 35, cron 20, use cases 10, industries 10, FAQ 10) | 230 | General, accurate backup and recovery knowledge. Product mentions are limited to the verified fact list (content/WRITER-BRIEF.md) |

Where a reader would want a product answer that is not verified, the page says **"Contact sales to confirm"** rather than guessing.

## 3. Information the client must supply
| # | Gap | Where it shows | Current handling |
|---|---|---|---|
| 1 | Privacy policy text | /privacy | Status page that says the text is pending |
| 2 | Terms of service text | /terms | Status page that says the text is pending |
| 3 | Sales contact destination (webhook, CRM or email) | /contact | Form validates input, then returns an honest "not configured" error until `CONTACT_WEBHOOK_URL` is set |
| 4 | Company info: about, address, team, social links | none | No About page was built |
| 5 | Logo / brand files | header | A code-drawn shield mark in the brand colours. **Replace with the official logo** |
| 6 | Real product screenshots | dashboard previews | An illustration clearly labelled "not live data". Swap in authorised screenshots |
| 7 | Demo video ("▷ Watch demo" on source) | none | Not linked because no video URL exists |
| 8 | Proof of "12M+ backups run", "99.99% backup success", "SOC 2 ready" | none | **Excluded.** Unverified claims |
| 9 | Restore mechanics, point-in-time recovery, regions/data residency, encryption in transit, key management, API/CLI | learn, glossary, FAQ | Explained as general concepts with "contact sales to confirm" |
| 10 | Cron dialect and timezone handling | /cron/* | General cron explained. The app shows an "IST" label; this is not confirmed as configurable |
| 11 | Per-plan feature differences beyond limits | /pricing/* | The pages note that only the published limits differ |
| 12 | Google Drive as a source (only seen as a storage target) | /integrations/google-drive | Presented as a storage destination only |
| 13 | Customer testimonials and case studies | none | None published |
| 14 | Production domain | `NEXT_PUBLIC_SITE_URL` | Defaults to https://datasafeguard.ullaa.com |

## 4. Content depth (updated 2026-11-28)
- Every content page received an expansion pass (`content/extra/*`, merged at build time). Measured visible words per page: product pages 735–1,000+, learn articles avg ~1,000, guides avg ~970, glossary avg ~730 (min 650), cron avg ~790.
- Under 600 words: /privacy and /terms (legal text pending from client, deliberately not invented), plus three hub index pages (507–549 words) that are mainly card lists linking to their children.
- Educational content still benefits from a subject-matter review by a Data Safeguard engineer.
