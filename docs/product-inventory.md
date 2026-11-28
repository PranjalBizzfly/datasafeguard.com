# Product Inventory — Data Safeguard (backup platform)

Every item here is verified against datasafeguard.ullaa.com (marketing, "M") or app.datasafeguard.ullaa.com (app bundle labels, "A").

| Capability | Verified statement | Src | Site page |
|---|---|---|---|
| Scheduled backups | Cron & retention per project; jobs run and verify automatically | M | /features/scheduled-backups |
| Retention control | Snapshots prune automatically | M | /features/retention-control |
| Tenant isolation | Dedicated isolated database per organization | M | /features/tenant-isolation |
| Encrypted vaults | AES-256-GCM at rest; write-only credentials | M | /features/encrypted-vaults |
| Roles, RBAC & audit | Per-role permissions, invites, activity log | M | /features/roles-rbac-audit |
| Alerts & reports | Failure email, quota warnings, weekly digest; Reports, Scheduled Reports | M+A | /features/alerts-reports |
| Sources | MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3 | M | /integrations/* |
| Storage targets | AWS S3, DigitalOcean, Google Drive | A | /integrations/* |
| App areas | Dashboard, Projects, Repositories, Databases, Backups, Backup History, Restore Guide, Downloads, Reports, Scheduled Reports, Audit Log, Email prefs, Members, Access Control, SSO (Google OAuth), Plan & Usage, Organizations, Settings | A | /product/* |
| Plans | Free $0 · Pro $49 · Business $199 · Enterprise custom (limits in source-content-inventory.md) | M | /pricing/* |

**Seen in the app but not marketed** (deliberately not given their own pages): Super Admin console, tenant impersonation, Visitor/System logs, Flush All Data, email templates, and "Our Other Products / SoftwareWatch". These are internal operator tools and should not be exposed.
