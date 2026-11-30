import type { Extra } from "../types";

// Hub-page expansion, keyed by route path. Verified facts only (see content/WRITER-BRIEF.md).
export const extra: Record<string, Extra> = {
  "/product": {
    sections: [
      {
        heading: "How the app is organised",
        body: [
          "Everything in Data Safeguard happens inside an organization. You create one when you sign up, and it gets its own dedicated, isolated database. Inside it, Projects group your sources and carry their own cron schedule and retention policy. That lets a production database, a staging environment and a code repository each follow rules that suit them, without one policy being forced on all of them.",
          "The areas listed above follow the life of a backup. Workspace areas (Dashboard, Projects, Repositories, Databases) are where you connect and organise sources. Protection areas (Backups, Backup History, Restore Guide, Downloads) are where jobs run and where you go when you need data back. Insight areas (Reports, Scheduled Reports, Audit Log, email notifications) tell you what happened. Team and Platform areas (Members, Access Control, Single Sign-On, Plan & Usage, Organizations, Settings) control who can do what and how the organization is configured.",
        ],
      },
      {
        heading: "A first week in the app",
        body: [
          "A practical way to get started is to work through the app in the same order as the three published steps: connect sources, schedule policies, then monitor. Credentials are encrypted as you enter them and are write-only, so whoever sets up a connection should have the right details ready, because they won't be shown again.",
        ],
        bullets: [
          "Day 1: create the organization, invite teammates and decide who needs which role.",
          "Day 2: add your most important database and set its project's schedule and retention.",
          "Days 3 to 4: add the remaining databases, repositories and cloud sources.",
          "Day 5: review Backup History and the Dashboard, and confirm who receives failure emails.",
          "End of week: walk through the Restore Guide with your team so recovery doesn't depend on one person.",
        ],
      },
      {
        heading: "What this tour does and doesn't show",
        body: [
          "These pages describe each area from its name and its published description. They deliberately don't describe individual buttons or screens, which can change between releases. The quickest way to see the interface is to create a free organization: the Free plan includes 3 databases, 10 GB of storage and 3 members, with no credit card required. For questions about a specific workflow, contact sales.",
        ],
      },
      {
        heading: "Which areas each role tends to use",
        body: [
          "Not everyone needs every area. Engineers who connect sources spend most of their time in Projects, Databases, Repositories and Backups. People responsible for recovery lean on Backup History, the Restore Guide and Downloads. Managers and reviewers mostly read Reports, Scheduled Reports and the Audit Log, while administrators look after Members, Access Control, Single Sign-On and Plan & Usage.",
          "Because permissions are set per role, you can match access to these patterns. A reviewer can see what happened without being able to download backups, and an engineer can manage sources without changing billing. Deciding this before inviting people is easier than tightening access later.",
        ],
        bullets: [
          "Builders: Projects, Databases, Repositories, Backups.",
          "Recovery owners: Backup History, Restore Guide, Downloads.",
          "Reviewers: Reports, Scheduled Reports, Audit Log.",
          "Administrators: Members, Access Control, Single Sign-On, Plan & Usage.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need to use every area from day one?", a: "No. Most teams start with Projects, a first database and the Backups area, then add Reports, Scheduled Reports and stricter access control as more people join. The areas are designed to be adopted gradually, and the Free plan is enough to explore the core workflow before you commit to a paid plan." },
      { q: "Where do I start when something goes wrong?", a: "Start with the failure email or the Dashboard, then open Backup History to find the most recent good copy for the affected source. The Restore Guide describes the recovery steps, and the Audit Log shows whether a recent change, such as edited credentials or a new schedule, could explain the problem." },
    ],
  },
  "/use-cases": {
    sections: [
      {
        heading: "Finding your starting point",
        body: [
          "Teams come to backups from different directions. A startup may have one production database and no time to maintain scripts. An agency may manage many clients' sources and need clean separation between them. A database administrator may care most about retention and restore drills, and an engineering leader about visibility and accountability. The pages above take each of these situations in turn and map them to Data Safeguard's published features.",
          "Whichever page you start from, the underlying building blocks are the same: per-project cron schedules and retention, AES-256-GCM encryption at rest with write-only credentials, a dedicated isolated database per organization, per-role permissions with member invites and a complete audit log, and email alerts on failures, storage-quota warnings and a weekly digest.",
        ],
      },
      {
        heading: "Matching a plan to your team",
        body: [
          "Plan choice mostly comes down to three published limits: how many databases you protect, how much backup storage you need, and how many people need access. Free covers 3 databases, 10 GB and 3 members. Pro covers 15 databases, 250 GB and 15 members. Business covers 30 databases, 500 GB and 50 members. Enterprise is custom-priced with unlimited usage, SSO / SAML, and SLA & onboarding. Each use-case page suggests a starting point, and the comparison pages show the signals that it's time to move up.",
        ],
      },
      {
        heading: "What changes as a team grows",
        body: [
          "Backup needs tend to shift as an organization grows. A two-person team mostly worries about whether a nightly copy exists. A team of twenty worries about who can download that copy, whether failures reach the right person, and whether anyone has actually practised a restore. A larger organization adds questions from customers and auditors about evidence, separation of duties and identity management.",
          "Each stage maps to features you can adopt gradually. Early on, per-project schedules and failure emails cover most needs. As more people join, member invites, per-role permissions and the audit log become important. Later, scheduled reports give leadership a regular view, and Enterprise adds SSO / SAML and SLA & onboarding for organizations that need them.",
        ],
        bullets: [
          "Small teams: schedules, retention and failure alerts first.",
          "Growing teams: roles, invites and the audit log.",
          "Larger organizations: scheduled reports, SSO / SAML and agreed service terms.",
        ],
      },
      {
        heading: "Mistakes that show up in every use case",
        body: [
          "Whatever the team shape, the same few mistakes appear again and again. Backups are set up once and never reviewed. One person holds all the knowledge about restores. The application's own credentials are reused for backups, so a routine password change silently breaks them. Retention is copied from a blog post instead of being agreed with the people who own the data.",
          "None of these needs a large project to fix. A short weekly look at the digest, a named owner for each project, a dedicated backup account per source and a written retention decision go a long way. The individual use-case pages show how these habits fit the way each type of team already works.",
        ],
      },
    ],
    faqs: [
      { q: "Can one organization cover several use cases at once?", a: "Yes. Projects let you group sources with their own schedule and retention, so a single organization can protect production databases, internal tools and code repositories under different rules. If you need hard separation, for example between clients, separate organizations each get their own dedicated, isolated database." },
      { q: "Which use-case page should I read first?", a: "Start with the page closest to who will own backups day to day rather than the size of the company. An agency should read the agencies page even if it is small, and a DBA inside a large company will get more from the database administrators page than the engineering leaders page." },
    ],
  },
  "/industries": {
    sections: [
      {
        heading: "Common ground across industries",
        body: [
          "The causes of data loss look much the same in every sector: human error, failed migrations, bad deployments, compromised credentials, ransomware and provider incidents. What differs is which data matters most, how long you need to keep copies, and who needs to see the evidence. The industry pages above look at those differences in general terms and show how scheduled, encrypted, isolated and audited backups apply.",
          "These pages don't make regulatory or compliance claims. Retention periods, data-residency requirements and audit obligations depend on your jurisdiction and contracts, so treat each page as a starting point for a conversation with your compliance team. For details these pages can't confirm, such as hosting location or attestation reports, contact sales.",
        ],
      },
      {
        heading: "Questions worth answering first",
        body: ["Before choosing schedules and retention, most teams benefit from writing down a few answers. The industry pages help you work through them for your sector."],
        bullets: [
          "Which systems would stop the business if their data were lost today?",
          "How much data loss, measured in time, is acceptable for each one?",
          "How long must copies be kept, and who decides?",
          "Who should be able to download backups, and who should only see status?",
          "How will you show an auditor or customer that backups ran and were reviewed?",
        ],
      },
      {
        heading: "Mapping data types to protection choices",
        body: [
          "Most organizations hold a mix of data with very different value. Transactional records, such as orders, payments or bookings, change constantly and are expensive to lose even for an hour. Reference data, such as product catalogues or course content, changes slowly. Source code lives in repositories and changes in bursts around releases. Files and media in object storage can be large and grow steadily.",
          "Grouping these into separate projects lets each follow a schedule and retention policy that fits. Fast-changing records can be backed up often with shorter retention for frequent copies, while slower data can be backed up less often but kept longer. The cron reference on this site shows common cadences and their trade-offs, which helps turn these choices into concrete schedules.",
        ],
        bullets: [
          "Transactional databases: frequent schedules, clear restore ownership.",
          "Reference and content data: less frequent schedules, longer retention.",
          "Repositories: regular copies independent of the hosting provider.",
          "Object storage: watch growth against your storage quota.",
        ],
      },
      {
        heading: "Working with your compliance team",
        body: [
          "Industry rules and customer contracts often say how long data must be kept, who may access it and what records must exist. Those requirements differ by country, sector and contract, so these pages deliberately avoid stating them. The practical step is to bring your compliance or legal team a short summary of what the backup setup can show, then let them decide what it needs to do.",
          "From Data Safeguard's published features, that summary can include per-project retention policies, AES-256-GCM encryption at rest, write-only credentials, a dedicated isolated database per organization, per-role permissions, a complete audit log and scheduled reports. Anything beyond that, such as hosting location or formal attestations, should be confirmed with sales before it goes into a compliance document.",
        ],
      },
    ],
    faqs: [
      { q: "Does Data Safeguard make my organization compliant with industry rules?", a: "No backup tool can make an organization compliant on its own. Compliance depends on your policies, processes and contracts. These pages describe published features that can support your controls, such as retention, encryption and audit logging. Consult your compliance team about what your obligations require." },
      { q: "My industry is not listed. Is the product still a fit?", a: "Probably, if your data lives in the supported sources: MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean or Amazon S3. The industry pages share the same underlying features, so read the one closest to your situation and adapt the questions. Contact sales if you have specific requirements to confirm." },
    ],
  },
  "/faq": {
    sections: [
      {
        heading: "How these answers are written",
        body: [
          "Every answer in this FAQ comes from Data Safeguard's published product information: the features, supported sources, plan limits and app areas described across this site. Where a question goes beyond what has been published, such as data residency, specific restore mechanics or billing terms, the answer says so and suggests contacting sales rather than guessing. That keeps the FAQ trustworthy, even when the honest answer is \"we need to confirm\".",
          "The topics above are grouped the way most evaluations go: getting started and pricing first, then security and supported sources, then scheduling, restores, team access and reporting, and finally organizations and billing.",
        ],
      },
      {
        heading: "Can't find your answer?",
        body: [
          "Try the site search, which covers every page including the guides, glossary and learning articles. For questions about Enterprise (unlimited usage, SSO / SAML, SLA & onboarding), security reviews or anything specific to your environment, the contact page reaches the sales team. You can also create a free organization and explore the app directly: the Free plan needs no credit card.",
        ],
      },
      {
        heading: "The questions most evaluations come down to",
        body: [
          "Most backup evaluations reduce to a handful of questions. Does it support the sources we actually run? Can we control how often backups happen and how long they are kept? Is the data protected, and who can reach it? Will we find out quickly when something fails? Can we get data back when we need it? And what will it cost as we grow? The topic pages above answer each of these from published information.",
          "In short: supported sources are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3. Schedules use cron and retention is set per project, with jobs running and verifying automatically. Backups are encrypted at rest with AES-256-GCM, credentials are write-only and every organization has its own isolated database. Failures trigger email alerts, and storage-quota warnings and a weekly digest keep you informed.",
        ],
        bullets: [
          "Sources: see Sources and integrations.",
          "Schedules and retention: see Scheduling and retention.",
          "Protection and access: see Security and encryption, and Team and access.",
          "Visibility: see Alerts and reports.",
          "Cost: see Pricing and plans, and Account and billing.",
        ],
      },
      {
        heading: "Using the FAQ during an evaluation",
        body: [
          "If you are assessing Data Safeguard for a team, the FAQ works well as a checklist. Go through each topic, note which answers settle your question, and mark the ones that say to contact sales. Those marked items become a short, focused list for a single conversation instead of an open-ended call.",
          "Pair the FAQ with hands-on testing where you can. Questions about the workflow, such as how projects group sources or how alerts arrive, are often answered faster by connecting a test database on the Free plan than by reading. Questions about contracts, hosting or Enterprise terms are the ones that genuinely need a conversation.",
        ],
      },
    ],
    faqs: [
      { q: "How do I know if an answer here is current?", a: "Answers are based on Data Safeguard's published product information. Plans, limits and features can change over time, so check the pricing page for current plan details and contact sales before relying on any answer for a contract or formal review." },
      { q: "Why do some answers say to contact sales?", a: "Some questions, such as hosting location, specific restore mechanics or contract terms, go beyond what has been published. Rather than guess, those answers point you to sales so you get a confirmed response. It keeps the FAQ accurate, even when the honest answer is that something needs checking." },
      { q: "What should I read after the FAQ?", a: "If you are still deciding, read the security page and the plan comparison pages. If you are ready to set things up, the get-started page explains what to prepare, and the guides cover each supported source in more depth, including scheduling, credential security and restore checklists." },
    ],
  },
  "/cron": {
    sections: [
      {
        heading: "How to read a cron expression",
        body: [
          "A standard cron expression has five fields separated by spaces: minute, hour, day of month, month and day of week. An asterisk means every value, a comma lists several values, a hyphen gives a range, and a slash sets a step. So 0 2 * * * means minute 0 of hour 2 on every day, which is 2:00 every night, and */15 * * * * means every fifteen minutes.",
          "Two details cause most surprises. First, the schedule runs in a particular time zone, so confirm which one applies before choosing an hour. Second, when both day of month and day of week are restricted, many cron implementations run the job if either one matches, not only when both do. The syntax reference page covers these rules in more detail.",
        ],
        bullets: [
          "Field order: minute, hour, day of month, month, day of week.",
          "* every value, , a list, - a range, / a step.",
          "Check the time zone before picking an hour.",
          "Be careful combining day-of-month and day-of-week.",
        ],
      },
      {
        heading: "Choosing a cadence for backups",
        body: [
          "The right schedule starts from how much data you can afford to lose, often called the recovery point objective. If losing a day of changes would be acceptable, a nightly backup may be enough. If losing even an hour would hurt, you need a more frequent schedule. Work this out per system, because a busy order database and an internal wiki rarely need the same answer.",
          "Frequency has costs. More backups mean more storage, more load on the source and more copies to manage under retention. A common pattern is to run frequent backups with short retention and less frequent ones kept for longer. In Data Safeguard, cron schedules and retention policies are set per project, so each group of sources can follow its own cadence.",
        ],
      },
      {
        heading: "Common scheduling mistakes",
        body: [
          "Many teams schedule every job at midnight, so backups, maintenance tasks and reports all compete for resources at once. Spreading start times by a few minutes or hours is a simple fix. Another frequent mistake is assuming a schedule is running because it was set up once. A failure alert or a quick look at recent history is the only real confirmation.",
          "Finally, schedules drift out of date. A cadence chosen when a database was small may be too slow once it carries real traffic, or a job may still target a source that has since moved. Review schedules whenever a system changes significantly, not only when something breaks.",
        ],
      },
    ],
    faqs: [
      { q: "Which schedule should I start with?", a: "For most production databases, a nightly backup during a quiet period, such as the daily-at-2am pattern, is a reasonable starting point. Then ask how much data loss would be acceptable. If the answer is less than a day, move to a more frequent cadence such as every six or every four hours." },
      { q: "Can different sources use different schedules?", a: "Yes. In Data Safeguard, the cron schedule and retention policy are set per project, so group sources that should share a cadence into the same project and give other sources their own project and schedule." },
      { q: "How do I know a scheduled backup actually ran?", a: "Do not rely on the schedule alone. Data Safeguard sends email alerts when a job fails and a weekly digest of activity, and Backup History shows the backups taken. Checking these regularly confirms that the schedule is doing what you expect." },
    ],
  },
  "/": {
    sections: [
      {
        heading: "Why automated backups matter",
        body: [
          "Data rarely disappears in a dramatic way. More often a migration goes wrong, a script deletes the wrong rows, a credential is compromised or a provider has an incident. In each case the question is the same: is there a recent, intact copy, and can the team get it back? Manual or ad hoc backups tend to answer that question badly, because they depend on someone remembering to run them and checking that they worked.",
          "Data Safeguard replaces that habit with a system. Each project has its own cron schedule and retention policy, jobs run and verify automatically, and failures trigger an email alert. A weekly digest and reports give a regular view of what happened, so backups become something you review rather than something you hope is working.",
        ],
      },
      {
        heading: "Who Data Safeguard is built for",
        body: [
          "The platform suits teams whose important data lives in MySQL, PostgreSQL or MongoDB databases, GitHub repositories, DigitalOcean or Amazon S3. That includes startups protecting a first production database, SaaS teams with several environments, agencies and service providers managing data for many clients, and engineering leaders who need visibility and accountability across teams.",
          "Because every organization has its own dedicated, isolated database, and access is controlled with per-role permissions, member invites and a complete audit log, the same product works for a small team and for an organization with several groups that need clear separation.",
        ],
        bullets: [
          "Startups and small teams protecting core production data.",
          "SaaS and platform teams with multiple environments.",
          "Agencies and service providers handling client data.",
          "Engineering leaders who need evidence that backups run.",
        ],
      },
      {
        heading: "Getting started in practice",
        body: [
          "A sensible first step is to list the systems that would hurt most to lose, then connect the most important one on the Free plan, which includes 3 databases, 10 GB of storage and 3 members with no credit card. Set a schedule and retention policy for its project, confirm who receives failure emails and check the first backups appear in Backup History.",
          "From there, add the remaining sources, invite teammates with appropriate roles and walk through the Restore Guide together, so recovery does not depend on one person. When you need more sources, storage or members, Pro, Business and Enterprise plans raise those limits.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need to write backup scripts to use Data Safeguard?", a: "No. You connect a source, choose a cron schedule and retention policy for its project, and jobs run and verify automatically. That removes the need to maintain your own scripts and scheduled tasks for the supported sources, although keeping a tested restore procedure is still your team's responsibility." },
      { q: "Can my whole team use it?", a: "Yes. You can invite members and give each one a role with the permissions they need, and every action is recorded in the audit log. The Free plan includes 3 members, Pro 15, Business 50 and Enterprise is unlimited." },
    ],
  },
};
