import type { Extra, FAQ } from "../types";

// Expansion content for core product pages. Product statements are limited to
// the verified facts in docs/source-content-inventory.md and
// docs/application-interface-audit.md. Everything else is general practice.
export const extra: Record<string, Extra> = {
  "/features": {
    sections: [
      {
        heading: "The problems these features are built to remove",
        body: [
          "Most backup failures are not dramatic. A cron job on a forgotten server stops running after an upgrade, a dump script fills a disk, or the one engineer who knew where the copies lived changes teams. Nobody notices until a restore is needed. The six Data Safeguard features target these quiet failure modes: scheduling and verification replace ad hoc scripts, retention stops storage creeping upward, and alerts make a failed job visible the same day.",
          "The other half of the problem is trust. A backup holds a full copy of your most sensitive data, so a careless backup system can become the easiest way to leak it. That is why encryption at rest, write-only credentials, a dedicated database per organization, role-based permissions and an audit log sit alongside the scheduling features rather than being treated as extras.",
        ],
      },
      {
        heading: "How the features fit together in a normal week",
        body: [
          "A typical rhythm looks like this. On day one, an administrator creates the organization, invites members and assigns roles. Sources are added in Databases and Repositories, with credentials encrypted as they are entered. Each project gets a cron schedule and a retention policy. From then on, jobs run and verify automatically, and Backup History fills up with a record of every backup taken.",
          "During the week, most people never open the app. Failure emails arrive only when something breaks, storage-quota warnings arrive only when usage is climbing, and the weekly digest gives a short summary of backup health. When someone does need data back, the Restore Guide and Downloads areas are the starting point, and the Audit Log records what was done.",
        ],
        bullets: [
          "Set up once: organization, members, roles, sources, schedules, retention.",
          "Runs unattended: scheduled jobs with automatic verification.",
          "Surfaces exceptions: failure alerts, quota warnings, weekly digest.",
          "Supports recovery: Backup History, Restore Guide, Downloads, Audit Log.",
        ],
      },
      {
        heading: "Questions to ask when evaluating any backup platform",
        body: [
          "Whether you choose Data Safeguard or something else, it helps to put the same questions to every option. Can each workload have its own schedule and retention, or is there one global setting? Can anyone read stored credentials back out? Who can download a backup, and is that action recorded? How will you find out that a job failed, and how quickly? What happens when storage runs short?",
          "Write your answers down before a trial, then check them against the product during the trial. A platform that cannot answer these clearly will be hard to rely on during an incident, when nobody has time to investigate how it behaves.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need to use every feature from day one?", a: "No. Most teams start with a single project, a schedule and a retention policy, then add members, roles and scheduled reports as more people get involved. The security features, such as encryption at rest and write-only credentials, apply without extra setup." },
      { q: "Which feature should I configure first?", a: "Start with scheduled backups for your most important source, because that is what actually produces protected copies. Set a retention policy at the same time so storage stays predictable, then confirm that failure emails reach the right people." },
      { q: "Are there features beyond the six listed here?", a: "The app also includes areas such as Projects, Backup History, Restore Guide, Downloads, Reports, Scheduled Reports, Plan & Usage and Google OAuth sign-in. If you need a capability not described on this site, contact sales to confirm whether it is available." },
    ],
  },

  "/features/scheduled-hands-free-backups": {
    sections: [
      {
        heading: "What breaks with hand-rolled backup scripts",
        body: [
          "Many teams begin with a shell script and a system crontab entry. It works until it quietly does not: the server is rebuilt and the crontab is lost, a password rotates and the script starts failing, or the output directory fills up. Because the script reports to nobody, the failure can go unnoticed for weeks. Spreading these scripts across several servers makes the problem worse, since nobody has a single view of what is protected.",
          "Scheduled backups in Data Safeguard move the schedule into one place. Each project carries its own cron schedule, jobs run and verify automatically, and every run is recorded in Backup History. A failed job triggers an email instead of failing silently.",
        ],
      },
      {
        heading: "Setting up a schedule step by step",
        body: [
          "Start by grouping sources into projects that share the same recovery needs. A production database that changes every minute and a documentation repository that changes weekly should not usually sit in the same project, because they deserve different cadences. Add the sources, then choose a cron expression for each project that reflects how much data you could afford to lose.",
          "After saving, watch the first few runs in Backups and Backup History rather than assuming success. Check that the timing matches what you expected, including the time zone, and that nothing overlaps with heavy batch work on the source. Once the pattern looks right, rely on failure emails and the weekly digest for ongoing oversight.",
        ],
        bullets: [
          "Group sources by recovery need, not by team or by technology.",
          "Pick cadence from how much data loss is acceptable (your RPO).",
          "Confirm the first runs land at the times you expect.",
          "Revisit schedules when a source's write volume changes.",
        ],
      },
      {
        heading: "General guidance on choosing a cadence",
        body: [
          "As general practice, frequency should follow the rate of change and the cost of losing it. Busy transactional databases often justify several backups a day, while configuration stores or archives may only need a daily or weekly run. Running more often than necessary uses storage and source resources without improving recovery, so match the schedule to real need.",
          "Avoid scheduling every job at the same minute, such as midnight on the hour. Staggering start times spreads load on shared infrastructure and makes it easier to read Backup History when investigating a problem. The cron reference pages on this site include common expressions you can adapt.",
        ],
      },
      {
        heading: "How scheduling works with the other features",
        body: [
          "A schedule only creates copies. Retention control decides how long they stay, which keeps storage within your plan. Alerts tell you when a scheduled run fails, and quota warnings tell you when the combination of cadence and retention is using more storage than expected. The Audit Log records changes made in the organization, which helps when someone asks why a schedule changed.",
          "Thinking about these together avoids a common mistake: tightening a schedule to run hourly without adjusting retention, then running into storage warnings a few weeks later.",
        ],
      },
    ],
    faqs: [
      { q: "Can different projects run on different schedules?", a: "Yes. Cron schedules are set per project, so a production database and a staging repository can run on different cadences within the same organization." },
      { q: "How do I know a scheduled job actually ran?", a: "Every backup taken is listed in Backup History, jobs are verified automatically, and failures trigger an email. The weekly digest also summarises backup health across the organization." },
      { q: "What cron syntax should I use?", a: "Data Safeguard schedules use cron expressions. The cron section of this site explains the five standard fields and gives ready-made examples such as nightly, hourly and weekday-only schedules that you can adapt." },
      { q: "Should I schedule backups during business hours?", a: "As a general rule, heavy backups are best placed in quieter periods for the source system. If your data changes constantly, more frequent smaller windows may suit better than one large nightly run. Test the effect on your source before settling on a pattern." },
    ],
  },

  "/features/retention-control": {
    sections: [
      {
        heading: "The cost of keeping everything forever",
        body: [
          "Without a retention policy, backups accumulate. Each scheduled run adds another copy, storage grows every week, and eventually you hit a quota or a bill that forces a rushed clean-up. Manual clean-ups are risky: under time pressure it is easy to delete the one older copy you would have needed after discovering a slow-burning data corruption.",
          "Retention control in Data Safeguard lets you define how long snapshots live for each project's policy. Older snapshots prune automatically, so storage stays lean without anyone deleting files by hand. Because retention is set alongside the schedule, the two decisions are made together instead of drifting apart.",
        ],
      },
      {
        heading: "Working out a retention window",
        body: [
          "A useful way to choose a window is to ask how long a problem might go unnoticed. An accidental table drop is usually spotted within hours. A bug that slowly corrupts records, or a bad migration that only affects some rows, may take weeks to surface. Your retention window should comfortably cover the longest plausible detection time for the data in that project.",
          "Then consider any business or contractual reasons for keeping copies longer, and check those with your compliance or legal team rather than guessing. Finally, multiply the expected size of each copy by the number of copies the window implies, and compare that with the storage in your plan.",
        ],
        bullets: [
          "How long could corruption go unnoticed for this data?",
          "Are there contractual or policy reasons to keep copies longer?",
          "Roughly how large is each copy, and how many will the window hold?",
          "Does the total fit within your plan's storage with headroom?",
        ],
      },
      {
        heading: "Common retention mistakes",
        body: [
          "One frequent mistake is using the same retention for every project. Short-lived staging data rarely needs the window that production records do, and treating them the same either wastes storage or under-protects production. Another is changing the schedule without revisiting retention: moving from daily to hourly multiplies the number of copies kept for the same window.",
          "A third mistake is ignoring storage-quota warnings. Data Safeguard sends these emails as storage approaches your plan's quota. Treat them as a prompt to review retention and cadence, and not only as a reason to upgrade.",
        ],
      },
    ],
    faqs: [
      { q: "What happens to snapshots older than my retention window?", a: "They are pruned automatically, which keeps storage lean and within your plan quota. Make sure the window is long enough before you rely on it, because pruned copies are no longer available for recovery." },
      { q: "Can production and staging have different retention?", a: "Retention is set per project's policy, so placing production and staging sources in separate projects lets each have its own window." },
      { q: "Is longer retention always safer?", a: "Not necessarily. Longer retention covers slower-to-detect problems but uses more storage and keeps sensitive data around longer. As general practice, choose the shortest window that still covers your realistic detection time and any obligations your compliance team identifies." },
      { q: "Where can I see how much storage retention is using?", a: "Plan & Usage shows your plan's limits and current usage, and storage-quota warning emails flag when you are approaching the limit." },
    ],
  },

  "/features/tenant-isolation": {
    sections: [
      {
        heading: "Why isolation matters for a backup service",
        body: [
          "A backup platform stores metadata about every source you protect: connection records, schedules, job history and member activity. In a shared-schema design, all customers' records live in the same tables and are separated by an identifier in each row. That works, but a single missed filter in a query can expose one customer's records to another.",
          "Data Safeguard gives each organization a dedicated, isolated database instead. Isolation at the database level is intended to prevent one organization's data from reaching another, which is a stronger boundary than relying on every query being written correctly. For teams handling client or regulated data, that boundary is an important part of the risk picture.",
        ],
      },
      {
        heading: "Deciding how many organizations you need",
        body: [
          "Because the organization is the unit of isolation, the first practical question is how to map your company onto organizations. Most single-company teams need one organization, with projects inside it for different applications or environments. Members are invited into that organization and given roles.",
          "Agencies and service providers who manage backups for several clients may prefer a separate organization per client, so each client's records sit in their own isolated database and their own member list. Before committing to either model, check how plan limits apply in your situation; contact sales to confirm the details for multi-organization setups.",
        ],
        bullets: [
          "One company, one team: usually one organization with several projects.",
          "Strict internal separation between business units: consider separate organizations.",
          "Managing client data: a separate organization per client keeps boundaries clear.",
        ],
      },
      {
        heading: "Isolation as one layer among several",
        body: [
          "Tenant isolation separates organizations from each other. Inside an organization, role-based permissions decide what each member can see and do, and the audit log records what happened. Backups themselves are encrypted at rest with AES-256-GCM, and credentials are write-only. Each control covers a different risk, and none of them replaces the others.",
          "When you review your own setup, think in the same layers: is the right data in the right organization, do members have only the roles they need, and does someone review the activity log from time to time?",
        ],
      },
    ],
    faqs: [
      { q: "Do I create an organization myself?", a: "Yes. You create your organization when you sign up, and invited teammates join it through their invitation link. Each organization gets its own isolated database." },
      { q: "Does isolation mean members of my organization cannot see each other's work?", a: "No. Isolation separates organizations from one another. Within your organization, what each member can see and do is controlled by per-role permissions." },
      { q: "Where is the isolated database hosted?", a: "This site does not publish hosting locations or data-residency details. Contact sales to confirm where data is stored if residency matters for your organization." },
    ],
  },

  "/features/encrypted-vaults": {
    sections: [
      {
        heading: "Two different secrets to protect",
        body: [
          "A backup system holds two kinds of sensitive material. The first is the backup data itself, which is often a complete copy of a production database or repository. The second is the set of credentials used to reach your sources. Losing either is serious, and they call for different protections.",
          "Data Safeguard encrypts backups at rest with AES-256-GCM, an authenticated encryption mode that protects both confidentiality and integrity of the stored data. Credentials are handled separately: they are encrypted as you enter them and are write-only, meaning they can be replaced but are never displayed again to anyone.",
        ],
      },
      {
        heading: "Preparing credentials before you connect a source",
        body: [
          "Write-only credentials remove the risk of someone reading a password back out of the dashboard, but they do not decide how powerful that password is. As general practice, create a dedicated account for backups on each source rather than reusing an administrator login. Give it only the permissions needed to read the data being backed up.",
          "Store the original in your team's password manager or secrets vault, because Data Safeguard will not show it again. When you rotate a credential on the source, update it in the app straight away, then watch the next scheduled run to confirm it succeeds.",
        ],
        bullets: [
          "Create a dedicated, read-focused account for each source.",
          "Keep the original secret in your own password manager.",
          "Rotate on a schedule your security policy sets, and update the app the same day.",
          "Remove accounts on the source when a connection is retired.",
        ],
      },
      {
        heading: "What encryption at rest does and does not cover",
        body: [
          "Encryption at rest protects stored data if the underlying storage is accessed outside the application. It does not stop an authorised member of your organization from downloading a backup they are permitted to download. That is why encryption works alongside role-based permissions, which control who can reach Downloads, and the audit log, which records activity.",
          "Being clear about this distinction helps when answering security questionnaires. Describe encryption, access control and activity logging as separate controls, each with its own purpose. For details beyond those published here, such as key management practices, contact sales.",
        ],
      },
    ],
    faqs: [
      { q: "Can an administrator view a saved database password?", a: "No. Credentials are write-only. They are encrypted on entry and never exposed again, though they can be replaced with a new value." },
      { q: "What does GCM add over plain AES-256?", a: "Galois/Counter Mode is an authenticated encryption mode. In general terms, it lets the system detect whether encrypted data has been altered, in addition to keeping it confidential." },
      { q: "How are encryption keys managed?", a: "Key management details are not published on this site. Contact sales to confirm how keys are handled if your security review requires it." },
      { q: "I lost the password I entered. Can Data Safeguard recover it?", a: "No, because credentials are write-only. Reset the password on the source system, then enter the new value in the app." },
    ],
  },

  "/features/roles-rbac-and-audit": {
    sections: [
      {
        heading: "Why backups need tight access control",
        body: [
          "Anyone who can download a backup can usually read everything in it. Anyone who can change a schedule or retention policy can, deliberately or by mistake, stop protection or shorten the history you rely on. Those are powerful actions, and in many teams they end up available to everyone simply because the backup tool had one shared login.",
          "Data Safeguard uses granular per-role permissions, so each member sees and does only what their role allows. Members are added by email invitation, and the activity log records what happened in the organization. Together these let you give people the access they need without handing everyone full control.",
        ],
      },
      {
        heading: "Designing roles for a backup team",
        body: [
          "Start by listing the tasks people actually perform: connecting sources, editing schedules and retention, reviewing history, downloading backups, managing members and reviewing usage. Then group them by who needs them. Often a small number of administrators manage sources and members, engineers review jobs and follow the Restore Guide, and managers only need reports.",
          "Apply least privilege as a general rule: grant the narrowest role that lets someone do their job, and raise it only when a real need appears. Review membership regularly, and remove people promptly when they leave the team.",
        ],
        bullets: [
          "Keep the number of full administrators small.",
          "Limit who can reach Downloads to people who perform restores.",
          "Review the member list on a regular cadence, such as quarterly.",
          "Offboard leavers on their last day, not weeks later.",
        ],
      },
      {
        heading: "Using the audit log in practice",
        body: [
          "An audit log is only useful if someone reads it. A light routine works for most teams: glance at recent activity during a weekly review, and look more closely after any incident or unexpected change. When a schedule changes or a backup is downloaded, the log gives reviewers a single history to inspect rather than relying on memory.",
          "The log also helps with internal reviews and customer security questionnaires, because you can show how activity is recorded. Your compliance team should decide what review evidence is needed for your situation.",
        ],
      },
    ],
    faqs: [
      { q: "How do new teammates join?", a: "An administrator invites them by email. They accept through the invitation link and join the organization with the role they were given." },
      { q: "Can I limit who downloads backups?", a: "Access is granted by role, and the Downloads area is available to authorised members. Assign roles so only people who perform restores have that access." },
      { q: "Does my plan limit the number of members?", a: "Yes. Free includes 3 members, Pro 15, Business 50 and Enterprise is unlimited. Plan & Usage shows how many seats you are using." },
      { q: "Does Data Safeguard support SSO?", a: "The app supports Google OAuth sign-in, and the Enterprise plan lists SSO / SAML. Contact sales to confirm SAML details for your identity provider." },
    ],
  },

  "/features/alerts-and-reports": {
    sections: [
      {
        heading: "Silent failure is the real risk",
        body: [
          "The most dangerous backup is the one everyone assumes is running. A job can fail because a password rotated, a source moved or storage filled up, and without notification nobody finds out until they try to restore. Good alerting turns that hidden risk into a visible, fixable task on the same day.",
          "Data Safeguard sends an email when a backup fails, warns you as storage approaches your plan's quota, and sends a weekly digest of backup health. The app also includes Reports and Scheduled Reports for summaries you can share beyond the engineering team.",
        ],
      },
      {
        heading: "Responding to each type of message",
        body: [
          "Treat a failure email as a task with an owner. Check Backup History to see whether it was a single failure or a pattern, look for recent changes such as credential rotation or network changes on the source, fix the cause, and confirm the next run succeeds. If failures repeat, it is worth recording what changed in your own runbook.",
          "A storage-quota warning is a planning signal rather than an emergency. Review retention windows, check whether a schedule was recently tightened, and look for sources that grew unexpectedly. Only then decide whether a larger plan is the right answer. The weekly digest is the place to spot slower trends before they become alerts.",
        ],
        bullets: [
          "Failure email: investigate, fix, confirm the next run.",
          "Quota warning: review retention and cadence, then consider plan size.",
          "Weekly digest: look for trends and recurring issues.",
          "Scheduled reports: share status with stakeholders without manual work.",
        ],
      },
      {
        heading: "Keeping alerts useful",
        body: [
          "Alert fatigue sets in when people receive messages they cannot act on. Members can manage their own email preferences, so encourage each person to receive what is relevant to their role. As general practice, make sure at least two people receive failure emails for production sources, so a holiday does not leave alerts unread.",
          "Fix recurring causes rather than learning to ignore them. A failure that repeats every week trains a team to skim past the alert that eventually matters.",
        ],
      },
    ],
    faqs: [
      { q: "Will I be told before I run out of storage?", a: "Yes. Data Safeguard sends storage-quota warning emails as usage approaches your plan's limit, giving you time to adjust retention or change plans." },
      { q: "What is the difference between the weekly digest and scheduled reports?", a: "The weekly digest is an email summary of backup health. Reports and Scheduled Reports are app features for producing summaries of backup activity, with scheduled reports delivered on a cadence you choose." },
      { q: "Can alerts go to Slack or a paging tool?", a: "The verified notification channel is email. Contact sales to confirm whether other channels are available." },
    ],
  },

  "/integrations": {
    sections: [
      {
        heading: "Why one place for every source",
        body: [
          "Most teams protect different systems with different tools: a script for MySQL, a cloud provider's snapshot setting for a server, nothing at all for code. Each tool has its own schedule, its own alerting (or none) and its own idea of retention. When something goes wrong, the first job is working out which tool covered what.",
          "Data Safeguard brings MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3 into one scheduling and retention model, with Google Drive, DigitalOcean and AWS S3 appearing as storage options in the app. Every job is recorded in Backup History, failures produce email alerts, and the same roles and audit log apply to every source.",
        ],
      },
      {
        heading: "A preparation checklist that applies to every source",
        body: [
          "Whatever you connect, the groundwork is similar. Decide which project the source belongs to, based on how often it changes and how long its copies should be kept. Create a dedicated account on the source with the minimum permissions needed for backups, and keep the original credential in your own secrets manager, because Data Safeguard stores credentials write-only.",
          "Check network reachability before you start: if the source only accepts connections from approved addresses, confirm what needs to be allowed with your network team and contact sales if you need connection details. Finally, agree who owns the source's backups and who should receive failure emails.",
        ],
        bullets: [
          "Choose the project and its schedule and retention.",
          "Create a least-privilege backup account on the source.",
          "Store the original secret in your own password manager.",
          "Confirm network access rules with your network team.",
          "Name an owner and alert recipients for the source.",
        ],
      },
      {
        heading: "Sources versus storage targets",
        body: [
          "It helps to keep two roles apart. A source is something you back up, such as a database or repository. A storage target is where backup copies are kept. On the verified product information, MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3 are listed as sources, while the app's settings include AWS S3, DigitalOcean and Google Drive storage.",
          "Keeping backups in a different place from the original data is a long-standing general principle, often summarised as the 3-2-1 rule. Think about where your copies live relative to the systems they protect when choosing storage settings.",
        ],
      },
    ],
    faqs: [
      { q: "Is my database engine or service supported if it is not listed?", a: "The verified sources are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3. For anything else, contact sales to confirm before planning around it." },
      { q: "Do all sources count toward the database limit on my plan?", a: "Plans are published with database limits of 3, 15, 30 or unlimited. Contact sales to confirm exactly how repositories and cloud sources are counted against plan limits." },
      { q: "Can I mix databases and repositories in one project?", a: "Projects group sources and carry their own cron and retention policies. As general guidance, group sources that share the same recovery needs, whatever their type." },
    ],
  },

  "/integrations/mysql": {
    sections: [
      {
        heading: "Replication and managed snapshots are not the same as backups",
        body: [
          "Many MySQL deployments already have a replica, and some run on managed services that take provider snapshots. Both are useful, but neither is a complete backup strategy. A replica faithfully copies mistakes: a DROP TABLE or a bad UPDATE on the primary arrives on the replica moments later. Provider snapshots usually live in the same account as the database, so an account problem can affect both.",
          "An independent, scheduled backup with its own retention gives you a copy that is separate from the live system and its replicas. With Data Safeguard, that copy is encrypted at rest, recorded in Backup History and covered by failure alerts.",
        ],
      },
      {
        heading: "Preparing MySQL for a backup connection",
        body: [
          "As general practice, create a dedicated MySQL user for backups rather than using root or an application account. Logical backups typically need read access to the schemas being copied, and depending on what you include, privileges related to views, triggers, routines or events. Grant only what your backup scope requires, and restrict the user to the hosts it will connect from where possible.",
          "Check the size of your largest tables and the busiest times on the server before choosing a schedule. Large logical backups can add read load, so a quieter window is usually a better choice. Keep the new password in your secrets manager before entering it, since Data Safeguard will not display it again.",
        ],
        bullets: [
          "Create a dedicated backup user; never reuse root.",
          "Grant read-focused privileges limited to the schemas in scope.",
          "Restrict the user's allowed hosts where your setup permits.",
          "Note table sizes and peak hours before scheduling.",
          "Confirm network access from the backup service with your network team.",
        ],
      },
      {
        heading: "Suggested policies for common MySQL workloads",
        body: [
          "For a busy e-commerce or SaaS primary database, teams often choose several backups a day with a retention window long enough to catch slow data problems, such as a few weeks. For internal tools or reporting databases that are rebuilt from other systems, a daily backup and a shorter window may be enough. Staging databases can often be kept for days rather than weeks.",
          "Place each of these in its own project so schedules and retention can differ. Treat these patterns as starting points and adjust them to your own recovery objectives and storage budget.",
        ],
      },
    ],
    faqs: [
      { q: "Which MySQL privileges does Data Safeguard need?", a: "The exact privileges are not published on this site. As a general rule, start with read-focused privileges on the schemas you want to back up and contact sales to confirm the required grants." },
      { q: "Will the backup lock my tables?", a: "How a backup affects locking depends on the method and storage engine, and the internal method is not published here. Test against a staging copy and schedule production backups for quieter periods." },
      { q: "How do I restore a MySQL backup?", a: "Start with the Restore Guide in the app, which walks your team through recovery, and use Downloads to retrieve the backup artifact. Practise on a non-production server before you need it." },
    ],
  },

  "/integrations/postgresql": {
    sections: [
      {
        heading: "Risks a separate PostgreSQL backup protects against",
        body: [
          "PostgreSQL is reliable, but the data in it is exposed to everyday risks: a migration that drops the wrong column, an application bug that overwrites rows, a compromised account that deletes records, or a cloud account problem that affects the server and its snapshots together. Streaming replicas copy these changes almost immediately, so they do not help with logical mistakes.",
          "A scheduled backup kept outside the database server, with a retention window that reaches back past the mistake, is what lets you recover. Data Safeguard runs those jobs on a per-project cron schedule, verifies them automatically and emails you if one fails.",
        ],
      },
      {
        heading: "Preparing a PostgreSQL role for backups",
        body: [
          "Create a dedicated login role for backups. In general, a logical backup needs to read every table, sequence and schema in scope, so the role needs SELECT and USAGE privileges on those objects. Recent PostgreSQL versions include a predefined pg_read_all_data role that grants read access broadly; whether to use it or narrower grants is a decision for your database team.",
          "Review pg_hba.conf or your managed service's network rules so the role can connect only from where it should. Note the database size, the number of databases on the server and the busiest hours, then choose a cadence. Store the password in your own vault, because credentials in Data Safeguard are write-only.",
        ],
        bullets: [
          "Create a dedicated login role; avoid the postgres superuser.",
          "Grant read access only to the schemas and databases in scope.",
          "Limit where the role can connect from.",
          "Record database sizes and peak hours.",
          "Rotate the password on your normal schedule and update the app the same day.",
        ],
      },
      {
        heading: "Policy suggestions by environment",
        body: [
          "Production databases behind customer-facing applications usually justify more than one backup a day and a retention window measured in weeks. Analytics or reporting replicas that can be rebuilt may need less. Development databases often need only a short window, if any. Splitting these into separate projects lets each keep its own schedule and retention.",
          "As the database grows, revisit the plan. A schedule chosen at a few gigabytes may need adjusting at a few hundred, both for source load and for storage. Storage-quota warnings and Plan & Usage help you see that growth early.",
        ],
      },
    ],
    faqs: [
      { q: "Does Data Safeguard support point-in-time recovery for PostgreSQL?", a: "Point-in-time recovery is not among the published capabilities. Data Safeguard provides scheduled backups with retention. Contact sales if your recovery objectives depend on point-in-time recovery." },
      { q: "Does it use pg_dump internally?", a: "The internal backup method is not published. pg_dump is the standard PostgreSQL tool for logical backups in general, but do not assume a specific tool; contact sales if you need to know." },
      { q: "Can I back up several PostgreSQL databases on one server?", a: "Each connection you add counts as a source in your workspace. Contact sales to confirm how multiple databases on one server count toward your plan's database limit." },
    ],
  },

  "/integrations/mongodb": {
    sections: [
      {
        heading: "Why replica sets do not replace backups",
        body: [
          "MongoDB replica sets provide high availability: if a member fails, another takes over. They do not protect against mistakes. A deleteMany with the wrong filter, an update that rewrites a field across a collection, or a dropped collection is applied to every member of the set. Flexible schemas also make it easy for application bugs to write malformed documents without any error.",
          "An independent backup on a schedule, retained long enough to reach back before the problem, is what restores the data. Data Safeguard brings MongoDB into the same schedule, retention, encryption and alerting model as your SQL databases and repositories.",
        ],
      },
      {
        heading: "Preparing MongoDB for backups",
        body: [
          "As general practice, create a dedicated database user for backups. MongoDB includes a built-in backup role intended for this purpose, and a read-focused role on specific databases may be enough for narrower scopes. Choose the approach your database team is comfortable with, and avoid using a cluster administrator account.",
          "If you run a replica set, discuss with your team whether backups should read from a secondary to reduce load on the primary, and check how your connection string expresses that. Note collection sizes and peak periods, confirm network access, and store the password in your own vault before entering it.",
        ],
        bullets: [
          "Create a dedicated backup user; avoid admin accounts.",
          "Scope roles to the databases you need to protect.",
          "Prepare a connection string that reflects your topology.",
          "Confirm IP access lists or firewall rules.",
          "Record collection sizes and busy periods.",
        ],
      },
      {
        heading: "Policies for document workloads",
        body: [
          "Collections that hold user-generated content or orders usually deserve frequent backups and a retention window long enough to catch slow problems. Caches, session stores and collections rebuilt from other systems may not need backing up at all, which saves storage. Separate high-value and low-value data into different projects where possible.",
          "Because document sizes can grow quickly, watch storage use in Plan & Usage during the first weeks and treat storage-quota warnings as a reason to review what is included.",
        ],
      },
    ],
    faqs: [
      { q: "Does Data Safeguard support MongoDB Atlas?", a: "MongoDB is a verified source. Contact sales to confirm support for a specific hosting option such as Atlas and any network requirements." },
      { q: "Do I need to back up every collection?", a: "Not always. As a general rule, back up data that cannot be rebuilt from elsewhere, and leave out caches or derived collections if your setup allows it." },
      { q: "Is oplog-based recovery available?", a: "Oplog-based point-in-time recovery is not among the published capabilities. Data Safeguard provides scheduled backups with retention. Contact sales if you need more detail." },
    ],
  },

  "/integrations/github": {
    sections: [
      {
        heading: "Hosted Git is not a backup",
        body: [
          "It is easy to assume that because code lives on GitHub and on developers' laptops, it is safe. In practice, local clones are incomplete and out of date, and the hosted copy can still be lost: a repository is deleted by mistake, a force-push rewrites history on a shared branch, an account is compromised, or access to an organization is lost. Recovering from these depends on having a copy outside the platform.",
          "Data Safeguard lets you schedule GitHub repository backups next to your database jobs, with the same retention, encryption at rest and failure alerts. Keeping code and data backups together also simplifies planning a full recovery.",
        ],
      },
      {
        heading: "Preparing GitHub access",
        body: [
          "As general practice, use a token or account dedicated to backups rather than a developer's personal credentials, so access does not break when someone leaves. Give it read access only to the repositories you intend to protect. Fine-grained tokens let you limit both repositories and permissions; ask your GitHub organization owners which approach they allow.",
          "Make a list of repositories to include and note which are critical. Record the token's expiry date in your team calendar, because an expired token is a common cause of failed jobs. When you replace it, update the app straight away, since stored credentials are write-only and cannot be viewed.",
        ],
        bullets: [
          "Use a dedicated token or machine account, not a personal login.",
          "Grant read-only access to the repositories in scope.",
          "Track token expiry and rotate before it lapses.",
          "List critical repositories and confirm each is included.",
        ],
      },
      {
        heading: "Choosing a schedule for repositories",
        body: [
          "Repositories usually change less often than production databases, so a daily backup is a common starting point. Very active monorepos may justify more frequent runs, while archived projects can be covered weekly. Retention for code is often longer than for databases, because history and old releases remain useful.",
          "Remember that a Git repository backup covers what Git stores. Hosted platform data such as issues, pull request discussions and settings is a separate matter; contact sales to confirm what is included.",
        ],
      },
    ],
    faqs: [
      { q: "Are issues and pull requests included in GitHub backups?", a: "This site only verifies GitHub as a repository source. Contact sales to confirm whether issues, pull requests or other platform metadata are included." },
      { q: "Do GitHub repositories count against the database limit?", a: "Plans publish database limits only. Contact sales to confirm how repositories count toward your plan." },
      { q: "What happens when my GitHub token expires?", a: "Scheduled jobs that depend on it will fail, and failure emails will tell you. Generate a new token and replace the credential in the app." },
    ],
  },

  "/integrations/digitalocean": {
    sections: [
      {
        heading: "Why an independent copy matters on DigitalOcean",
        body: [
          "DigitalOcean offers its own backup and snapshot options for Droplets and managed databases, and they are worth using. But they live inside the same cloud account as the resources they protect. A billing problem, a compromised account, an accidental project deletion or a team member with too much access can affect the original and its snapshots together.",
          "Data Safeguard lists DigitalOcean as a supported source, and DigitalOcean also appears as a storage option in the app. Adding DigitalOcean resources gives you a policy-driven copy with your own schedule and retention, visible in one dashboard with the rest of your backups.",
        ],
      },
      {
        heading: "Preparing your DigitalOcean account",
        body: [
          "As general practice, create an API token specifically for backups instead of reusing a personal or deployment token. Grant it only the scope the backup needs, and name it clearly so it is easy to identify and revoke later. If your team uses several DigitalOcean projects or teams, decide which resources belong in which Data Safeguard project.",
          "For managed databases hosted on DigitalOcean, the database itself is usually connected as a MySQL, PostgreSQL or MongoDB source, with trusted-source rules allowing the connection. Confirm with your network team and contact sales if you need connection details.",
        ],
        bullets: [
          "Create a dedicated, clearly named API token.",
          "Limit token scope to what backups need.",
          "Map DigitalOcean projects to Data Safeguard projects.",
          "Check trusted-source rules for managed databases.",
          "Keep the token in your secrets manager and track rotation.",
        ],
      },
      {
        heading: "Combining provider snapshots with Data Safeguard",
        body: [
          "A sensible approach is to keep the provider's snapshots for fast, whole-machine rollback and use Data Safeguard for independent, policy-driven copies with alerting and an audit trail. The two cover different scenarios. Write down which one you would reach for first in each type of incident, so nobody has to decide under pressure.",
          "If you also use DigitalOcean as a storage target, think about where your copies sit relative to the original resources, and keep the general principle of separating backups from the systems they protect in mind.",
        ],
      },
    ],
    faqs: [
      { q: "Can I back up Droplets directly?", a: "DigitalOcean is a verified source, but the exact resource types covered are not published here. Contact sales to confirm support for Droplets, volumes or other resource types." },
      { q: "Should I stop using DigitalOcean snapshots?", a: "Not necessarily. Provider snapshots and independent backups protect against different risks. Many teams keep both." },
      { q: "Can DigitalOcean be used as backup storage?", a: "DigitalOcean appears as a storage provider in the app's settings. Contact sales to confirm configuration details." },
    ],
  },

  "/integrations/amazon-s3": {
    sections: [
      {
        heading: "Durable storage is not the same as protected data",
        body: [
          "Amazon S3 is designed for very high durability, which means it is very good at not losing objects through hardware failure. It does not stop people or software from deleting or overwriting objects. A misconfigured lifecycle rule, a script with the wrong prefix, leaked access keys or ransomware with write access can all remove data that S3 would otherwise have kept safe.",
          "Data Safeguard lists Amazon S3 as a supported source, and AWS S3 also appears as a storage setting in the app. Bringing S3 into a scheduled, retained backup gives you a separate copy with its own history and failure alerts.",
        ],
      },
      {
        heading: "Preparing IAM access for backups",
        body: [
          "As general AWS practice, create a dedicated IAM identity for backups with a policy limited to the buckets and prefixes involved. Reading a bucket for backup typically needs list and get permissions on those resources; writing to a bucket used as storage needs put permissions on the target location. Avoid broad policies such as full S3 access across the account.",
          "If the bucket uses encryption with a customer-managed KMS key, the identity also needs permission to use that key. Record the bucket names, regions and any prefixes before you start, and store the access keys in your secrets manager, because Data Safeguard keeps credentials write-only.",
        ],
        bullets: [
          "Create a dedicated IAM identity for backups.",
          "Scope the policy to specific buckets and prefixes.",
          "Include KMS key permissions if buckets use customer-managed keys.",
          "Record bucket names, regions and prefixes.",
          "Rotate access keys on your normal schedule.",
        ],
      },
      {
        heading: "Policy suggestions and complementary S3 settings",
        body: [
          "Buckets holding user uploads or business documents usually deserve daily or more frequent backups and a long retention window. Buckets of build artifacts or logs that can be regenerated may not need backing up at all. Separate them into projects with their own schedules.",
          "S3's own features, such as versioning and object lock, can complement an independent backup. They are configured in AWS, not in Data Safeguard, and your team should decide whether they suit your buckets. Watch Plan & Usage closely at first, because object storage can be larger than expected.",
        ],
      },
    ],
    faqs: [
      { q: "Is S3 a source or a destination?", a: "Both appear in the verified material. Amazon S3 is listed as a backup source on the marketing site, and AWS S3 appears as a storage setting in the app." },
      { q: "Do I still need S3 versioning?", a: "Versioning and independent backups address different risks, and many teams use both. Whether to enable versioning is a decision for your AWS administrators." },
      { q: "Can I back up only part of a bucket?", a: "Scoping options are not published on this site. Contact sales to confirm whether prefixes can be selected." },
    ],
  },

  "/integrations/google-drive": {
    sections: [
      {
        heading: "When Drive makes sense as a backup destination",
        body: [
          "Google Drive appears in the Data Safeguard app as a storage destination. It is not listed as a backup source on the marketing site. For small teams that already pay for Google Workspace storage, using Drive as a place to keep backup copies can be convenient and keeps backups away from the systems they protect.",
          "Drive is a collaboration product first, though, so it needs more care than purpose-built object storage. Sharing settings, storage quotas and account ownership all affect whether backup copies stay safe and available.",
        ],
      },
      {
        heading: "Preparing a Drive account for backup storage",
        body: [
          "As general practice, do not store backups in an individual employee's personal Drive. If that person leaves and their account is removed, the files may go with it. Use an account or shared drive owned by the organization, with a clear owner and a small number of people able to manage it.",
          "Check your Workspace storage quota against the expected size of your backups, and remember that Data Safeguard's own plan storage limit is a separate number. Review sharing settings on the destination folder so it is not shared more widely than needed. Data Safeguard's app supports Google OAuth sign-in, but how Drive storage is authorised should be confirmed during setup.",
        ],
        bullets: [
          "Use an organization-owned account or shared drive, not a personal one.",
          "Restrict sharing on the backup folder.",
          "Compare Workspace storage with expected backup size.",
          "Name an owner responsible for the destination.",
        ],
      },
      {
        heading: "Retention and housekeeping",
        body: [
          "Data Safeguard's retention control prunes snapshots that pass the window you set, which helps keep storage use predictable. Avoid manually moving or renaming backup files in Drive, because tools that manage retention generally expect files where they left them.",
          "Review the destination from time to time: confirm the owning account is still active, sharing is still restricted and quota has headroom. A short checklist in your quarterly review is usually enough.",
        ],
      },
    ],
    faqs: [
      { q: "Can Data Safeguard back up my Google Drive files?", a: "Google Drive is verified only as a storage destination in the app, not as a backup source. Contact sales if you need to protect Drive content itself." },
      { q: "Does Drive storage count toward my Data Safeguard plan?", a: "This is not published on the site. Contact sales to confirm how storage limits apply when you use an external destination such as Google Drive." },
      { q: "Is Drive a good choice for large databases?", a: "It depends on your Workspace quota and file sizes. As a general rule, purpose-built object storage is often a better fit for very large or frequent backups." },
    ],
  },

  "/pricing": {
    sections: [
      {
        heading: "Sizing your plan in three numbers",
        body: [
          "Every Data Safeguard plan is defined by three published limits: the number of databases, the amount of backup storage and the number of members. Free covers 3 databases, 10 GB and 3 members at $0. Pro covers 15 databases, 250 GB and 15 members at $49 a month. Business covers 30 databases, 500 GB and 50 members at $199 a month. Enterprise is custom, with unlimited usage, SSO / SAML, an SLA and onboarding.",
          "To choose, count each of the three numbers for your team today, estimate where each will be in six to twelve months, and pick the plan where all three fit with some headroom. The plan is decided by whichever number you run out of first.",
        ],
        bullets: [
          "Databases: count every database you intend to protect, including staging if you back it up.",
          "Storage: estimate copy size multiplied by the number of copies your retention keeps.",
          "Members: count everyone who needs to sign in, including people who are not administrators.",
        ],
      },
      {
        heading: "Estimating storage before you start",
        body: [
          "Storage is the limit people most often misjudge, because it depends on schedule and retention as well as data size. A simple estimate is: approximate size of one backup, multiplied by backups per day, multiplied by the number of days retained, summed across sources. Compression can reduce real usage, but it varies widely by data type, so plan with a margin rather than counting on it.",
          "For example, a team protecting a database that produces backups of around 2 GB, backed up once a day and kept for 14 days, would plan for roughly 28 GB for that source alone. That already exceeds Free's 10 GB, so the team would either shorten retention or look at Pro. Running the same arithmetic for every source gives a defensible starting point.",
        ],
      },
      {
        heading: "What happens as you approach a limit",
        body: [
          "Data Safeguard sends storage-quota warning emails as usage approaches your plan's storage limit, and Plan & Usage shows current usage against each limit. Those warnings are the point to act: review retention windows and schedules first, because tuning them is often enough, and consider a larger plan if usage keeps rising for genuine reasons.",
          "For databases and members, the limit is a count, so you will know in advance when adding one more source or teammate would exceed it. Check Plan & Usage before onboarding a new team or adding a batch of sources.",
        ],
      },
      {
        heading: "Questions to settle before contacting sales",
        body: [
          "If you are considering Enterprise, prepare a short summary of your environment: number of sources by type, expected storage, number of people who need access, identity provider for SSO / SAML, and what you expect from an SLA. Having that ready makes the conversation faster and the quote more accurate.",
          "Also list any questions on billing terms, invoicing or how specific source types count toward limits. These details are not published on the site, so asking directly is the reliable route.",
        ],
      },
    ],
    faqs: [
      { q: "Which limit usually decides the plan?", a: "It varies by team. Teams with many small databases often hit the database count first, while teams with a few large databases and long retention tend to hit storage first. Check all three." },
      { q: "Can I change plans later?", a: "Plan & Usage shows your plan and usage. Contact sales to confirm how upgrades, downgrades and billing changes are handled." },
      { q: "Is there an annual discount?", a: "Published prices are monthly. Contact sales to confirm whether other billing terms are available." },
      { q: "Do all plans include encryption and audit logging?", a: "The security features described on this site, such as AES-256-GCM encryption at rest, write-only credentials, tenant isolation, RBAC and the audit log, are described as platform features. Contact sales to confirm any plan-specific differences." },
    ],
  },

  "/pricing/free-plan": {
    sections: [
      {
        heading: "A sizing walkthrough for the Free plan",
        body: [
          "Free includes 3 databases, 10 GB of backup storage and 3 members at $0, with no credit card required. Start by listing what you would protect: perhaps a production database for a side project, its staging copy and one more database. That fills the database allowance, so decide whether staging is really worth a slot or whether a repository or another production database matters more.",
          "Next, estimate storage. If each backup is around 300 MB, a daily schedule kept for 14 days uses about 4.2 GB per database. Two such databases fit comfortably; three would bring you close to the 10 GB limit. Shortening retention on less critical data, or backing it up less often, keeps you inside the plan.",
        ],
        bullets: [
          "List up to three databases in order of importance.",
          "Estimate size per backup, then multiply by the copies retained.",
          "Keep total storage comfortably under 10 GB.",
          "Choose up to three people who need to sign in.",
        ],
      },
      {
        heading: "Getting real value from a free account",
        body: [
          "Free is a full way to learn the workflow. It is more than a demo. Set up a project with a real cron schedule and retention policy, confirm jobs run and verify, and check that failure emails arrive. Walk through the Restore Guide and practise retrieving an artifact from Downloads on a test system. That rehearsal is worth more than any feature list.",
          "Use your three member seats deliberately. A common pattern is one owner, one engineer who can perform restores, and one spare seat for a backup person who receives alerts when the owner is away.",
        ],
      },
      {
        heading: "When you start outgrowing Free",
        body: [
          "The first sign is usually a storage-quota warning email. Before upgrading, check whether retention is longer than you need or whether a schedule is more frequent than the data warrants. If those are already sensible, growth is real and the next step is likely Pro, which raises the limits to 15 databases, 250 GB and 15 members.",
          "The other common trigger is a fourth database or a fourth person who needs access. Plan & Usage shows how close you are to each limit, so you can decide before it becomes a blocker.",
        ],
      },
    ],
    faqs: [
      { q: "Does the Free plan expire?", a: "The Free plan is published at $0 per month with no trial period stated. Contact sales to confirm any terms that apply." },
      { q: "Do I get the same security features on Free?", a: "Encryption at rest, write-only credentials, tenant isolation, roles and the audit log are described as platform features. Contact sales to confirm whether any feature differs by plan." },
      { q: "What should I do when I get a storage warning on Free?", a: "Review retention and schedules first, since they often explain the growth. If usage is still too high, consider moving to Pro for 250 GB of storage." },
      { q: "Can I use Free for a business?", a: "The published plan lists limits, not restrictions on use. Contact sales to confirm terms for commercial use." },
    ],
  },

  "/pricing/pro-plan": {
    sections: [
      {
        heading: "A sizing walkthrough for Pro",
        body: [
          "Pro is $49 a month for 15 databases, 250 GB of storage and 15 members. Picture a growing product team with a production PostgreSQL database, a MySQL database for a legacy service, a MongoDB cluster for events, staging copies of each, and a few internal tools. That might come to nine or ten databases, leaving room for growth inside the 15 allowance.",
          "For storage, list each source with its approximate backup size, cadence and retention. A production database producing 3 GB backups twice a day, kept for 21 days, needs about 126 GB on its own. Add smaller staging and internal databases and the total might reach 180 GB, which fits within 250 GB with room to spare. If it does not, retention is the first lever to adjust.",
        ],
        bullets: [
          "Up to 15 databases across production, staging and internal tools.",
          "250 GB: enough for several moderately sized databases with weeks of retention.",
          "15 members: room for engineers, on-call staff and a manager or two.",
        ],
      },
      {
        heading: "Setting Pro up for a team",
        body: [
          "With up to 15 members, roles start to matter. Decide who manages sources and schedules, who performs restores and who only needs reports. Keep administrator roles to a small group and give everyone else the narrowest role that fits. Use separate projects for production, staging and internal tools so each has its own schedule and retention.",
          "Agree a response routine for failure emails and storage-quota warnings, and set up a scheduled report if managers want regular updates without signing in.",
        ],
      },
      {
        heading: "Watching the limits on Pro",
        body: [
          "Storage-quota warning emails tell you when usage is approaching 250 GB. Treat the first one as a review point: are retention windows still right, has a source grown, did someone tighten a schedule? If usage is justified, Business doubles storage to 500 GB and raises the database and member limits.",
          "Database count is the other limit to watch. Adding a new service with its own database, plus a staging copy, uses two slots at once. Check Plan & Usage before launching new services.",
        ],
      },
    ],
    faqs: [
      { q: "Why is Pro marked most popular?", a: "Pro is labelled as the most popular plan on the published pricing. Its limits suit many growing teams that run several production and staging databases." },
      { q: "Do staging databases count toward the 15?", a: "Each database you connect counts as a database in your workspace. Contact sales to confirm exactly how sources are counted." },
      { q: "Does Pro include SSO / SAML?", a: "SSO / SAML is listed on the Enterprise plan. The app supports Google OAuth sign-in. Contact sales to confirm what applies to Pro." },
    ],
  },

  "/pricing/business-plan": {
    sections: [
      {
        heading: "A sizing walkthrough for Business",
        body: [
          "Business is $199 a month for 30 databases, 500 GB of storage and 50 members. It fits organisations with several product teams, each running its own services. For example, four teams with four or five databases each, plus shared platform databases and staging environments, can reach 25 databases quickly. Business keeps that within one organization.",
          "Storage needs care at this scale. Build a simple table with each source's backup size, cadence and retention window, then total it. If the result is around 400 GB, Business fits with headroom. If it is well above 500 GB, look first at whether every source needs the same retention, and then talk to sales about Enterprise.",
        ],
        bullets: [
          "Up to 30 databases across several teams.",
          "500 GB of storage for larger databases or longer retention.",
          "Up to 50 members for engineering, operations and management.",
        ],
      },
      {
        heading: "Organising many teams in one workspace",
        body: [
          "With many teams in one organization, structure matters. Use projects that reflect ownership and recovery needs, such as one per service and environment, so each team can see and manage its own schedules and retention. Agree naming conventions early, because a list of 30 databases with unclear names slows everyone down during an incident.",
          "Use roles to keep administrative power with a small platform group, while service teams get the access they need for their own projects. Review the Audit Log and member list regularly, and use Scheduled Reports to give leadership a consistent view of backup health.",
        ],
      },
      {
        heading: "Approaching the Business limits",
        body: [
          "Storage-quota warning emails signal when usage nears 500 GB. At this size, a single large source can move the total quickly, so investigate what changed before deciding. Member count is the other common pressure point as more people need access for on-call duties.",
          "If you are regularly close to the limits, or you need SSO / SAML, a contractual SLA or guided onboarding, Enterprise is the next step. Contact sales with your current usage from Plan & Usage to get a quote.",
        ],
      },
    ],
    faqs: [
      { q: "Is Business the right plan for an agency managing client backups?", a: "It can be, depending on database count, storage and members. Agencies should also consider whether separate organizations per client suit them better and contact sales to confirm how plans apply." },
      { q: "Does Business include an SLA?", a: "An SLA is listed on the Enterprise plan. Contact sales to confirm whether any service commitments apply to Business." },
      { q: "How do I track usage across many teams?", a: "Plan & Usage shows overall usage against your plan's limits, and Reports and Scheduled Reports summarise backup activity across the organization." },
    ],
  },

  "/pricing/enterprise-plan": {
    sections: [
      {
        heading: "When Enterprise is the right conversation",
        body: [
          "Enterprise is custom-priced and lists unlimited usage, SSO / SAML, an SLA and onboarding. It is usually the right conversation when one of the published limits no longer fits, such as more than 30 databases, more than 500 GB of storage or more than 50 members, or when identity and contractual requirements matter as much as capacity.",
          "Typical triggers include a security policy requiring sign-in through your corporate identity provider, a procurement process that expects a written SLA, or a large migration where guided onboarding saves engineering time.",
        ],
        bullets: [
          "Limits on Business are no longer enough.",
          "You need SSO / SAML with your identity provider.",
          "Procurement requires a contractual SLA.",
          "You want guided onboarding for a large rollout.",
        ],
      },
      {
        heading: "Preparing for the sales conversation",
        body: [
          "A quote is faster and more accurate when you bring numbers. Count sources by type (MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3), estimate storage using backup size multiplied by retained copies, and count the people who need access. Note your identity provider and any requirements for SSO / SAML.",
          "Write down what you need from the SLA and onboarding, and gather your security team's questions in advance. Questions about compliance attestations, data residency or key management are not answered by published material, so ask them directly.",
        ],
      },
      {
        heading: "Planning an enterprise rollout",
        body: [
          "Large rollouts go better in phases. Start with one team's most critical databases, confirm schedules, retention, alerts and restore drills, then expand team by team. Agree a project structure and naming convention before the second team joins, and set role assignments that match your internal approval process.",
          "Define ownership for responding to failure emails and storage-quota warnings in each team. Use the Audit Log and scheduled reports to give security and leadership ongoing visibility without manual reporting work.",
        ],
      },
    ],
    faqs: [
      { q: "What does \"unlimited\" mean in practice?", a: "Enterprise is published as unlimited. Contact sales to confirm how this is defined in your agreement." },
      { q: "Which identity providers work with SSO / SAML?", a: "SSO / SAML is listed on Enterprise, but supported providers are not published. Contact sales to confirm compatibility with your identity provider." },
      { q: "What does the SLA cover?", a: "The SLA terms are agreed with sales and are not published on this site. Ask for the details during the sales conversation." },
      { q: "Can we start on a smaller plan and move to Enterprise later?", a: "Many teams start on a published plan to evaluate. Contact sales to confirm how a move to Enterprise is handled." },
    ],
  },

  "/compare": {
    sections: [
      {
        heading: "A decision guide in four questions",
        body: [
          "Choosing between plans is easier if you answer four questions in order. How many databases will you protect in the next year? How much storage will your schedules and retention need? How many people need to sign in? Do you need SSO / SAML, an SLA or onboarding? The first three are covered by published limits; the fourth points straight to Enterprise.",
          "Write the answers down with a realistic growth estimate. The plan that fits all four with some headroom is your starting point. If two plans seem close, start with the smaller one and use Plan & Usage and storage-quota warnings to tell you when to move.",
        ],
        bullets: [
          "Databases: 3 (Free), 15 (Pro), 30 (Business), unlimited (Enterprise).",
          "Storage: 10 GB, 250 GB, 500 GB, unlimited.",
          "Members: 3, 15, 50, unlimited.",
          "SSO / SAML, SLA and onboarding: listed on Enterprise.",
        ],
      },
      {
        heading: "Reading the gaps between plans",
        body: [
          "The steps between plans are not even. Moving from Free to Pro multiplies storage by 25 and databases by five, which is a large jump suited to teams moving from a side project to a production product. Pro to Business doubles databases and storage and more than triples members, which mainly reflects growth in people and teams.",
          "Business to Enterprise is a change in kind rather than size: unlimited usage plus identity, contractual and onboarding features. Comparing your own growth pattern to these steps tells you which comparison page is most relevant.",
        ],
      },
      {
        heading: "Common mistakes when choosing",
        body: [
          "The most common mistake is sizing for databases and forgetting storage. Retention multiplies storage, so a small number of databases with long retention can need more space than many short-lived ones. The second mistake is ignoring members: on-call rotations and restores need more people with access than the day-to-day setup does.",
          "A third mistake is upgrading straight after the first storage warning without checking retention and schedules. Tuning those first often buys time, and when you do upgrade, it is for real growth.",
        ],
      },
    ],
    faqs: [
      { q: "Which comparison should I read first?", a: "Read the comparison between your current plan, or Free if you are new, and the next plan up. If you already know you need SSO / SAML or an SLA, go straight to the Enterprise comparisons." },
      { q: "Do the plans differ in features or only limits?", a: "The published plans differ by databases, storage and members, with Enterprise adding SSO / SAML, an SLA and onboarding. Contact sales to confirm any other differences." },
      { q: "Can I compare usage against limits in the app?", a: "Yes. Plan & Usage shows your plan, its limits and your current usage." },
    ],
  },

  "/compare/free-vs-pro": {
    sections: [
      {
        heading: "Decision guide: Free or Pro",
        body: [
          "Free ($0) gives you 3 databases, 10 GB and 3 members. Pro ($49 a month) gives you 15 databases, 250 GB and 15 members. The decision usually comes down to whether you are protecting a project or a product. Side projects and evaluations fit Free well. Once paying customers depend on the data, the storage and seat headroom of Pro tends to matter.",
          "Ask which limit you will hit first. If it is storage, check retention before upgrading. If it is databases or members, the count tells you clearly whether Free still fits.",
        ],
      },
      {
        heading: "Worked scenario: a solo developer with a side project",
        body: [
          "A developer runs a small web app with one PostgreSQL database producing backups of a few hundred megabytes, plus its GitHub repository. Daily backups kept for two weeks use only a few gigabytes. One or two people need access. Free covers this comfortably, and the developer can practise restores using the Restore Guide without spending anything.",
          "If the app gains users and the database grows to several gigabytes per backup, two weeks of daily copies would exceed 10 GB. That is the point at which Pro becomes worth considering.",
        ],
      },
      {
        heading: "Worked scenario: a five-person startup",
        body: [
          "A startup has production and staging databases for its main app, a MongoDB database for analytics events and a separate database for an internal admin tool. That is already four databases, one over Free's limit, and five engineers want access for on-call. Production backups twice a day, kept for three weeks, will also need far more than 10 GB.",
          "Pro fits: 15 databases leaves room for new services, 250 GB covers weeks of retention, and 15 seats cover the whole team with room to hire.",
        ],
        bullets: [
          "Four or more databases: Free no longer fits.",
          "More than three people need access: Free no longer fits.",
          "Storage warnings persist after tuning retention: consider Pro.",
        ],
      },
    ],
    faqs: [
      { q: "Is it worth paying for Pro before I hit Free's limits?", a: "Not usually. Free is a good way to learn the workflow. Move when one of the limits is close, which Plan & Usage and storage-quota warnings will show you." },
      { q: "Will my setup carry over when I upgrade?", a: "Contact sales to confirm how upgrades are handled. Plans are defined by published limits, so the workflow itself is the same." },
      { q: "What is the biggest difference between Free and Pro?", a: "Storage: 10 GB on Free versus 250 GB on Pro. Databases rise from 3 to 15 and members from 3 to 15." },
    ],
  },

  "/compare/pro-vs-business": {
    sections: [
      {
        heading: "Decision guide: Pro or Business",
        body: [
          "Pro ($49 a month) covers 15 databases, 250 GB and 15 members. Business ($199 a month) covers 30 databases, 500 GB and 50 members. The biggest proportional change is in members, so Business is mainly about scaling people and teams, with storage and database capacity doubling alongside.",
          "Ask whether more than one team now owns production data, whether more than 15 people need access, and whether storage is consistently close to 250 GB after you have tuned retention. Two or more yes answers usually point to Business.",
        ],
      },
      {
        heading: "Worked scenario: a product team that keeps growing",
        body: [
          "A single product team runs ten databases across production and staging, with twelve engineers. Storage sits around 180 GB. Pro still fits well. They add a new service with production and staging databases, bringing the total to twelve, and hire two more engineers. They are close on members but still within Pro.",
          "The decision changes when a second team forms with its own services and on-call rota. Members quickly exceed 15 and databases approach the limit. Business provides room for both teams without splitting the organization.",
        ],
      },
      {
        heading: "Worked scenario: one large database",
        body: [
          "Another team has only six databases, but one of them produces large backups and needs a long retention window for business reasons. Storage-quota warnings arrive as usage approaches 250 GB, even though databases and members are well within Pro.",
          "Before upgrading, the team reviews retention: do staging copies need the same window as production? Can less critical data be backed up less often? If storage still exceeds Pro after tuning, Business doubles it to 500 GB. If it would exceed 500 GB too, it is time to talk to sales.",
        ],
        bullets: [
          "More than 15 people need access: Business.",
          "More than 15 databases: Business.",
          "Storage regularly near 250 GB after tuning: Business.",
          "Storage beyond 500 GB or SSO / SAML needed: talk to sales about Enterprise.",
        ],
      },
    ],
    faqs: [
      { q: "Is Business worth it just for more members?", a: "It can be. If on-call, support or operations staff need access to backups and restores, members are often the first Pro limit you reach." },
      { q: "Do I get SSO / SAML on Business?", a: "SSO / SAML is listed on Enterprise. The app supports Google OAuth sign-in. Contact sales to confirm details for Business." },
      { q: "How do I know which Pro limit I am close to?", a: "Plan & Usage shows your current usage against each limit, and storage-quota warning emails flag storage pressure." },
    ],
  },

  "/compare/business-vs-enterprise": {
    sections: [
      {
        heading: "Decision guide: Business or Enterprise",
        body: [
          "Business ($199 a month) covers 30 databases, 500 GB and 50 members. Enterprise is custom-priced with unlimited usage, SSO / SAML, an SLA and onboarding. The choice depends on two kinds of need: capacity beyond Business's limits, and requirements such as corporate sign-in, contractual commitments and guided rollout.",
          "If you only need slightly more capacity, review retention and project structure first. If you need SSO / SAML or an SLA, Business does not list them, and Enterprise is the plan that does.",
        ],
      },
      {
        heading: "Worked scenario: a platform team consolidating backups",
        body: [
          "A platform team wants to bring every team's backups into one place. The inventory shows 45 databases, an estimated 700 GB of retained copies and about 80 engineers who need access across on-call rotations. All three numbers exceed Business, so Enterprise is the practical choice.",
          "The team also has a policy that every internal tool must use the corporate identity provider, which makes SSO / SAML a requirement rather than a preference. That confirms the decision.",
        ],
      },
      {
        heading: "Worked scenario: a mid-sized company at the edge",
        body: [
          "A company runs 26 databases with 420 GB of storage and 40 members. Business fits today. Their growth plan adds two new services next year. They decide to stay on Business, watch Plan & Usage monthly and treat storage-quota warning emails as the trigger to review retention and start an Enterprise conversation.",
          "This staged approach is reasonable when there is no immediate need for SSO / SAML or an SLA. It avoids paying for capacity before it is needed while making sure nobody is surprised by a limit.",
        ],
        bullets: [
          "Need SSO / SAML: Enterprise.",
          "Procurement requires an SLA: Enterprise.",
          "Over 30 databases, 500 GB or 50 members: Enterprise.",
          "Within limits and no identity or SLA needs: Business is likely enough.",
        ],
      },
    ],
    faqs: [
      { q: "How is Enterprise priced?", a: "Enterprise pricing is custom. Contact sales with your database count, storage estimate and member count for a quote." },
      { q: "Is onboarding available on Business?", a: "Onboarding is listed on Enterprise. Contact sales to confirm what support is available on Business." },
      { q: "What should I bring to the Enterprise conversation?", a: "Your current usage from Plan & Usage, a growth estimate, your identity provider for SSO / SAML, and your SLA and security review requirements." },
    ],
  },

  "/compare/free-vs-business": {
    sections: [
      {
        heading: "Decision guide: skipping a step",
        body: [
          "Free ($0) offers 3 databases, 10 GB and 3 members. Business ($199 a month) offers 30 databases, 500 GB and 50 members. Most teams pass through Pro on the way, so comparing Free directly with Business is mainly useful for organisations that already know their size, for example an established company evaluating Data Safeguard on Free before rolling it out widely.",
          "If your inventory already exceeds Pro's 15 databases or 15 members, Free is your evaluation plan and Business is your likely production plan.",
        ],
      },
      {
        heading: "Worked scenario: evaluating before a company-wide rollout",
        body: [
          "An engineering organisation with 25 databases and 40 engineers wants to test Data Safeguard. They create an organization on Free, connect three representative sources (for example one MySQL, one PostgreSQL and one GitHub repository), set schedules and retention, and invite two colleagues to review the workflow, the alerts and the Restore Guide.",
          "After the evaluation, their real numbers point clearly at Business: 25 databases fits under 30, 40 people fits under 50, and their storage estimate sits below 500 GB.",
        ],
      },
      {
        heading: "Making an evaluation on Free meaningful",
        body: [
          "Use the evaluation to test what will matter at Business scale. Check that project structure works for multiple teams, that role design fits your approval process, that failure emails reach the right people and that a restore rehearsal following the Restore Guide succeeds. Review the Audit Log to see how activity is recorded.",
          "Keep a short list of open questions, such as how specific source types count toward limits, and put them to sales before committing.",
        ],
        bullets: [
          "Pick three representative sources of different types.",
          "Test alerts by reviewing how failures are reported.",
          "Rehearse a restore with the Restore Guide.",
          "Collect open questions for sales.",
        ],
      },
    ],
    faqs: [
      { q: "Why not start on Business right away?", a: "You can, but evaluating on Free first costs nothing and lets you confirm the workflow suits your team before committing." },
      { q: "Is 10 GB enough for an evaluation?", a: "Usually, if you choose smaller sources or shorter retention during the trial. Avoid evaluating with your largest database if it would exceed the limit." },
      { q: "Would Pro be enough instead of Business?", a: "Only if you need 15 or fewer databases, 250 GB or less and 15 or fewer members. Check the Pro vs Business comparison." },
    ],
  },

  "/compare/pro-vs-enterprise": {
    sections: [
      {
        heading: "Decision guide: Pro or Enterprise",
        body: [
          "Pro ($49 a month) offers 15 databases, 250 GB and 15 members. Enterprise is custom-priced with unlimited usage, SSO / SAML, an SLA and onboarding. Comparing them directly is useful when capacity needs are modest but identity or contractual requirements are strict, or when a team expects to grow sharply.",
          "If your only need is more capacity, Business may be the more proportionate step. If you need SSO / SAML or an SLA, those are listed on Enterprise.",
        ],
      },
      {
        heading: "Worked scenario: a small team with strict requirements",
        body: [
          "A team of ten engineers in a regulated environment protects eight databases with around 150 GB of retained backups. Pro fits their capacity. However, their security policy requires all access through the corporate identity provider, and procurement requires a written service commitment. Those requirements point to Enterprise despite modest capacity.",
          "Before deciding, they ask sales about SSO / SAML compatibility and SLA terms. Their compliance team, not the vendor's website, decides what evidence is needed.",
        ],
      },
      {
        heading: "Worked scenario: a fast-growing company",
        body: [
          "A company on Pro expects to double its engineering staff and add several services within a year. Growth could take them past Business's limits too. They stay on Pro while it fits, track Plan & Usage monthly, and start an Enterprise conversation early so onboarding can be planned rather than rushed.",
          "Early conversations also give time to prepare project structure and roles for many teams before they join.",
        ],
        bullets: [
          "Need SSO / SAML or SLA now: Enterprise.",
          "Only need more capacity: consider Business first.",
          "Expect rapid growth beyond Business: plan Enterprise early.",
        ],
      },
    ],
    faqs: [
      { q: "Is Enterprise only for very large companies?", a: "Not necessarily. Enterprise also lists SSO / SAML, an SLA and onboarding, which can matter to smaller teams with strict requirements." },
      { q: "Does Pro support any single sign-on?", a: "The app supports Google OAuth sign-in. SSO / SAML is listed on Enterprise." },
      { q: "How do I start an Enterprise conversation?", a: "Use the contact page with your current usage, growth estimate and requirements for SSO / SAML and the SLA." },
    ],
  },

  "/compare/free-vs-enterprise": {
    sections: [
      {
        heading: "Decision guide: two very different purposes",
        body: [
          "Free ($0) gives 3 databases, 10 GB and 3 members with no credit card. Enterprise is custom-priced with unlimited usage, SSO / SAML, an SLA and onboarding. They serve different purposes: Free is for small projects and evaluation, Enterprise for organisations with large-scale or strict requirements. The most common reason to compare them is to plan an evaluation that leads to an Enterprise agreement.",
          "If you are somewhere in between, Pro or Business likely fits better, and those comparisons are more relevant.",
        ],
      },
      {
        heading: "Worked scenario: a proof of concept before procurement",
        body: [
          "A security-conscious organisation wants hands-on experience before procurement. A small group creates an organization on Free, connects three non-sensitive or test sources, sets schedules and retention, and reviews how credentials are handled (they are write-only), how roles work and what the Audit Log records.",
          "In parallel, they contact sales about SSO / SAML, SLA terms, onboarding and the security questions that the published site does not answer, such as data residency and attestations. The evaluation and the sales conversation together inform the decision.",
        ],
      },
      {
        heading: "Keeping an evaluation safe",
        body: [
          "As general practice, evaluate with test or non-sensitive data until your security review is complete. Use dedicated, least-privilege credentials for each test source and revoke them after the evaluation. Limit the evaluation to the people involved, which Free's three-member limit encourages anyway.",
          "Document what you tested and what you learned, so the procurement team has evidence rather than impressions.",
        ],
        bullets: [
          "Use test or non-sensitive data during evaluation.",
          "Create dedicated credentials and revoke them afterwards.",
          "Record findings for procurement.",
          "Send unanswered security questions to sales.",
        ],
      },
    ],
    faqs: [
      { q: "Can an evaluation on Free move to Enterprise?", a: "Contact sales to confirm how an evaluation organization can transition to an Enterprise agreement." },
      { q: "Is Free enough to judge Enterprise features?", a: "Free lets you evaluate the core workflow. SSO / SAML, the SLA and onboarding are Enterprise features, so discuss them directly with sales." },
      { q: "What security documentation is available?", a: "The site lists published platform controls only. Contact sales for any security questionnaire, attestation or review documentation." },
    ],
  },

  "/how-it-works": {
    sections: [
      {
        heading: "Step one in more depth: connecting sources well",
        body: [
          "Connecting a source takes minutes, but a little preparation makes the result stronger. For each database, repository or cloud account, create a dedicated account with only the permissions the backup needs, rather than reusing an administrator or personal login. Store the original secret in your own password manager. Data Safeguard encrypts credentials on entry and keeps them write-only, so they cannot be viewed later.",
          "Name sources clearly, including the environment and service, so that Backup History stays readable as the list grows. Decide which project each source belongs to before adding it, based on how often its data changes and how long copies should be kept.",
        ],
        bullets: [
          "One dedicated, least-privilege account per source.",
          "Clear names that include service and environment.",
          "Original secrets kept in your own vault.",
          "Network access confirmed with your network team.",
        ],
      },
      {
        heading: "Step two in more depth: writing policies that last",
        body: [
          "A policy is two decisions: how often to back up (the cron schedule) and how long to keep copies (retention). Make both from business needs. How much data could you lose without serious harm? That suggests the schedule. How long could a problem go unnoticed? That suggests retention. Then check the storage those choices imply against your plan.",
          "Write each policy down with a one-line reason, such as \"orders database: every 6 hours, 30 days, because order disputes can surface weeks later\". The note makes future reviews faster and helps new team members understand why things are set as they are.",
        ],
      },
      {
        heading: "Step three in more depth: a monitoring routine",
        body: [
          "Monitoring works best as a light, regular habit rather than a dashboard nobody opens. Respond to failure emails on the day they arrive, assign an owner and confirm the next run. Read the weekly digest for trends. Treat storage-quota warnings as a reason to review retention and growth.",
          "Once a month, review Backup History for gaps, check the Audit Log for unexpected changes, and confirm the member list is current. Once a quarter, rehearse a restore using the Restore Guide and Downloads on a test system, and time it.",
        ],
        bullets: [
          "Daily: act on failure emails.",
          "Weekly: read the digest.",
          "Monthly: review history, audit log and members.",
          "Quarterly: rehearse a restore and review policies.",
        ],
      },
      {
        heading: "Where the steps usually go wrong",
        body: [
          "The three steps are simple, and most problems come from skipping parts of them. Teams connect sources with admin credentials, set one schedule for everything, or never rehearse a restore. Each shortcut feels harmless until an incident exposes it. Following the checklists above avoids the most common of these.",
          "Policies also drift. A schedule chosen when a database was small may no longer suit it a year later, and retention set for a staging system may have been copied to production by mistake. Put a short policy review on the calendar, compare each project's schedule and retention with its one-line reason, and check the storage implications whenever you shorten a schedule interval or lengthen retention.",
        ],
      },
    ],
    faqs: [
      { q: "How long does setup take?", a: "Creating an organization and connecting a first source is quick. Preparing least-privilege credentials and deciding policies takes longer, and is worth doing carefully." },
      { q: "Do I need to install an agent on my servers?", a: "Installation requirements are not published on this site. Contact sales to confirm how connections are made for your sources." },
      { q: "Who should own backup monitoring?", a: "As general practice, name an owner for each project and make sure at least two people receive failure emails for production sources." },
      { q: "How do I know a backup is restorable?", a: "Jobs are verified automatically. As general practice, also rehearse restores regularly with the Restore Guide, because a rehearsal is the strongest evidence that your team can recover." },
    ],
  },

  "/security": {
    sections: [
      {
        heading: "Your side of shared responsibility",
        body: [
          "Platform controls protect data inside Data Safeguard, but several decisions remain with you. Which credentials you supply, which roles you assign, who can download backups and how quickly you remove leavers all affect your overall security. A well-built platform cannot compensate for an administrator password used as a backup credential or a former employee who still has access.",
          "Thinking in terms of shared responsibility makes the division clear. Data Safeguard provides AES-256-GCM encryption at rest, write-only credentials, a dedicated database per organization, per-role permissions and an audit log. Your team provides least-privilege source accounts, sensible role assignments and regular reviews.",
        ],
        bullets: [
          "Platform: encryption at rest, write-only credentials, tenant isolation.",
          "Platform: per-role permissions, member invites, audit log, failure alerts.",
          "Your team: least-privilege source credentials and rotation.",
          "Your team: role design, access reviews and prompt offboarding.",
        ],
      },
      {
        heading: "A security setup checklist",
        body: [
          "Before connecting production sources, work through a short checklist. Create dedicated backup accounts on each source with read-focused permissions. Decide on roles and keep administrator access to a small group. Limit Downloads to people who actually perform restores. Make sure failure emails reach more than one person.",
          "After setup, put recurring checks on the calendar. Review the member list and roles regularly, check the Audit Log for unexpected changes, rotate source credentials according to your own policy and update them in the app straight away.",
        ],
        bullets: [
          "Dedicated, least-privilege credentials for every source.",
          "Small administrator group; narrow roles for everyone else.",
          "Downloads limited to restore operators.",
          "Regular access reviews and audit log checks.",
          "Offboarding on the day someone leaves.",
        ],
      },
      {
        heading: "Answering a security questionnaire",
        body: [
          "When your customers or auditors ask how backups are protected, describe each control separately and accurately: encryption at rest with AES-256-GCM, credentials encrypted on entry and write-only, a dedicated isolated database per organization, per-role permissions, invite-based membership and a complete activity log. Add your own practices, such as how you scope credentials and review access.",
          "For anything the published material does not cover, such as attestations, penetration tests, data residency or key management, contact sales rather than assuming an answer. Your compliance team should decide what evidence you need.",
        ],
      },
    ],
    faqs: [
      { q: "Is data encrypted in transit?", a: "The published controls describe encryption at rest with AES-256-GCM. Contact sales to confirm details about encryption in transit." },
      { q: "Can Data Safeguard staff access my backups?", a: "Access policies for staff are not published on this site. Contact sales to confirm how operator access is controlled." },
      { q: "What should I do if a source credential is leaked?", a: "Revoke or rotate it on the source immediately, enter the new credential in the app, check the next run succeeds and review the Audit Log for unexpected activity." },
      { q: "Does Data Safeguard hold compliance certifications?", a: "No certifications are listed on this site. Contact sales for any attestation or compliance documentation." },
    ],
  },

  "/get-started": {
    sections: [
      {
        heading: "What to prepare before you sign up",
        body: [
          "Signing up takes a few minutes: your name, email and organization name. A little preparation means your first session ends with a working backup rather than an empty dashboard. Choose the first source you want to protect, ideally something important but not enormous, so the first runs complete quickly.",
          "Create a dedicated backup account on that source with read-focused permissions, and store its password or token in your own password manager. Data Safeguard keeps credentials write-only, so you will not be able to view them again in the app. Have the host, port or connection string ready, and check any firewall or allow-list rules with your network team.",
        ],
        bullets: [
          "Organization name for your team.",
          "One first source, important but not huge.",
          "A dedicated backup credential stored in your vault.",
          "Connection details and network access confirmed.",
          "A first schedule and retention window in mind.",
        ],
      },
      {
        heading: "Your first hour, step by step",
        body: [
          "After creating your organization, create a project for the first source. Add the source in Databases or Repositories, set a cron schedule that matches how often the data changes, and choose a retention window long enough to catch problems that might go unnoticed for a while. Save, and watch the first run appear in Backup History.",
          "Next, check notifications: make sure failure emails will reach you, and review your email preferences. Finally, open the Restore Guide and read through it once, so you know where to start if you ever need it.",
        ],
      },
      {
        heading: "Your first month",
        body: [
          "In the first weeks, add the rest of your important sources, grouping them into projects by recovery need. Invite teammates and assign roles, keeping administrator access small. Read the weekly digest and watch Plan & Usage as storage builds up, since the Free plan includes 10 GB.",
          "Before the month ends, rehearse a restore on a test system using the Restore Guide and Downloads. If storage-quota warnings appear, review retention and schedules, and if you need more room, compare plans.",
        ],
        bullets: [
          "Week 1: first project, first source, alerts confirmed.",
          "Week 2: remaining critical sources added.",
          "Week 3: teammates invited, roles assigned.",
          "Week 4: restore rehearsal and plan review.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need a credit card to start?", a: "No. The Free plan is $0 and no credit card is required." },
      { q: "Can I join an existing organization instead of creating one?", a: "Yes. If a teammate has already created your organization, ask them to invite you; you join through the invitation link." },
      { q: "Which source should I connect first?", a: "Choose one that matters, such as a production database, but that is small enough for first runs to complete quickly so you can confirm everything works." },
      { q: "Can I sign in with Google?", a: "The app supports Google OAuth sign-in." },
    ],
  },

  "/contact": {
    sections: [
      {
        heading: "What to include in your message",
        body: [
          "A specific message gets a specific answer faster. Describe your environment in a few lines: which sources you want to protect (MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean or Amazon S3), roughly how many of each, estimated backup storage and how many people need access. Mention your current plan if you already have an account, along with usage figures from Plan & Usage.",
          "Then state what you need to know or decide. \"We need SSO / SAML with our identity provider and an SLA for procurement\" is easier to act on than a general request for information.",
        ],
        bullets: [
          "Sources by type and count.",
          "Estimated storage, based on backup size and retention.",
          "Number of members who need access.",
          "Current plan and usage, if you have an account.",
          "The decision or question you need answered.",
        ],
      },
      {
        heading: "Questions worth asking sales",
        body: [
          "Some details are deliberately not published on this site and should be confirmed directly. These include how specific source types count toward plan limits, data residency and hosting locations, key management, encryption in transit, compliance attestations, SLA terms, supported identity providers for SSO / SAML and billing options.",
          "Ask for answers in writing where they matter to a contract or security review, and share them with your compliance and procurement teams.",
        ],
      },
      {
        heading: "Preparing an Enterprise enquiry",
        body: [
          "If you are considering Enterprise, prepare a little more. Summarise your security review requirements, the SSO / SAML setup you use, what an SLA must cover for your procurement team, and what you expect from onboarding, such as help structuring projects for many teams.",
          "If you have evaluated on Free, share what you tested and what worked. That context helps sales understand your setup and shortens the path to a quote.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need to contact sales to use Data Safeguard?", a: "No. Free, Pro and Business have published prices. Contact sales for Enterprise or for questions the site does not answer." },
      { q: "Can I ask technical questions before buying?", a: "Yes. Questions about supported sources, security controls and plan limits are welcome." },
      { q: "Is there a phone number for support?", a: "Support channels are not published on this site. Get in touch through this page and ask which support options apply to your plan." },
    ],
  },
};

// Additional sections and FAQs, merged into the entries above.
const more: Record<string, Extra> = {
  "/features": {
    sections: [
      {
        heading: "Rolling the features out in order",
        body: [
          "Teams that adopt everything at once often end up with a tangle of half-finished settings. A staged rollout is easier to verify. In the first week, focus on one project: connect its sources with dedicated credentials, set the schedule and retention, and confirm that jobs appear in Backup History and that a failure email would reach the right person. Only then add the next project.",
          "Once the most important data is covered, turn to people. Invite members, assign roles with least privilege in mind and agree who responds to alerts. Finally, add reporting: scheduled reports for stakeholders, and a short monthly look at the Audit Log and Plan & Usage. Each stage builds on a verified previous one.",
        ],
        bullets: [
          "Stage 1: one project, scheduled and retained, alerts confirmed.",
          "Stage 2: remaining sources, grouped by recovery need.",
          "Stage 3: members, roles and alert ownership.",
          "Stage 4: reports, audit reviews and usage checks.",
        ],
      },
    ],
  },
  "/features/retention-control": {
    sections: [
      {
        heading: "How retention interacts with the rest of the platform",
        body: [
          "Retention is tied closely to scheduling. The number of copies you keep is roughly the number of runs per day multiplied by the days retained, so any change to one should prompt a look at the other. Storage-quota warnings are the signal that the combination is using more space than planned, and Plan & Usage shows where you stand.",
          "Retention also matters for security and recovery. Copies that have been pruned cannot be restored, so make sure the Restore Guide rehearsals you run use snapshots that will still exist when needed. And because backups contain sensitive data, keeping them only as long as necessary reduces what is exposed if access controls are ever misused. Decisions about the right window for regulated data belong with your compliance team.",
        ],
      },
    ],
  },
  "/features/tenant-isolation": {
    sections: [
      {
        heading: "Questions to put to any multi-tenant provider",
        body: [
          "Isolation models differ widely between services, and marketing language can make them sound alike. When evaluating any multi-tenant backup platform, ask at what level tenants are separated: shared tables with a tenant identifier, a separate schema per tenant, or a separate database per tenant. Data Safeguard's published answer is a dedicated, isolated database per organization.",
          "Then ask how administrative access by the provider is controlled, where data is hosted, and how tenant data is removed when an account closes. These details are not published on this site, so contact sales for answers. Record the responses alongside your own vendor review, because they often come up again during customer security questionnaires and internal audits.",
        ],
        bullets: [
          "At what level are tenants separated?",
          "How is provider staff access controlled and recorded?",
          "Where is tenant data hosted?",
          "What happens to data when an organization is closed?",
        ],
      },
    ],
    faqs: [
      { q: "Can two organizations share a project?", a: "Projects live inside an organization, and each organization has its own isolated database. Contact sales if you need to coordinate backups across organizations." },
    ],
  },
  "/features/encrypted-vaults": {
    sections: [
      {
        heading: "Common credential mistakes to avoid",
        body: [
          "The most frequent mistake is connecting a source with an administrator or owner account because it is quicker. If that credential were ever misused, it could do far more than read data. A second mistake is using a personal account, which breaks the backup when that person leaves and their access is revoked. A third is forgetting that tokens expire, which leads to failed jobs on a predictable date.",
          "Write-only storage protects the secret once it is in the app, but the scope of the secret is still your choice. Pair it with a rotation habit: note expiry dates, rotate on schedule, update the app the same day and watch the next run. Failure emails will catch anything that slips through.",
        ],
        bullets: [
          "Never connect with an administrator or owner account.",
          "Never use a personal login for a shared backup.",
          "Track token and password expiry dates.",
        ],
      },
    ],
  },
  "/features/roles-rbac-and-audit": {
    sections: [
      {
        heading: "An offboarding and access review routine",
        body: [
          "Access tends to grow over time and rarely shrinks on its own. People change teams, contractors finish projects and roles granted for a one-off restore are never reduced. A simple routine keeps this in check. When someone leaves, remove them from Members on their last day and rotate any source credentials they may have handled outside the app.",
          "Every quarter, review the member list with each team lead and confirm that every person still needs their current role. Check the Audit Log for actions that look out of place, such as unexpected downloads or retention changes. Keep a short note of each review, because evidence of regular reviews is often requested in customer security questionnaires.",
        ],
        bullets: [
          "Remove leavers on their last day.",
          "Quarterly role review with team leads.",
          "Audit Log check for unusual downloads or policy changes.",
        ],
      },
    ],
  },
  "/features/alerts-and-reports": {
    sections: [
      {
        heading: "Using reports beyond the engineering team",
        body: [
          "Backup health is often invisible to anyone outside engineering until something goes wrong. Reports and Scheduled Reports change that by giving managers, security reviewers and customer-facing teams a regular summary without needing to interpret raw job lists. A scheduled report delivered on a fixed cadence also creates a consistent record over time.",
          "Decide who receives which summary. Engineering leads may want detail on failures and trends, while leadership may want a brief confirmation that protection is in place. Agree what a report should prompt: for example, a failure trend appearing in two consecutive reports should trigger a review of the affected project. Reports are most useful when someone is responsible for reading them.",
        ],
        bullets: [
          "Engineering leads: failure trends and recurring issues.",
          "Leadership: confirmation that protection is in place.",
          "Security reviewers: evidence of monitoring over time.",
        ],
      },
    ],
    faqs: [
      { q: "Can each member choose which emails they receive?", a: "Members manage their own email preferences in the app. Make sure someone responsible still receives failure alerts for every production project." },
    ],
  },
  "/integrations": {
    sections: [
      {
        heading: "Suggested policy starting points by source type",
        body: [
          "There is no single correct policy, but some general patterns are a useful starting point. Transactional databases such as MySQL, PostgreSQL and MongoDB that back customer-facing applications usually justify the most frequent backups and retention measured in weeks. Code repositories change less often and are often backed up daily with longer retention, because history remains valuable.",
          "Cloud resources and object storage vary more. Buckets of user uploads may deserve daily backups and long retention, while regenerable artifacts may not need backing up at all. Whatever you choose, record the reason next to each policy, and revisit it when the source grows or its role changes.",
        ],
        bullets: [
          "Customer-facing databases: frequent runs, weeks of retention.",
          "Repositories: daily runs, longer retention.",
          "Object storage: depends on whether the data can be regenerated.",
          "Staging and test data: short retention, or none.",
        ],
      },
    ],
  },
  "/integrations/mysql": {
    sections: [
      {
        heading: "Checking that a MySQL backup is usable",
        body: [
          "Jobs are verified automatically, but your team should still confirm that it can recover. As general practice, restore a recent backup to a separate MySQL server from time to time, following the Restore Guide and using Downloads to retrieve the artifact. Then run a few checks: row counts on key tables, a sample of recent records and a quick test of the application against the restored copy.",
          "Note how long the rehearsal took, because that is a realistic estimate of your recovery time. Watch for character set and collation differences between servers, version differences, and objects such as users and grants that may need recreating separately.",
        ],
      },
    ],
  },
  "/integrations/postgresql": {
    sections: [
      {
        heading: "Rehearsing a PostgreSQL recovery",
        body: [
          "A backup is only proven by a restore. As general practice, restore a recent copy into a separate PostgreSQL instance on a regular schedule. Use the Restore Guide and Downloads, then check row counts, a handful of recent records and whether extensions, roles and permissions came across as expected, since roles are often managed separately from database contents.",
          "Watch for version differences between the source and restore target, and for extensions that must be installed before data can load. Time the whole rehearsal from download to working application, and write down any manual steps. Those notes become your team's runbook for the day a real recovery is needed.",
        ],
        bullets: [
          "Restore to a separate instance, never over production.",
          "Check extensions, roles and grants.",
          "Compare row counts and sample recent records.",
          "Time the rehearsal and record manual steps.",
        ],
      },
    ],
  },
  "/integrations/mongodb": {
    sections: [
      {
        heading: "Validating a MongoDB restore",
        body: [
          "After restoring a MongoDB backup to a separate deployment, validation is a little different from SQL databases because there is no fixed schema to compare. As general practice, compare document counts per collection, spot-check a sample of recent documents, and confirm that indexes exist, since missing indexes can make an otherwise complete restore unusable in practice.",
          "Use the Restore Guide and Downloads as your starting point, and run the application or a test suite against the restored data if you can. Record the time taken and any manual steps, such as recreating users or adjusting connection strings, so the next rehearsal and any real recovery go faster.",
        ],
        bullets: [
          "Compare document counts per collection.",
          "Spot-check recent documents.",
          "Confirm indexes and users are in place.",
          "Record time taken and manual steps.",
        ],
      },
    ],
  },
  "/integrations/github": {
    sections: [
      {
        heading: "Recovering code from a backup",
        body: [
          "When a repository is lost or its history is damaged, the goal is to get a correct copy back in front of developers quickly. As general practice, retrieve the relevant backup from Downloads following the Restore Guide, restore it to a new repository first, and check that branches, tags and recent commits match what you expect before replacing anything.",
          "Communicate clearly during the process. Developers with local clones may push over a recovered history by accident, so tell the team when to pause pushes and when to resume. Afterwards, review the Audit Log and the original incident to see whether access or branch protection settings should change.",
        ],
        bullets: [
          "Restore to a new repository first.",
          "Check branches, tags and recent commits.",
          "Pause pushes during recovery.",
          "Review access and branch protection afterwards.",
        ],
      },
    ],
  },
  "/integrations/digitalocean": {
    sections: [
      {
        heading: "Planning for an account-level incident",
        body: [
          "The scenario that most justifies an independent copy is losing access to the cloud account itself, whether through billing problems, a compromised login or an accidental deletion. Plan for it explicitly. Write down where your Data Safeguard copies live relative to your DigitalOcean resources, who can reach them and how you would rebuild if the original account were unavailable for a while.",
          "Keep that plan short and practical: which sources matter first, which credentials would need to be recreated and who leads the recovery. Review it whenever you add significant DigitalOcean resources, and test parts of it during restore rehearsals using the Restore Guide.",
        ],
        bullets: [
          "Know where copies live relative to the original account.",
          "Prioritise sources for recovery.",
          "Name a recovery lead and a deputy.",
          "Review the plan when infrastructure changes.",
        ],
      },
    ],
  },
  "/integrations/amazon-s3": {
    sections: [
      {
        heading: "Estimating storage for bucket backups",
        body: [
          "Buckets can be far larger than teams remember, especially after years of uploads. Before scheduling a backup, check bucket size in your AWS tools and estimate how many copies your retention window will keep. Compare the total with your Data Safeguard plan: 10 GB on Free, 250 GB on Pro, 500 GB on Business and unlimited on Enterprise.",
          "If the numbers do not fit, consider whether every prefix needs protecting, or whether some content can be regenerated. Watch Plan & Usage during the first weeks and act on storage-quota warning emails early, adjusting retention or plan before they become urgent.",
        ],
      },
    ],
  },
  "/integrations/google-drive": {
    sections: [
      {
        heading: "Weighing Drive against other storage options",
        body: [
          "The app's storage settings include AWS S3, DigitalOcean and Google Drive. Each has trade-offs. Object storage services are built for large volumes of files and programmatic access, while Drive is built around people and sharing. For a small team with modest backup sizes and existing Workspace storage, Drive may be the simplest choice. For large or frequent backups, object storage is often a better fit.",
          "Whatever you choose, apply the same general principles: an organization-owned account, tightly restricted access, enough quota headroom and a named owner. Revisit the choice as backup volume grows.",
        ],
        bullets: [
          "Small volumes and existing Workspace storage: Drive can be convenient.",
          "Large or frequent backups: object storage is often better suited.",
          "Any option: organization-owned, restricted, monitored.",
        ],
      },
    ],
  },
  "/pricing/free-plan": {
    sections: [
      {
        heading: "Choosing what to protect with three slots",
        body: [
          "With only three databases available, prioritise by the cost of loss. Ask, for each candidate, what would happen if its data disappeared today: would customers notice, would revenue stop, or would it only be an inconvenience? Protect the answers that hurt most first. Data that can be regenerated from code, seed scripts or another system is usually the first to leave off the list.",
          "Review the choice every few months. Projects change, and a database that was experimental in spring may hold real user data by autumn. Plan & Usage shows how close you are to 3 databases, 10 GB and 3 members whenever you check.",
        ],
        bullets: [
          "Rank candidates by the cost of losing them.",
          "Leave out data you can regenerate.",
          "Revisit the list as projects mature.",
        ],
      },
    ],
  },
  "/pricing/pro-plan": {
    sections: [
      {
        heading: "Getting good value from Pro",
        body: [
          "Value on Pro comes from using its headroom deliberately rather than filling it by accident. Keep staging retention short so production can keep longer history. Back up only data that cannot be rebuilt from elsewhere. Give seats to the people who actually respond to failures and perform restores, so on-call does not depend on one person.",
          "Use the features that suit a larger team: scheduled reports for managers, a monthly look at the Audit Log, and quarterly restore rehearsals with the Restore Guide. These habits make the plan's capacity translate into real protection rather than just more stored copies.",
        ],
        bullets: [
          "Short retention for staging, longer for production.",
          "Skip data that can be rebuilt.",
          "Seats for on-call and restore operators.",
          "Quarterly restore rehearsals.",
        ],
      },
    ],
  },
  "/pricing/business-plan": {
    sections: [
      {
        heading: "Governance at Business scale",
        body: [
          "With up to 50 members and 30 databases, informal habits stop working. Write down a few simple rules: who can add sources, who approves retention changes, who can download backups, and how quickly leavers are removed. Assign each team an owner for its projects who responds to failure emails and reviews the weekly digest.",
          "Use the Audit Log as the record that these rules are followed, and review it on a regular cadence. Pair it with quarterly access reviews and restore rehearsals across teams. If your governance needs include corporate sign-in through SSO / SAML, note that it is listed on Enterprise.",
        ],
        bullets: [
          "Written rules for sources, retention and downloads.",
          "An owner for each team's projects.",
          "Regular Audit Log and access reviews.",
          "Quarterly restore rehearsals per team.",
        ],
      },
    ],
  },
  "/pricing/enterprise-plan": {
    sections: [
      {
        heading: "Making the most of onboarding",
        body: [
          "Onboarding is listed as part of Enterprise. To get the most from it, arrive with decisions already in progress: a draft project structure, a naming convention for sources, an initial role design and a list of the first teams to move. Share the credentials policy your security team expects, so source connections are set up correctly from the start.",
          "Agree success criteria with your own stakeholders too, such as every critical database scheduled and retained, alerts reaching named owners, and at least one restore rehearsal completed per team. Clear goals make onboarding sessions focused and leave your team able to run the platform independently afterwards.",
        ],
        bullets: [
          "Draft project structure and naming convention.",
          "Initial role design and approval rules.",
          "Ordered list of teams and sources to migrate.",
          "Success criteria agreed internally.",
        ],
      },
    ],
  },
  "/compare": {
    sections: [
      {
        heading: "Worked example: sizing three teams",
        body: [
          "Consider three teams. The first runs a hobby project with two small databases and one person; Free fits. The second is a startup with eight databases, around 120 GB of retained backups and ten engineers; Pro fits with room to grow. The third is an established company with 28 databases, 450 GB and 45 people; Business fits, though they are close enough to the limits that an Enterprise conversation is worth starting.",
          "In each case the deciding factor was the largest of the three numbers relative to the plan limits, and in the third case the closeness to every limit at once. Run the same exercise with your own figures.",
        ],
      },
    ],
    faqs: [
      { q: "What if I am between two plans?", a: "Start with the smaller plan if all three numbers fit, and use Plan & Usage and storage-quota warnings to decide when to move." },
    ],
  },
  "/compare/free-vs-pro": {
    sections: [
      {
        heading: "Before you upgrade: a quick checklist",
        body: [
          "Upgrading is simple, but a short review first makes sure you are solving the right problem. Open Plan & Usage and note which limit is closest. If it is storage, list your projects with their schedules and retention windows and look for anything kept longer or run more often than it needs. If it is databases, check whether every connected source still matters.",
          "If the review confirms genuine growth, Pro is the natural next step. Plan for the extra seats too: decide who should join, which roles they need and who will receive failure emails once more people are involved.",
        ],
        bullets: [
          "Identify the closest limit in Plan & Usage.",
          "Review retention and schedules for storage.",
          "Confirm every connected source still matters.",
          "Plan new members and roles before upgrading.",
        ],
      },
    ],
  },
  "/compare/pro-vs-business": {
    sections: [
      {
        heading: "Preparing your workspace for more teams",
        body: [
          "Moving to Business is often a sign that backups are shifting from one team's tool to shared infrastructure. Prepare for that before new teams join. Agree a project naming scheme that includes team, service and environment. Decide which roles platform staff hold and which roles service teams receive, keeping administrator access small.",
          "Set expectations for alert ownership: each team responds to failures in its own projects, and the platform group watches storage-quota warnings and Plan & Usage. Introduce scheduled reports so leadership sees backup health across teams without asking each one separately.",
        ],
        bullets: [
          "Naming scheme: team, service, environment.",
          "Role split between platform staff and service teams.",
          "Per-team alert ownership.",
          "Scheduled reports for leadership.",
        ],
      },
    ],
  },
  "/compare/business-vs-enterprise": {
    sections: [
      {
        heading: "Weighing the non-capacity differences",
        body: [
          "Capacity is easy to compare because the numbers are published. The other Enterprise items take more thought. SSO / SAML lets members sign in through your identity provider, which helps with central access control and offboarding; the app also supports Google OAuth sign-in. An SLA gives a contractual commitment that procurement teams often require. Onboarding helps structure a large rollout.",
          "List which of these your organisation genuinely needs, and who is asking for them: security, procurement or engineering. If nobody requires them and Business limits fit, staying on Business is reasonable. If any is a firm requirement, Enterprise is the plan that lists it, and specific terms should be confirmed with sales.",
        ],
        bullets: [
          "SSO / SAML: usually driven by security and identity policy.",
          "SLA: usually driven by procurement.",
          "Onboarding: usually driven by rollout size.",
        ],
      },
    ],
  },
  "/compare/free-vs-business": {
    sections: [
      {
        heading: "Estimating Business-scale storage from a small trial",
        body: [
          "An evaluation on Free gives you real numbers to extrapolate from. Note the size of each backup taken during the trial, then estimate the equivalent for each production source you plan to add. Multiply by the copies your intended schedule and retention will keep, and total the result. Compare it with Business's 500 GB and Pro's 250 GB.",
          "Be conservative: production databases are usually larger than trial sources, and they grow. If the estimate lands close to 500 GB, plan a retention review in advance or open an Enterprise conversation. If it lands well below 250 GB and you have 15 or fewer members, Pro may be enough.",
        ],
        bullets: [
          "Record backup sizes during the trial.",
          "Estimate size for each planned production source.",
          "Multiply by retained copies and total.",
          "Compare against 250 GB and 500 GB.",
        ],
      },
    ],
    faqs: [
      { q: "Can I keep a Free organization for testing alongside a paid one?", a: "Contact sales to confirm how multiple organizations and plans can be combined." },
    ],
  },
  "/compare/pro-vs-enterprise": {
    sections: [
      {
        heading: "Questions to answer before choosing",
        body: [
          "Because the jump from Pro to Enterprise is large in both scope and pricing model, it pays to be precise about what you need. Is the driver capacity, identity, contractual commitments or support for a large rollout? If it is only capacity, compare Business first. If identity matters, check whether Google OAuth sign-in in the app already meets your policy or whether SSO / SAML is required.",
          "If an SLA is required, find out from procurement what it must contain, so your conversation with sales is concrete. If onboarding is the main attraction, list the help you expect, such as project structure and role design. Clear answers to these questions make the decision straightforward and help sales prepare an accurate proposal.",
        ],
        bullets: [
          "Main driver: capacity, identity, SLA or onboarding?",
          "Does Google OAuth sign-in satisfy your policy?",
          "What must the SLA contain?",
          "What help do you expect during onboarding?",
        ],
      },
    ],
    faqs: [
      { q: "Should I move to Business before Enterprise?", a: "If your only need is more capacity within 30 databases, 500 GB and 50 members, Business is usually the proportionate step. If you need SSO / SAML or an SLA, discuss Enterprise directly." },
    ],
  },
  "/compare/free-vs-enterprise": {
    sections: [
      {
        heading: "Building the business case",
        body: [
          "An Enterprise decision usually needs a written case for budget holders. Use the evaluation to gather the facts: which sources you protect today and how, what the current approach costs in engineering time, and what failure modes it leaves uncovered, such as silent script failures or shared admin credentials. Then map those gaps to the published controls, such as scheduled and verified jobs, failure alerts, write-only credentials, roles and the Audit Log.",
          "Add the Enterprise-specific needs, such as SSO / SAML, an SLA and onboarding, and the capacity you expect. Avoid inventing savings figures; describe the risks reduced and the work removed, and let budget holders weigh them.",
        ],
        bullets: [
          "Current approach and its gaps.",
          "Published controls that address each gap.",
          "Enterprise-specific requirements.",
          "Expected capacity and growth.",
        ],
      },
    ],
  },
  "/how-it-works": {
    sections: [],
    faqs: [
      { q: "What happens if a source becomes unreachable?", a: "The job fails and a failure email is sent, so the problem is visible quickly. Fix the connection or credential and confirm the next run succeeds." },
    ],
  },
  "/security": {
    sections: [
      {
        heading: "Responding to a suspected security incident",
        body: [
          "If you suspect a credential leak or unusual access, act in a clear order. Rotate any affected source credentials at the source, then replace them in the app, since stored credentials are write-only and cannot be inspected. Remove or downgrade any member accounts involved. Review the Audit Log for downloads, policy changes or member changes during the period in question.",
          "Next, check that backups are still running and that retention has not been shortened. Record what you found and what you changed. If the incident may involve the platform itself rather than your own accounts, contact Data Safeguard promptly with the details you gathered.",
        ],
        bullets: [
          "Rotate affected credentials and update the app.",
          "Remove or downgrade involved accounts.",
          "Review the Audit Log for the relevant period.",
          "Confirm schedules and retention are unchanged.",
        ],
      },
    ],
  },
  "/get-started": {
    sections: [
      {
        heading: "Mistakes to avoid in your first week",
        body: [
          "A few early decisions are hard to unpick later. Connecting sources with administrator credentials is the most common; create dedicated accounts from the start instead. Putting everything in one project is another, because it forces a single schedule and retention window on data with very different needs. A third is assuming backups work without ever opening the Restore Guide.",
          "Also watch storage on the Free plan. A large first source with long retention can reach the 10 GB limit within days. Start modestly, check Plan & Usage after the first runs and adjust before storage-quota warnings arrive.",
        ],
        bullets: [
          "No administrator credentials for backups.",
          "Separate projects for different recovery needs.",
          "Read the Restore Guide before you need it.",
          "Check storage after the first few runs.",
        ],
      },
    ],
  },
  "/contact": {
    sections: [
      {
        heading: "Questions that do not need sales",
        body: [
          "Many answers are already on this site. Plan limits and prices are on the pricing page, with comparisons for each pair of plans. Supported sources are listed under integrations, and each source page includes a preparation checklist. The security page lists the published controls, and the get-started page explains what to prepare before signing up.",
          "If you want to see the product rather than read about it, the Free plan costs nothing and needs no credit card, so you can try the workflow with a test source. Contact sales when you need something the site does not answer, such as Enterprise terms, SSO / SAML, an SLA or security documentation.",
        ],
        bullets: [
          "Prices and limits: pricing and compare pages.",
          "Supported sources: integrations pages.",
          "Published security controls: security page.",
          "Hands-on trial: the Free plan.",
        ],
      },
      {
        heading: "Preparing for a security or procurement review",
        body: [
          "If your organization runs a formal vendor review, it saves time to collect your questions in one place before you get in touch. Separate what the site already states, such as AES-256-GCM encryption at rest, write-only credentials, a dedicated isolated database per organization, per-role permissions and a complete audit log, from what you still need confirmed. Send the open items together so they can be answered in one pass rather than across many messages.",
          "Be specific about the evidence you need. A reviewer asking where data is hosted, what documentation is available or how an SLA is defined will get a clearer answer than one asking whether the product is secure. Anything not published on this site, such as hosting location, attestation reports or contract terms, is something to ask sales to confirm rather than assume.",
        ],
        bullets: [
          "List the published controls you have already checked.",
          "Write each open question so it has a clear yes, no or document answer.",
          "Name the person in your team who owns the review.",
        ],
      },
    ],
    faqs: [
      { q: "Should I contact sales before trying the Free plan?", a: "There is no need. The Free plan includes 3 databases, 10 GB of storage and 3 members with no credit card, so you can test the workflow first. Contacting sales makes more sense once you know your source counts, storage needs and whether you need Enterprise features such as SSO / SAML." },
      { q: "What information helps sales prepare a quote?", a: "Source counts by type, estimated storage, member count, identity provider for SSO / SAML and your SLA requirements." },
    ],
  },
};

const faqMore: Record<string, FAQ[]> = {
  "/features/alerts-and-reports": [
    { q: "Who should receive failure emails?", a: "As general practice, the owner of each project plus at least one deputy, so alerts are not missed during holidays or sick leave." },
  ],
  "/integrations/mongodb": [
    { q: "How often should a MongoDB database be backed up?", a: "It depends on how quickly the data changes and how much loss is acceptable. Busy collections behind applications often justify several backups a day, while slow-changing data may need only a daily run. Set the cron schedule per project to match." },
  ],
  "/integrations/github": [
    { q: "Should I back up forks and archived repositories?", a: "As a general rule, back up anything you could not recreate easily. Archived repositories often hold history worth keeping and change rarely, so a weekly schedule with long retention can be enough. Forks of public projects may not need their own backup." },
  ],
  "/integrations/digitalocean": [
    { q: "How do I back up a DigitalOcean managed database?", a: "Managed databases are usually connected as the matching database source, such as MySQL, PostgreSQL or MongoDB, using a dedicated backup user and the database's trusted-source settings. Contact sales to confirm network requirements for your setup." },
  ],
  "/integrations/amazon-s3": [
    { q: "What IAM permissions should the backup identity have?", a: "As general AWS practice, only the list and read permissions needed for the source buckets, and write permissions only on any bucket used as storage. Contact sales to confirm the exact permissions Data Safeguard requires." },
  ],
  "/integrations/google-drive": [
    { q: "What happens if the Drive account owner leaves the company?", a: "If backups live in a personal account that is later removed, the files may be lost with it. That is why an organization-owned account or shared drive is the safer general choice for backup storage." },
  ],
  "/pricing/free-plan": [
    { q: "Can I invite a fourth member on Free?", a: "Free includes 3 members. To add more people, move to Pro, which includes 15 members, 15 databases and 250 GB of storage." },
  ],
  "/pricing/pro-plan": [
    { q: "How much retention fits in 250 GB?", a: "It depends on backup size and frequency. Multiply the size of one backup by the number of copies your schedule and retention keep, and total across sources. That figure, plus headroom, should stay under 250 GB." },
  ],
  "/pricing/business-plan": [
    { q: "What happens when Business storage gets close to 500 GB?", a: "You receive storage-quota warning emails as usage approaches the limit. Review retention and schedules first, then contact sales if growth is genuine and you need more." },
  ],
  "/pricing/enterprise-plan": [
    { q: "Does Enterprise change how backups are scheduled or retained?", a: "The published Enterprise additions are unlimited usage, SSO / SAML, an SLA and onboarding. Scheduling, retention, encryption, roles and the audit log are described as platform features. Contact sales to confirm any further Enterprise-specific capabilities before relying on them." },
  ],
  "/compare/free-vs-pro": [
    { q: "My team has two people but large databases. Free or Pro?", a: "Members are not the issue in that case; storage is. If retained backups for your databases would exceed 10 GB even after sensible retention, Pro's 250 GB is the better fit, even though Free's three seats would be enough." },
  ],
  "/compare/pro-vs-business": [
    { q: "Is it better to split into two Pro organizations instead of one Business?", a: "Each organization has its own isolated database, members and projects. Splitting can suit teams that want strict separation, but it adds administration and loses a single view of backups. Contact sales to confirm pricing implications." },
    { q: "What usually triggers the move to Business?", a: "Most often, more than 15 people needing access, a second team owning production data, or storage that stays near 250 GB after retention has been tuned." },
  ],
  "/compare/business-vs-enterprise": [
    { q: "We are well within Business limits. Can we still need Enterprise?", a: "Yes. If your security policy requires SSO / SAML, or procurement requires a contractual SLA, those are listed on Enterprise rather than Business, regardless of usage." },
    { q: "Does Enterprise remove the need to tune retention?", a: "Enterprise is published as unlimited, but retention still matters for good practice. Keeping copies only as long as needed reduces how much sensitive data is stored and keeps Backup History easier to navigate." },
  ],
  "/compare/free-vs-business": [
    { q: "How long should an evaluation on Free last?", a: "Long enough to see several scheduled runs, a weekly digest and at least one restore rehearsal with the Restore Guide. For many teams that means a few weeks, but set the length based on what you need to test." },
  ],
  "/compare/pro-vs-enterprise": [
    { q: "Our Pro usage is low but we need an SLA. What should we do?", a: "Contact sales. An SLA is listed on Enterprise, and the conversation can cover whether Enterprise suits your capacity and requirements. Bring your current usage from Plan & Usage and procurement's SLA requirements." },
  ],
  "/compare/free-vs-enterprise": [
    { q: "Which sources should we use in an evaluation?", a: "Pick representative but non-sensitive sources of each type you plan to protect, such as a test MySQL or PostgreSQL database and a test GitHub repository, so the evaluation reflects your real environment without exposing production data." },
    { q: "Who should take part in the evaluation?", a: "Ideally an engineer who will operate backups, someone from security to review controls such as write-only credentials and the Audit Log, and the person who will own the procurement decision." },
  ],
  "/contact": [
    { q: "Can sales confirm how my sources count toward plan limits?", a: "Yes. The published plans state database, storage and member limits but not exactly how repositories or cloud sources are counted. Describe your sources by type and number, and sales can confirm how they map to each plan." },
  ],
};

// Checklists attached to existing sections, keyed by page then section heading.
const bulletMore: Record<string, Record<string, string[]>> = {
  "/integrations/digitalocean": {
    "Why an independent copy matters on DigitalOcean": [
      "Provider snapshots: fast rollback inside the same account.",
      "Independent backups: separate copy with its own schedule, retention and alerts.",
    ],
  },
  "/integrations/amazon-s3": {
    "Policy suggestions and complementary S3 settings": [
      "User uploads and business documents: frequent backups, long retention.",
      "Regenerable build artifacts and logs: often not worth backing up.",
      "Versioning and object lock: decided and configured by your AWS administrators.",
    ],
  },
  "/integrations/google-drive": {
    "When Drive makes sense as a backup destination": [
      "Good fit: small teams with spare Workspace storage and modest backup sizes.",
      "Needs care: sharing settings, quotas and who owns the account.",
      "Not verified: Drive as a backup source.",
    ],
  },
  "/pricing/business-plan": {
    "Approaching the Business limits": [
      "Investigate what changed before acting on a storage warning.",
      "Track member growth as on-call rotations expand.",
      "Bring Plan & Usage figures to any Enterprise conversation.",
    ],
  },
  "/pricing/enterprise-plan": {
    "Preparing for the sales conversation": [
      "Source counts by type and an estimated storage total.",
      "Number of members, now and in a year.",
      "Identity provider and SSO / SAML requirements.",
      "SLA expectations and security review questions.",
    ],
  },
  "/compare": {
    "Common mistakes when choosing": [
      "Sizing on database count alone and forgetting retention.",
      "Counting day-to-day users but not on-call or restore staff.",
      "Upgrading after the first storage warning without tuning retention.",
      "Ignoring identity and SLA needs until procurement raises them.",
    ],
  },
  "/compare/free-vs-pro": {
    "Decision guide: Free or Pro": [
      "Side project or evaluation: Free.",
      "Paying customers depend on the data: Pro is usually the safer fit.",
      "Storage pressure only: tune retention first, then decide.",
    ],
  },
  "/compare/pro-vs-business": {
    "Decision guide: Pro or Business": [
      "Is more than one team responsible for production data?",
      "Do more than 15 people need access?",
      "Is storage near 250 GB even after retention tuning?",
    ],
  },
  "/compare/business-vs-enterprise": {
    "Decision guide: Business or Enterprise": [
      "Capacity beyond 30 databases, 500 GB or 50 members.",
      "Sign-in through your corporate identity provider with SSO / SAML.",
      "A written SLA required by procurement.",
      "Guided onboarding for a large or multi-team rollout.",
    ],
  },
  "/compare/free-vs-business": {
    "Decision guide: skipping a step": [
      "Inventory above 15 databases or 15 members: Pro will not be enough.",
      "Inventory within 30 databases, 500 GB and 50 members: Business fits.",
      "Inventory beyond Business limits: talk to sales about Enterprise.",
      "Use Free to evaluate the workflow before committing.",
    ],
  },
  "/compare/pro-vs-enterprise": {
    "Decision guide: Pro or Enterprise": [
      "Modest capacity but strict identity or contractual needs: Enterprise.",
      "Capacity growth only, within Business limits: Business.",
      "Neither: stay on Pro and keep watching Plan & Usage.",
    ],
    "Worked scenario: a small team with strict requirements": [
      "Capacity: fits Pro comfortably.",
      "Identity: corporate sign-in required, so SSO / SAML matters.",
      "Procurement: written service commitment required.",
      "Outcome: an Enterprise conversation, with terms confirmed by sales.",
    ],
  },
  "/compare/free-vs-enterprise": {
    "Decision guide: two very different purposes": [
      "Free: small projects, learning the workflow and hands-on evaluation.",
      "Enterprise: unlimited usage, SSO / SAML, an SLA and onboarding.",
      "In between: compare Pro and Business before deciding.",
    ],
    "Worked scenario: a proof of concept before procurement": [
      "Evaluation track: three test sources, schedules, retention and a restore rehearsal.",
      "Sales track: SSO / SAML, SLA, onboarding and unpublished security questions.",
      "Decision: combine both tracks into one written recommendation.",
    ],
  },
  "/security": {
    "Answering a security questionnaire": [
      "Describe each published control separately and accurately.",
      "Add your own practices, such as credential scoping and access reviews.",
      "Send unpublished topics to sales rather than guessing.",
    ],
  },
  "/get-started": {
    "Your first hour, step by step": [
      "Create a project for your first source.",
      "Add the source and set a cron schedule and retention.",
      "Watch the first run appear in Backup History.",
      "Confirm failure emails and email preferences.",
      "Read the Restore Guide once.",
    ],
  },
  "/contact": {
    "Questions worth asking sales": [
      "How do repositories and cloud sources count toward limits?",
      "Where is data hosted, and how are keys managed?",
      "Which identity providers work with SSO / SAML?",
      "What do the SLA and onboarding include?",
      "What billing options are available?",
    ],
    "Preparing an Enterprise enquiry": [
      "Security review requirements and questionnaire.",
      "Identity provider details for SSO / SAML.",
      "Procurement's SLA requirements.",
      "Findings from any Free evaluation.",
    ],
  },
};

for (const [key, byHeading] of Object.entries(bulletMore)) {
  const target = extra[key];
  if (!target) continue;
  for (const [heading, bullets] of Object.entries(byHeading)) {
    const section = target.sections.find((s) => s.heading === heading);
    if (section) section.bullets = [...(section.bullets ?? []), ...bullets];
  }
}

for (const [key, add] of Object.entries(faqMore)) {
  const target = extra[key];
  if (target) target.faqs = [...(target.faqs ?? []), ...add];
}

for (const [key, add] of Object.entries(more)) {
  const target = extra[key];
  if (!target) continue;
  target.sections.push(...add.sections);
  if (add.faqs) target.faqs = [...(target.faqs ?? []), ...add.faqs];
}
