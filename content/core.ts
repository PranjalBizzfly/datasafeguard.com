// Verified core content. Every product statement here traces to
// datasafeguard.ullaa.com (marketing bundle) or app.datasafeguard.ullaa.com
// (app bundle labels). See docs/source-content-inventory.md.

export const APP_URL = "https://app.datasafeguard.ullaa.com";
export const SIGNUP_URL = `${APP_URL}/register`;
export const LOGIN_URL = `${APP_URL}/login`;

export type Feature = {
  slug: string;
  name: string;
  icon: string;
  verified: string; // verbatim marketing copy
  seoTitle: string;
  description: string;
  h1: string;
  points: { title: string; body: string }[];
  appAreas: string[]; // module slugs
  learn: string[]; // hrefs
};

export const features: Feature[] = [
  {
    slug: "scheduled-hands-free-backups",
    name: "Scheduled, Hands-Free Backups",
    icon: "CalendarClock",
    verified:
      "Set cron & retention policies per project. Every job runs and verifies automatically across databases, repositories and cloud snapshots.",
    seoTitle: "Scheduled Database & Repository Backups",
    description:
      "Set cron schedules and retention per project. Data Safeguard runs and verifies every backup job automatically across databases, repositories and cloud.",
    h1: "Scheduled, Hands-Free Backups",
    points: [
      { title: "Cron per project", body: "Each project carries its own cron schedule, so a production database and a staging repository can run on different cadences." },
      { title: "Runs and verifies automatically", body: "Once a policy is set, jobs run on schedule and are verified automatically. No one has to remember to start them." },
      { title: "One policy model for every source", body: "The same scheduling model covers databases, repositories and cloud snapshots, so your team learns one workflow." },
    ],
    appAreas: ["projects", "backups", "backup-history"],
    learn: ["/learn/cron-for-backups", "/learn/how-often-to-back-up-a-database", "/cron/cron-syntax-reference-for-backups"],
  },
  {
    slug: "retention-control",
    name: "Retention Control",
    icon: "Timer",
    verified: "Define how long snapshots live; old ones prune automatically to keep storage lean.",
    seoTitle: "Backup Retention Policies & Automatic Pruning",
    description:
      "Define how long backup snapshots live. Data Safeguard prunes expired snapshots automatically so storage stays lean and within your plan quota.",
    h1: "Retention control that keeps storage lean",
    points: [
      { title: "You decide the lifetime", body: "Set how long snapshots are kept for each project's policy." },
      { title: "Automatic pruning", body: "Snapshots older than the retention window are pruned automatically, so storage does not grow without limit." },
      { title: "Works with quota warnings", body: "Retention pairs with storage-quota warning emails, so you see pressure on your plan's storage before it becomes a problem." },
    ],
    appAreas: ["projects", "plan-and-usage", "backup-history"],
    learn: ["/learn/choosing-retention-periods", "/learn/grandfather-father-son-retention-explained", "/learn/pruning-old-backups-safely"],
  },
  {
    slug: "tenant-isolation",
    name: "Tenant Isolation",
    icon: "Boxes",
    verified: "A dedicated, fully isolated database per organization, with zero data leakage.",
    seoTitle: "Tenant Isolation: A Dedicated Database per Org",
    description:
      "Every organization in Data Safeguard gets its own dedicated, isolated database. Learn how per-tenant isolation is designed to keep each org's data walled off.",
    h1: "Every organization, walled off in its own database",
    points: [
      { title: "Dedicated database per organization", body: "Each organization's records live in its own isolated database rather than in rows shared with other tenants." },
      { title: "Designed against cross-tenant leakage", body: "Isolating at the database level is intended to prevent one organization's data from reaching another." },
      { title: "Organizations as the unit of work", body: "Teams create an organization at sign-up, invite members into it, and manage projects inside it." },
    ],
    appAreas: ["organizations", "members", "access-control"],
    learn: ["/learn/multi-tenant-isolation-models", "/glossary/tenant-isolation", "/glossary/multi-tenancy"],
  },
  {
    slug: "encrypted-vaults",
    name: "Encrypted Vaults",
    icon: "LockKeyhole",
    verified: "AES-256-GCM at rest. Credentials are write-only and never exposed.",
    seoTitle: "AES-256-GCM Encrypted Backup Vaults",
    description:
      "Backups are encrypted at rest with AES-256-GCM. Source credentials are write-only: encrypted on entry and never shown back to anyone.",
    h1: "Encrypted vaults with write-only credentials",
    points: [
      { title: "AES-256-GCM at rest", body: "Backups are encrypted at rest with AES-256 in Galois/Counter Mode, an authenticated encryption mode." },
      { title: "Write-only credentials", body: "Database, repository and cloud credentials are encrypted as you enter them. They can be replaced but are never displayed again." },
      { title: "Security at every layer", body: "Encryption works alongside tenant isolation and the audit log as part of the platform's layered approach." },
    ],
    appAreas: ["databases", "repositories", "settings"],
    learn: ["/learn/encryption-at-rest-explained", "/learn/why-credentials-should-be-write-only", "/glossary/aes-256-gcm"],
  },
  {
    slug: "roles-rbac-and-audit",
    name: "Roles, RBAC & Audit",
    icon: "UserCog",
    verified: "Granular per-role permissions, member invites and a complete activity log.",
    seoTitle: "Role-Based Access Control & Audit Log",
    description:
      "Granular per-role permissions, email member invites and a complete activity log, so you always know who can do what and who did what.",
    h1: "Roles, RBAC and a complete audit trail",
    points: [
      { title: "Granular per-role permissions", body: "Grant access by role, so each member sees and does only what their role allows." },
      { title: "Member invites", body: "Invite teammates into your organization by email invitation link." },
      { title: "Complete activity log", body: "The audit log records what happened in your organization, giving reviewers a single history to inspect." },
    ],
    appAreas: ["members", "access-control", "audit-log"],
    learn: ["/learn/rbac-for-backup-platforms", "/learn/audit-logs-why-they-matter", "/learn/offboarding-members-securely"],
  },
  {
    slug: "alerts-and-reports",
    name: "Alerts & Reports",
    icon: "BellRing",
    verified: "Email on failures, storage-quota warnings and a weekly digest.",
    seoTitle: "Backup Failure Alerts, Quota Warnings & Digests",
    description:
      "Get an email when a backup fails, a warning before you hit your storage quota, and a weekly digest of backup health, plus on-demand and scheduled reports.",
    h1: "Alerts and reports that keep you informed",
    points: [
      { title: "Email on failures", body: "When a job fails, the people who need to know get an email." },
      { title: "Storage-quota warnings", body: "You are warned as storage approaches your plan's quota." },
      { title: "Weekly digest and reports", body: "A weekly digest summarises backup health. The app also provides Reports and Scheduled Reports." },
    ],
    appAreas: ["reports", "scheduled-reports", "email-notifications"],
    learn: ["/learn/alerting-on-backup-failures", "/learn/weekly-backup-reports", "/learn/reducing-backup-alert-fatigue"],
  },
];

export type Integration = {
  slug: string;
  name: string;
  kind: "Database" | "Repository" | "Cloud" | "Storage";
  verifiedRole: string;
  seoTitle: string;
  description: string;
  intro: string;
  why: string[];
};

export const integrations: Integration[] = [
  { slug: "mysql", name: "MySQL", kind: "Database", verifiedRole: "Listed as a supported backup source on datasafeguard.ullaa.com.", seoTitle: "MySQL Backups: Scheduled & Encrypted", description: "Schedule encrypted MySQL backups with per-project cron and retention, write-only credentials, failure alerts and a full audit log in Data Safeguard.", intro: "Add a MySQL connection, set a schedule and retention, and Data Safeguard runs and verifies the job automatically.", why: ["MySQL often holds the system of record for web applications, so losing it means losing orders, accounts and content.", "Hand-rolled dump scripts on a server are easy to forget about until a restore is needed."] },
  { slug: "postgresql", name: "PostgreSQL", kind: "Database", verifiedRole: "Listed as a supported backup source on datasafeguard.ullaa.com.", seoTitle: "PostgreSQL Backups: Scheduled & Encrypted", description: "Automate PostgreSQL backups with cron schedules, retention pruning, AES-256-GCM encryption at rest and email alerts on failure, all in one dashboard.", intro: "Connect PostgreSQL once. Data Safeguard handles the schedule, encryption, retention and alerting from then on.", why: ["PostgreSQL databases tend to grow quietly, and a backup approach that worked at 1 GB may not hold up at 100 GB.", "A central record of every backup taken makes recovery decisions faster."] },
  { slug: "mongodb", name: "MongoDB", kind: "Database", verifiedRole: "Listed as a supported backup source on datasafeguard.ullaa.com.", seoTitle: "MongoDB Backups: Scheduled & Encrypted", description: "Protect MongoDB data with scheduled, encrypted backups, per-project retention policies, tenant-isolated storage of records and alerts when a job fails.", intro: "Bring your MongoDB deployments into the same backup workflow as your SQL databases and repositories.", why: ["Document databases change shape quickly, and an accidental bulk update can be hard to undo without a copy.", "Teams running several clusters benefit from one place to see every job."] },
  { slug: "github", name: "GitHub", kind: "Repository", verifiedRole: "Listed as a supported backup source on datasafeguard.ullaa.com; the app has a Repositories area.", seoTitle: "GitHub Repository Backups", description: "Back up GitHub repositories on a schedule alongside your databases. Encrypted at rest, retained by policy, and visible in one Data Safeguard dashboard.", intro: "Your code is an asset too. Schedule GitHub repository backups next to your database jobs.", why: ["A hosted Git provider is not a backup on its own. Deleted repositories, force-pushes and account problems still happen.", "Keeping code and data backups in one place simplifies recovery planning."] },
  { slug: "digitalocean", name: "DigitalOcean", kind: "Cloud", verifiedRole: "Listed as a supported source on datasafeguard.ullaa.com and as a storage provider in the app.", seoTitle: "DigitalOcean Backups with Data Safeguard", description: "Use Data Safeguard with DigitalOcean: schedule encrypted backups, apply retention policies and monitor every job from a single dashboard.", intro: "DigitalOcean appears both as a source you can back up and as a storage provider in the Data Safeguard app.", why: ["Provider-level snapshots are useful, but an independent, policy-driven copy gives you more control.", "Centralised alerts mean a silent failure does not go unnoticed."] },
  { slug: "amazon-s3", name: "Amazon S3", kind: "Storage", verifiedRole: "Listed as a supported source on datasafeguard.ullaa.com; 'AWS S3 Storage' appears as a storage setting in the app.", seoTitle: "Amazon S3 Backups & S3 Storage", description: "Data Safeguard works with Amazon S3, listed as a backup source and available as an AWS S3 storage setting in the app, with encryption and retention.", intro: "Amazon S3 is both a source on the marketing site and a storage option in the app's settings.", why: ["Object storage is cheap and durable, but bucket contents can still be deleted or overwritten by mistake.", "Retention policies stop storage costs from growing without limit."] },
  { slug: "google-drive", name: "Google Drive", kind: "Storage", verifiedRole: "Appears as 'Google Drive Storage' in the app's storage settings. It is not listed as a backup source on the marketing site.", seoTitle: "Google Drive as Backup Storage", description: "The Data Safeguard app includes a Google Drive storage setting. Learn what it is for and what to weigh when using Drive as a backup destination.", intro: "Google Drive appears in the app as a storage destination for backups.", why: ["Many small teams already pay for Drive storage and want to use it.", "Storage quotas and sharing permissions on Drive need careful planning."] },
];

export type Module = {
  slug: string;
  name: string;
  group: "Workspace" | "Protection" | "Insight" | "Team" | "Platform";
  appSubtitle?: string; // verbatim subtitle from the app bundle, where one exists
  summary: string;
  description: string;
  related: string[];
};

export const modules: Module[] = [
  { slug: "dashboard", name: "Dashboard", group: "Workspace", appSubtitle: "A quick tour of your organization’s backup health.", summary: "The landing view of the app: live status across every source, recent jobs, storage and trends in one console.", description: "The Data Safeguard dashboard shows live backup status across every source, recent jobs, storage use and trends in a single real-time console.", related: ["/features/scheduled-hands-free-backups", "/product/backup-history", "/product/reports"] },
  { slug: "projects", name: "Projects", group: "Workspace", summary: "Projects group sources and carry their own cron and retention policies.", description: "Projects in Data Safeguard group your sources and carry per-project cron schedules and retention policies, so each workload gets its own rules.", related: ["/features/scheduled-hands-free-backups", "/features/retention-control", "/product/databases"] },
  { slug: "repositories", name: "Repositories", group: "Workspace", summary: "Connect code repositories, such as GitHub, as backup sources.", description: "The Repositories area of Data Safeguard is where you connect code repositories such as GitHub and include them in scheduled, encrypted backups.", related: ["/integrations/github", "/learn/why-back-up-git-repositories", "/product/projects"] },
  { slug: "databases", name: "Databases", group: "Workspace", appSubtitle: "Database connections you can back up.", summary: "Manage MySQL, PostgreSQL and MongoDB connections with write-only, encrypted credentials.", description: "Manage the database connections Data Safeguard backs up, including MySQL, PostgreSQL and MongoDB, with credentials encrypted on entry and kept write-only.", related: ["/integrations/mysql", "/integrations/postgresql", "/integrations/mongodb"] },
  { slug: "backups", name: "Backups", group: "Protection", summary: "Run and review backup jobs across every connected source.", description: "The Backups area is where jobs across databases, repositories and cloud sources are run and monitored, with automatic verification on every run.", related: ["/product/backup-history", "/features/scheduled-hands-free-backups", "/product/restore-guide"] },
  { slug: "backup-history", name: "Backup History", group: "Protection", appSubtitle: "Every backup taken across this organization.", summary: "A complete record of every backup taken across the organization.", description: "Backup History lists every backup taken across your organization, so you can find the right snapshot quickly when you need to recover.", related: ["/product/backups", "/product/downloads", "/learn/testing-your-restores"] },
  { slug: "restore-guide", name: "Restore Guide", group: "Protection", summary: "In-app guidance for restoring from your backups.", description: "The Restore Guide in Data Safeguard walks your team through bringing data back from a backup, so recovery doesn't depend on one person's memory.", related: ["/learn/writing-a-restore-runbook", "/learn/testing-your-restores", "/product/downloads"] },
  { slug: "downloads", name: "Downloads", group: "Protection", summary: "Retrieve backup artifacts when you need them.", description: "The Downloads area lets authorised members retrieve backup artifacts from Data Safeguard when they need to restore or inspect data.", related: ["/product/restore-guide", "/product/backup-history", "/product/access-control"] },
  { slug: "reports", name: "Reports", group: "Insight", summary: "Reports on backup activity and health.", description: "Reports in Data Safeguard summarise backup activity and health across your organization, for engineering reviews and stakeholder updates.", related: ["/features/alerts-and-reports", "/product/scheduled-reports", "/learn/weekly-backup-reports"] },
  { slug: "scheduled-reports", name: "Scheduled Reports", group: "Insight", summary: "Reports delivered on a schedule.", description: "Scheduled Reports deliver Data Safeguard backup reports automatically on a cadence you choose, alongside the weekly digest email.", related: ["/product/reports", "/features/alerts-and-reports", "/product/email-notifications"] },
  { slug: "audit-log", name: "Audit Log", group: "Insight", appSubtitle: "Everything that happened in this organization.", summary: "A complete activity log of everything that happened in the organization.", description: "The Data Safeguard Audit Log records everything that happened in your organization: a complete activity history for reviews and investigations.", related: ["/features/roles-rbac-and-audit", "/learn/audit-logs-why-they-matter", "/product/access-control"] },
  { slug: "email-notifications", name: "Email Notifications", group: "Insight", summary: "Failure alerts, storage-quota warnings and the weekly digest, with per-user email preferences.", description: "Data Safeguard emails you on backup failures, warns you before storage quotas run out and sends a weekly digest. Members manage their own email preferences.", related: ["/features/alerts-and-reports", "/learn/backup-notification-best-practices", "/learn/reducing-backup-alert-fatigue"] },
  { slug: "members", name: "Members", group: "Team", appSubtitle: "People in your organization and their access.", summary: "Invite teammates and see who has access.", description: "Members shows the people in your Data Safeguard organization and their access. Invite teammates by email and manage their roles in one place.", related: ["/product/access-control", "/features/roles-rbac-and-audit", "/learn/onboarding-a-team-to-backups"] },
  { slug: "access-control", name: "Access Control", group: "Team", summary: "Granular per-role permissions.", description: "Access Control in Data Safeguard applies granular per-role permissions, so each member can see and do only what their role allows.", related: ["/product/members", "/learn/rbac-for-backup-platforms", "/glossary/least-privilege"] },
  { slug: "single-sign-on", name: "Single Sign-On", group: "Team", summary: "Google OAuth sign-in in the app; SSO / SAML is listed on the Enterprise plan.", description: "The Data Safeguard app supports Google OAuth single sign-on, and the Enterprise plan lists SSO / SAML. Here is what each means for your team.", related: ["/pricing/enterprise-plan", "/glossary/single-sign-on-sso", "/learn/sso-for-internal-tools"] },
  { slug: "plan-and-usage", name: "Plan & Usage", group: "Team", summary: "See your plan, its limits and current usage.", description: "Plan & Usage shows your Data Safeguard plan, its database, storage and member limits, and how much of each you are using right now.", related: ["/pricing", "/learn/choosing-a-backup-plan-size", "/learn/storage-quotas-and-cost-control"] },
  { slug: "organizations", name: "Organizations", group: "Platform", summary: "Create your organization at sign-up; each one gets its own isolated database.", description: "In Data Safeguard everything lives inside an organization. You create one at sign-up, and each organization gets its own isolated database.", related: ["/features/tenant-isolation", "/product/members", "/glossary/organization"] },
  { slug: "settings", name: "Settings", group: "Platform", appSubtitle: "Backup, retention, notifications and security settings.", summary: "Organization-wide backup, retention, notification and security settings, including storage providers.", description: "Settings is where you configure backup, retention, notification and security options for your organization, including storage providers.", related: ["/features/encrypted-vaults", "/integrations/amazon-s3", "/integrations/google-drive"] },
];

export type Plan = {
  slug: string;
  name: string;
  price: string;
  unit: string;
  feats: string[];
  popular?: boolean;
  databases: string;
  storage: string;
  members: string;
  fit: string;
  description: string;
};

export const plans: Plan[] = [
  { slug: "free", name: "Free", price: "$0", unit: "/mo", feats: ["3 databases", "10 GB storage", "3 members"], databases: "3", storage: "10 GB", members: "3", fit: "Trying Data Safeguard, side projects and very small teams protecting a handful of databases.", description: "The Data Safeguard Free plan: $0/month for 3 databases, 10 GB of backup storage and 3 members. No credit card required." },
  { slug: "pro", name: "Pro", price: "$49", unit: "/mo", feats: ["15 databases", "250 GB storage", "15 members"], popular: true, databases: "15", storage: "250 GB", members: "15", fit: "Growing teams that run several production and staging databases.", description: "The Data Safeguard Pro plan: $49/month for 15 databases, 250 GB of encrypted backup storage and 15 team members. The most popular plan." },
  { slug: "business", name: "Business", price: "$199", unit: "/mo", feats: ["30 databases", "500 GB storage", "50 members"], databases: "30", storage: "500 GB", members: "50", fit: "Larger engineering organisations with many sources and many people who need access.", description: "The Data Safeguard Business plan: $199/month for 30 databases, 500 GB of backup storage and up to 50 members, for larger teams." },
  { slug: "enterprise", name: "Enterprise", price: "Custom", unit: "", feats: ["Unlimited", "SSO / SAML", "SLA & onboarding"], databases: "Unlimited", storage: "Unlimited", members: "Unlimited", fit: "Organisations that need unlimited scale, SSO / SAML, a contractual SLA and guided onboarding.", description: "Data Safeguard Enterprise: custom pricing with unlimited usage, SSO / SAML, an SLA and onboarding. Contact sales for a quote." },
];

/** Page name of a plan is "<Name> Plan", so its URL slug is "<slug>-plan". */
export const planSlug = (p: { slug: string }) => `${p.slug}-plan`;

export const comparisons = [
  ["free", "pro"],
  ["pro", "business"],
  ["business", "enterprise"],
  ["free", "business"],
  ["pro", "enterprise"],
  ["free", "enterprise"],
] as const;

export const steps = [
  { title: "Connect sources", body: "Add databases, repos or cloud. Credentials are encrypted on entry." },
  { title: "Schedule policies", body: "Pick cadence & retention; jobs run and verify automatically." },
  { title: "Monitor & relax", body: "Track every job, get alerted on failures and review the full audit log." },
];
