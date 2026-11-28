import type { Extra } from "../types";
export const extra: Record<string, Extra> = {
  "getting-started-faq": {
    sections: [
      {
        heading: "Your first week: a practical checklist",
        body: [
          "Start small. Create one project, connect a single source such as a MySQL or PostgreSQL database, and set a cron schedule and retention policy for it. Let it run for a day and look at Backup History to confirm the jobs ran. Every job runs and verifies automatically, but seeing the results yourself builds confidence in the setup before you add more sources.",
          "Next, read through the Restore Guide with a colleague and practise recovering a copy into a non-production environment. Then invite the rest of the team with member invites, giving each person a role that matches what they need to do. Finally, check that failure alerts reach an inbox someone actually reads, and look at Plan & Usage to see how much storage the first copies use.",
        ],
        bullets: [
          "Day 1: one project, one source, one schedule",
          "Day 2: confirm runs in Backup History",
          "Day 3: walk through the Restore Guide",
          "Day 4 onward: invite members and review alerts and usage",
        ],
      },
      {
        heading: "Decisions to make before connecting a source",
        body: [
          "Connecting a source takes credentials, so decide which account Data Safeguard should use. As general practice, create a dedicated account with only the permissions a backup needs rather than reusing an administrator login. Credentials are write-only in Data Safeguard, which means they cannot be read back once saved, so store the original securely in your own password manager.",
          "Also decide how you will group sources into projects. Because schedules and retention are set per project, sources that need the same cadence and history length fit naturally together. Sources with very different needs, such as a busy production database and a rarely changed archive, are easier to manage in separate projects.",
          "Finally, agree who owns the setup. One named person should be responsible for confirming that each new source is scheduled, that its alerts go somewhere sensible and that a test restore has been done. Without an owner, early setups tend to stay half finished.",
        ],
      },
    ],
    faqs: [
      { q: "How long does setup take?", a: "No setup time is published, and it depends on how many sources you connect and how quickly you can provide credentials for them. Connecting one source and setting a schedule is the minimum. Contact sales to confirm if you need help planning a larger rollout, and mention how many databases and repositories you have." },
      { q: "Should I start with production or a test database?", a: "Many teams begin with a non-production source to get familiar with projects, schedules and the Restore Guide, then move to production. That approach lets you make mistakes safely. Once you are comfortable, add production sources with their own project and schedule." },
      { q: "What is the difference between an organization and a project?", a: "Your organization is your account's top level and has its own dedicated, isolated database. Projects sit inside it and hold schedules and retention policies. Plan limits for databases, storage and members are published per plan." },
      { q: "Can I try Data Safeguard without involving my whole team?", a: "Yes. The Free plan includes 3 members, so a small group can evaluate it before inviting others. Members are added later through invites, each with a role." },
      { q: "What should I check after my first backup runs?", a: "Confirm the run appears in Backup History, check that no failure alert arrived, and look at Plan & Usage to see the storage used. Then follow the Restore Guide once so you know recovery works, and not only that a copy exists." },
      { q: "Where do I find help if something is unclear?", a: "The Restore Guide covers recovery inside the app. For questions about plans, limits or features that are not published, contact sales to confirm. Be specific: name the source type and what you are trying to do, which gets a faster, more useful answer." },
    ],
  },
  "pricing-and-plans-faq": {
    sections: [
      {
        heading: "How to estimate which plan you need",
        body: [
          "Three numbers decide the plan: how many databases you will protect, how much backup storage you will hold, and how many people need access. Count databases first, since plans cap them at 3, 15, 30 or unlimited for Enterprise. Then count members: 3, 15, 50 or unlimited.",
          "Storage needs a little arithmetic. For each source, multiply the number of copies your retention policy keeps by the average copy size, then add the results together. Compare the total with 10 GB, 250 GB or 500 GB. Leave headroom for growth, because data rarely shrinks, and storage-quota warnings will tell you when you approach the limit.",
        ],
        bullets: [
          "Databases: 3 / 15 / 30 / unlimited",
          "Storage: 10 GB / 250 GB / 500 GB / unlimited",
          "Members: 3 / 15 / 50 / unlimited",
        ],
      },
      {
        heading: "When Enterprise is worth a conversation",
        body: [
          "Enterprise is priced on request. Its published differences are unlimited usage, SSO/SAML, and an SLA with onboarding. If you need SAML single sign-on rather than Google OAuth, need more than 30 databases or 50 members, or want a contractual service level, it is the plan to ask about.",
          "Before the call, prepare your counts of databases, members and expected storage, plus any security questionnaire your organisation uses. That lets sales give you a precise answer rather than a general one.",
          "If you are unsure between two plans, start on the smaller one and watch Plan & Usage for a month. Real storage figures from your own sources are a better guide than estimates, and changing plans later is a published option.",
        ],
      },
    ],
    faqs: [
      { q: "Is pricing per database or per organization?", a: "Published prices are per plan, per month, and each plan includes a set number of databases, storage and members. Plan limits apply per organization. Contact sales to confirm how additional organizations are billed if you need more than one." },
      { q: "Do GitHub repositories count toward the database limit?", a: "This is not published. Contact sales to confirm, and ask how repositories, DigitalOcean resources and S3 sources are counted against plan limits. The answer matters if most of what you protect is not a database." },
      { q: "Can I buy extra storage without upgrading?", a: "Add-on storage is not published. Contact sales to confirm. If it is not available, the published path is moving to a plan with a larger storage allowance or reducing retention to fit." },
      { q: "Is there a discount for nonprofits or education?", a: "No discounts are published. Contact sales to confirm, and include what kind of organisation you are and roughly which plan you need." },
      { q: "How do I compare the cost of Pro and Business for my team?", a: "Pro is $49 per month and Business $199 per month. Business doubles databases from 15 to 30, doubles storage from 250 GB to 500 GB, and raises members from 15 to 50. If you need more of any one of those than Pro allows, Business is the published next step." },
      { q: "What does a storage limit count: source size or backup size?", a: "The plans state storage allowances, and Plan & Usage shows your usage. Exactly how stored copies are measured is not published. Contact sales to confirm, since compression and retention choices affect how quickly you reach the limit." },
      { q: "What should I ask sales before choosing Enterprise?", a: "Ask what the SLA covers and how it is measured, what onboarding includes, how SSO/SAML is set up with your identity provider, and how custom pricing is structured. Bring your counts of databases, members and expected storage. These answers decide whether Enterprise is worth the step up from Business for your team." },
      { q: "Does the Free plan expire?", a: "The Free plan is published at $0 per month with 3 databases, 10 GB of storage and 3 members. No time limit is published. Contact sales to confirm whether any inactivity rules apply, which matters if you use the Free plan for a small side project that is rarely touched." },
    ],
  },
  "security-and-encryption-faq": {
    sections: [
      {
        heading: "What each layer protects against",
        body: [
          "It helps to connect each security feature to the risk it addresses. AES-256-GCM encryption at rest protects stored backup data if the underlying storage is exposed. Write-only credentials mean that once a database password or token is saved, nobody can read it back through the app, which limits damage from a compromised account. A dedicated, isolated database per organization separates your data from other tenants.",
          "Inside your organization, per-role permissions limit who can see or download backups, and the complete activity and audit log records who did what. Together these cover outside exposure, credential theft, cross-tenant leakage and insider mistakes, which are the main concerns for most backup systems.",
        ],
        bullets: [
          "Stored data exposure: AES-256-GCM at rest",
          "Credential theft: write-only credentials",
          "Cross-tenant leakage: isolated database per organization",
          "Insider misuse: RBAC and audit log",
        ],
      },
      {
        heading: "Your side of the shared responsibility",
        body: [
          "A backup platform protects what it holds, but some protections depend on you. Give backup credentials only the access they need on the source. Review member roles when people change jobs. Remove members who leave. Read the audit log periodically rather than only after an incident.",
          "Also treat downloaded backups carefully. Once a file leaves the platform through Downloads, its protection depends on where you store it. Decide in advance where downloads may go and who may make them.",
          "Finally, write down who is allowed to change security-relevant settings, such as roles and source credentials, and check the audit log for those changes during each access review. Settings that change quietly are the ones most likely to drift.",
        ],
      },
    ],
    faqs: [
      { q: "What is AES-256-GCM?", a: "It is the AES block cipher with a 256-bit key, used in Galois/Counter Mode. GCM provides both confidentiality and an integrity check, so tampering with the encrypted data can be detected when it is decrypted. Data Safeguard uses AES-256-GCM for encryption at rest." },
      { q: "If credentials are write-only, how do I update a password?", a: "As the name suggests, credentials can be written but not read back. Updating means entering the new value. The exact steps in the app are not documented here; contact sales to confirm if you need detail on the rotation process." },
      { q: "Can I see who downloaded a backup?", a: "The complete activity and audit log records actions in your organization. For the precise list of events captured, contact sales to confirm, and ask specifically whether downloads and restores appear, since those are often what auditors want to see." },
      { q: "Should backup credentials have admin rights on my database?", a: "As general practice, no. Create a dedicated account with the minimum permissions needed to read the data being backed up. That limits the impact if the credential is ever misused, even though Data Safeguard stores credentials write-only." },
      { q: "Is penetration testing or a security questionnaire available?", a: "Not published. Contact sales to confirm. If your organisation has a standard vendor questionnaire, send it in advance so answers can be prepared for the specific points you need." },
      { q: "How does encryption at rest differ from encryption in transit?", a: "At rest covers data stored on disk; in transit covers data moving across a network. Data Safeguard publishes AES-256-GCM at rest. In-transit protection is not published, so contact sales to confirm, and ask which protocol protects the connection between your sources and the platform." },
      { q: "What should I ask sales about security before buying?", a: "Ask about the points that are not published: encryption in transit, key management, certifications and staff access to customer data. Bring your organisation's vendor questionnaire if it has one. Clear written answers to these questions make internal approval faster, and they show you where your own controls must fill gaps." },
      { q: "How can I check that security settings are being used well?", a: "Review Members and Access Control to confirm each person has the role they need and no more, then read the audit log for unexpected actions such as credential changes or downloads. Doing this regularly shows that the published controls, RBAC and the audit log, are working for you rather than just switched on." },
    ],
  },
  "sources-and-integrations-faq": {
    sections: [
      {
        heading: "Preparing each source type",
        body: [
          "Each source needs a little preparation. For MySQL, PostgreSQL and MongoDB, create a dedicated user with read access to the databases you want to protect, and make sure the database accepts connections from outside your network if it is not already reachable. For GitHub, decide which repositories to include and generate access with the narrowest scope that covers them.",
          "For DigitalOcean and Amazon S3, create credentials limited to the resources or buckets you want protected rather than account-wide keys. In all cases, credentials are write-only once saved in Data Safeguard, so keep the originals in your own secure store in case you need them again.",
        ],
        bullets: [
          "Databases: dedicated read-capable user",
          "GitHub: narrowest access that covers the repositories",
          "DigitalOcean and S3: scoped keys, not account-wide ones",
        ],
      },
      {
        heading: "Sources versus storage targets",
        body: [
          "A source is something you back up; a storage target is somewhere copies can be kept. The published sources are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3. Google Drive and DigitalOcean appear in the app as storage targets. DigitalOcean appears in both lists.",
          "Keeping copies in a different place from the source is a common general practice, often described as part of the 3-2-1 rule. When choosing a target, consider who controls it and whether a problem with the source provider could affect it too.",
          "If your source and your copies live with the same provider, ask what would happen to both if that provider had an account-level problem, such as a suspended billing account or a compromised administrator. The answer often settles which storage target to prefer.",
        ],
      },
    ],
    faqs: [
      { q: "Can I back up a managed database as well as a self-hosted one?", a: "The published sources are MySQL, PostgreSQL and MongoDB, without separate published limits on hosting type. Contact sales to confirm for your provider, and ask about network access requirements, since managed databases often restrict incoming connections." },
      { q: "Which MySQL, PostgreSQL or MongoDB versions are supported?", a: "Version support is not published. Contact sales to confirm, naming your exact versions. This matters most for older releases and for very new major versions." },
      { q: "Do private GitHub repositories work?", a: "GitHub is a published source. Support for private repositories, organizations and specific access methods is not detailed. Contact sales to confirm, and ask what level of access the connection requires." },
      { q: "Can one project contain several source types?", a: "How sources are grouped into projects is not fully documented. Contact sales to confirm. Because schedules and retention are set per project, it is worth knowing whether a database and a repository can share one policy." },
      { q: "What happens if a source becomes unreachable?", a: "The backup job would fail, and Data Safeguard sends email alerts on failures. Check the source's network access and credentials first, since those are the most common causes of a source that worked yesterday failing today." },
      { q: "Is Google Drive a good place for backup copies?", a: "Google Drive appears as a storage target in the app. Whether it suits you depends on your storage needs and who controls the Drive account. As general practice, keep copies somewhere independent of the source system." },
      { q: "How do I request support for a source that is not listed?", a: "Contact sales to confirm whether it is planned or possible. Describe the system, its version, roughly how much data it holds and how often it changes. That information helps sales give a concrete answer, and it helps you judge whether a workaround, such as protecting an export of the data, is reasonable meanwhile." },
      { q: "Can I back up an Amazon S3 bucket that has versioning turned on?", a: "Amazon S3 is a published source, but how versioned objects are treated is not documented. Contact sales to confirm, and ask whether only current versions are copied. As general knowledge, S3 versioning protects against overwrites inside the bucket but does not replace an independent copy elsewhere." },
    ],
  },
  "scheduling-and-retention-faq": {
    sections: [
      {
        heading: "A worked example of a layered policy",
        body: [
          "Suppose one production database changes all day and the team can afford to lose a few hours of work at most. A practical policy has three projects: one with a four-hourly schedule kept for a week, one with a nightly schedule kept for a month, and one with a monthly schedule kept for a year.",
          "Count the copies: 6 a day for 7 days is 42, plus 30 nightly, plus 12 monthly, for 84 in total. Multiply by the average copy size to estimate storage, and compare with your plan's allowance in Plan & Usage. Older snapshots are pruned automatically as they pass each policy's retention period, so the total stays roughly level once all tiers are full.",
        ],
        bullets: [
          "Four-hourly × 7 days = 42 copies",
          "Nightly × 30 days = 30 copies",
          "Monthly × 12 months = 12 copies",
        ],
      },
      {
        heading: "Common mistakes when setting policies",
        body: [
          "The most common mistake is choosing retention by habit rather than need. Thirty days is a popular default, but if problems in your data are often noticed only at month end, thirty days may be too short. Another mistake is running every source at the same minute, which concentrates load.",
          "A third is forgetting that storage scales with both frequency and retention. Doubling either roughly doubles the copies held. Make changes one at a time and watch storage-quota warnings afterwards.",
          "A fourth mistake is never revisiting the policy. Sources grow, become more or less important, and sometimes stop being used. A short review every few months, comparing each project's cadence and retention with the data's current importance, keeps the policy honest.",
        ],
      },
    ],
    faqs: [
      { q: "How do I choose a retention period?", a: "Start with how long a problem could go unnoticed before someone needs an older copy. Data corruption or accidental deletion discovered weeks later needs a longer window than an outage noticed in minutes. Then check the storage cost of that window against your plan." },
      { q: "Can I change a schedule after backups have started?", a: "Schedules are cron expressions set per project. Whether changes apply immediately or from the next run is not documented; contact sales to confirm. After any change, check the next runs in Backup History." },
      { q: "If I shorten retention, are older copies removed?", a: "Snapshots older than the retention period are pruned automatically. Whether shortening a policy prunes existing copies immediately is not documented. Contact sales to confirm before shortening retention on data you may still need." },
      { q: "Can I keep one backup permanently?", a: "A way to exempt a single copy from retention is not published. Contact sales to confirm. A common alternative is to download the copy through Downloads and keep it in separately controlled storage." },
      { q: "What does verified mean for a scheduled job?", a: "Every job runs and verifies automatically. The specific checks performed are not published. Contact sales to confirm, and ask whether verification includes a test restore, since that is the strongest form of check." },
      { q: "How do I spread many scheduled jobs so they do not collide?", a: "Give each project a different minute or hour in its cron expression. For example, use 10 2 * * * for one and 40 2 * * * for another. The cron pages on this site list common patterns and offsets." },
      { q: "How do I estimate storage for a policy before turning it on?", a: "Count runs per day from the cron expression, multiply by the number of days retained to get copies held, then multiply by the average copy size. Repeat for each project and add the totals. Compare the result with your plan's storage allowance in Plan & Usage, leaving room for growth." },
      { q: "Can retention be based on a number of copies rather than days?", a: "Retention policies are set per project, but whether they count copies, days or both is not published. Contact sales to confirm. The difference matters when a schedule changes: a count-based policy covers a shorter period if you increase frequency." },
    ],
  },
  "restores-faq": {
    sections: [
      {
        heading: "Planning a restore before you need one",
        body: [
          "The worst time to learn a restore procedure is during an outage. Write a short plan for each important source: who decides a restore is needed, who carries it out, where the restored data goes, and how you check it is correct. Keep the plan next to the Restore Guide so the team uses both together.",
          "Practise the plan on a schedule, for example once a quarter, into a non-production environment. Time each step. Those timings are your real recovery time, which you can compare with the RTO the business expects.",
        ],
        bullets: [
          "Who declares a restore",
          "Who performs it, with which role",
          "Where restored data goes",
          "How correctness is checked",
        ],
      },
      {
        heading: "Choosing which copy to restore",
        body: [
          "Backup History lists every backup across the organization. Pick the most recent copy taken before the problem began. For an accidental deletion that is easy; for gradual corruption it can take investigation, because the most recent copy may already contain the bad data.",
          "If unsure, restore two candidates into a test environment and compare them. That takes longer but avoids replacing bad data with other bad data, which is a common and costly mistake during incidents.",
          "Write down which copy you chose and why. During an incident, that note helps others follow your reasoning, and afterwards it feeds the review. It also shows whether your retention window was long enough: if the best copy was close to being pruned, consider a longer window.",
        ],
      },
    ],
    faqs: [
      { q: "Should I restore over my production database?", a: "As general practice, restore to a separate location first, verify the data, then switch over or copy back what is needed. Overwriting production directly removes your chance to compare and can lose changes made since the backup." },
      { q: "How often should we test restores?", a: "There is no single rule, but a regular cadence, such as quarterly for important sources, is common practice. Test after major changes too, such as a database version upgrade, since that is when restores most often surprise people." },
      { q: "Can several people work on a restore at once?", a: "Access is governed by per-role permissions, and actions are recorded in the audit log. Contact sales to confirm any specific limits on concurrent restore activity, and ask which roles can perform each step." },
      { q: "What should I check after a restore?", a: "Check row or document counts for key tables or collections, open a sample of recent records, and run your application's own health checks against the restored data. Compare with what you expected from the backup's time." },
      { q: "Is a restore recorded anywhere?", a: "Data Safeguard keeps a complete activity and audit log. Contact sales to confirm that restore and download actions appear in it, which is useful for post-incident review." },
      { q: "What if the Restore Guide does not cover my situation?", a: "Contact sales to confirm what assistance is available, and describe the source type, the backup you want to use and the target you are restoring to. Enterprise plans publish onboarding and an SLA, which may include more direct help." },
      { q: "How do I measure our real recovery time?", a: "Run a practice restore and time every step, from the moment someone decides to restore to the moment the application works with the restored data. Include finding the right copy in Backup History, retrieving it and checking it. That total, and not the transfer time alone, is the recovery time to compare with your RTO." },
      { q: "What should we review after a real restore?", a: "Look at how the problem was detected, how long each step took, whether the chosen copy was the right one and whether any data was lost between the copy and the incident. Use the findings to adjust schedules, retention and the restore plan. The audit log helps reconstruct who did what and when. Share the summary with everyone who might restore next time." },
    ],
  },
  "team-and-access-faq": {
    sections: [
      {
        heading: "Designing roles for a backup team",
        body: [
          "Before inviting people, list what different groups need. Engineers who own a source may need to manage its project and schedule. On-call staff may need to view Backup History and follow the Restore Guide. Finance may need only Plan & Usage. Auditors may need only the audit log. Each group then gets the narrowest role that covers its work.",
          "This is the principle of least privilege, a widely used security practice. It limits the damage a mistake or compromised account can do, and it makes the audit log easier to read, because fewer people can take sensitive actions.",
        ],
        bullets: [
          "Source owners: manage their projects",
          "On-call: view history, follow restores",
          "Billing: Plan & Usage",
          "Auditors: audit log",
        ],
      },
      {
        heading: "A simple access review routine",
        body: [
          "Once a quarter, open Members and Access Control and check each person against their current job. Remove anyone who has left. Lower roles for people who changed teams. Then scan the audit log for actions that look out of place.",
          "Record that the review happened and what changed. If anyone later asks how access is controlled, that record is far more convincing than a policy document alone. Keep the record somewhere the next reviewer can find it, so each review builds on the last rather than starting from scratch.",
          "Pay special attention to roles that can change credentials, delete projects or download backups. Those are the actions with the largest impact, so keep the number of people who can perform them small, and check the audit log for them first during each review.",
        ],
      },
    ],
    faqs: [
      { q: "How many people can I invite?", a: "Members are limited by plan: 3 on Free, 15 on Pro, 50 on Business and unlimited on Enterprise. If you reach the limit, remove inactive members or move to a larger plan." },
      { q: "Can I give someone read-only access?", a: "Data Safeguard has per-role permissions. Contact sales to confirm the exact built-in roles and what each allows, and ask whether a view-only role exists for people such as auditors." },
      { q: "Do invitations expire?", a: "Invitation expiry is not published. Contact sales to confirm. If an invite goes unused, it is good practice to revoke it rather than leaving it open." },
      { q: "Can I require everyone to sign in with Google?", a: "Google OAuth SSO appears in the app. Whether it can be enforced for all members is not published. Contact sales to confirm, and ask about SSO/SAML on Enterprise if you need central identity control." },
      { q: "Who should own the organization account?", a: "As general practice, make sure at least two trusted people hold the highest level of access, so the organization is not locked out if one person leaves or loses their sign-in. Review that pairing during access reviews." },
      { q: "Does removing a member affect backups they set up?", a: "This is not documented. Contact sales to confirm. Schedules are set per project, so ownership by a project rather than a person is the usual expectation, but confirm before removing someone who configured important jobs." },
      { q: "How should I handle a contractor who needs temporary access?", a: "Invite them as a member with the narrowest role that covers their task, note the end date, and remove them when the work finishes. Check the audit log afterwards to confirm their actions matched what was agreed. Time-limited access is not a published feature, so removal is a manual step you should put on a calendar with a named owner responsible for it." },
      { q: "What is the difference between Google OAuth SSO and SSO/SAML?", a: "Google OAuth SSO lets members sign in with their Google account and appears in the app. SSO/SAML is listed for the Enterprise plan and generally lets an organisation connect its own identity provider for central control of sign-in. Contact sales to confirm which identity providers are supported." },
    ],
  },
  "alerts-and-reports-faq": {
    sections: [
      {
        heading: "Making alerts actionable",
        body: [
          "An alert is only useful if someone reads it and knows what to do. Send failure alerts to an address the on-call person or team watches, not to a single individual who may be away. Write a short response note for each alert type: for a failed backup, check the source's reachability and credentials; for a storage-quota warning, review retention or plan size.",
          "Keep the number of alerts small enough that people still read them. If the same failure repeats every night, fix the cause rather than training people to ignore the message.",
        ],
        bullets: [
          "Failure alert: check source access and credentials",
          "Storage-quota warning: review retention or plan",
          "Weekly digest: scan for trends",
        ],
      },
      {
        heading: "Using reports for oversight",
        body: [
          "Reports and scheduled reports give a periodic view of backup activity. They are useful for people who do not work in the app every day, such as managers or auditors. Schedule them at a cadence that matches how often decisions are made, such as monthly for a planning meeting.",
          "The weekly digest is a lighter summary. Make reading it part of a Monday routine, and compare it with the previous week. Changes, such as a source that stopped appearing, are often more informative than the totals.",
          "Ask the people who receive reports whether they actually use them. A report nobody reads adds noise. A short report that answers a specific question, such as whether every production source was backed up last month, is usually more valuable than a long one.",
        ],
      },
    ],
    faqs: [
      { q: "Who receives failure alerts?", a: "Data Safeguard sends email alerts on failures. Contact sales to confirm how recipients are chosen, for example per member or per project, so you can route alerts to the right people." },
      { q: "How early does the storage-quota warning arrive?", a: "The warning threshold is not published. Contact sales to confirm. Knowing it tells you how much time you have to adjust retention or change plan before backups are affected." },
      { q: "Is there an alert when a backup succeeds?", a: "Published alerts cover failures and storage quota, plus a weekly digest. A per-success notification is not published; contact sales to confirm. Many teams rely on the digest and Backup History for successes and alerts for failures." },
      { q: "Can reports be shared with people outside the app?", a: "Scheduled reports exist; their delivery options are not detailed. Contact sales to confirm whether they can be sent to non-members, which matters if auditors or executives do not hold accounts." },
      { q: "What should I do when I get a failure alert?", a: "Open Backup History to see which job failed, check whether the source is reachable and whether its credentials changed, and confirm the next scheduled run succeeds. If failures repeat, treat it as an incident, since your recovery point is getting older." },
      { q: "What is a sensible alerting routine for a small team?", a: "Route failure alerts to a shared inbox, read the weekly digest each Monday, and look at Plan & Usage monthly. That covers immediate failures, weekly trends and longer-term growth without much effort." },
      { q: "How can I tell if alerts are reaching people?", a: "Ask the recipients to confirm they received the last weekly digest, and check that alert emails are not being filtered into spam or a rarely read folder. A failure alert that lands unseen gives no protection, so test the route after any change to email settings or team membership." },
      { q: "Can the weekly digest replace checking Backup History?", a: "For routine oversight it often can, since it summarises the week. Backup History remains the detailed record for investigating a specific job. Use the digest to spot something unusual, then open Backup History to understand it. For example, if a source appears in one week's digest but not the next, check its recent runs and any failure alerts for that period." },
    ],
  },
  "organizations-and-tenancy-faq": {
    sections: [
      {
        heading: "Why per-organization isolation matters",
        body: [
          "In a multi-tenant platform, many customers share infrastructure. The risk is that one customer's data or actions could affect another's. Data Safeguard gives each organization a dedicated, isolated database, which separates your records from other tenants at the data layer rather than only through application rules.",
          "For you, the practical benefit is a cleaner boundary. Members, roles, projects and audit records belong to your organization. When you review access or investigate an event, you are looking only at your own data.",
          "Isolation does not replace good practice inside your organization. Per-role permissions still decide what each member can do, and the audit log still records it. Think of tenant isolation as the outer wall and roles as the inner doors: both are needed.",
        ],
      },
      {
        heading: "Structuring organizations and projects",
        body: [
          "Most teams use one organization with several projects. Projects group sources that share a schedule and retention policy, so a common pattern is one project per environment or per service: production database, staging database, code repositories.",
          "Separate organizations make sense when the boundary must be strict, such as an agency protecting data for different clients, since each organization has its own isolated database, members and plan limits. Contact sales to confirm how multiple organizations are managed and billed before adopting that pattern.",
          "Whichever structure you choose, write it down: which organization holds what, which projects belong to which team, and who owns each. A one-page map saves time when someone new joins, when an auditor asks how data is separated, or when an incident requires finding the right project quickly.",
        ],
        bullets: [
          "One organization, many projects: most teams",
          "Project per environment or service",
          "Separate organizations for strict client boundaries",
        ],
      },
    ],
    faqs: [
      { q: "Should each client get its own organization?", a: "If clients must be strictly separated, separate organizations give each its own isolated database, members and limits. Contact sales to confirm how this works for agencies or managed service providers, including billing and switching between organizations." },
      { q: "Can I move a project between organizations?", a: "Not published. Contact sales to confirm. Plan your structure early if you expect to separate clients or business units later." },
      { q: "Do members in one organization see another organization's data?", a: "Each organization has a dedicated, isolated database, and access within an organization depends on per-role permissions. A member sees what their role allows in the organizations they belong to." },
      { q: "How should I name projects?", a: "Use names that say what is protected and where, such as the service and environment. Clear names make Backup History, reports and the audit log much easier to read, especially for people who did not create the projects." },
      { q: "Does the audit log cover the whole organization?", a: "Data Safeguard publishes a complete activity and audit log. Contact sales to confirm whether it can be filtered by project, which helps when several teams share one organization." },
      { q: "What happens to an organization's data if it is deleted?", a: "Deletion behaviour is not published. Contact sales to confirm, and ask whether there is a grace period and whether backups can be downloaded first." },
      { q: "Can a project's sources be split across different schedules?", a: "Schedules and retention policies are set per project, so sources that need different cadences usually belong in different projects. Contact sales to confirm whether one project can hold more than one schedule. Ask this before designing your structure, because it decides how many projects you need and how you name them." },
      { q: "How do multiple teams share one organization safely?", a: "Give each team its own projects, assign roles so members only manage the projects they own, and use clear project names. The audit log records actions across the organization, which helps when one team needs to understand a change made by another. Review membership regularly as teams change, and remove access promptly when someone moves to work that no longer needs it." },
    ],
  },
  "account-and-billing-faq": {
    sections: [
      {
        heading: "Reading Plan & Usage",
        body: [
          "Plan & Usage is where you compare what you use with what your plan allows. Check three figures: databases connected, storage used and members. If any is close to the limit, decide whether to reduce usage, for example by shortening retention, or to move to a larger plan.",
          "Look at the trend as well as the current number. Storage that grows steadily each month will reach the limit on a predictable date. Storage-quota warnings help, but checking monthly gives you time to plan rather than react.",
          "When usage is higher than expected, look for the cause before paying for more. A project with a much longer retention window than it needs, or a schedule that runs far more often than the data changes, is a common reason. Adjusting those settings can bring usage back within the current plan.",
        ],
        bullets: [
          "Databases vs plan limit",
          "Storage used vs allowance",
          "Members vs seat limit",
        ],
      },
      {
        heading: "Before you downgrade or cancel",
        body: [
          "Downgrading reduces limits, so check that your current usage fits the smaller plan first. Moving from Pro to Free, for instance, drops you from 15 databases and 250 GB to 3 databases and 10 GB. Anything above those limits will need attention.",
          "Before cancelling, download any copies you must keep through Downloads, export what you need for records, and note your retention obligations. Confirm with sales what happens to stored backups after cancellation so there are no surprises.",
          "Also tell your team. Members who rely on Backup History or the Restore Guide should know the date of any plan change in advance, so nobody is surprised by a source that stops being backed up because it no longer fits the plan's limits.",
        ],
      },
    ],
    faqs: [
      { q: "Who in my organization can see billing information?", a: "Access is governed by per-role permissions. Contact sales to confirm which roles can view or change billing and Plan & Usage, so you can grant this to finance staff without giving them backup access." },
      { q: "Can I change the billing email address?", a: "Not documented. Contact sales to confirm. A shared finance address is generally better than a personal one, since it survives staff changes." },
      { q: "What happens if a payment fails?", a: "Not published. Contact sales to confirm, and ask how long backups continue running after a failed payment. Backups are protection you only miss when you need them, so this is worth knowing in advance." },
      { q: "Can I pause my subscription?", a: "Pausing is not a published option. Contact sales to confirm. Downgrading to the Free plan may be an alternative if your usage fits within 3 databases, 10 GB and 3 members." },
      { q: "Is pricing in a particular currency?", a: "Published prices are listed in US dollars: $0, $49 and $199 per month, with Enterprise priced on request. Contact sales to confirm billing in other currencies." },
      { q: "How do I prepare for a plan upgrade?", a: "Check Plan & Usage to see which limit you are approaching, compare it with the next plan's published limits, and make sure whoever holds billing access is available. Upgrading before a limit is hit avoids interruptions to new backups." },
      { q: "What happens to my data if I downgrade below my current usage?", a: "Not published. Contact sales to confirm, and ask specifically what happens to sources above the new database limit and to stored copies above the new storage allowance. Knowing this lets you remove or download what you need before the change takes effect, rather than discovering the outcome afterwards." },
      { q: "Can I see past usage to plan future costs?", a: "Plan & Usage shows current usage. Whether it keeps a history is not documented; contact sales to confirm. Meanwhile, noting the storage figure once a month in your own records gives you a trend line for budgeting and for deciding when an upgrade will be needed." },
    ],
  },
};
