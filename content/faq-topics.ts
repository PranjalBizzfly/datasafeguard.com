import type { Article } from "./types";

export const faqTopics: Article[] = [
  {
    slug: "getting-started-faq",
    title: "Getting Started FAQ",
    seoTitle: "Getting Started with Data Safeguard: FAQ",
    description: "Answers to first questions about Data Safeguard: what it backs up, how setup works in three steps, and how to start on the Free plan with no credit card.",
    h1: "Getting started: frequently asked questions",
    intro: "New to Data Safeguard? These answers cover what the platform does and the first steps to protect your data.",
    sections: [
      {
        heading: "The three-step setup",
        body: [
          "Setup follows three steps. First, connect sources: add databases, repositories or cloud resources, and credentials are encrypted on entry. Second, schedule policies: pick a cadence and retention, and jobs run and verify automatically. Third, monitor: track every job, get alerted on failures and review the audit log."
        ]
      }
    ],
    faqs: [
      { q: "What is Data Safeguard?", a: "A multi-tenant backup and disaster recovery platform for databases, repositories and cloud resources, with automated, encrypted backups." },
      { q: "What can I back up?", a: "MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3. Google Drive and DigitalOcean also appear as storage targets in the app." },
      { q: "Do I need a credit card to start?", a: "No. The site states \"No credit card\" and \"Free plan included\"." },
      { q: "What does the Free plan include?", a: "3 databases, 10 GB of storage and 3 members, at $0 per month." },
      { q: "Is there a trial of paid plans?", a: "Only the Free plan is published. Contact sales to confirm any trial of Pro, Business or Enterprise." },
      { q: "How do I invite my team?", a: "Use member invites. Invited users accept through an invitation link and get permissions according to their role." },
      { q: "Can I sign in with Google?", a: "Google OAuth SSO appears in the app." },
      { q: "Is there a demo?", a: "The site offers a \"Watch demo\" option. For a live walkthrough, contact sales to confirm availability." }
    ],
    related: ["/get-started", "/how-it-works", "/pricing/free-plan", "/faq/pricing-and-plans-faq"]
  },
  {
    slug: "pricing-and-plans-faq",
    title: "Pricing and Plans FAQ",
    seoTitle: "Data Safeguard Pricing and Plan Limits FAQ",
    description: "Compare Free, Pro, Business and Enterprise: published prices, database limits, storage and member counts, plus what to ask sales before you choose.",
    h1: "Pricing and plans: frequently asked questions",
    intro: "Data Safeguard has four published plans. These answers explain their limits and where to get details that are not published.",
    sections: [
      {
        heading: "Published plans at a glance",
        body: ["Each plan is defined by databases, storage and members. Enterprise adds SSO/SAML, an SLA and onboarding."],
        bullets: [
          "Free: $0/mo, 3 databases, 10 GB, 3 members",
          "Pro: $49/mo, 15 databases, 250 GB, 15 members",
          "Business: $199/mo, 30 databases, 500 GB, 50 members",
          "Enterprise: custom pricing, unlimited, SSO/SAML, SLA & onboarding"
        ]
      }
    ],
    faqs: [
      { q: "Which plan is most popular?", a: "Pro is marked as the most popular plan on the site." },
      { q: "What are the limits on Pro?", a: "15 databases, 250 GB of storage and 15 members for $49 per month." },
      { q: "What does Business add over Pro?", a: "Higher limits: 30 databases, 500 GB and 50 members for $199 per month." },
      { q: "What is included in Enterprise?", a: "Unlimited capacity, SSO/SAML, and SLA and onboarding, on custom pricing." },
      { q: "Is annual billing available?", a: "Only monthly prices are published. Contact sales to confirm." },
      { q: "What happens if I exceed my storage?", a: "You receive storage-quota warnings by email. Contact sales to confirm what happens beyond the limit." },
      { q: "Can I change plans later?", a: "Plan & Usage is an area in the app. Contact sales to confirm upgrade and downgrade terms." },
      { q: "Do prices include tax?", a: "Not stated. Contact sales to confirm." }
    ],
    related: ["/pricing", "/pricing/pro-plan", "/pricing/business-plan", "/pricing/enterprise-plan", "/faq/account-and-billing-faq"]
  },
  {
    slug: "security-and-encryption-faq",
    title: "Security and Encryption FAQ",
    seoTitle: "Backup Security and Encryption FAQ",
    description: "How Data Safeguard protects backups: AES-256-GCM at rest, write-only credentials, isolated databases per organization, RBAC and a complete audit log.",
    h1: "Security and encryption: frequently asked questions",
    intro: "Backups contain your most sensitive data. Here is what Data Safeguard publishes about protecting them.",
    sections: [
      {
        heading: "Protection at every layer",
        body: ["In the site's words: credentials are write-only, backups are encrypted, and every organization is walled off in its own database. Access is governed by per-role permissions and recorded in an audit log."]
      }
    ],
    faqs: [
      { q: "How are backups encrypted?", a: "With AES-256-GCM at rest." },
      { q: "What does write-only credentials mean?", a: "Credentials are encrypted on entry and are never exposed again after you save them." },
      { q: "Is my data separated from other customers?", a: "Yes. Each organization has a dedicated, fully isolated database." },
      { q: "Who can access backups in my organization?", a: "Access is controlled with per-role permissions (RBAC), and actions are recorded in the activity log." },
      { q: "Is data encrypted in transit?", a: "Only encryption at rest is published. Contact sales to confirm." },
      { q: "Can I manage my own encryption keys?", a: "Not published. Contact sales to confirm." },
      { q: "Does Data Safeguard hold SOC 2 or other certifications?", a: "No certifications are published. Contact sales to confirm, and consult your compliance team." },
      { q: "Can support staff view my data?", a: "Not published. Contact sales to confirm access policies." }
    ],
    related: ["/security", "/features/encrypted-vaults", "/glossary/aes-256-gcm", "/glossary/write-only-credentials"]
  },
  {
    slug: "sources-and-integrations-faq",
    title: "Sources and Integrations FAQ",
    seoTitle: "Supported Backup Sources and Storage Targets FAQ",
    description: "Which databases, repositories and clouds Data Safeguard backs up, which storage targets appear in the app, and what to ask about anything not listed.",
    h1: "Sources and integrations: frequently asked questions",
    intro: "Data Safeguard publishes a specific list of sources. Anything outside it should be confirmed with sales.",
    sections: [
      {
        heading: "Published sources and targets",
        body: ["Sources are listed below. In the app, AWS S3, DigitalOcean and Google Drive appear as storage targets."],
        bullets: ["MySQL", "PostgreSQL", "MongoDB", "GitHub", "DigitalOcean", "Amazon S3"]
      }
    ],
    faqs: [
      { q: "Which databases are supported?", a: "MySQL, PostgreSQL and MongoDB." },
      { q: "Can I back up GitHub repositories?", a: "Yes. GitHub is a supported source, and the app has a Repositories area." },
      { q: "Is Google Drive a source?", a: "Google Drive appears in the app as a storage target. Contact sales to confirm whether it can also be a source." },
      { q: "Are GitLab or Bitbucket supported?", a: "They are not listed. Contact sales to confirm." },
      { q: "Is SQL Server, Redis or another database supported?", a: "Only MySQL, PostgreSQL and MongoDB are listed. Contact sales to confirm others." },
      { q: "Can I use my own S3 bucket as storage?", a: "AWS S3 is listed as a storage target. Contact sales to confirm bring-your-own-bucket details." },
      { q: "Is there an API or CLI?", a: "Neither is published. Contact sales to confirm." }
    ],
    related: ["/integrations", "/integrations/postgresql", "/integrations/github", "/integrations/google-drive"]
  },
  {
    slug: "scheduling-and-retention-faq",
    title: "Scheduling and Retention FAQ",
    seoTitle: "Backup Scheduling and Retention Policy FAQ",
    description: "How cron schedules and retention policies work per project in Data Safeguard, how old snapshots are pruned, and how to pick a cadence for your data.",
    h1: "Scheduling and retention: frequently asked questions",
    intro: "Schedules decide how often backups run; retention decides how long they are kept. Both are set per project.",
    sections: [
      {
        heading: "How policies work",
        body: ["You set cron and retention policies per project. Every job runs and verifies automatically, and snapshots older than your retention period are pruned automatically to keep storage lean."]
      },
      {
        heading: "Choosing a cadence",
        body: ["As general practice, match frequency to how much data you could afford to lose (your RPO), and retention to how long a problem might go unnoticed. Our cron pages list common expressions."]
      }
    ],
    faqs: [
      { q: "How do I schedule backups?", a: "With a cron schedule set per project." },
      { q: "Can different projects have different schedules?", a: "Yes. Cron and retention are set per project." },
      { q: "What happens to old backups?", a: "They prune automatically according to the retention policy." },
      { q: "Are backups verified?", a: "Yes. Every job runs and verifies automatically." },
      { q: "What is the most frequent schedule allowed?", a: "Not published. Contact sales to confirm." },
      { q: "What is the longest retention allowed?", a: "Not published. Contact sales to confirm." },
      { q: "Which timezone do schedules use?", a: "The app shows an IST timezone label. Contact sales to confirm how schedule timezones are set." }
    ],
    related: ["/cron", "/features/scheduled-hands-free-backups", "/features/retention-control", "/glossary/cron-expression"]
  },
  {
    slug: "restores-faq",
    title: "Restores FAQ",
    seoTitle: "Restoring Backups: Frequently Asked Questions",
    description: "How to get data back from Data Safeguard using the Restore Guide and Downloads, plus which restore details are unpublished and should be confirmed.",
    h1: "Restores: frequently asked questions",
    intro: "A backup is only useful if you can restore it. Here is what is known about restores in Data Safeguard.",
    sections: [
      {
        heading: "Restore tools in the app",
        body: ["The app includes a Restore Guide and a Downloads area, and Backup History lists every backup taken across your organization. As general practice, test restores regularly into a non-production environment and time them."]
      }
    ],
    faqs: [
      { q: "How do I restore a backup?", a: "Follow the Restore Guide in the app, and use Downloads to retrieve backup files." },
      { q: "How do I find the right backup?", a: "Backup History lists every backup taken across the organization." },
      { q: "How fast are restores?", a: "Restore speed is not published. Contact sales to confirm." },
      { q: "Is point-in-time recovery supported?", a: "It is not a published feature. Contact sales to confirm." },
      { q: "Can I restore into a different server?", a: "Not published. Contact sales to confirm." },
      { q: "Can I restore a single table or collection?", a: "Not published. Contact sales to confirm." },
      { q: "Who can download backups?", a: "Access depends on per-role permissions, and activity is recorded in the audit log." }
    ],
    related: ["/glossary/restore", "/glossary/restore-testing", "/glossary/point-in-time-recovery-pitr", "/how-it-works"]
  },
  {
    slug: "team-and-access-faq",
    title: "Team and Access FAQ",
    seoTitle: "Team Members, Roles and Access Control FAQ",
    description: "Invite teammates, assign per-role permissions and review the audit log. Member limits per plan and SSO options explained from published facts.",
    h1: "Team and access: frequently asked questions",
    intro: "Data Safeguard is built for teams. These answers cover members, roles, sign-in and audit records.",
    sections: [
      {
        heading: "Members per plan",
        body: ["Member limits are part of each plan."],
        bullets: ["Free: 3 members", "Pro: 15 members", "Business: 50 members", "Enterprise: unlimited"]
      }
    ],
    faqs: [
      { q: "How do I add teammates?", a: "Send member invites from the Members area. Invitees accept via an invitation link." },
      { q: "Can I control what each person can do?", a: "Yes. Per-role permissions (RBAC) are managed in Access Control." },
      { q: "Is there a log of who did what?", a: "Yes. A complete activity and audit log records actions." },
      { q: "Is SSO available?", a: "Google OAuth SSO appears in the app. SSO/SAML is listed on Enterprise." },
      { q: "Can I create custom roles?", a: "Granular per-role permissions are published. Contact sales to confirm custom role options." },
      { q: "Is two-factor authentication supported?", a: "Not published. Contact sales to confirm." },
      { q: "What happens when someone leaves?", a: "Remove them from Members; the audit log keeps the record of their past actions." }
    ],
    related: ["/features/roles-rbac-and-audit", "/glossary/role-based-access-control-rbac", "/glossary/single-sign-on-sso", "/glossary/member-invite"]
  },
  {
    slug: "alerts-and-reports-faq",
    title: "Alerts and Reports FAQ",
    seoTitle: "Backup Alerts, Weekly Digests and Reports FAQ",
    description: "What email alerts Data Safeguard sends, how the weekly digest and storage-quota warnings work, and what reports and scheduled reports cover.",
    h1: "Alerts and reports: frequently asked questions",
    intro: "You should hear about backup problems before you need a restore. These answers cover notifications and reporting.",
    sections: [
      {
        heading: "What you get notified about",
        body: ["Data Safeguard emails you on failures, warns you about storage quota and sends a weekly digest. Reports and scheduled reports are available in the app, along with Email Preferences and Notifications settings."]
      }
    ],
    faqs: [
      { q: "Will I be told if a backup fails?", a: "Yes. Data Safeguard sends email alerts on failures." },
      { q: "What is the weekly digest?", a: "A weekly summary email of backup activity." },
      { q: "Will I be warned before running out of storage?", a: "Yes. Storage-quota warnings are sent by email." },
      { q: "Can I schedule reports?", a: "Yes. Reports and scheduled reports are available." },
      { q: "Can I choose which emails I receive?", a: "The app has an Email Preferences area." },
      { q: "Is Slack or webhook alerting supported?", a: "Only email is published. Contact sales to confirm other channels." }
    ],
    related: ["/features/alerts-and-reports", "/glossary/alerting", "/glossary/weekly-digest", "/glossary/storage-quota"]
  },
  {
    slug: "organizations-and-tenancy-faq",
    title: "Organizations and Tenancy FAQ",
    seoTitle: "Organizations, Projects and Tenant Isolation FAQ",
    description: "How Data Safeguard organizes data into organizations and projects, what a dedicated isolated database per organization means, and what to confirm.",
    h1: "Organizations and tenancy: frequently asked questions",
    intro: "Data Safeguard is multi-tenant. These answers explain how organizations and projects are structured and separated.",
    sections: [
      {
        heading: "Organizations and projects",
        body: ["An organization is your tenant: it has its own dedicated, isolated database, its members and its plan. Inside it, projects group sources and carry their own cron and retention policies."]
      }
    ],
    faqs: [
      { q: "What is tenant isolation?", a: "Each organization gets a dedicated, fully isolated database, so data is walled off from other organizations." },
      { q: "What is a project?", a: "A workspace inside your organization where you group sources and set cron and retention policies." },
      { q: "Can I have multiple projects?", a: "Yes. Projects are an area of the app, and policies are set per project." },
      { q: "Can one user belong to several organizations?", a: "Not published. Contact sales to confirm." },
      { q: "Are plan limits per organization?", a: "Plans are described by databases, storage and members. Contact sales to confirm how limits apply across organizations." },
      { q: "Can I choose the region for my organization's data?", a: "Data residency is not published. Contact sales to confirm." }
    ],
    related: ["/features/tenant-isolation", "/glossary/multi-tenancy", "/glossary/organization", "/glossary/project-workspace"]
  },
  {
    slug: "account-and-billing-faq",
    title: "Account and Billing FAQ",
    seoTitle: "Account Management and Billing FAQ",
    description: "Questions on payment methods, cancellation, invoices and account settings. What is published, and which billing details to confirm with sales.",
    h1: "Account and billing: frequently asked questions",
    intro: "Many billing details are not published. Where that is the case, the answer below says so.",
    sections: [
      {
        heading: "Managing your account",
        body: ["The app includes My Account, Settings, Email Preferences and Plan & Usage, where you can see consumption against your plan limits. Password reset is available from the sign-in flow."]
      }
    ],
    faqs: [
      { q: "Which payment methods are accepted?", a: "Not published. Contact sales to confirm." },
      { q: "How do I cancel?", a: "Cancellation terms are not published. Contact sales to confirm." },
      { q: "Are refunds available?", a: "Not published. Contact sales to confirm." },
      { q: "Do I need a card for the Free plan?", a: "No. The site states no credit card is required for the Free plan." },
      { q: "Where can I see my usage?", a: "In Plan & Usage in the app." },
      { q: "Can I get invoices?", a: "Not published. Contact sales to confirm." },
      { q: "What happens to my backups if I cancel?", a: "Not published. Contact sales to confirm." },
      { q: "I forgot my password. What do I do?", a: "Use the forgot-password option on the sign-in page to reset it." }
    ],
    related: ["/faq/pricing-and-plans-faq", "/pricing", "/contact", "/get-started"]
  }
];
