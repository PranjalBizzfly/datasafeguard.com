# Application Interface Audit — app.datasafeguard.ullaa.com

**Audited:** 2026-11-26 · **Method:** unauthenticated fetch of the public HTML shell and its public JS bundle (`/assets/index-Dii7VEjK.js`, ~292 KB). No login was attempted and no authentication was bypassed.

## Headline finding (blocks planning)

The application is **not** the data-privacy / redaction / fraud product family described on datasafeguard.ai.
Its own HTML meta description reads:

> "Multi-tenant backup & disaster recovery platform"

Nothing in the bundle covers consent, DSAR, PIA, redaction, masking, fraud or AML. The only matches for those words are React internals (`MaskedChildContext`) and one generic `REDACTED` string.

## Routes (from the router config in the bundle)

| Route | Purpose (inferred from labels) |
|---|---|
| `/` | Entry / redirect |
| `/login`, `/register`, `/forgot`, `/reset/:token` | Auth |
| `/invite/:token` | Org invitation acceptance |
| `/app` (`/app/overview`, `/app/backups`, `/app/projects`, …) | Tenant workspace |
| `/admin` (`/admin/sso`, …) | Super Admin "Platform control plane" |

## Navigation labels found in the bundle

- **Tenant workspace:** Dashboard, Overview, Projects, Repositories, Databases, Backups, Backup History, Restore Guide, Downloads, Reports, Scheduled Reports, Logs, Audit Log, Security & Audit, Members, Team & Access, Access Control, Plan & Usage, Settings, My Account, Email Preferences, Notifications.
- **Storage targets:** AWS S3, DigitalOcean, Google Drive.
- **Super Admin console:** Organizations, Organizations Explorer, Tenants, Users, Plans, Single Sign-On (Google OAuth), Email Settings, Email Templates, Email Log, System Logs, Visitor Logs, Flush All Data, "Impersonate a tenant (read-only)".
- **Other UI:** command palette ("Search or jump to…", Ctrl K), light/dark theme, accent colour, density and font-size settings, "Our Other Products" (mentions "SoftwareWatch"), IST timezone label.

Page subtitles include: "A quick tour of your organization's backup health.", "Database connections you can back up.", "Every backup taken across this organization.", "Backup, retention, notifications and security settings."

## Branding seen in the app

- Title "Data Safeguard"; theme colour `#0f1419` (dark); favicon is a blue (`#3b82f6`) rounded square with a 🛡️ emoji.
- This differs from the datasafeguard.ai Webflow brand (its logo is an SVG on the Webflow CDN).

## Not inspected

Every authenticated screen (dashboard content, tables, forms, empty and error states, real permissions behaviour). Credentials were not provided.

## Implication

The brief calls this app the **primary** reference for a privacy, compliance and fraud marketing site. The two do not match. Either:
1. The app is a separate Data Safeguard product (backup/DR) that should get its own section of the site, or
2. The wrong URL was supplied, or
3. The app should be ignored for product content and used only for UI or visual cues.

The client needs to confirm which (see `content-gap-report.md`).
