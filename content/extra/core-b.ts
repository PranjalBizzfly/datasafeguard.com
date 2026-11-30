import type { Extra, Section, FAQ } from "../types";
export const extra: Record<string, Extra> = {
  "/product/dashboard": {
    sections: [
      {
        heading: "Questions the dashboard should answer in under a minute",
        body: [
          "A backup dashboard earns its place when it answers a short list of questions quickly. Did last night's jobs run? Did any source fail or fall behind its schedule? Is storage use growing faster than expected? Is anything waiting for a person to act on it? The Data Safeguard dashboard is described in the app as a quick tour of your organization's backup health, and the marketing copy places live status, recent jobs, storage and trends in one console. That combination is what lets a team move from a vague feeling to a concrete answer.",
          "The useful habit is to treat the dashboard as a starting point rather than a destination. When something looks wrong, the next step is usually another area of the app: Backup History for the record of past runs, Backups for the jobs themselves, or Plan & Usage when storage is the concern. A team that knows where each question leads spends less time searching during a bad morning.",
        ],
        bullets: [
          "Have all scheduled jobs run since the last check?",
          "Has any source failed more than once in a row?",
          "Is storage trending toward the plan limit?",
          "Which project or source needs an owner's attention today?",
        ],
      },
      {
        heading: "How different roles read the same console",
        body: [
          "An engineer on call reads the dashboard for exceptions: a failed job, a source that has gone quiet, a storage warning. A team lead reads it for patterns over weeks, such as a project whose jobs fail intermittently or growth that will force a plan conversation next quarter. An auditor or compliance reviewer reads it for evidence that backups exist and run on a schedule, then follows up in Reports and the Audit Log for the durable record.",
          "Because everyone sees one shared view, it helps to agree on what counts as healthy. Write down what a normal morning looks like for your organization, so that anyone glancing at the console can tell whether today is normal. That shared baseline matters more than any single metric.",
        ],
      },
      {
        heading: "A simple daily and weekly routine",
        body: [
          "A light routine keeps the dashboard useful without turning it into a chore. Once a day, the person on rotation opens it, confirms there are no unexplained failures, and checks that any failure email has an owner. Once a week, a lead looks at trends alongside the weekly digest email and decides whether retention, schedules or plan size need a change.",
          "The dashboard does not replace alerts. Data Safeguard sends email alerts on failures and storage-quota warnings, so the console is for confirmation and context, not the only line of defence. If you want to see the exact layout and widgets before committing, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "Should someone check the dashboard every day if alerts are on?", a: "A short daily look is still good practice. Failure emails tell you when something breaks, but a quick review confirms that jobs are running as expected and catches slower trends, such as rising storage, before they become a warning." },
      { q: "Can auditors rely on the dashboard alone?", a: "The dashboard gives a current picture. For evidence over time, pair it with Reports, Scheduled Reports and the Audit Log, which are designed to keep a record of activity across the organization." },
      { q: "Where can I see exactly what the dashboard shows?", a: "This site describes the dashboard from its in-app description and the verified feature copy. Contact sales or start a free organization to explore it." },
    ],
  },
  "/product/projects": {
    sections: [
      {
        heading: "Deciding how to split your work into projects",
        body: [
          "Because each Data Safeguard project carries its own cron schedule and retention policy, the way you split projects is really a decision about which data shares the same rules. A sensible first cut is by workload: one project per product, environment or client. Sources that change at the same pace and matter to the same people usually belong together, while a busy production database and a rarely touched archive probably do not.",
          "Avoid two extremes. One giant project forces every source onto a single schedule and retention policy, so you either over-protect quiet data or under-protect busy data. Dozens of tiny projects make it hard to see the whole picture and easy to forget one. Start with a handful, name them clearly, and split further only when a real difference in schedule or retention appears.",
        ],
        bullets: [
          "Group sources that need the same backup frequency.",
          "Group sources with the same retention requirement.",
          "Keep production and non-production in separate projects.",
          "Give every project a named owner.",
        ],
      },
      {
        heading: "Choosing schedules and retention per project",
        body: [
          "For each project, ask two questions. How much data could we afford to lose between backups? That points to the cron schedule. How far back might we ever need to go? That points to retention. A customer-facing database might run every few hours and keep a longer history, while a staging environment might run nightly with a short history. Our cron pages explain the expressions in general terms if you need a refresher.",
          "Revisit these choices when the workload changes. A project that started as a side experiment and became a revenue product deserves a tighter schedule. Retention also affects storage use, which counts against your plan, so longer is not automatically better.",
        ],
      },
      {
        heading: "Who owns a project, and how to review it",
        body: [
          "Engineers usually own the technical side: connecting sources and choosing a schedule that fits the workload. Team leads own the decision about how much history to keep and whether the project still matches reality. Auditors care that the rules exist, are written down and change only through an accountable process, which is where the Audit Log helps.",
          "A quarterly project review works well for most teams. List each project, its owner, its schedule and its retention, and confirm each one still makes sense. Remove sources that no longer exist and add any that were missed. To see how projects are laid out in the app, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "Should staging and production share a project?", a: "Usually not. They typically need different schedules and retention, and separating them keeps the rules for production clear. Because policies are set per project, separate projects let each environment have its own." },
      { q: "How many projects should a small team start with?", a: "Start with as few as your real differences in schedule and retention require, often one per product or environment. You can add more later as needs diverge." },
      { q: "Does retention affect my plan?", a: "Retention determines how many backups are kept, and backups use storage. Each plan has a storage limit, which you can track in Plan & Usage, so retention choices and plan size are linked." },
    ],
  },
  "/product/repositories": {
    sections: [
      {
        heading: "Why code repositories deserve their own backups",
        body: [
          "Many teams assume their Git host is a backup. It is a hosting service, and the repository there can still be lost through a deleted organization, a compromised account, a mistaken force-push or a lapsed subscription. Local clones help, but they are scattered across laptops, rarely complete and not managed by anyone. A scheduled copy held outside the host is the general answer to that risk.",
          "Data Safeguard lists GitHub among its sources, and the Repositories area is where code repositories are connected. That brings code under the same scheduled, encrypted and audited process as your databases, rather than leaving it to individual habits.",
        ],
      },
      {
        heading: "Deciding which repositories to include",
        body: [
          "Not every repository needs the same protection. Start with the ones whose loss would hurt most: production services, infrastructure-as-code, deployment configuration and anything that is not easily rebuilt. Archived or experimental repositories can follow later or be grouped into a lower-frequency project.",
          "Think about how often each repository changes. An active service repository may justify more frequent backups than one touched a few times a year. Because schedules and retention are set per project, grouping repositories by activity is a simple way to match protection to change rate.",
        ],
        bullets: [
          "Production services and shared libraries",
          "Infrastructure, deployment and configuration repositories",
          "Repositories with no other complete copy",
          "Repositories owned by people who have left the team",
        ],
      },
      {
        heading: "Roles and routine checks",
        body: [
          "Engineers connect repositories and confirm they appear in backups. Team leads decide which repositories matter and who owns them. Auditors want to see that source code, which often contains the logic behind regulated processes, is protected on a defined schedule and that access to backups is controlled through roles.",
          "Add a step to your repository creation and deletion process: when a new important repository appears, add it to backups; when one is retired, decide how long its backups should be kept. A monthly look at Backup History for repository sources confirms that nothing has silently dropped out. For the exact connection steps, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "Isn't GitHub already a backup of my code?", a: "GitHub hosts your code, but a separate scheduled copy protects against account loss, accidental deletion and other events on the host side. That separation is the reason to back up repositories at all." },
      { q: "Which repository sources are supported?", a: "GitHub is the verified code repository source. For any other provider, contact sales to confirm." },
      { q: "How should repositories be grouped into projects?", a: "Group them by how often they change and how long you need history, since each project has its own cron schedule and retention policy." },
    ],
  },
  "/product/databases": {
    sections: [
      {
        heading: "Preparing a database connection the right way",
        body: [
          "Before connecting a MySQL, PostgreSQL or MongoDB database to any backup system, decide which account it will use. General good practice is a dedicated account created only for backups, with the permissions a backup needs and nothing more. That way the credential cannot be used to change data, and it can be rotated or revoked without affecting the application.",
          "Data Safeguard encrypts credentials on entry and keeps them write-only, so once saved they are not shown back to users. That is a strong default, but it means your own records of which account is used, and who can rotate it, matter. Keep that information in your team's secret management process, not in chat messages.",
        ],
        bullets: [
          "Create a dedicated backup user per database.",
          "Grant read access appropriate to the engine, not admin rights.",
          "Record who owns the credential and how it is rotated.",
          "Test the connection before relying on the schedule.",
        ],
      },
      {
        heading: "What write-only credentials mean for your team",
        body: [
          "Write-only means a saved password or connection string cannot be read back out of the app. For a team this changes a few habits. If a credential needs to change, you replace it rather than edit a visible value. If someone asks what password a backup uses, the answer comes from your secret store, not from the backup platform.",
          "This reduces the chance that a member with access to the app can copy production credentials. It works well alongside per-role permissions, which control who can add or change connections in the first place. Ask your team who should be allowed to do that and set roles to match.",
        ],
      },
      {
        heading: "Keeping the database list accurate",
        body: [
          "Database inventories drift. New services launch with their own database, old ones are retired, and a backup list made a year ago quietly misses something important. Make adding a database to backups part of your launch checklist, and review the list against your real infrastructure every quarter.",
          "Plan limits also count databases: Free covers 3, Pro 15, Business 30, and Enterprise is unlimited. Plan & Usage shows how close you are, which helps when deciding whether to consolidate or move to a larger plan. To see the connection forms themselves, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "Can I view a saved database password later?", a: "No. Credentials are write-only and encrypted with AES-256-GCM at rest. Keep the original in your own secret management system and replace it in the app when it changes." },
      { q: "Which database engines are supported?", a: "MySQL, PostgreSQL and MongoDB are the verified database sources. Contact sales to confirm anything else." },
      { q: "Should the backup user be an admin account?", a: "As general practice, no. Use a dedicated account with only the permissions a backup needs, so a leaked credential has limited impact." },
    ],
  },
  "/product/backups": {
    sections: [
      {
        heading: "What a healthy backup job looks like",
        body: [
          "A backup job is healthy when it runs on its schedule, finishes, and produces something you could restore from. Data Safeguard runs jobs on the cron schedule set for each project and verifies them automatically, which addresses the first and last parts. Your part is to make sure the schedule matches the workload and that someone responds when a job does not succeed.",
          "It helps to define healthy in writing for each project: how often jobs should run, roughly how long they should take, and who is responsible when they fail. With that definition, the Backups area becomes a place to check reality against expectation rather than a list to scroll through.",
        ],
      },
      {
        heading: "Responding to a failed job",
        body: [
          "Failures happen: a password changes, a database moves, a network path breaks. Data Safeguard sends an email alert on failure, so the important thing is what happens next. Agree in advance who picks up the alert, how quickly, and how the fix is recorded. One failure is a fix; repeated failures on the same source are a sign that the connection or the schedule needs rethinking.",
          "After fixing the cause, confirm the next run succeeds rather than assuming it will. If a gap in coverage occurred, note it, because during an incident it is useful to know that a particular day has no backup.",
        ],
        bullets: [
          "Acknowledge the failure email and name an owner.",
          "Check whether credentials or connection details changed.",
          "Confirm the next scheduled run succeeds.",
          "Record repeated failures for the weekly review.",
        ],
      },
      {
        heading: "How roles use the Backups area",
        body: [
          "Engineers use it to see jobs across databases, repositories and cloud sources and to follow up on failures. Team leads use it to judge whether schedules are realistic and whether coverage is complete. Auditors use it together with Backup History and the Audit Log to confirm that protection is running as described in your policies.",
          "Backups connects naturally to the rest of the Protection group: Backup History for the record, the Restore Guide for recovery, and Downloads for retrieving artifacts. For the specific controls in this area, contact sales or start a free organization to explore it.",
        ],
      },
      {
        heading: "Signs a backup setup needs attention",
        body: [
          "Most backup problems announce themselves quietly before they become serious. A job that used to finish quickly starts taking much longer, a source that should appear every night is missing from the list, or storage use climbs faster than the data itself seems to grow. None of these is a failure yet, but each is worth investigating while there is still time, rather than discovering it during an incident.",
          "Data Safeguard helps surface several of these signals: email alerts on failures, storage-quota warnings as usage approaches your plan limit, and a weekly digest that summarises activity. Treat the quota warning as a planning prompt. It may mean retention is longer than intended, a source has grown, or it is time to review your plan in Plan & Usage.",
        ],
        bullets: [
          "Run times or sizes changing sharply without an obvious reason.",
          "A source that no longer appears in recent jobs.",
          "Storage-quota warnings arriving earlier than expected.",
          "Repeated failures on the same source after a fix.",
        ],
      },
    ],
    faqs: [
      { q: "Does verification mean I never need to test restores?", a: "Automatic verification checks each run, but periodic restore tests are still standard good practice, because they also test your people, runbooks and target environment." },
      { q: "Who gets told when a job fails?", a: "Data Safeguard sends email alerts on failures, and members manage their own email preferences. Agree internally who is expected to act on them." },
      { q: "Which sources can jobs run against?", a: "Verified sources are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3." },
      { q: "Should every source share the same schedule?", a: "Not necessarily. Schedules and retention are set per project, so group sources by how often their data changes and how long copies must be kept. A busy production database and a rarely changing repository can then follow different rules without compromise." },
    ],
  },
  "/product/backup-history": {
    sections: [
      {
        heading: "Running a weekly Backup History review",
        body: [
          "Backup History is described in the app as every backup taken across the organization. A record like that is most valuable when someone reads it on purpose. A fifteen-minute weekly review is enough for most teams: look for sources with gaps, sources whose backups stopped, and anything unusual compared with last week.",
          "Do the review alongside the weekly digest email so that the summary and the detailed record support each other. Note anything you find in your team's tracker, with an owner, so the review produces actions rather than observations.",
        ],
        bullets: [
          "Does every important source have recent backups?",
          "Are there gaps that match known failures?",
          "Has any source stopped appearing altogether?",
          "Does retention look like what the project policy intends?",
        ],
      },
      {
        heading: "Finding the right backup during an incident",
        body: [
          "When something has gone wrong, the hardest question is often which backup to use. The newest one may already contain the bad data, whether from a faulty deployment, a bad migration or a mistaken delete. Before an incident, agree how you will decide: establish when the problem started, then choose the last backup taken before that time.",
          "Backup History gives you the organization-wide record to make that choice. The Restore Guide then walks your team through recovery, and Downloads is where authorised members retrieve artifacts. Practising this sequence once, in a calm moment, makes the real incident much less stressful.",
        ],
      },
      {
        heading: "Who should look at Backup History, and why",
        body: [
          "Engineers use it to confirm their sources are protected and to pick a recovery point. Team leads use it to see coverage across projects. Auditors use it as evidence that backups were taken over a period, often together with Reports for a summary view and the Audit Log for who did what.",
          "Retention policies decide how far back the history goes, so if reviewers keep asking for older backups than exist, that is a signal to revisit retention per project. To see how the history is presented, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "How far back does Backup History go?", a: "That depends on the retention policy set for each project. Backups beyond retention are not kept, so set retention to cover the furthest point you might need to recover to." },
      { q: "Is the newest backup always the right one to restore?", a: "Not necessarily. If the problem started before the last backup, that backup may contain it. Choose the last backup taken before the issue began." },
      { q: "Can auditors use Backup History as evidence?", a: "It is a record of every backup taken across the organization. Many teams pair it with Reports and the Audit Log for reviews; consult your compliance team about what your auditors require." },
    ],
  },
  "/product/restore-guide": {
    sections: [
      {
        heading: "Why recovery guidance belongs inside the backup tool",
        body: [
          "Restores are rare, which is exactly why they go badly. The person who set up backups may be on holiday, the wiki page may be out of date, and the steps that seemed obvious a year ago are now forgotten. Having guidance next to the backups themselves means the people responding to an incident start from the same place.",
          "Data Safeguard's Restore Guide walks your team through bringing data back from a backup, so recovery does not depend on one person's memory. Treat it as the shared starting point, and keep your own runbook for the details specific to your systems, such as which services to stop, who to notify and how to confirm the application works afterwards.",
        ],
      },
      {
        heading: "Pairing the Restore Guide with your own runbook",
        body: [
          "A good restore runbook answers questions the backup tool cannot know: who declares an incident, where the data should be restored to, how long the business can wait, and how you check that the restored data is correct. Write these down per critical system and link to them from wherever your team handles incidents.",
          "Then practise. A restore drill on a non-production target, a few times a year, tests the backups, the guide, the runbook and the people together. Record how long it took and what was confusing, and update the runbook. These drills also give auditors concrete evidence that recovery is more than a theory.",
        ],
        bullets: [
          "Who can authorise a restore to production?",
          "Where is the safe target for a test restore?",
          "How do we choose the recovery point?",
          "How do we confirm the restored data is correct?",
        ],
      },
      {
        heading: "Roles during a restore",
        body: [
          "Engineers carry out the recovery and validate the result. A team lead coordinates, communicates with stakeholders and decides on trade-offs such as restoring to an older point versus waiting. An auditor or reviewer later reads the Audit Log and the incident notes to understand what happened and whether the process was followed.",
          "The Restore Guide sits between Backup History, where you choose the backup, and Downloads, where authorised members retrieve artifacts. Make sure the people expected to restore actually have the roles they need before an incident, not during one. To see the guide itself, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "Does the Restore Guide restore data automatically?", a: "The verified description is that it walks your team through restoring from backups. For details of the recovery steps, contact sales or start a free organization to explore it." },
      { q: "How often should we practise restores?", a: "There is no single rule, but regular drills, for example quarterly for critical systems, are common practice. The point is to find problems before a real incident does." },
      { q: "Do I still need my own runbook?", a: "Yes. Your runbook covers things specific to your systems and organization, such as approvals, communication and validation, which complement the in-app guidance." },
    ],
  },
  "/product/downloads": {
    sections: [
      {
        heading: "Who should have Downloads access",
        body: [
          "A backup artifact is a full copy of your data, often including personal or commercial information. Whoever can download it can take that data anywhere. That makes Downloads one of the most sensitive areas of any backup platform, and access should be decided deliberately rather than granted by default.",
          "A useful rule is that download rights go to the people who actually perform restores or investigations, and no one else. Data Safeguard applies per-role permissions, so you can align roles with that decision in Access Control. Review the list whenever someone changes team or leaves.",
        ],
        bullets: [
          "Engineers who are on the restore rotation",
          "A small number of senior staff for investigations",
          "Not members whose role is only to view status or reports",
          "Not temporary contractors unless a task requires it",
        ],
      },
      {
        heading: "Handling a downloaded artifact safely",
        body: [
          "Encryption at rest protects backups while they are stored, but once downloaded, the copy is your responsibility. Decide in advance where artifacts may be saved, how long they may stay there, and how they are deleted when the task is done. Laptops, shared drives and chat attachments are common places for sensitive copies to linger.",
          "Write a short handling procedure and link it from your restore runbook. Keep downloads to the minimum needed, prefer controlled environments for inspection, and remove local copies after use.",
        ],
      },
      {
        heading: "Reviewing download activity",
        body: [
          "Data Safeguard keeps a complete activity and audit log, so downloads can be part of your regular access review. A team lead or security owner can check monthly that downloads match known restores, tests or investigations. Unexplained activity is worth a conversation, even if it turns out to be innocent.",
          "Downloads works with the rest of the Protection group: Backup History to find the right backup, the Restore Guide for the recovery process, and Access Control for who may do it. For how downloads appear in the app, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "Should every member be able to download backups?", a: "As a matter of good practice, no. Limit download rights to people who perform restores or investigations, using per-role permissions." },
      { q: "Are downloaded files still encrypted?", a: "Data Safeguard encrypts backups at rest with AES-256-GCM. For the exact format of downloaded artifacts, contact sales to confirm, and treat any downloaded copy as sensitive." },
      { q: "Can we see who downloaded a backup?", a: "Data Safeguard keeps a complete activity and audit log. Reviewing it regularly is the best way to check that downloads match legitimate work." },
    ],
  },
  "/product/reports": {
    sections: [
      {
        heading: "What a backup report should tell its reader",
        body: [
          "Different readers want different things from a backup report. An engineering lead wants to know which sources failed, how often and why. A manager wants to know whether protection is in place and whether costs are under control. An auditor wants evidence that backups ran over a period in line with policy. Data Safeguard Reports summarise backup activity and health across the organization, which gives each of them a shared source.",
          "Before sharing a report, decide who it is for and what decision it supports. A report that leads to an action, such as fixing a flaky source or reviewing retention, is more valuable than one that is simply filed.",
        ],
      },
      {
        heading: "Using reports in engineering and stakeholder reviews",
        body: [
          "A monthly engineering review can use a report as its agenda: failures in the period, sources with repeated problems, storage growth and any changes to schedules or retention. Keep the meeting short and end with named owners for each follow-up.",
          "For stakeholders outside engineering, translate the report into plain statements: which systems are protected, whether anything was at risk, and what is being done about it. Avoid presenting raw detail to people who need a yes or no.",
        ],
        bullets: [
          "Failures in the period and their causes",
          "Sources with repeated problems",
          "Storage use against plan limits",
          "Changes made to schedules or retention",
        ],
      },
      {
        heading: "Reports alongside the other Insight areas",
        body: [
          "Reports give the summary; Backup History and the Audit Log hold the detail behind it. Scheduled Reports deliver reports automatically on a cadence you choose, and Email Notifications cover the urgent cases that cannot wait for a report. Together they cover the range from immediate alerts to periodic review.",
          "If you are preparing for an audit, ask your compliance team which period and level of detail they expect, then make sure retention and report settings can support it. For the report formats themselves, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "Who should receive backup reports?", a: "Typically engineering leads and anyone accountable for data protection. Senior stakeholders may prefer a short summary drawn from the report." },
      { q: "What is the difference between Reports and Scheduled Reports?", a: "Reports summarise backup activity and health. Scheduled Reports deliver those reports automatically on a cadence you choose." },
      { q: "Can reports support an audit?", a: "They summarise backup activity across the organization, which is useful evidence. Consult your compliance team about exactly what your auditors need." },
    ],
  },
  "/product/scheduled-reports": {
    sections: [
      {
        heading: "Choosing a cadence that people will read",
        body: [
          "A report nobody opens is noise. Pick the cadence by asking how often the reader actually makes decisions about backups. Engineering leads often want a weekly view, managers a monthly one, and audit or risk owners a quarterly summary. Sending the same report daily to everyone tends to train people to ignore it.",
          "Data Safeguard already sends a weekly digest email. Scheduled Reports add reports delivered on a cadence you choose, so think of them as complementary: the digest for a regular pulse, and scheduled reports for the specific audiences and periods that need them.",
        ],
        bullets: [
          "Weekly for the team running backups",
          "Monthly for engineering management",
          "Quarterly for risk, audit or leadership reviews",
        ],
      },
      {
        heading: "Making scheduled reports lead to action",
        body: [
          "Pair each scheduled report with a standing owner and a standing question. For example, the weekly report goes to the on-call lead, who confirms every failure has a ticket. The monthly report goes to the engineering manager, who checks whether storage growth needs a plan change. Without an owner, reports pile up unread.",
          "Review your list of scheduled reports twice a year. Remove ones nobody uses, update recipients after team changes, and add reports when a new stakeholder needs visibility.",
        ],
      },
      {
        heading: "Fitting scheduled reports into your evidence trail",
        body: [
          "For teams that face audits, a regular report sent on a fixed cadence builds a steady record over time, which is easier to present than a report generated in a rush before a review. Store delivered reports somewhere your compliance team can find them, and consult them about the period and detail they expect.",
          "Scheduled Reports connect to Reports for content, Email Notifications for delivery preferences and the Audit Log for the underlying activity. To see the scheduling options, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "Is the weekly digest the same as a scheduled report?", a: "They are separate verified features. The weekly digest is an email summary, while Scheduled Reports deliver reports on a cadence you choose." },
      { q: "How often should reports be scheduled?", a: "Match the cadence to how often the reader makes decisions: weekly for operators, monthly for managers and quarterly for audit or leadership reviews is a common pattern." },
      { q: "Can different people get different reports?", a: "For the exact recipient and scheduling options, contact sales or start a free organization to explore it." },
    ],
  },
  "/product/audit-log": {
    sections: [
      {
        heading: "Questions the Audit Log helps you answer",
        body: [
          "The Audit Log is described in the app as everything that happened in this organization. In practice it answers who did what and when: who changed a retention policy, who invited a new member, who altered a role, who touched a connection. Those questions come up during incidents, during access reviews and whenever something changed unexpectedly.",
          "Having one complete activity record also settles disagreements quickly. Instead of asking around, a lead can look at the history and see the sequence of events, which keeps investigations factual and blame-free.",
        ],
        bullets: [
          "Who changed this project's schedule or retention?",
          "When was this member invited, and by whom?",
          "Who changed roles or permissions recently?",
          "What happened just before the problem began?",
        ],
      },
      {
        heading: "A monthly access and change review",
        body: [
          "A short monthly review of the Audit Log is a good habit for team leads or security owners. Look for changes to roles and permissions, new members, changes to backup policies and any activity that does not match planned work. Most months nothing stands out; the value is in catching the month when something does.",
          "Record that the review happened and what was found. Auditors usually care as much about evidence that someone looks at the log as about the log itself. Consult your compliance team about how they want reviews documented.",
        ],
      },
      {
        heading: "How the Audit Log supports other areas",
        body: [
          "The log is the detailed record behind Members, Access Control, Projects and Settings. When Backup History shows a gap, the Audit Log may explain it, for example a schedule change. When a Downloads review finds an unexpected retrieval, the log shows who did it.",
          "Engineers use it to debug unexpected changes, leads use it for access reviews, and auditors use it as evidence of controlled change. For the exact view and filtering options, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "What does the Audit Log record?", a: "It is a complete activity and audit log of what happened in the organization. For the precise list of event types, contact sales to confirm." },
      { q: "Who should review the Audit Log?", a: "A team lead or security owner, on a regular cadence such as monthly, plus anyone investigating an incident." },
      { q: "Is the Audit Log enough for compliance?", a: "It is a strong piece of evidence, but compliance depends on your wider controls. Consult your compliance team." },
    ],
  },
  "/product/email-notifications": {
    sections: [
      {
        heading: "Three kinds of email, three kinds of response",
        body: [
          "Data Safeguard sends three verified kinds of email: alerts on backup failures, warnings before storage quotas run out, and a weekly digest. Each deserves a different response. A failure alert needs action soon, usually from whoever is on rotation. A storage-quota warning needs a decision within days about retention, cleanup or plan size. The weekly digest needs a calm read and a few notes for the team.",
          "Writing these expectations down prevents the common failure where everyone receives the email and nobody acts because they assume someone else will.",
        ],
        bullets: [
          "Failure alert: acknowledge and assign an owner the same day.",
          "Storage-quota warning: review retention and plan within the week.",
          "Weekly digest: scan for trends and add items to the weekly review.",
        ],
      },
      {
        heading: "Setting preferences without losing coverage",
        body: [
          "Members manage their own email preferences, which helps reduce alert fatigue. The risk is that everyone turns failure alerts off and nobody is left receiving them. Agree a minimum: for example, the people on the restore rotation and the project owners always keep failure alerts on, while others choose what suits them.",
          "Consider routing alerts to a shared team mailbox or list as well as to individuals, so coverage survives holidays and staff changes. Check that arrangement whenever someone leaves the team.",
        ],
      },
      {
        heading: "Connecting emails to the rest of the app",
        body: [
          "Emails tell you something needs attention; the app tells you why. A failure alert leads to the Backups area and Backup History. A storage warning leads to Plan & Usage and project retention settings. The weekly digest pairs well with Reports and the Dashboard for context.",
          "Review your notification setup twice a year: who receives what, whether alerts are acted on, and whether anyone is drowning in email. For the preference options themselves, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "Can I turn off emails I don't need?", a: "Members manage their own email preferences. Make sure someone responsible still receives failure alerts." },
      { q: "When do storage-quota warnings arrive?", a: "They are sent before storage quotas run out. For exact thresholds, contact sales to confirm." },
      { q: "Is there a weekly summary?", a: "Yes, Data Safeguard sends a weekly digest email. Scheduled Reports are available if you need other cadences." },
    ],
  },
  "/product/members": {
    sections: [
      {
        heading: "Onboarding a new member well",
        body: [
          "Inviting a teammate is quick; onboarding them well takes a little thought. Before sending an invite, decide what the person needs to do: view status, respond to failures, manage projects, or perform restores. Choose the role that matches that need, not the most powerful one available, and plan to adjust it as their responsibilities grow.",
          "After they join, point them at the Dashboard, the Restore Guide and your team's runbook, and make sure they know whether they are expected to act on failure emails. A short onboarding note saved in your team's wiki keeps this consistent from one hire to the next.",
        ],
        bullets: [
          "Decide the person's responsibilities before inviting.",
          "Choose the least powerful role that covers them.",
          "Share the runbook and alert expectations.",
          "Record who approved the invite.",
        ],
      },
      {
        heading: "Offboarding and periodic membership review",
        body: [
          "Removing access when someone leaves is the step most often forgotten. Add the backup platform to your offboarding checklist so it is handled on the same day as email and source control. Then check whether any credentials they handled need rotating, since database connections are often set up by individuals.",
          "Every quarter, review the member list against your current team. Look for people who have left, changed role or no longer need access. The Audit Log shows when invites and changes happened, which makes this review faster.",
        ],
      },
      {
        heading: "Member limits and growth",
        body: [
          "Each plan includes a member limit: 3 on Free, 15 on Pro, 50 on Business and unlimited on Enterprise. Plan & Usage shows how many seats you are using. When you approach a limit, it is a good moment to check whether every current member still needs access before deciding to upgrade.",
          "Team leads usually own the member list, engineers request access through them, and auditors check that membership matches the people who should have it. For the layout of the Members area, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "How do I add a teammate?", a: "Data Safeguard supports member invites. You invite teammates and manage their roles from the Members area." },
      { q: "How many members can my organization have?", a: "Free allows 3, Pro 15, Business 50, and Enterprise is unlimited." },
      { q: "What should happen when someone leaves?", a: "Remove their membership promptly as part of offboarding, and consider rotating any credentials they set up. Check the Audit Log if you need to see what they changed." },
    ],
  },
  "/product/access-control": {
    sections: [
      {
        heading: "Designing roles around real responsibilities",
        body: [
          "Per-role permissions work best when roles reflect how your team actually works. Start by listing the jobs people do with backups: watching status, responding to failures, managing projects and connections, performing restores, and administering members and settings. Then map each job to a role that grants what it needs and nothing more. This is the principle of least privilege.",
          "Avoid the shortcut of giving everyone the most powerful role to save time. It feels efficient until a mistaken change or a compromised account affects every project at once.",
        ],
        bullets: [
          "Viewers: see status and reports only.",
          "Operators: respond to failures and run jobs.",
          "Restorers: retrieve artifacts and recover data.",
          "Administrators: manage members, roles and settings.",
        ],
      },
      {
        heading: "Sensitive permissions to think hardest about",
        body: [
          "Some permissions matter more than others. The ability to download backup artifacts gives access to full copies of your data. The ability to change retention or delete projects can shorten your recovery options. The ability to manage members and roles controls everything else. Keep these with a small, named group.",
          "Credentials are already write-only in Data Safeguard, which limits one common risk. Combining that with careful role design means fewer people can affect your protection, and every change they make is recorded in the Audit Log.",
        ],
      },
      {
        heading: "Reviewing access over time",
        body: [
          "Access drifts as people change teams. A quarterly access review, led by a team lead or security owner, compares each member's role with their current responsibilities and removes anything unnecessary. Auditors typically look for evidence that such reviews happen, so record the date and outcome.",
          "Access Control works together with Members for who is in the organization and the Audit Log for what they did. For the exact roles and permission options in the app, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "What roles are available?", a: "Data Safeguard provides granular per-role permissions. For the exact roles and what each can do, contact sales or start a free organization to explore it." },
      { q: "Who should be able to download backups?", a: "Only people who perform restores or investigations. Restricting this is one of the most valuable uses of role-based access." },
      { q: "How often should we review access?", a: "Quarterly is a common practice, plus an immediate review whenever someone changes team or leaves." },
    ],
  },
  "/product/single-sign-on": {
    sections: [
      {
        heading: "Google OAuth versus SSO / SAML: choosing what you need",
        body: [
          "The verified picture is simple: the Data Safeguard app supports Google OAuth sign-in, and the Enterprise plan lists SSO / SAML. For a team that already uses Google accounts for work, Google OAuth means one less password and sign-in tied to an account your organization already manages.",
          "SAML-based SSO matters more for organizations that run a central identity provider and want every tool to follow its policies, such as enforced multi-factor authentication or automatic deprovisioning. If that describes you, talk to sales about the Enterprise plan and confirm the details for your provider.",
        ],
      },
      {
        heading: "Questions to settle before rolling out SSO",
        body: [
          "Before changing how people sign in, agree on a few practical points. Which accounts should be allowed in? What happens to existing members who signed up another way? Who can sign in if the identity provider is unavailable? Answers to these avoid lock-outs at the worst possible moment.",
          "Also decide how offboarding works. Central sign-in makes it easier to remove access, but membership in the organization and roles in Access Control still matter, so check both when someone leaves.",
        ],
        bullets: [
          "Which identity provider and accounts will be used?",
          "How will existing members transition?",
          "Who holds emergency access?",
          "How does offboarding remove both sign-in and membership?",
        ],
      },
      {
        heading: "How sign-in fits with the rest of Team settings",
        body: [
          "Sign-in proves who someone is; Members and Access Control decide what they can do once inside. The Audit Log then records their activity. Treat these as one system, and review them together during access reviews.",
          "Security reviewers and auditors often ask how access to backup tools is controlled, and central sign-in is a clear answer to part of that question. For the sign-in flow and setup steps, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "Can my team sign in with Google?", a: "Yes. The app supports Google OAuth sign-in." },
      { q: "Is SAML available?", a: "SSO / SAML is listed on the Enterprise plan. Contact sales to confirm support for your identity provider." },
      { q: "Does SSO replace roles and permissions?", a: "No. Sign-in identifies the person, while Members and Access Control decide what they can do in the organization." },
    ],
  },
  "/product/plan-and-usage": {
    sections: [
      {
        heading: "Reading usage as an early warning",
        body: [
          "Plan & Usage shows your plan, its limits on databases, storage and members, and current usage. The value is less in today's number than in the direction it is moving. Storage that grows steadily each month will reach the limit on a predictable date, and seeing that date early turns a surprise into a planned decision.",
          "Data Safeguard also sends storage-quota warnings by email, so you are not relying on someone remembering to check. Use Plan & Usage to understand the warning and decide what to do about it.",
        ],
      },
      {
        heading: "Options when you approach a limit",
        body: [
          "Hitting a limit is not automatically a reason to upgrade. For storage, first check retention: are some projects keeping more history than anyone needs? For databases, check whether retired sources are still connected. For members, check whether everyone still needs access. If the usage is genuine, moving to a larger plan is the straightforward fix.",
          "The plans for reference: Free covers 3 databases, 10 GB and 3 members; Pro at $49 a month covers 15, 250 GB and 15; Business at $199 a month covers 30, 500 GB and 50; Enterprise is custom and unlimited.",
        ],
        bullets: [
          "Review retention on the largest projects.",
          "Remove sources that no longer exist.",
          "Remove members who no longer need access.",
          "Upgrade when usage reflects real need.",
        ],
      },
      {
        heading: "Who should watch usage",
        body: [
          "Team leads and whoever owns the budget should look at Plan & Usage monthly. Engineers benefit from knowing that retention and schedule choices affect storage. Finance or procurement may want a quarterly summary to plan spending.",
          "Plan & Usage connects to Projects for retention, Databases and Members for counts, and Email Notifications for quota warnings. For how the usage view looks, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "Will I be warned before running out of storage?", a: "Yes. Data Safeguard sends storage-quota warnings by email. For exact thresholds, contact sales to confirm." },
      { q: "What counts toward my limits?", a: "Plans set limits on databases, storage and members. Plan & Usage shows your current use of each." },
      { q: "How do I reduce storage use?", a: "Start by reviewing retention policies per project, since keeping fewer backups uses less storage. Removing retired sources also helps." },
    ],
  },
  "/product/organizations": {
    sections: [
      {
        heading: "What an isolated database per organization means for you",
        body: [
          "In a multi-tenant platform, many customers share the same service. The question is how their data is kept apart. Data Safeguard gives each organization its own dedicated, isolated database, which is a stronger separation than simply tagging rows with a customer identifier in a shared store.",
          "For your team, the practical meaning is that your organization's records are kept in their own place. When a security reviewer asks how tenant data is separated, this is the verified answer to give. For deeper architectural questions, contact sales to confirm the details.",
        ],
      },
      {
        heading: "Planning your organization structure",
        body: [
          "Everything in Data Safeguard lives inside an organization, created at sign-up. Most companies need just one, with projects to separate workloads inside it. Agencies and service providers may think about whether each client deserves its own organization, which keeps members, settings and data fully separated.",
          "Think about who owns the organization over the long term. The person who signed up may not be the right permanent owner, so make sure more than one trusted administrator exists and that ownership is documented.",
        ],
        bullets: [
          "One organization per company is the usual starting point.",
          "Use projects, not extra organizations, to separate workloads.",
          "Consider separate organizations for distinct clients.",
          "Keep at least two trusted administrators.",
        ],
      },
      {
        heading: "How organizations connect to the rest of the app",
        body: [
          "The organization is the boundary for Members, Access Control, Settings, Plan & Usage and the Audit Log. Plan & Usage shows the plan's limits and how much of each the organization is currently using. The Audit Log records everything that happens within the organization.",
          "Engineers mostly work inside projects, leads manage the organization's members and settings, and auditors care that the boundary is clear and documented. To see the organization setup, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "Is my data stored alongside other customers'?", a: "Each organization gets its own dedicated, isolated database. For further architectural detail, contact sales to confirm." },
      { q: "Do I need more than one organization?", a: "Most teams need one, with projects separating workloads. Separate organizations can make sense when you need complete separation, for example between clients." },
      { q: "When is an organization created?", a: "You create your organization at sign-up." },
    ],
  },
  "/product/settings": {
    sections: [
      {
        heading: "Organization defaults versus project rules",
        body: [
          "Settings is described in the app as covering backup, retention, notifications and security settings. It is the organization-wide layer, while projects carry their own cron schedules and retention policies. A useful way to think about it is that Settings expresses how your organization works in general, and projects express what each workload needs.",
          "Keep that split clear in your documentation. When someone asks why a project behaves a certain way, they should know whether to look at the project or at organization settings.",
        ],
      },
      {
        heading: "Choosing storage providers",
        body: [
          "Settings includes storage providers. Amazon S3, DigitalOcean and Google Drive appear as storage targets in the app. When choosing, consider where your other infrastructure lives, who in your company controls the storage account, and how access to that account is protected. As general practice, keeping backups in a separate account from production limits the damage if production credentials are compromised.",
          "Write down who owns each storage account and how its credentials are managed. Losing access to the storage account is as serious as losing the backups themselves.",
        ],
        bullets: [
          "Which storage target fits our existing infrastructure?",
          "Is the storage account separate from production?",
          "Who owns the account and its credentials?",
          "How will we notice if access to it breaks?",
        ],
      },
      {
        heading: "Treating settings changes as controlled changes",
        body: [
          "Changes to retention, security or storage settings can affect every project at once. Restrict who can make them through Access Control, discuss significant changes before making them, and use the Audit Log to confirm what changed and when.",
          "A twice-yearly settings review, led by a team lead with an engineer and, where relevant, a security or compliance reviewer, keeps the configuration aligned with policy. For the specific options in Settings, contact sales or start a free organization to explore it.",
        ],
      },
    ],
    faqs: [
      { q: "Which storage targets can I use?", a: "Amazon S3, DigitalOcean and Google Drive appear as storage targets in the app. Contact sales to confirm any others." },
      { q: "Are retention settings per project or organization-wide?", a: "Projects carry their own retention policies, and Settings covers organization-wide backup, retention, notification and security options." },
      { q: "Who should be allowed to change settings?", a: "A small group of administrators. Use Access Control to restrict this, and review changes in the Audit Log." },
    ],
  },
};

// Additional section and FAQ per page, merged into the entries above.
const more: Record<string, { section: Section; faq: FAQ }> = {
  "/product/dashboard": {
    section: {
      heading: "Common mistakes with a backup dashboard",
      body: [
        "The most common mistake is assuming that a quiet dashboard means everything is fine. A source that was never connected cannot fail, so it never shows up as a problem. Pair the dashboard with a periodic check of your real infrastructure, so that missing sources are caught as well as failing ones.",
        "A second mistake is letting one person become the only reader. If the dashboard is checked only by its original owner, a holiday or a job change leaves nobody watching. Rotate the daily look across the team, and make the weekly trend review a shared agenda item rather than a private habit.",
      ],
      bullets: [
        "Confusing no failures with full coverage",
        "Relying on one person to check it",
        "Ignoring slow trends because nothing is red today",
      ],
    },
    faq: { q: "Does a clean dashboard mean every system is protected?", a: "It means the connected sources look healthy. It cannot show sources that were never added, so compare your connected sources against your real infrastructure on a regular schedule." },
  },
  "/product/projects": {
    section: {
      heading: "A worked example of a project layout",
      body: [
        "Consider a small software company with one customer-facing application, an internal admin tool and a marketing site. A reasonable layout is three projects. The production application project holds its main database and its GitHub repositories, runs frequently and keeps a longer history. The internal tool project runs nightly with moderate retention. The marketing project runs less often with short retention, since its content is easy to rebuild.",
        "As the company grows, the production project might split into separate projects for the primary database and for file storage, because their change rates differ. The principle stays the same: when two sources need different schedules or retention, they belong in different projects.",
      ],
      bullets: [
        "Production application: frequent schedule, longer retention",
        "Internal tools: nightly schedule, moderate retention",
        "Marketing site: infrequent schedule, short retention",
      ],
    },
    faq: { q: "When should I split an existing project?", a: "Split it when the sources inside need different cron schedules or retention policies. Projects are the unit those rules apply to, so a mismatch inside one project is the signal." },
  },
  "/product/repositories": {
    section: {
      heading: "Questions to ask your team about repository backups",
      body: [
        "Repository protection often falls between teams. Platform engineers assume product teams handle their own code, and product teams assume the platform team does. A short conversation settles it. Agree who decides which repositories are backed up, who connects new ones, and who checks that backups keep running.",
        "It is also worth discussing what a repository backup is for in your organization. For some teams it is protection against losing the host account. For others it is about keeping history after a repository is archived or deleted. The answer shapes your schedule and retention choices for repository projects.",
      ],
      bullets: [
        "Who owns the list of repositories to protect?",
        "How are new repositories added to backups?",
        "How long should history be kept after a repository is retired?",
        "Who reviews repository backups each month?",
      ],
    },
    faq: { q: "Should archived repositories still be backed up?", a: "If the archive is the only complete copy of something you may need again, yes, usually on a less frequent schedule. Group them in a project with retention that matches how long you need them." },
  },
  "/product/databases": {
    section: {
      heading: "Common mistakes when connecting databases",
      body: [
        "A frequent mistake is reusing the application's own database account for backups. It works, but it ties backups to a powerful credential, and rotating that credential for the application quietly breaks backups. A dedicated backup account avoids both problems.",
        "Another mistake is connecting a replica or staging copy and assuming production is covered. Make sure the connection points at the data you actually need to recover, and label connections clearly so nobody has to guess. Finally, do not forget to update the connection when a database is migrated to new infrastructure, or the schedule will keep failing against an old address.",
      ],
      bullets: [
        "Sharing the application's credential with backups",
        "Backing up the wrong copy of the data",
        "Leaving old connections after a migration",
      ],
    },
    faq: { q: "What happens to backups when we migrate a database?", a: "Update the connection to the new location as part of the migration plan, then confirm the next scheduled backup succeeds. Failure alerts will tell you if a job is still pointing at the old address." },
  },
  "/product/backups": {
    section: {
      heading: "Matching schedules to how data changes",
      body: [
        "The right backup frequency follows from how much data you can afford to lose, often called the recovery point objective. A database that takes orders all day has a very different tolerance from one updated once a week. Because Data Safeguard schedules jobs with cron per project, each workload can run at the frequency it needs.",
        "Also consider timing. Running heavy jobs during peak traffic can slow production systems, so many teams schedule large backups for quiet hours. Our cron pages describe common schedules in general terms. Revisit timing when traffic patterns change, for example after expanding into new time zones.",
      ],
      bullets: [
        "Estimate how much data loss each workload can tolerate.",
        "Set the project's cron schedule to match.",
        "Place heavy jobs in quieter periods.",
        "Revisit when traffic or business needs change.",
      ],
    },
    faq: { q: "How often should backups run?", a: "As often as the data loss you can tolerate requires. Busy transactional data usually needs more frequent backups than slowly changing data; set this per project with a cron schedule." },
  },
  "/product/backup-history": {
    section: {
      heading: "Common mistakes with backup records",
      body: [
        "One mistake is checking history only during an incident. By then a gap that started weeks ago may already mean there is no good recovery point. Regular review catches those gaps while they can still be fixed.",
        "Another is assuming that because backups are listed, they are the right ones. A backup of the wrong database, or of a source that was emptied by mistake, still appears in the record. Pair your history review with occasional restore tests, so you know the entries correspond to data you can actually use. Finally, remember that history reflects retention: if a policy was shortened, older entries will no longer be there.",
      ],
      bullets: [
        "Reviewing history only after something breaks",
        "Treating a listed backup as a tested backup",
        "Forgetting that retention changes affect how far back you can go",
      ],
    },
    faq: { q: "What should we do if we find a gap in the history?", a: "Find the cause, such as a failed job or a schedule change, fix it, and note the gap in your records. The Audit Log can help show whether a change caused it." },
  },
  "/product/restore-guide": {
    section: {
      heading: "A checklist for your first restore drill",
      body: [
        "A first drill does not need to be ambitious. Pick one important but manageable source, such as a single database, and restore it to a non-production environment. Follow the Restore Guide and your runbook exactly as written, and note every point where someone hesitated or had to ask a question.",
        "Afterwards, hold a short review. Was the right backup easy to find in Backup History? Did the people involved have the access they needed? How long did it take compared with what the business expects? Update the runbook and roles based on the answers, then schedule the next drill with a different source.",
      ],
      bullets: [
        "Choose one source and a safe target environment.",
        "Follow the guide and runbook as written.",
        "Time the drill and record every point of confusion.",
        "Update the runbook and roles, then schedule the next one.",
      ],
    },
    faq: { q: "Who should take part in a restore drill?", a: "Ideally someone other than the person who set up the backups, so the drill tests whether the guide and runbook work for the wider team, plus a lead to observe and record findings." },
  },
  "/product/downloads": {
    section: {
      heading: "Common reasons to download, and safer alternatives",
      body: [
        "Teams download backup artifacts for a few typical reasons: restoring a system, inspecting data during an investigation, or providing a copy to another team. Each is legitimate, but each also creates a new copy of sensitive data outside the platform.",
        "Before downloading, ask whether the goal can be met with less exposure. An investigation might only need a restore to an isolated environment rather than files on a laptop. A request from another team might be satisfied by a report instead of raw data. When a download is genuinely needed, record why in your ticket or incident notes, so the later Audit Log review can match activity to purpose.",
        "Agree these expectations as a team and write them into your restore runbook. Engineers then know what is expected before they retrieve anything, team leads have a clear standard to review against, and auditors can see that access to full copies of data follows a defined rule rather than individual judgement on the day.",
      ],
      bullets: [
        "Restore: use a controlled target environment.",
        "Investigation: prefer isolated environments over personal devices.",
        "Requests from other teams: check whether a summary is enough.",
        "Always record the reason for a download.",
      ],
    },
    faq: { q: "Should downloads be tied to a ticket or incident?", a: "It is good practice. Recording the reason makes access reviews faster and gives auditors a clear link between each download and legitimate work." },
  },
  "/product/reports": {
    section: {
      heading: "Common mistakes with backup reporting",
      body: [
        "The most common mistake is reporting only successes. A report that says everything ran fine every week is reassuring until the week it is not, and readers may have stopped paying attention. Make failures and their resolution a standing part of every report, even when the list is short.",
        "Another mistake is reporting without context. Storage growth means little without knowing whether it was expected, and a failure count means little without knowing whether failures were fixed. Add a sentence or two of interpretation when sharing a report, and keep the same structure from month to month so readers can compare periods easily.",
        "It also helps to close the loop. When a report leads to an action, such as fixing a source that keeps failing or shortening retention on a project that uses too much storage, mention the result in the next report. Readers then see that reports change things, which keeps them reading, and auditors see a clear record of issues being found and resolved over time.",
      ],
      bullets: [
        "Showing only good news",
        "Sharing numbers without interpretation",
        "Changing the format every period",
        "Sending detailed reports to readers who need a summary",
      ],
    },
    faq: { q: "How detailed should a stakeholder report be?", a: "Detailed enough to support the reader's decision. Engineering leads benefit from failures and causes, while executives usually need a short statement of status, risks and actions." },
  },
  "/product/scheduled-reports": {
    section: {
      heading: "Common mistakes with scheduled reports",
      body: [
        "Scheduled reports fail quietly. The most common problem is a recipient list that no longer matches the team: people who left still receive reports, and new owners never do. Tie recipient updates to your onboarding and offboarding checklists.",
        "Another mistake is scheduling too many reports at once. When every stakeholder gets every report, nobody reads them closely. A smaller number of well-targeted reports, each with a clear reader and purpose, is more effective. Finally, check that reports still arrive. Mail filters and changed addresses can stop delivery without anyone noticing, so ask recipients occasionally whether the latest report reached them.",
        "A simple safeguard is to include a shared team address among the recipients of every scheduled report. That way the reports keep a stable home even when individuals change roles, and anyone preparing for a review can find past reports in one place. Pair this with the weekly digest email, which gives the same team a regular summary between the scheduled reports.",
      ],
      bullets: [
        "Recipient lists that drift out of date",
        "Too many reports for too many people",
        "Not noticing when delivery stops",
      ],
    },
    faq: { q: "How do we keep recipient lists current?", a: "Add a step to onboarding and offboarding to update report recipients, and review the full list during a twice-yearly check of all scheduled reports." },
  },
  "/product/audit-log": {
    section: {
      heading: "Using the Audit Log in an incident review",
      body: [
        "After any backup-related incident, a blameless review helps the team learn. The Audit Log provides the factual timeline: which settings, schedules, roles or connections changed in the period before the problem, and who made each change. Starting from facts rather than memory keeps the review focused on causes, not on people.",
        "Build the timeline by combining the Audit Log with Backup History and any failure emails. Then ask what would have caught the problem sooner and which process change would prevent it. Typical outcomes include tightening who can change retention, adding a review step for settings changes, or improving alert routing.",
        "Share a short written summary of each review with the wider team. Engineers learn which changes are risky, team leads can track whether agreed actions were completed, and auditors get a record showing that incidents lead to improvements. Keep the summaries factual and free of blame, so people stay willing to report problems early.",
      ],
      bullets: [
        "Build a timeline from the Audit Log and Backup History.",
        "Identify the change that preceded the problem.",
        "Ask what would have detected it sooner.",
        "Agree a process change with an owner.",
      ],
    },
    faq: { q: "Can the Audit Log help after a misconfiguration?", a: "Yes. It records activity in the organization, so it can show when a setting or policy changed and who changed it, which is the starting point for fixing and preventing the issue." },
  },
  "/product/email-notifications": {
    section: {
      heading: "Avoiding alert fatigue",
      body: [
        "Alert fatigue sets in when people receive more email than they can meaningfully act on. The result is that real failures get ignored alongside noise. The cure is mostly organisational: make sure each alert goes to the people who can fix it, and fix the root cause of repeated failures instead of tolerating them.",
        "If a single source fails every few days, the alerts are telling you something useful, but the response should be to fix the connection or schedule, not to mute the email. Track repeat offenders in the weekly review. Over time, a team that clears causes will receive fewer, more meaningful alerts.",
        "Storage-quota warnings deserve the same discipline. A warning that arrives month after month without a decision is a sign that nobody owns plan and retention choices. Give that decision a clear owner, usually a team lead, and record the outcome, whether that is cleaning up retention on a large project or moving to a plan with more storage.",
      ],
      bullets: [
        "Send alerts to people who can act on them.",
        "Fix sources that fail repeatedly.",
        "Do not mute failure alerts to reduce noise.",
        "Review alert volume as part of the weekly review.",
      ],
    },
    faq: { q: "What if a source keeps sending failure alerts?", a: "Treat repeated alerts as a problem to fix, not noise to filter. Check credentials, connection details and schedule, and track the issue until the source runs reliably." },
  },
  "/product/members": {
    section: {
      heading: "Questions to ask before inviting someone",
      body: [
        "A short set of questions before each invite keeps membership tidy. What will this person do in the organization? Which role covers that and nothing more? How long do they need access, especially if they are a contractor or helping with a one-off project? Who approved the invite?",
        "Write the answers in a ticket or a simple access register. That record makes quarterly reviews faster and gives auditors evidence that access is granted deliberately. It also helps when you approach your plan's member limit, because you can quickly see who was added for a temporary reason and may no longer need a seat.",
        "Keep invite rights themselves with a small group. If anyone can invite anyone, membership grows without a clear owner and the access register stops matching reality. When invites go through a few administrators, every new member has a known sponsor, and the Audit Log shows a consistent pattern that is easy to review.",
      ],
      bullets: [
        "What will the person do?",
        "Which role covers it?",
        "Is the access temporary?",
        "Who approved it?",
      ],
    },
    faq: { q: "Should contractors be members?", a: "They can be, if their work needs it. Give them the least powerful suitable role, note the end date, and remove access when the engagement finishes." },
  },
  "/product/access-control": {
    section: {
      heading: "Separating duties for stronger protection",
      body: [
        "Separation of duties means no single person can make a high-impact change without others being involved or able to see it. For backups, a practical form is keeping the people who manage settings and retention distinct from the people who routinely run jobs, and keeping download rights with a small restore group.",
        "In small teams strict separation is not always possible, and that is fine. The fallback is visibility: every change is recorded in the Audit Log, and someone other than the person who made a change reviews it. Combine that with role design in Access Control and you get most of the benefit without slowing the team down.",
        "Write the arrangement down: which roles exist, who holds each one, and which changes need a second person to look at them. That short document is useful during onboarding, gives the quarterly access review a reference point, and answers the question auditors most often ask about backup tools, which is who can change or retrieve the data.",
      ],
      bullets: [
        "Distinct people for settings and for daily operations",
        "A small, named restore and download group",
        "Review of changes by someone other than the author",
      ],
    },
    faq: { q: "How can a small team apply separation of duties?", a: "Use roles to limit the most sensitive permissions to a few people, and have someone other than the author review significant changes using the Audit Log." },
  },
  "/product/single-sign-on": {
    section: {
      heading: "Common mistakes when centralising sign-in",
      body: [
        "One common mistake is assuming central sign-in handles everything. It controls how people prove who they are, but an account that is disabled in your identity provider may still appear as a member until someone removes it. Include both steps in offboarding.",
        "Another mistake is having no plan for when the identity provider is unavailable or misconfigured. Decide in advance who can still reach the backup platform in that situation, because a restore may be needed at exactly that moment. Finally, avoid letting personal accounts creep in; agree which accounts are acceptable and check during access reviews.",
        "Roll out changes to sign-in gradually where you can. Start with a few members, confirm they can reach everything they need, including the Restore Guide and Downloads if their role allows it, and only then move the rest of the team. Announce the change in advance so nobody is surprised during an incident, and keep notes of who has moved and who has not.",
        "Finally, record the sign-in arrangement in your access documentation alongside roles and membership. When a security reviewer or auditor asks how access to backups is controlled, a single page covering sign-in method, roles, review cadence and emergency access answers most of their questions in one place.",
      ],
      bullets: [
        "Forgetting to remove membership as well as sign-in",
        "No emergency access plan",
        "Personal accounts mixed with work accounts",
      ],
    },
    faq: { q: "What should happen if our identity provider has an outage?", a: "Plan emergency access in advance so that someone can still reach backups and restores. For specifics on how sign-in works in Data Safeguard, contact sales to confirm." },
  },
  "/product/plan-and-usage": {
    section: {
      heading: "A worked example of planning ahead",
      body: [
        "Imagine a team on the Pro plan with 250 GB of storage. Each month they glance at Plan & Usage and note storage use. After a few months they can see a steady monthly increase and estimate roughly when they will reach the limit. That estimate gives them time to choose between reducing retention on less important projects and moving to Business before any warning arrives.",
        "The same reasoning applies to databases and members. A product roadmap that adds several new services will add databases, and a hiring plan will add members. Bringing Plan & Usage into planning conversations avoids last-minute upgrades.",
        "Keep a simple record of these monthly readings in a shared spreadsheet or your team wiki. A few lines per month are enough to show the trend, explain past decisions to new team leads, and give finance a clear basis for budgeting. It also shows whether cleanup efforts, such as shorter retention on low-priority projects, actually reduced storage as intended.",
      ],
      bullets: [
        "Record usage monthly.",
        "Estimate when each limit will be reached.",
        "Decide between cleanup and upgrade early.",
        "Check plans against the roadmap and hiring plan.",
      ],
    },
    faq: { q: "When is the right time to upgrade?", a: "When genuine usage, after reviewing retention and removing unused sources and members, is on track to reach a limit. Planning ahead avoids rushing the decision, and gives finance time to approve the new cost before it is needed." },
  },
  "/product/organizations": {
    section: {
      heading: "Questions to ask when setting up an organization",
      body: [
        "Setting up an organization is quick, but a few decisions are worth making deliberately at the start. Who will be the administrators? Which plan fits your expected databases, storage and members? How will you name projects so the structure stays clear as you grow?",
        "Agencies and service providers should also decide early whether clients share one organization with separate projects or each get their own. Separate organizations give each client its own isolated database, members and settings, which can simplify access and offboarding when a client relationship ends. A shared organization is simpler to manage day to day. Choose based on how strictly clients must be separated.",
        "Whatever you decide, write the decision down with the reasons behind it. Organization structure is hard to change later once members, projects and history have built up, so a short note explaining why you chose one organization or several helps future administrators keep the structure consistent and explain it to security reviewers.",
      ],
      bullets: [
        "Who are the administrators?",
        "Which plan matches expected usage?",
        "How will projects be named?",
        "Do clients need separate organizations?",
      ],
    },
    faq: { q: "Should an agency use one organization per client?", a: "If clients need strict separation of members, settings and data, separate organizations do that, since each has its own isolated database. Otherwise, projects within one organization may be enough. Also think about billing and administration: several organizations may mean several plans and several sets of members to manage. Contact sales to confirm how plans apply across multiple organizations before you decide." },
  },
  "/product/settings": {
    section: {
      heading: "Common mistakes with organization settings",
      body: [
        "One frequent mistake is changing settings to fix a single project's problem. Because Settings applies organization-wide, a change meant for one workload can affect every other one. When only one project needs different behaviour, adjust that project's schedule or retention instead.",
        "Another mistake is losing track of storage account ownership. If the person who connected a storage provider leaves and nobody else can manage that account, a routine credential change can stop backups. Document ownership and keep at least two people able to manage it. Finally, make notification settings part of your review, so alerts still reach the right people after team changes.",
        "Keep a short change note for every significant settings update: what changed, why, who approved it and when. The Audit Log records the change itself, while your note records the reasoning. Together they let a future team lead understand the configuration without guesswork, and they give auditors a clear picture of how organization-wide settings are governed.",
      ],
      bullets: [
        "Using organization settings to solve one project's issue",
        "Storage accounts owned by a single person",
        "Notification settings that no longer match the team",
      ],
    },
    faq: { q: "Should I change Settings or the project?", a: "If the change applies to one workload, change the project. Use Settings for organization-wide behaviour, since changes there affect every project. If you are unsure, discuss the change with the settings owner first and check the Audit Log afterwards." },
  },
};

for (const [key, add] of Object.entries(more)) {
  const entry = extra[key];
  if (entry) {
    entry.sections.push(add.section);
    (entry.faqs ??= []).push(add.faq);
  }
}
