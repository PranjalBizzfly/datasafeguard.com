import type { Article } from "./types";

export const useCases: Article[] = [
  {
    slug: "backups-for-startups",
    title: "Backups for Startups",
    seoTitle: "Automated Database Backups for Startups",
    description: "How early-stage teams can put scheduled, encrypted backups in place for databases and repos without a dedicated ops hire, starting on a free plan.",
    h1: "Backups for startups that cannot afford to lose a day",
    intro: "Early-stage teams ship fast and rarely have someone whose job is backups. This page looks at the gaps that usually appear and how Data Safeguard's verified features can close them.",
    sections: [
      {
        heading: "Where startup backups usually break down",
        body: [
          "In a young company, backups are often a script someone wrote in the first month. It runs on one laptop or one server, nobody checks whether it still works, and the person who wrote it may have moved on to other work. The first time anyone looks closely is often the day a migration goes wrong or a table is dropped by mistake.",
          "The other common pattern is relying entirely on a hosting provider's defaults without knowing what they cover, how long copies are kept, or how to restore them. Both approaches leave the team guessing at exactly the moment they need certainty."
        ],
        bullets: [
          "Backup scripts with no owner and no monitoring",
          "No agreed retention, so storage either grows without limit or old copies vanish",
          "Database credentials shared in chat or committed to repositories",
          "No record of who changed backup settings or when"
        ]
      },
      {
        heading: "How Data Safeguard addresses those gaps",
        body: [
          "Data Safeguard lets you set cron schedules and retention policies per project, and jobs run and verify automatically. That replaces the forgotten script with something visible in one place: Projects, Databases, Repositories, Backups and Backup History are all areas of the app.",
          "Credentials are encrypted on entry and are write-only, so once a connection string is saved it is not shown back to anyone. Backups are encrypted at rest with AES-256-GCM. Email alerts on failures mean a broken job surfaces in someone's inbox instead of staying silent for weeks."
        ],
        bullets: [
          "Sources: MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3",
          "Storage targets listed in the app include AWS S3, DigitalOcean and Google Drive",
          "A Restore Guide and Downloads area for getting data back"
        ]
      },
      {
        heading: "Choosing a plan by published limits",
        body: [
          "The Free plan costs $0 and covers 3 databases, 10 GB of storage and 3 members, and the site states that no credit card is required. For a founding team with one production database, a staging copy and a code repository, that may be enough to start. Check your actual data size against the 10 GB limit before relying on it.",
          "When the team or the data grows, Pro at $49 per month raises the limits to 15 databases, 250 GB and 15 members. Plan & Usage in the app shows where you stand against your quota, and storage-quota warnings arrive by email before you hit the ceiling."
        ]
      },
      {
        heading: "A practical first week",
        body: [
          "Start by listing every place your data lives: the primary database, any secondary datastore, your GitHub repositories and any object storage buckets. Connect the ones that matter most, pick a schedule that matches how much work you could tolerate losing, and set a retention period you can afford to store.",
          "Then do one restore drill using the Restore Guide, even into a throwaway environment. A backup that has never been restored is an assumption, not a plan. Invite a second team member so the knowledge does not live with one person."
        ]
      }
    ],
    faqs: [
      { q: "Can a startup use Data Safeguard without paying?", a: "Yes. The Free plan is $0 per month and includes 3 databases, 10 GB of storage and 3 members. The site states no credit card is needed." },
      { q: "What happens when we outgrow the Free plan?", a: "You can move to Pro ($49/mo, 15 databases, 250 GB, 15 members) or Business ($199/mo, 30 databases, 500 GB, 50 members). For upgrade mechanics, contact sales to confirm." },
      { q: "Do we need a DevOps engineer to set this up?", a: "Setup involves connecting sources, then choosing a cron schedule and retention policy per project. Someone who knows your database connection details can do it." }
    ],
    related: ["/pricing/free-plan", "/features/scheduled-hands-free-backups", "/how-it-works", "/use-cases/backups-for-side-projects", "/glossary/retention-policy"]
  },
  {
    slug: "backups-for-saas-platforms",
    title: "Backups for SaaS Platforms",
    seoTitle: "Backup Strategy for SaaS Platforms",
    description: "SaaS teams hold customer data in several databases and repos. See how per-project schedules, encryption and audit logs fit a multi-service product.",
    h1: "Protecting the data your SaaS customers trust you with",
    intro: "A SaaS product usually spreads customer data across more than one database, plus code and assets elsewhere. Losing any of it affects every customer at once.",
    sections: [
      {
        heading: "The backup problem in a growing SaaS product",
        body: [
          "As a SaaS product matures, it tends to accumulate data stores: a relational database for accounts and billing records, a document store for flexible product data, object storage for uploads, and repositories holding the code and infrastructure definitions. Each one often ends up with its own backup approach, configured at a different time by a different engineer.",
          "That fragmentation makes simple questions hard to answer. When did the last good backup of the billing database run? How long do we keep uploads? Who changed the retention on the analytics store? Without a single view, the answers live in several consoles and people's memories."
        ]
      },
      {
        heading: "Bringing sources under one schedule",
        body: [
          "Data Safeguard supports MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3 as sources. You can group them into projects and set cron and retention policies per project, so a high-change transactional database can run on a tighter schedule than a rarely updated reference store.",
          "Jobs run and verify automatically, and Backup History records every backup taken across the organization. Retention control prunes old snapshots automatically so storage stays within plan limits."
        ],
        bullets: [
          "Separate projects for production, staging and internal tools",
          "Different cron cadences per project based on how often data changes",
          "Retention periods matched to how far back you may need to go"
        ]
      },
      {
        heading: "Security and accountability",
        body: [
          "Customer data deserves careful handling in backups as much as in production. Data Safeguard encrypts backups at rest with AES-256-GCM and stores credentials as write-only. Each organization gets its own dedicated, isolated database.",
          "Per-role permissions let you restrict who can change schedules or access downloads, and the complete activity log records actions for later review. Reports and scheduled reports help you share backup status with people who do not log in every day."
        ]
      },
      {
        heading: "Matching plans to SaaS scale",
        body: [
          "A SaaS team with several services and environments will often exceed the Free plan's 3 databases quickly. Pro covers 15 databases, 250 GB and 15 members at $49 per month. Business covers 30 databases, 500 GB and 50 members at $199 per month, which suits products with many services or larger engineering teams.",
          "If you need unlimited capacity, SSO/SAML, an SLA or onboarding support, the Enterprise plan is priced on request. Count your databases and estimate backup storage before choosing."
        ]
      }
    ],
    faqs: [
      { q: "Can we back up both PostgreSQL and MongoDB in one place?", a: "Yes. Both are listed sources, alongside MySQL, GitHub, DigitalOcean and Amazon S3." },
      { q: "Can production and staging have different schedules?", a: "Cron and retention policies are set per project, so you can separate environments into projects with different policies." },
      { q: "Does Data Safeguard offer point-in-time recovery?", a: "That is not a published feature. Contact sales to confirm what restore options are available." }
    ],
    related: ["/use-cases/backups-for-devops-teams", "/industries/backups-in-software-and-saas", "/features/tenant-isolation", "/pricing/business-plan", "/glossary/recovery-point-objective-rpo"]
  },
  {
    slug: "backups-for-agencies",
    title: "Backups for Agencies",
    seoTitle: "Client Site and Database Backups for Agencies",
    description: "Agencies juggle many client databases and repos. Learn how projects, per-role permissions and scheduled reports help keep client backups organized.",
    h1: "Keeping every client's data backed up, without a spreadsheet",
    intro: "Digital agencies often run dozens of client builds at once, each with its own database and repository. Backups tend to be uneven across clients until something goes wrong.",
    sections: [
      {
        heading: "Why agency backups drift",
        body: [
          "Agency work is project-shaped. A site launches, the team moves on, and the backup setup that was fine at launch is never revisited. Some clients are on hosting with backups included, others are not, and the details are recorded in a handover document few people read.",
          "Staff turnover and freelancers make it worse. Access to client databases may be held by people who no longer work on the account, and there is rarely a log of who touched what."
        ],
        bullets: [
          "Inconsistent schedules from client to client",
          "Credentials stored in shared documents",
          "No single view of which clients are protected",
          "Hard to show a client evidence that backups exist"
        ]
      },
      {
        heading: "Organizing client work into projects",
        body: [
          "Data Safeguard organizes work into projects, each with its own cron schedule and retention policy. An agency can create a project per client or per engagement, connect the client's MySQL, PostgreSQL or MongoDB database and its GitHub repository, and see all of it from one workspace.",
          "Because credentials are write-only once entered, a team member can set up a connection without the secret being displayed again to others later. Backups are encrypted at rest with AES-256-GCM."
        ]
      },
      {
        heading: "Controlling who can do what",
        body: [
          "Per-role permissions (RBAC) and member invites let you give account managers visibility without letting them change schedules, while developers manage the technical setup. When someone leaves, removing their membership is one action rather than a hunt through shared files.",
          "The activity and audit log records actions in the organization. Reports and scheduled reports give you something concrete to share with clients who ask whether their data is protected."
        ]
      },
      {
        heading: "Which plan fits an agency",
        body: [
          "Count client databases first, since plans are limited by database count, storage and members. Free covers 3 databases, 10 GB and 3 members, enough to trial the workflow on a few clients. Pro covers 15 databases, 250 GB and 15 members for $49 per month. Business covers 30 databases, 500 GB and 50 members for $199 per month.",
          "Agencies with a large client roster may need Enterprise, which offers unlimited capacity, SSO/SAML, and SLA and onboarding on custom pricing. Whether client billing or separate organizations per client fit your model is a question to raise with sales."
        ]
      }
    ],
    faqs: [
      { q: "Can we keep each client separate?", a: "You can use separate projects per client within your organization. Whether separate organizations per client fit your plan is something to contact sales to confirm." },
      { q: "Can clients see their own backup status?", a: "You can invite members with role-based permissions and share reports. Contact sales to confirm the best setup for client-facing access." },
      { q: "Does it back up WordPress sites?", a: "WordPress is not a listed integration. If the site uses MySQL, that database is a supported source; files would need another route, such as a GitHub repository or S3." }
    ],
    related: ["/use-cases/backups-for-managed-service-providers", "/industries/backups-in-professional-services", "/features/roles-rbac-and-audit", "/pricing/pro-plan", "/glossary/member-invite"]
  },
  {
    slug: "backups-for-managed-service-providers",
    title: "Backups for Managed Service Providers",
    seoTitle: "Backup Management for Managed Service Providers",
    description: "MSPs need consistent, auditable backups across many environments. See how isolation, RBAC, audit logs and reports align with that operating model.",
    h1: "Consistent, auditable backups for managed service providers",
    intro: "An MSP is judged on reliability across every environment it manages. Backup gaps in one customer environment can damage trust across the whole book.",
    sections: [
      {
        heading: "Operational pressures on MSP backups",
        body: [
          "MSPs typically manage a mix of databases, code repositories and cloud resources for many customers. Each environment has slightly different requirements, and technicians rotate between accounts. Without standard tooling, backup quality depends on whoever set up a given account.",
          "Customers also increasingly ask for proof. They want to know a backup ran, that it was checked, and who had access to it. Producing that evidence by hand is slow."
        ]
      },
      {
        heading: "Standardizing with schedules and verification",
        body: [
          "Data Safeguard runs scheduled backups from cron and retention policies set per project, and every job runs and verifies automatically. That gives technicians a standard pattern to apply to each environment instead of custom scripts.",
          "Supported sources are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, with AWS S3, DigitalOcean and Google Drive listed as storage targets in the app. Email alerts on failures and storage-quota warnings help the team respond before a customer notices."
        ],
        bullets: [
          "Backup History shows every backup taken across the organization",
          "Retention control prunes old snapshots automatically",
          "A weekly digest summarizes activity by email"
        ]
      },
      {
        heading: "Access, isolation and evidence",
        body: [
          "Each organization in Data Safeguard has a dedicated, isolated database, and backups are encrypted at rest with AES-256-GCM. Credentials are write-only, which limits exposure when many technicians work in the same tools.",
          "RBAC lets you scope what each role can do, and the complete activity log records actions for review. Reports and scheduled reports make it easier to send customers regular evidence of backup activity."
        ]
      },
      {
        heading: "Plan fit for MSPs",
        body: [
          "MSPs usually manage more databases than smaller teams. Business at $199 per month covers 30 databases, 500 GB and 50 members. Beyond that, Enterprise offers unlimited capacity with SSO/SAML, SLA and onboarding on custom pricing.",
          "Questions specific to MSP operations, such as multi-customer billing, white labelling or reseller terms, are not covered by published information. Contact sales to confirm."
        ]
      },
      {
        heading: "An onboarding pattern for new customer environments",
        body: [
          "A repeatable checklist keeps quality consistent as the customer base grows. For each new environment, create a project, connect each source with a dedicated backup credential, set a cron schedule agreed with the customer, and choose a retention period that reflects their recovery expectations. Route failure alerts to a monitored team mailbox rather than an individual.",
          "Finish onboarding with a documented restore test using the Restore Guide, and record the result. Review Plan & Usage monthly so storage growth across customers does not reach the quota unexpectedly. Revisit each customer's schedule and retention at contract renewal, since data volumes and expectations change over time."
        ]
      }
    ],
    faqs: [
      { q: "Is there a reseller or partner program?", a: "None is published. Contact sales to confirm." },
      { q: "Is there an uptime SLA?", a: "SLA terms are part of the Enterprise plan. Contact sales to confirm the specifics." },
      { q: "How do we prove to customers that backups ran?", a: "Backup History, the audit log, and reports or scheduled reports give you records you can share." }
    ],
    related: ["/use-cases/backups-for-agencies", "/pricing/enterprise-plan", "/features/alerts-and-reports", "/glossary/service-level-agreement-sla", "/features/tenant-isolation"]
  },
  {
    slug: "backups-for-devops-teams",
    title: "Backups for DevOps Teams",
    seoTitle: "Cron-Scheduled Backups for DevOps Teams",
    description: "DevOps teams want backups that run on cron, verify themselves and alert on failure. See how Data Safeguard fits that workflow across databases and repos.",
    h1: "Backups that behave like the rest of your infrastructure",
    intro: "DevOps teams expect systems to be scheduled, observable and recoverable. Backups are often the piece that falls short of that standard.",
    sections: [
      {
        heading: "The hidden toil in homegrown backups",
        body: [
          "Many teams start with a cron job on a utility server that dumps a database and copies the file to a bucket. It works until the server is rebuilt, the bucket policy changes, the disk fills, or the dump silently fails partway through. Each fix adds another layer of shell script.",
          "Monitoring is usually the weakest part. A job that exits cleanly but produces an empty file can go unnoticed for a long time, and retention is often handled by a separate cleanup script that nobody tests."
        ]
      },
      {
        heading: "Cron and retention as policy",
        body: [
          "Data Safeguard uses cron schedules, which your team already understands, along with retention policies set per project. Jobs run and verify automatically, and old snapshots prune automatically according to retention. That removes the separate cleanup script and makes the policy visible in one place.",
          "Sources include MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3. You can treat each environment or service as a project and give it a cadence that reflects how fast its data changes."
        ],
        bullets: [
          "Email alerts on failures",
          "Storage-quota warnings before limits are hit",
          "A weekly digest of backup activity",
          "Backup History and Logs for investigating issues"
        ]
      },
      {
        heading: "Security defaults that reduce risk",
        body: [
          "Credentials are encrypted on entry and write-only, so they are not sitting in plain text in a script or environment file on a shared server. Backups are encrypted at rest with AES-256-GCM, and each organization has its own isolated database.",
          "RBAC and the audit log mean changes to backup policy are attributable, which helps during incident reviews."
        ]
      },
      {
        heading: "What to check and which plan",
        body: [
          "Data Safeguard does not publish an API, CLI or infrastructure-as-code integration, so plan on managing configuration through the app. If you need those, contact sales to confirm.",
          "For plan selection, count your databases and expected storage. Pro covers 15 databases and 250 GB for $49 per month; Business covers 30 databases and 500 GB for $199 per month."
        ]
      },
      {
        heading: "Fitting backups into incident response",
        body: [
          "Backups matter most during incidents, so connect them to your runbooks. As general practice, each runbook for a data-related incident should name which project holds the relevant backups, who has permission to download them, and the restore steps from the Restore Guide. Practise those steps in game days so the first real restore is not the first attempt.",
          "After an incident, the audit log and Backup History help reconstruct the timeline: when the last successful backup ran, whether any policy changed beforehand, and who retrieved data during recovery. Feed what you learn back into schedules and retention."
        ]
      }
    ],
    faqs: [
      { q: "Can I use standard cron expressions?", a: "Schedules are set with cron per project. See our cron pages for common expressions." },
      { q: "Is there an API or Terraform provider?", a: "Neither is published. Contact sales to confirm." },
      { q: "How do I know if a backup failed?", a: "Data Safeguard sends email alerts on failures, and Backup History records every backup taken." }
    ],
    related: ["/cron", "/cron/cron-syntax-reference-for-backups", "/features/scheduled-hands-free-backups", "/use-cases/backups-for-database-administrators", "/glossary/backup-verification"]
  },
  {
    slug: "backups-for-database-administrators",
    title: "Backups for Database Administrators",
    seoTitle: "Backup Oversight for Database Administrators",
    description: "DBAs need dependable schedules, sensible retention and tested restores across MySQL, PostgreSQL and MongoDB. Here is how Data Safeguard can support that work.",
    h1: "A backup control plane for database administrators",
    intro: "DBAs carry responsibility for recoverability across every engine they manage. This page looks at where Data Safeguard can help and where your own practice still matters.",
    sections: [
      {
        heading: "What DBAs worry about",
        body: [
          "A DBA's backup concerns are rarely about whether a job exists. They are about whether it is consistent, whether retention matches what the business might ask for, whether restores have been tested, and whether credentials used for backups are properly protected.",
          "Mixed estates add complexity. A team might run MySQL for one product, PostgreSQL for another and MongoDB for a third, each with its own native tools and quirks."
        ]
      },
      {
        heading: "One place for three engines",
        body: [
          "Data Safeguard supports MySQL, PostgreSQL and MongoDB as sources, alongside GitHub, DigitalOcean and Amazon S3. Cron schedules and retention policies are set per project, so you can match cadence to each workload.",
          "Jobs run and verify automatically. Backup History lists every backup taken across the organization, and email alerts surface failures. Note that the specific tools used internally are not published, so do not assume a particular dump format; contact sales to confirm if it matters for your restore process."
        ]
      },
      {
        heading: "Restores and testing",
        body: [
          "The app includes a Restore Guide and a Downloads area. As general practice, DBAs should schedule periodic restore tests into a non-production environment, check row counts or document counts against expectations, and record how long the restore took. That measured time is your real recovery time, whatever a target says.",
          "Point-in-time recovery is not a published feature, so plan your RPO around the backup schedule you set."
        ],
        bullets: [
          "Pick a schedule that matches your tolerated data loss",
          "Keep enough retention to recover from slowly noticed corruption",
          "Test restores on a calendar, not only after incidents"
        ]
      },
      {
        heading: "Credentials, access and plan fit",
        body: [
          "Credentials are write-only and backups are AES-256-GCM encrypted at rest. As general practice, give backup connections a dedicated, least-privilege database user. RBAC and the audit log help separate who can change policy from who can view status.",
          "Plan by database count: Free covers 3, Pro 15, Business 30 and Enterprise is unlimited."
        ]
      },
      {
        heading: "Working alongside native tooling",
        body: [
          "Many DBAs already run native mechanisms such as replication, binary logs, write-ahead log archiving or MongoDB replica sets. Those protect against server failure but generally copy mistakes as quickly as good writes, which is why separate scheduled backups remain useful. Treat Data Safeguard as the scheduled, retained, independently stored layer, and keep your native high-availability setup for fast failover.",
          "Document which layer you would use for which failure: replicas for a lost server, scheduled backups for a dropped table or corrupted data discovered later. Email alerts and the weekly digest help confirm the backup layer stays healthy between reviews."
        ]
      }
    ],
    faqs: [
      { q: "Does Data Safeguard use pg_dump or mysqldump?", a: "The internal tooling is not published. Contact sales to confirm." },
      { q: "Can I restore to a specific second?", a: "Point-in-time recovery is not a published feature. Contact sales to confirm restore options." },
      { q: "Which database engines are supported?", a: "MySQL, PostgreSQL and MongoDB, plus GitHub, DigitalOcean and Amazon S3 as other sources." }
    ],
    related: ["/integrations/postgresql", "/integrations/mysql", "/integrations/mongodb", "/glossary/restore-testing", "/glossary/least-privilege"]
  },
  {
    slug: "backups-for-engineering-leaders",
    title: "Backups for Engineering Leaders",
    seoTitle: "Backup Visibility for Engineering Leaders",
    description: "Engineering leaders need to know backups are working without reading logs. Reports, weekly digests, audit logs and RBAC give that oversight.",
    h1: "Oversight of backups without becoming the bottleneck",
    intro: "Engineering leaders are accountable for recoverability but should not have to run backups themselves. The goal is reliable evidence and clear ownership.",
    sections: [
      {
        heading: "The leadership view of backup risk",
        body: [
          "For a VP or head of engineering, the backup question is usually: if we lost a critical datastore today, how much would we lose and how long would recovery take? Often the honest answer is that nobody knows for certain, because backups were set up piecemeal by individual teams.",
          "Leaders also face audit questions from customers, boards or security reviews, and need to answer them without pulling engineers off product work."
        ]
      },
      {
        heading: "Visibility through reports and digests",
        body: [
          "Data Safeguard provides reports and scheduled reports, plus a weekly digest email. These give leaders a recurring summary without logging into the app. Email alerts on failures go to the people who need to act.",
          "Backup History shows every backup taken across the organization, and Plan & Usage shows consumption against limits, which helps with budgeting."
        ]
      },
      {
        heading: "Clear ownership and accountability",
        body: [
          "Per-role permissions let you give teams control of their own projects while keeping policy changes restricted. Member invites make onboarding straightforward, and the complete activity log shows who changed what.",
          "Encryption at rest with AES-256-GCM, write-only credentials and a dedicated isolated database per organization are useful facts to cite when answering security questionnaires. Do not claim certifications that are not published."
        ],
        bullets: [
          "Assign an owner for each project",
          "Agree RPO and RTO targets with the business",
          "Review restore test results quarterly"
        ]
      },
      {
        heading: "Budgeting by published limits",
        body: [
          "Pricing is simple to model: Free $0 (3 databases, 10 GB, 3 members), Pro $49/mo (15, 250 GB, 15), Business $199/mo (30, 500 GB, 50), Enterprise custom with unlimited capacity, SSO/SAML, and SLA and onboarding. Member count often decides the tier for larger engineering organizations, so count everyone who needs access.",
          "If you need SAML single sign-on for your identity provider, that is listed on Enterprise. Google OAuth SSO appears in the app."
        ]
      },
      {
        heading: "Questions to put to your teams",
        body: [
          "A short review with each team can reveal gaps quickly. Ask which datastores they own, whether each one is in a project with a schedule and retention policy, who receives failure alerts, and when they last completed a restore test. Ask how long a restore actually took, since restore speed is not published and must be measured.",
          "Record the answers and revisit them each quarter. The aim is not more process but confidence that, when a datastore fails, the team already knows where the backup is, who can retrieve it and roughly how long recovery will take."
        ]
      }
    ],
    faqs: [
      { q: "Can I get a weekly summary without logging in?", a: "Yes. Data Safeguard sends a weekly digest by email and supports scheduled reports." },
      { q: "Is Data Safeguard SOC 2 certified?", a: "No certification is published. Contact sales to confirm current security documentation." },
      { q: "Which plan includes SAML SSO?", a: "SSO/SAML is listed on the Enterprise plan." }
    ],
    related: ["/features/alerts-and-reports", "/security", "/pricing/enterprise-plan", "/glossary/recovery-time-objective-rto", "/use-cases/backups-and-audit-preparation"]
  },
  {
    slug: "backups-for-open-source-maintainers",
    title: "Backups for Open Source Maintainers",
    seoTitle: "GitHub Repository Backups for Maintainers",
    description: "Open source maintainers rely on GitHub and often a project database. See how scheduled repo backups and a free plan reduce single points of failure.",
    h1: "Keeping an independent copy of your open source project",
    intro: "Maintainers often treat the hosting platform as the backup. An independent, scheduled copy reduces the risk from account problems, accidental deletion or force-pushes.",
    sections: [
      {
        heading: "Risks maintainers underestimate",
        body: [
          "A Git repository is distributed, so it can feel inherently backed up. In practice, contributors' clones may be stale, and a force-push, a deleted branch, or a lost account can remove history that no single clone holds in full.",
          "Many projects also run a small service: a documentation site with a database, a package registry mirror, or a forum. These are often maintained by volunteers with no backup routine at all."
        ]
      },
      {
        heading: "Scheduled GitHub backups",
        body: [
          "GitHub is a supported source in Data Safeguard. You can put your repositories in a project and set a cron schedule and retention policy, so a copy is taken regularly and old copies prune automatically. Jobs run and verify automatically, and email alerts notify you of failures.",
          "If the project has a MySQL, PostgreSQL or MongoDB database behind a site or service, you can back that up in the same workspace."
        ],
        bullets: [
          "Repositories area for connected repos",
          "Backup History to confirm copies exist",
          "Downloads for retrieving a copy"
        ]
      },
      {
        heading: "Sharing responsibility safely",
        body: [
          "Volunteer maintainers come and go. Member invites and per-role permissions let you add co-maintainers without sharing a password, and the activity log records who changed backup settings. Credentials such as access tokens are write-only once entered.",
          "Backups are encrypted at rest with AES-256-GCM."
        ]
      },
      {
        heading: "Plan fit",
        body: [
          "The Free plan includes 3 databases, 10 GB of storage and 3 members at $0, with no credit card required according to the site. A small project with a few repositories and one database may fit; check how repositories count against plan limits with sales if you have many.",
          "Larger foundations with many repositories and maintainers can compare Pro and Business limits."
        ]
      },
      {
        heading: "A simple maintainer routine",
        body: [
          "A light routine is enough for most projects. Back up the main repository daily, keep a few weeks of copies, and send failure alerts to an address that more than one maintainer reads. Before major events such as a large refactor, a repository transfer or a change of hosting, check Backup History to confirm a recent copy exists.",
          "Once or twice a year, download a copy and confirm it opens and contains the history you expect. Note the steps in your maintainer documentation so whoever inherits the project can repeat them."
        ]
      }
    ],
    faqs: [
      { q: "Is there an open source discount?", a: "None is published. Contact sales to confirm." },
      { q: "Do repositories count toward the database limit?", a: "Published limits are stated in databases, storage and members. Contact sales to confirm how repositories are counted." },
      { q: "Does it back up GitHub issues and wikis?", a: "Only GitHub as a source is published. Contact sales to confirm exactly what is captured." }
    ],
    related: ["/integrations/github", "/glossary/repository-backup", "/glossary/git-mirror", "/pricing/free-plan", "/use-cases/backups-for-side-projects"]
  },
  {
    slug: "backups-and-audit-preparation",
    title: "Backups and Audit Preparation",
    seoTitle: "Backup Evidence for Audit Preparation",
    description: "Preparing for an audit or security review? See which backup records Data Safeguard can provide and why your compliance team should confirm the requirements.",
    h1: "Gathering backup evidence before an audit",
    intro: "Auditors and security reviewers often ask how data is backed up, protected and accessed. This page covers the records Data Safeguard can help produce. It does not make any compliance claims.",
    sections: [
      {
        heading: "What reviewers tend to ask",
        body: [
          "Security questionnaires and audits commonly ask whether backups exist, how often they run, how long they are retained, whether they are encrypted, who can access them, and whether restores are tested. The exact requirements depend on the framework and your auditor, so consult your compliance team for what applies to you.",
          "The hard part is usually evidence: showing that the documented policy is what actually happens."
        ]
      },
      {
        heading: "Records Data Safeguard can provide",
        body: [
          "Data Safeguard keeps a complete activity and audit log, Backup History of every backup taken, and reports and scheduled reports. Cron schedules and retention policies are set per project, which gives you a clear statement of policy to compare against history.",
          "On protection, backups are AES-256-GCM encrypted at rest, credentials are write-only, and each organization has a dedicated isolated database. Per-role permissions control access."
        ],
        bullets: [
          "Policy: cron schedule and retention per project",
          "Execution: Backup History and failure alerts",
          "Access: RBAC, member list and audit log",
          "Reporting: scheduled reports and weekly digest"
        ]
      },
      {
        heading: "What you still need to do",
        body: [
          "Tooling does not make an organization compliant. Your team still needs written policies, restore test records, access reviews and whatever else your framework requires. Data Safeguard does not publish compliance certifications, so do not cite any in your submissions.",
          "Consult your compliance team about retention periods, data residency and encryption key requirements. Where those depend on Data Safeguard specifics that are not published, contact sales to confirm."
        ]
      },
      {
        heading: "Plan considerations",
        body: [
          "If your review requires SAML single sign-on or a contractual SLA, those are listed on the Enterprise plan. Otherwise choose by database count, storage and members: Pro covers 15 / 250 GB / 15 and Business covers 30 / 500 GB / 50."
        ]
      },
      {
        heading: "Building an evidence pack",
        body: [
          "Start collecting evidence well before the review rather than the week of it. A useful pack often includes a description of each project's schedule and retention, a sample of Backup History over the review period, records of failure alerts and how they were resolved, a current member and role list, and notes from restore tests.",
          "Scheduled reports can produce recurring snapshots automatically, so you are not reconstructing history after the fact. Ask your compliance team to confirm which items the reviewer actually needs, and keep the pack in a place with controlled access."
        ]
      }
    ],
    faqs: [
      { q: "Does Data Safeguard make us compliant with a regulation?", a: "No tool does that on its own, and Data Safeguard publishes no compliance certifications. Consult your compliance team." },
      { q: "Can we export audit log entries?", a: "An audit log and reports are available. Contact sales to confirm export formats." },
      { q: "Where is backup data stored geographically?", a: "Regions are not published. Contact sales to confirm." }
    ],
    related: ["/features/roles-rbac-and-audit", "/glossary/audit-log", "/security", "/use-cases/backups-for-engineering-leaders", "/faq/security-and-encryption-faq"]
  },
  {
    slug: "backups-for-side-projects",
    title: "Backups for Side Projects",
    seoTitle: "Free Backups for Side Projects and Hobby Apps",
    description: "Side projects deserve backups too. Use the Free plan's 3 databases and 10 GB to schedule encrypted copies of a hobby app's database and GitHub repo.",
    h1: "Backups for the projects you build on weekends",
    intro: "Side projects rarely get the same care as work systems, yet the data in them can matter a lot to you or your users. A free, scheduled backup is a sensible baseline.",
    sections: [
      {
        heading: "How hobby projects lose data",
        body: [
          "A side project often runs on a single small server or a cheap managed database. Common failures include an expired payment card that suspends the account, a botched upgrade, a cleanup command run in the wrong terminal, or simply losing track of which cloud account the project lives in.",
          "Because nobody is watching, the loss may not be noticed until users report it."
        ]
      },
      {
        heading: "A minimal setup",
        body: [
          "With Data Safeguard you can connect a MySQL, PostgreSQL or MongoDB database, and the project's GitHub repository, then set a daily or weekly cron schedule and a modest retention period. Jobs run and verify automatically, and you get an email if one fails.",
          "Credentials are write-only and backups are encrypted at rest with AES-256-GCM, so even a hobby setup benefits from sound defaults."
        ],
        bullets: [
          "One project, one database, one repo",
          "A daily schedule at a quiet hour",
          "Retention long enough to notice mistakes",
          "Failure alerts to your personal email"
        ]
      },
      {
        heading: "Staying within the Free plan",
        body: [
          "The Free plan is $0 and covers 3 databases, 10 GB of storage and 3 members; the site notes no credit card is needed. Retention control prunes old snapshots automatically, which helps keep storage under 10 GB. Storage-quota warnings tell you if you are getting close.",
          "If a side project turns into a business, Pro raises the limits to 15 databases, 250 GB and 15 members for $49 per month."
        ]
      },
      {
        heading: "Do one restore, and write it down",
        body: [
          "Use the Restore Guide and Downloads area to pull a copy back at least once. It takes little time and tells you whether the backup is actually usable. Restore into a local or throwaway database rather than over your live data, and check that recent records are present.",
          "Write the steps in the project's README so that future you, months later and in a hurry, does not have to work them out again. If you share the project with a friend, invite them as a member instead of sharing your login, so both of you get failure alerts and the activity log shows who changed what. Small habits like these are what separate a project that survives a bad night from one that has to start over."
        ]
      }
    ],
    faqs: [
      { q: "Is the Free plan time-limited?", a: "The site describes a free plan, not a trial, but does not state terms. Contact sales to confirm." },
      { q: "Can I back up a DigitalOcean droplet?", a: "DigitalOcean is a listed source. Contact sales to confirm exactly which DigitalOcean resources are covered." },
      { q: "What if I exceed 10 GB?", a: "You receive storage-quota warnings. Shorten retention or move to a larger plan." }
    ],
    related: ["/pricing/free-plan", "/use-cases/backups-for-startups", "/cron/daily-backup-at-2-am-cron", "/integrations/digitalocean", "/get-started"]
  }
];
