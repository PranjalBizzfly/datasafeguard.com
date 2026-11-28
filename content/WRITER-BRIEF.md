# Content writer brief (internal)

You write content files for the Data Safeguard marketing site, built with Next.js and TypeScript. The site's only verified product source is https://datasafeguard.ullaa.com/. Its verified facts are in `docs/source-content-inventory.md` and `docs/application-interface-audit.md`. Read both first.

## Hard rules
1. **No invented product facts.** Data Safeguard is a multi-tenant backup platform. When you describe what it does, use ONLY these verified facts:
   - Scheduled backups with cron and retention policies set per project. Jobs run and verify automatically.
   - Sources: MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3. Google Drive and DigitalOcean appear as storage targets in the app.
   - A dedicated, isolated database per organization.
   - AES-256-GCM encryption at rest. Credentials are write-only.
   - Per-role permissions (RBAC), member invites, a complete activity/audit log.
   - Email alerts on failures, storage-quota warnings, a weekly digest. Reports and scheduled reports.
   - App areas: Projects, Repositories, Databases, Backups, Backup History, Restore Guide, Downloads, Audit Log, Members, Access Control, Plan & Usage, Google OAuth SSO.
   - Plans: Free $0 (3 databases / 10 GB / 3 members), Pro $49/mo (15 / 250 GB / 15), Business $199/mo (30 / 500 GB / 50), Enterprise custom (unlimited, SSO/SAML, SLA & onboarding).
   Never claim other features. That includes point-in-time recovery, specific tools such as pg_dump being used internally, regions, uptime, compliance certifications, customers, statistics, API endpoints, CLI commands, and integrations not listed above. Do not use "12M+", "99.99%" or "SOC 2 ready".
2. **Educational content must be accurate general knowledge.** You may explain standard industry practice, such as what pg_dump does, the 3-2-1 rule or RPO/RTO. Write it as general practice, never as "Data Safeguard does X" unless X is on the list above. Do not cite numbers or statistics you cannot verify.
3. No testimonials, no customer names, no "studies show".
4. Every page must be genuinely distinct: its own angle, title, description and sections. Do not produce near-duplicate boilerplate.
5. Plain, professional English. No hype words ("revolutionary", "cutting-edge"). Avoid em-dash overuse.

## Format
Export a typed array from a `.ts` file:
```ts
import type { Article } from "./types"; // or Guide
export const NAME: Article[] = [ { ... }, ... ];
```
Schema: see `content/types.ts`. Per item:
- `seoTitle` ≤ 60 chars. Do not include the brand; the layout appends it.
- `description` 120–160 chars.
- `h1`.
- `intro` (1–2 sentences).
- 3–5 `sections`, each with 1–3 paragraphs and optional bullets.
- 2–4 `faqs`.
- 3–5 `related` internal hrefs. Use only routes from the route list below.

Use double-quoted strings, escape properly, and make sure the file is valid TypeScript. When you finish, run `npx tsc --noEmit --strict --skipLibCheck content/<yourfile>.ts` from the project root (TypeScript may still be installing; if it is not available, check carefully by eye). Fix any errors.

## Valid internal routes for `related`
/, /features, /how-it-works, /pricing, /security, /integrations, /product, /glossary, /learn, /guides, /cron, /use-cases, /industries, /faq, /compare, /contact, /get-started
/features/{scheduled-backups, retention-control, tenant-isolation, encrypted-vaults, roles-rbac-audit, alerts-reports}
/integrations/{mysql, postgresql, mongodb, github, digitalocean, amazon-s3, google-drive}
/pricing/{free, pro, business, enterprise}
Plus any slug in the glossary, learn, guides, cron, use-cases, industries or faq lists given in your assignment, or in the other writers' lists below.

### Slug lists (all writers)
**glossary** (/glossary/<slug>): backup, full-backup, incremental-backup, differential-backup, snapshot, retention-policy, rpo, rto, cron-expression, backup-window, backup-verification, restore, disaster-recovery, business-continuity, encryption-at-rest, encryption-in-transit, aes-256-gcm, key-management, write-only-credentials, multi-tenancy, tenant-isolation, rbac, least-privilege, audit-log, activity-log, sso, saml, oauth, storage-quota, object-storage, s3-bucket, data-durability, data-integrity, checksum, logical-backup, physical-backup, hot-backup, cold-backup, consistent-backup, point-in-time-recovery, write-ahead-log, binary-log, oplog, replica-set, database-dump, git-mirror, repository-backup, offsite-backup, air-gapped-backup, immutable-backup, ransomware, data-loss, data-corruption, backup-rotation, gfs-rotation, pruning, compression, deduplication, backup-catalog, backup-job, backup-schedule, restore-testing, mean-time-to-recovery, sla, data-sovereignty, droplet, managed-database, connection-string, service-account, api-token, weekly-digest, alerting, organization, project-workspace, member-invite
**learn** (/learn/<slug>): Writer B gets learn 1–40, Writer C gets learn 41–80. See the assignments.
**guides** (/guides/<source>/<topic>): sources = mysql, postgresql, mongodb, github, digitalocean, amazon-s3, google-drive; topics = backup-strategy, scheduling-and-retention, restore-checklist, credential-security, monitoring-and-alerts
**cron** (/cron/<slug>): every-15-minutes, every-30-minutes, hourly, every-2-hours, every-4-hours, every-6-hours, every-12-hours, daily-at-midnight, daily-at-2am, twice-daily, weekdays-only, weekends-only, weekly-sunday, weekly-monday, monthly-first-day, monthly-last-day-workaround, quarterly, business-hours-hourly, off-peak-nightly, cron-syntax-reference
**use-cases**: startups, saas-platforms, agencies, managed-service-providers, devops-teams, database-administrators, engineering-leaders, open-source-maintainers, compliance-and-audit-prep, side-projects
**industries**: software-and-saas, ecommerce, fintech, healthcare-it, education-technology, media-and-publishing, logistics, nonprofits, professional-services, public-sector-it
For industry pages, write ONLY about general backup risks in that industry and how the verified features apply. Make no regulatory compliance claims (do not say "HIPAA compliant" and so on). Instead say "consult your compliance team".
**faq** (/faq/<slug>): getting-started, pricing-and-plans, security-and-encryption, sources-and-integrations, scheduling-and-retention, restores, team-and-access, alerts-and-reports, organizations-and-tenancy, account-and-billing
For FAQ pages, put 6–10 `faqs` per item, answered from verified facts. When the answer is unknown, say "Contact sales to confirm" rather than inventing one.
