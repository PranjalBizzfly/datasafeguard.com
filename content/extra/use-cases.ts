import type { Extra } from "../types";
export const extra: Record<string, Extra> = {
  "backups-for-startups": {
    sections: [
      {
        heading: "A 30-day backup rollout for a small founding team",
        body: [
          "In the first ten days, list every place your product keeps state: the main database, any secondary store, the GitHub organization and any object storage bucket. Connect the most important source first, usually the production database, and give it a schedule and retention policy in its own project. Do not wait until everything is connected to start protecting the system that would hurt most to lose.",
          "In days eleven to twenty, add the remaining sources and invite a second person so backup knowledge does not live with one founder. In the final ten days, open the Restore Guide and run a practice restore into a scratch environment, then record how long it took. That number becomes your first honest recovery estimate, which is more useful than any target you guess at.",
        ],
        bullets: [
          "Days 1 to 10: inventory sources, protect production first",
          "Days 11 to 20: connect remaining sources, invite a second member",
          "Days 21 to 30: practice restore, write down the time it took",
          "End of month: review the first weekly digest together",
        ],
      },
      {
        heading: "Pitfalls that catch early-stage teams",
        body: [
          "The most common mistake is treating the managed database provider's own snapshots as the whole plan. Those snapshots usually live in the same account as the database, so a deleted account, a billing lapse or a compromised login can remove both. A separate, scheduled copy reduces that shared risk. A second pitfall is giving every early hire full access because it is faster, then never tightening permissions as the team grows.",
          "Startups also tend to ignore storage growth until a quota warning arrives. Retention settings decide how many copies you keep, so a long retention on a fast-growing database fills a plan quickly. Review retention whenever you review your plan, and treat storage-quota warnings as a prompt to decide deliberately rather than as noise.",
        ],
        bullets: [
          "Relying only on provider snapshots in the same account",
          "Granting broad access and never revisiting it",
          "Letting retention grow without checking storage use",
          "Never testing a restore before it is needed",
        ],
      },
      {
        heading: "Setting up roles and invites from day one",
        body: [
          "Early teams rarely think about permissions, yet the first months are the easiest time to set good habits. Decide who manages sources and schedules, who only needs to see status, and who may download backups. Invite each person individually through Members rather than sharing a login, so the audit log shows who did what from the start.",
          "As hires arrive, add them with the narrowest role that fits their work and widen it only when needed. When someone leaves, remove them on their last day. These small steps cost minutes now and avoid an awkward clean-up later when an investor, customer or reviewer asks how production data is controlled.",
        ],
        bullets: [
          "One owner and one deputy with management rights",
          "Engineers get view access to status and history",
          "Download rights limited to people who perform restores",
          "Departures removed from Members on their last day",
        ],
      },
    ],
    faqs: [
      { q: "What metrics should a startup watch for backups?", a: "Keep it simple: failed jobs reported by email alerts, storage use shown in Plan & Usage, and the date of your last practice restore. The weekly digest gives the whole team a summary of backup activity without anyone needing to log in each day." },
      { q: "Who should hold access in a three-person team?", a: "As general practice, at least two people should be able to manage backups and follow the Restore Guide, so one absence does not block recovery. Use member invites and per-role permissions so others can view status without changing schedules." },
    ],
  },
  "backups-for-saas-platforms": {
    sections: [
      {
        heading: "A sample backup policy for a multi-service SaaS product",
        body: [
          "Writing your policy as a short list helps everyone agree on what is protected and how often. The example below is a starting point for a product with a primary relational database, a document store, file storage and code. Adjust the frequencies to how much data your business can tolerate losing, which is your recovery point objective, and adjust retention to your storage plan and any obligations your compliance team identifies.",
          "Each line in the policy maps to a project in Data Safeguard, where cron and retention are set per project. Keeping production and non-production in separate projects lets you apply a tighter schedule to customer data without paying storage for frequent copies of test environments that can be rebuilt.",
        ],
        bullets: [
          "Production PostgreSQL or MySQL: frequent scheduled backups, longest retention",
          "Production MongoDB: schedule matched to how often documents change",
          "Amazon S3 uploads bucket: daily backup, retention agreed with product owners",
          "GitHub organization: daily backup to protect code and configuration",
          "Staging databases: nightly backup, short retention",
        ],
      },
      {
        heading: "Metrics and pitfalls as the platform scales",
        body: [
          "As tenants and data grow, watch three signals. First, the failure alerts: a job that starts failing after a schema change or credential rotation needs attention the same day. Second, storage use against your plan, because growth in customer data shows up here before it shows up anywhere else. Third, backup history over time, which shows whether jobs keep pace with the data or start to fall behind.",
          "A common SaaS pitfall is adding a new service, such as a second database for a new feature, without adding it to the backup policy. Make backup coverage part of your definition of done for any new data store. Another is rotating database credentials without updating the source connection, which causes silent gaps until an alert fires.",
        ],
        bullets: [
          "Add backup coverage to the checklist for every new data store",
          "Update source credentials when you rotate them",
          "Review storage use monthly against plan limits",
        ],
      },
      {
        heading: "Roles and invites for platform and support teams",
        body: [
          "In a SaaS company, many people touch production indirectly: platform engineers, on-call developers, support leads and sometimes data analysts. Map each group to what it actually needs from backups. Platform engineers manage sources and schedules. On-call engineers need history and the Restore Guide. Support usually needs nothing beyond knowing who to escalate to.",
          "Set these roles through Access Control and invite people individually. Review the list whenever a team reorganizes. Because downloaded backups can contain data for every tenant, treat download rights as the most sensitive permission and keep them with the smallest practical group.",
        ],
        bullets: [
          "Platform team: manage sources, schedules and retention",
          "On-call: view history and follow the Restore Guide",
          "Support and product: no direct backup access by default",
          "Quarterly review of members and roles",
        ],
      },
    ],
    faqs: [
      { q: "How should a SaaS team divide backup roles?", a: "A common pattern is a small group of platform engineers who manage sources and schedules, with wider read access for on-call engineers. Data Safeguard supports per-role permissions and member invites, and the audit log records who changed what." },
      { q: "Should each customer tenant get its own backup project?", a: "That depends on how your product stores tenant data. If tenants share one database, one project per database is simpler. If tenants have separate databases, separate projects can make sense. Contact sales to confirm limits for your design." },
    ],
  },
  "backups-for-agencies": {
    sections: [
      {
        heading: "Rolling out backups across a client portfolio in 30 days",
        body: [
          "Start the first week by ranking clients by the cost of losing their data, not by billing size. A small client running an online store may matter more here than a large client with a static site. Create a project for the top few, connect their databases and repositories, and confirm the first jobs complete before moving on.",
          "Use weeks two and three to work through the rest of the list, applying a consistent naming scheme so anyone on the team can find a client quickly. In week four, invite the account managers or developers who need visibility, practice one restore for a representative client, and decide which plan fits the number of databases and members you now have.",
        ],
        bullets: [
          "Week 1: rank clients by data risk, protect the top tier",
          "Weeks 2 and 3: onboard remaining clients with consistent project names",
          "Week 4: invite team members, run a practice restore, confirm plan",
        ],
      },
      {
        heading: "Roles, offboarding and agency-specific pitfalls",
        body: [
          "Agencies see frequent staff and contractor changes, so access needs regular attention. Invite freelancers with the narrowest role that lets them do the work, and remove them when the engagement ends. The audit log gives you a record of what each member did, which is useful when a client asks who touched their environment.",
          "The biggest agency pitfall is the forgotten client: a site launched years ago that nobody owns, still running with whatever backups were set up at launch. A quarterly review of every project against your active client list catches these. Another pitfall is using personal accounts for client source credentials; agree with each client which credentials the agency should hold.",
        ],
        bullets: [
          "Review projects against the active client list each quarter",
          "Remove contractors from Members when engagements end",
          "Agree credential ownership with each client in writing",
          "Track storage per client to inform pricing conversations",
        ],
      },
      {
        heading: "Metrics an agency can track across clients",
        body: [
          "Agencies benefit from a simple, repeatable scorecard per client. Track whether the jobs for each client completed during the month, how many failures occurred and how quickly they were resolved, and how much storage the client uses. The weekly digest and reports reduce the effort of gathering these numbers by hand.",
          "Storage per client is especially useful commercially, because it shows which clients drive plan costs and informs how you price maintenance retainers. Failure counts reveal which client environments are fragile, which can justify proposing infrastructure work. Keep the scorecard short so it actually gets reviewed.",
        ],
        bullets: [
          "Completed jobs per client per month",
          "Failures and time to resolution",
          "Storage use per client project",
          "Date of the last practice restore",
        ],
      },
    ],
    faqs: [
      { q: "What should an agency report to clients about backups?", a: "Many agencies share a periodic summary of completed jobs and any failures. Data Safeguard offers reports and scheduled reports, plus Backup History. Agree the format with the client and keep it consistent." },
      { q: "What happens to backups when a client leaves the agency?", a: "Decide this in your contract. As general practice, agree whether you hand over copies via Downloads, keep them for a set period, or delete them, and record the decision. Contact sales to confirm how removal works for your plan." },
    ],
  },
  "backups-for-managed-service-providers": {
    sections: [
      {
        heading: "A standard backup policy template for MSP customers",
        body: [
          "MSPs benefit from a written default policy that applies to every new customer unless the contract says otherwise. A default removes debate during onboarding and makes exceptions visible. The template below is an example; your service tiers and each customer's recovery expectations should drive the real numbers, and any regulatory retention should come from the customer's compliance advisers.",
          "Because retention and cron are set per project, each customer's environment can follow the template while still allowing approved exceptions. Record every exception alongside the contract so engineers understand why one customer has a different schedule.",
        ],
        bullets: [
          "Production databases: daily at minimum, more often for transactional systems",
          "Code repositories on GitHub: daily",
          "Object storage on Amazon S3 or DigitalOcean: daily or weekly by change rate",
          "Retention: defined per service tier and documented in the contract",
          "Practice restore: at least once per quarter per customer",
        ],
      },
      {
        heading: "Metrics an MSP should review every month",
        body: [
          "Monthly reviews turn backup data into service evidence. Count failures per customer from alerts and Backup History, note how quickly each was resolved, and compare storage use against plan limits so you can forecast upgrades before quota warnings arrive. Scheduled reports reduce the manual work of gathering this.",
          "A pitfall specific to MSPs is uneven attention: customers who complain get reviewed, quiet customers do not. Put every customer on the same review calendar. Another is technician access that accumulates over years; review Members and Access Control as part of the monthly cycle and remove anyone who no longer works on that account.",
        ],
        bullets: [
          "Failures per customer and time to resolution",
          "Storage use versus plan limits",
          "Date of last practice restore per customer",
          "Member list changes since the last review",
        ],
      },
      {
        heading: "Onboarding pitfalls when taking over a customer environment",
        body: [
          "New customers often arrive with existing backups of unknown quality. Before trusting them, confirm what they cover, where they are stored and whether anyone has restored from them recently. Treat inherited backups as unverified until a restore proves otherwise, and start your own scheduled jobs immediately so there is at least one known-good copy.",
          "Another pitfall is accepting credentials with far more privilege than backups require. Ask the customer to create a dedicated, least-privilege account for backup access. Because credentials in Data Safeguard are write-only, they cannot be read back from the app, which reduces exposure, but the database account itself should still be scoped tightly.",
        ],
        bullets: [
          "Treat inherited backups as unverified",
          "Start new scheduled jobs on day one",
          "Request least-privilege backup credentials",
          "Record the onboarding date and first restore test",
        ],
      },
    ],
    faqs: [
      { q: "How should MSP technicians be given access?", a: "Use member invites with per-role permissions so technicians get only what their duties require. Keep administrative roles to a small group, and use the audit log to review changes during customer reviews." },
      { q: "Can we keep customers fully separated from each other?", a: "Each organization gets a dedicated, isolated database. Whether to run customers as separate organizations or as projects in one depends on your setup. Contact sales to confirm the best structure for an MSP." },
    ],
  },
  "backups-for-devops-teams": {
    sections: [
      {
        heading: "Migrating from homegrown scripts in 30 days",
        body: [
          "Run the new schedule alongside existing scripts rather than switching off scripts on day one. In the first week, connect sources and match the existing cron timing so you can compare results. In the second week, confirm alerts reach the right inbox by reviewing the first failure notifications and digest.",
          "In the third week, follow the Restore Guide for one service and compare the effort with your old restore process. Only in the fourth week, once jobs have run cleanly and a restore has been proven, retire the old scripts and remove their stored credentials. Retiring scripts also removes secrets from servers, which is a security gain in its own right.",
        ],
        bullets: [
          "Week 1: connect sources, mirror existing schedules",
          "Week 2: confirm alert routing and digest recipients",
          "Week 3: practice restore with the Restore Guide",
          "Week 4: retire old scripts and delete their credentials",
        ],
      },
      {
        heading: "On-call metrics and pitfalls for platform teams",
        body: [
          "Treat backup failures like any other operational signal. Track how many failure alerts arrived each week, how long each took to resolve and whether any job failed repeatedly. A job that fails intermittently often points to a network rule, credential expiry or a schedule colliding with heavy maintenance work.",
          "The classic DevOps pitfall is scheduling every backup at the same minute, often midnight, which creates load spikes on shared infrastructure. Stagger schedules across projects. Another is routing failure emails to a personal inbox; route them to an address the whole on-call rotation reads. Finally, keep backup coverage in your infrastructure review so new services are not missed.",
        ],
        bullets: [
          "Stagger cron schedules across projects",
          "Route alerts to a shared on-call address",
          "Review repeated failures, not only single incidents",
        ],
      },
      {
        heading: "Writing the backup policy into your runbooks",
        body: [
          "DevOps teams already keep runbooks for deployments and incidents. Add a backup runbook that states which projects exist, what each schedule and retention policy is, who receives alerts and where the Restore Guide fits in an incident. A runbook makes the policy reviewable in the same way as code.",
          "Keep it short and link it from your incident response documentation. When schedules change, update the runbook in the same change, and use the audit log to confirm settings match what the document says. Mismatches between documentation and configuration are a common source of confusion during real incidents.",
        ],
        bullets: [
          "List each project with its cron schedule and retention",
          "Name who receives failure alerts",
          "Link the Restore Guide from incident runbooks",
          "Update the runbook whenever schedules change",
        ],
      },
    ],
    faqs: [
      { q: "How should RBAC be set up for a DevOps team?", a: "Give platform engineers who own schedules a managing role, and give wider engineering read access to status and history. Keep download rights narrow, since backups contain production data. The audit log records changes for later review." },
      { q: "Can backup alerts feed our paging tool?", a: "Data Safeguard publishes email alerts. Integration with paging tools is not a listed feature. Contact sales to confirm options, or route alert emails to an address your existing tooling watches." },
    ],
  },
  "backups-for-database-administrators": {
    sections: [
      {
        heading: "A sample policy by database tier",
        body: [
          "DBAs often manage a mix of critical and lower-priority databases. Grouping them into tiers keeps policy decisions consistent. The bullets below show one way to define tiers for MySQL, PostgreSQL and MongoDB estates. The specific frequencies are examples to adapt, based on change rate, recovery point objectives agreed with the business and storage on your plan.",
          "Each tier can map to a project with its own cron schedule and retention policy. When a database changes tier, move it to the matching project rather than editing a one-off schedule, so the estate stays easy to audit.",
        ],
        bullets: [
          "Tier 1, transactional production: frequent backups, longest retention, quarterly restore test",
          "Tier 2, internal production: daily backup, medium retention",
          "Tier 3, reporting replicas and analytics copies: weekly or none if rebuildable",
          "Development and test: nightly with short retention, or excluded",
        ],
      },
      {
        heading: "Metrics and pitfalls from a DBA's seat",
        body: [
          "Beyond pass or fail, watch backup size over time in Backup History. A sudden drop can mean a table was truncated or a job captured less than expected; a sudden jump can mean runaway logging tables or bloat. Both deserve investigation before they become a restore surprise.",
          "A frequent pitfall is the backup user with excessive privileges. As general practice, give the backup connection only the read access it needs. Credentials in Data Safeguard are write-only, so they cannot be read back, but least privilege on the database side still matters. Another pitfall is restoring over the production database during a test; always restore to a separate target.",
        ],
        bullets: [
          "Track backup size trends as well as status",
          "Use a dedicated, least-privilege database user for backups",
          "Restore tests go to a separate target, never production",
        ],
      },
      {
        heading: "Roles and access for a database team",
        body: [
          "DBA teams often include senior engineers who own production and junior staff who handle routine tasks. Reflect that split in Access Control. Senior DBAs manage sources, schedules and retention. Others can view Backup History and alerts so they learn the estate without the ability to change policy.",
          "Use member invites so each person has an individual login, and review roles when responsibilities change. When application teams ask for a copy of production data, route the request through the DBA team instead of granting broad download rights. That keeps sensitive data in fewer hands and leaves a clear trail in the audit log.",
        ],
        bullets: [
          "Senior DBAs: manage sources, schedules and retention",
          "Junior DBAs: view history and alerts",
          "Application teams: request copies through the DBA team",
          "Individual logins only, reviewed when roles change",
        ],
      },
    ],
    faqs: [
      { q: "How often should a DBA test restores?", a: "As general practice, test critical databases on a regular calendar, such as quarterly, and after major version upgrades or schema changes. Record each test so you have evidence and a realistic recovery time." },
      { q: "Should application developers have access to database backups?", a: "Usually only read access to status, if anything. Per-role permissions let you limit who can download or manage backups, which keeps production data with the people responsible for it." },
    ],
  },
  "backups-for-engineering-leaders": {
    sections: [
      {
        heading: "A 30-day plan to make backups a managed responsibility",
        body: [
          "In the first week, name a single owner for backup policy and agree what success looks like: every production data store covered, failures acknowledged within a working day, and a restore tested each quarter. In the second week, the owner connects sources and configures schedules, while you confirm the weekly digest reaches you.",
          "In weeks three and four, ask for a practice restore and a short written summary of how it went, including time taken and any blockers. Use that summary to set a realistic recovery time expectation with product and support leaders, and add backup coverage to your engineering review cadence.",
        ],
        bullets: [
          "Week 1: name an owner and define success",
          "Week 2: sources connected, digest arriving",
          "Weeks 3 and 4: practice restore and written summary",
          "Ongoing: backup coverage in regular engineering reviews",
        ],
      },
      {
        heading: "Leadership metrics and organizational pitfalls",
        body: [
          "Leaders need a few trend indicators rather than raw logs. Useful ones include the share of production data stores with active schedules, unresolved failures at week end, days since the last successful restore test and storage growth against plan limits. Reports and scheduled reports can provide much of this without engineers assembling it by hand.",
          "The main organizational pitfall is assuming someone owns backups because nobody has complained. Another is concentrating every administrative permission in one person, which creates both a security risk and a single point of failure. Use RBAC to spread duties sensibly and review the member list when people change teams or leave.",
        ],
        bullets: [
          "Coverage of production data stores",
          "Unresolved failures at the end of each week",
          "Days since the last restore test",
          "Storage growth against plan limits",
        ],
      },
      {
        heading: "Common pitfalls when leaders delegate backups",
        body: [
          "Delegation works only when the delegated person has time, authority and a clear definition of done. A common pitfall is assigning backups as a side task to an already overloaded engineer, then hearing nothing until something breaks. Make backup ownership explicit in role descriptions and planning so it gets real time.",
          "Another pitfall is reviewing backups only after an incident. Put a short backup item on a regular engineering review agenda instead. Ask for the weekly digest highlights, any open failures and the date of the last restore test. Regular, brief attention prevents the slow drift that makes recovery uncertain.",
        ],
        bullets: [
          "Make ownership part of a role, not a favour",
          "Allocate time for restore tests in planning",
          "Add a standing backup item to engineering reviews",
          "Ask for evidence, not reassurance",
        ],
      },
    ],
    faqs: [
      { q: "How do I set access for a growing engineering organization?", a: "Invite members with per-role permissions, give management rights to the backup owner and a deputy, and give others view access as needed. Enterprise lists SSO/SAML for larger organizations; Google OAuth SSO is also available." },
      { q: "How do I justify a paid plan to finance?", a: "Frame it around the published limits you need, such as databases, storage and members, and the cost of engineers maintaining scripts. Avoid promising outcomes the plan does not state; contact sales for anything beyond published details." },
    ],
  },
  "backups-for-open-source-maintainers": {
    sections: [
      {
        heading: "A sample backup policy for an open source project",
        body: [
          "Open source projects often have more than code: a project website database, a package metadata store, a forum or a download mirror. Write down each of these and who controls it. The example policy below covers a typical small project; adjust frequency to how active the project is, since a repository with many daily merges changes faster than a mature, stable one.",
          "Keeping these in a single organization with clear projects makes handover easier when maintainers rotate. Retention can be modest for code, since history lives in Git, but longer for databases whose history is not recorded anywhere else.",
        ],
        bullets: [
          "GitHub repositories: daily scheduled backup",
          "Project website database on MySQL or PostgreSQL: daily",
          "Release artifacts in Amazon S3 or DigitalOcean storage: weekly",
          "Retention: short for code, longer for databases",
        ],
      },
      {
        heading: "Maintainer access and community pitfalls",
        body: [
          "Maintainer teams change as volunteers join and step back. Invite co-maintainers as members with roles that match their duties, and remove access promptly when someone leaves the project. The activity log provides a record if questions ever arise about who changed a schedule or downloaded a backup.",
          "A pitfall specific to open source is relying on the hosting platform as the only copy, then losing access through a compromised maintainer account or an organization mistake. Another is a backup setup known only to the founder. Write a short recovery note in your maintainer documentation that points to the Restore Guide and names who holds access.",
        ],
        bullets: [
          "At least two maintainers with backup access",
          "Remove departed maintainers promptly",
          "Recovery note in private maintainer documentation",
        ],
      },
      {
        heading: "Metrics worth a monthly glance",
        body: [
          "Maintainers have limited time, so focus on a few indicators. Check that scheduled jobs completed through the month, note any failure alerts and confirm storage use is comfortably within your plan. A monthly glance is usually enough for a stable project, with closer attention around major releases.",
          "It also helps to note when the last practice restore happened. Restoring a repository or project database once or twice a year keeps the process familiar and confirms the copies are usable. Record the result in maintainer notes so the next person to take on the role has a reference.",
          "Pair these indicators with a short note in your maintainer channel each month, even if the note only says everything ran. A visible routine reassures co-maintainers that someone is watching, and makes it obvious when the routine stops, which is often the first sign that the person who held it has stepped away.",
        ],
        bullets: [
          "Completed jobs over the past month",
          "Failure alerts and how they were resolved",
          "Storage use within plan limits",
          "Date of the last practice restore",
        ],
      },
    ],
    faqs: [
      { q: "What should maintainers monitor?", a: "Watch for failure alerts and storage-quota warnings, and read the weekly digest. For a volunteer project, that summary is often enough to spot problems without anyone checking the app daily." },
      { q: "Can several maintainers share one account?", a: "Shared logins weaken accountability. Use member invites so each maintainer has their own access, which keeps the audit log meaningful. The Free plan includes 3 members and Pro includes 15." },
    ],
  },
  "backups-and-audit-preparation": {
    sections: [
      {
        heading: "A 30-day preparation plan before a review",
        body: [
          "If a review is approaching, start by asking your compliance team which backup questions they expect and what evidence format they prefer. In the first week, confirm every in-scope data store has a schedule and retention policy, and note any gaps honestly rather than rushing to hide them.",
          "In the second and third weeks, gather records: Backup History for the review period, audit log entries showing access changes, and a member list showing current roles. In the final week, run and document a practice restore, since reviewers frequently ask whether recovery has been tested, then assemble everything with a short narrative explaining your process.",
        ],
        bullets: [
          "Week 1: confirm scope with your compliance team, close coverage gaps",
          "Weeks 2 and 3: collect history, audit log and role records",
          "Week 4: document a restore test and write the narrative",
        ],
      },
      {
        heading: "Policy written as bullets, and common evidence mistakes",
        body: [
          "Reviewers generally prefer a short written policy that matches what the system actually does. Write it in plain bullets, then check each line against your configured projects. Any mismatch between the document and the settings is more damaging than a modest policy honestly described.",
          "Common mistakes include producing evidence only for the week before the review, omitting failed jobs from records, and listing access controls without showing they are reviewed. Keep a regular cadence of evidence collection, explain failures and their resolution, and record access reviews as dated entries.",
        ],
        bullets: [
          "Scope: which systems are in the policy and why",
          "Frequency and retention per system, matching configured projects",
          "Who can manage, view and download backups",
          "How failures are alerted and resolved",
          "How often restores are tested and where results are kept",
        ],
      },
      {
        heading: "Roles for evidence and review",
        body: [
          "Evidence is more credible when access is clearly separated. Keep a small group able to change schedules and retention, and a separate, wider group able to view history and reports. During review periods, a reviewer can be given limited access if your compliance team agrees, then removed afterwards.",
          "Record access reviews as dated events: who was on the member list, what role each person had and what changed. The audit log captures changes as they happen, while your periodic review shows that someone checked the list deliberately. Together they answer the common reviewer question of how access is controlled over time.",
        ],
        bullets: [
          "Small group manages schedules and retention",
          "Wider group views history and reports",
          "Temporary reviewer access removed after the review",
          "Dated access reviews kept with the evidence pack",
        ],
      },
    ],
    faqs: [
      { q: "Which metrics help most in an audit conversation?", a: "Ones that show consistency over time: job success across the period, how failures were resolved, dates of access reviews and dates of restore tests. Your compliance team should confirm what is relevant to your review." },
      { q: "Should auditors get their own login?", a: "Some teams invite a reviewer with a limited, read-oriented role for the review period. Others share exported records. Discuss with your compliance team, and remove any temporary access afterwards." },
    ],
  },
  "backups-for-side-projects": {
    sections: [
      {
        heading: "A one-evening backup plan for a hobby project",
        body: [
          "A side project rarely needs a month of rollout. In one evening you can create an organization, connect the database and the GitHub repository, and set a daily schedule with a retention policy that fits comfortably within the Free plan's 10 GB. Pick a quiet time of day so backups do not compete with your own testing.",
          "Over the following week, check that jobs completed and that the weekly digest arrives. Then, on a weekend, follow the Restore Guide once into a throwaway database. That single exercise is the difference between hoping you have backups and knowing you can use them.",
        ],
        bullets: [
          "Evening one: connect database and repository, set a daily schedule",
          "First week: confirm jobs ran and the digest arrived",
          "First weekend: one practice restore into a throwaway database",
        ],
      },
      {
        heading: "Pitfalls when a project starts getting real users",
        body: [
          "Side projects sometimes grow quietly. A tool built for yourself picks up users, and suddenly their data matters. Revisit your schedule when that happens: a daily backup may be too infrequent once other people depend on the service. Also check whether the project now stores files in object storage that you have not added as a source.",
          "Another pitfall is bringing in a collaborator by sharing your password. Invite them as a member instead, so you can remove access later and see their activity in the log. Finally, watch storage-quota warnings; growth is a good problem, but it needs a decision about retention or plan.",
        ],
        bullets: [
          "Tighten the schedule once others rely on the project",
          "Add new storage sources as features grow",
          "Invite collaborators, never share your login",
        ],
      },
      {
        heading: "Keeping a side project inside the Free plan",
        body: [
          "The Free plan publishes limits of 3 databases, 10 GB and 3 members. For most hobby projects that is enough, provided retention is sensible. Start with a short retention period and extend it only if storage use stays low. Plan & Usage shows how close you are to the limit.",
          "If you run several small projects, decide which ones truly need backups. Experiments you could rebuild in an afternoon may not deserve a database slot. When a project earns real users or grows past the limits, that is the natural moment to consider Pro rather than squeezing retention too far.",
          "Remember that each additional copy kept by retention takes space. A database that grows steadily will need more storage for the same retention period over time, so the setting that fitted comfortably in month one may not in month six. A quick check whenever a storage-quota warning arrives keeps this under control.",
        ],
        bullets: [
          "Start with short retention and adjust",
          "Check Plan & Usage after the first month",
          "Reserve database slots for projects that matter",
          "Consider Pro when real users arrive",
        ],
      },
    ],
    faqs: [
      { q: "How much retention does a side project need?", a: "Enough to recover from a mistake you notice a few days late. As general practice, a week or two of daily copies is a reasonable start, adjusted so storage stays within your plan." },
      { q: "Do I need to watch any metrics?", a: "Only a few: failure alerts, storage-quota warnings and the weekly digest. If those are quiet and your one practice restore worked, your hobby project is in better shape than many production systems." },
    ],
  },
};
