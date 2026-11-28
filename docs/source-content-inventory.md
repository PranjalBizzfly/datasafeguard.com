# Source Content Inventory — datasafeguard.ullaa.com (client-designated primary source)

**Captured:** 2026-11-26 from the public JS bundle `/assets/index-Cm1MPzWt.js`. The site is a single-page React app. It has **one page**, with in-page anchors `#features`, `#how`, `#pricing` and `#security`. It has no robots.txt and no sitemap (both URLs return the SPA shell).

## Positioning
- Title: "Data Safeguard — Back up everything. Secure it all."
- Meta: "Automated, encrypted, multi-tenant backups for your databases, repositories and cloud."
- Hero: "Back up everything. Sleep through anything." with CTAs "Start free →" and "▷ Watch demo". Note: "No credit card · Free plan included".

## Features (verbatim)
| Feature | Copy |
|---|---|
| Scheduled, hands-free backups | Set cron & retention policies per project. Every job runs and verifies automatically — across databases, repositories and cloud snapshots. |
| Retention control | Define how long snapshots live; old ones prune automatically to keep storage lean. |
| Tenant isolation | A dedicated, fully isolated database per organization — zero data leakage. |
| Encrypted vaults | AES-256-GCM at rest. Credentials are write-only and never exposed. |
| Roles, RBAC & audit | Granular per-role permissions, member invites and a complete activity log. |
| Alerts & reports | Email on failures, storage-quota warnings and a weekly digest. |

## Sources supported
MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3. The app also lists Google Drive as a storage target.

## How it works
1. Connect sources: add databases, repos or cloud; credentials are encrypted on entry.
2. Schedule policies: pick cadence and retention; jobs run and verify automatically.
3. Monitor & relax: track every job, get alerted on failures and review the full audit log.

## Pricing
| Plan | Price | Includes |
|---|---|---|
| Free | $0/mo | 3 databases, 10 GB storage, 3 members |
| Pro (most popular) | $49/mo | 15 databases, 250 GB, 15 members |
| Business | $199/mo | 30 databases, 500 GB, 50 members |
| Enterprise | Custom | Unlimited, SSO / SAML, SLA & onboarding |

## Security section
"Encrypted, isolated & audited. Your data is protected at every layer — credentials are write-only, backups are encrypted, and every organization is walled off in its own database."

## Claims that need client verification (do not publish as-is)
"12M+ backups run", "99.99% backup success", "SOC 2 ready", and the mock dashboard figures (1,284 backups, 4.7 GB, 99.9%).

## Brand tokens (from CSS)
bg `#0A0E16`, surface `#121A28`, text `#E8EDF5`, muted `#9AA6B8`, faint `#6B7689`, hairline `rgba(255,255,255,.08)`, radius 16px. Accents: sky `#7DD3FC`, teal `#5EEAD4`, indigo `#A5B4FC`, green `#34D399`, brand blue `#1577C8`. Font: Inter 400/500/600. Icons: Tabler.

## App capabilities (from app.datasafeguard.ullaa.com, see application-interface-audit.md)
Projects, Repositories, Databases, Backups/History, Restore Guide, Downloads, Reports and Scheduled Reports, Audit/Security logs, Members/Access Control, Plan & Usage, email notifications, Google OAuth SSO, Super Admin multi-tenant console, command palette, theming.

## Size of the verified source
About 400 words of marketing copy plus the app's navigation labels.
