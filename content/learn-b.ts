import type { Article } from "./types";

export const learnB: Article[] = [
  {
    slug: "the-most-common-causes-of-data-loss",
    title: "The Most Common Causes of Data Loss",
    seoTitle: "Common Causes of Data Loss and How to Plan for Them",
    description: "Hardware failure, human error, bad deploys, ransomware and vendor issues: a practical look at why data gets lost and which backup habits cover each risk.",
    h1: "What actually causes data loss",
    intro: "Data rarely disappears for exotic reasons. Most loss traces back to a short list of everyday causes, and knowing them helps you decide what your backups need to protect against.",
    sections: [
      {
        heading: "Human error is the leading everyday risk",
        body: [
          "A mistyped DELETE without a WHERE clause, a dropped table in the wrong terminal, a force-push that rewrites a branch: these are ordinary mistakes made by competent people. They happen because production access is routine and tools do exactly what they are told.",
          "Replication does not help here, because the mistake is copied to every replica within seconds. Only a backup taken before the error gives you a clean copy to return to.",
        ],
      },
      {
        heading: "Software and deployment faults",
        body: [
          "Application bugs can corrupt data slowly, writing bad values for days before anyone notices. Schema migrations can drop columns or truncate data when they run against real production volumes. Library upgrades can change serialization formats.",
          "These failures are hard to spot because the system keeps running. The defence is retention long enough to reach back past the moment corruption started, plus backups taken immediately before risky changes.",
          "Silent corruption is the hardest case because it can outlive short retention windows. If a bug has been writing bad data for three weeks and you only keep two weeks of backups, every copy you hold already contains the problem. Keeping some older copies, even at lower frequency, gives you a way back.",
        ],
      },
      {
        heading: "Infrastructure and provider failures",
        body: [
          "Disks fail, volumes become unreadable, and cloud accounts get suspended or misconfigured. A managed service may lose a resource, or a billing problem may lock you out of an account that holds both your data and its snapshots.",
        ],
        bullets: [
          "Keep at least one copy outside the account that runs production.",
          "Do not rely only on snapshots stored next to the original volume.",
          "Know how you would restore if the primary provider were unavailable.",
        ],
      },
      {
        heading: "Malicious activity",
        body: [
          "Ransomware, compromised credentials and disgruntled insiders can delete or encrypt both live data and any backups they can reach. Backups that share credentials with production are especially exposed.",
          "Separating who can write backups from who can read or delete them, and keeping an audit trail of access, limits how much damage a single compromised account can do.",
          "Insider risk is uncomfortable to discuss, but it is real. Departing staff, compromised laptops and leaked tokens all give someone the ability to act with legitimate permissions. Controls that would stop an outsider, such as firewalls, do nothing in these cases. Access reviews and prompt offboarding matter as much as perimeter security.",
        ],
      },
      {
        heading: "Mapping causes to controls",
        body: [
          "Each cause points to a specific control: frequent schedules for human error, longer retention for silent corruption, offsite copies for provider failure, and restricted access for malicious activity. A backup plan that only addresses one cause leaves the others open.",
        ],
      },
    ],
    faqs: [
      { q: "Is hardware failure still a major cause of data loss?", a: "It still happens, but redundant storage in modern cloud environments has made it less common than human error and software faults for most teams." },
      { q: "Does replication protect against data loss?", a: "Replication protects against the loss of a single server. It does not protect against deletions or corruption, because those changes replicate too." },
      { q: "How does Data Safeguard help with these risks?", a: "It runs scheduled backups with per-project retention, encrypts them at rest with AES-256-GCM, keeps credentials write-only, and records activity in an audit log. Email alerts flag failed jobs." },
    ],
    related: ["/learn/backups-vs-replication", "/learn/ransomware-and-backups", "/learn/human-error-and-recovery-planning", "/glossary/data-loss", "/features/scheduled-hands-free-backups"],
  },
  {
    slug: "human-error-and-recovery-planning",
    title: "Human Error and Recovery Planning",
    seoTitle: "Human Error in Production: Planning Your Recovery",
    description: "Why mistakes by careful engineers are inevitable, how to reduce their blast radius, and how backups and runbooks turn an accident into a short interruption.",
    h1: "Planning for human error in production",
    intro: "Every team that touches production will eventually make a destructive mistake. The goal is not to eliminate error but to make recovery quick, calm and predictable.",
    sections: [
      {
        heading: "Accept that mistakes will happen",
        body: [
          "Blaming individuals does not prevent the next incident. Mistakes come from systems that make dangerous actions easy: shared admin accounts, identical-looking terminals for staging and production, and scripts with no confirmation step.",
          "Treat each incident as information about where your system needs guardrails, and assume the next one will happen to someone experienced.",
        ],
      },
      {
        heading: "Reduce the blast radius",
        body: [
          "Limit who can run destructive operations, and give people the smallest set of permissions they need. Application users should not have DROP privileges. Read-only accounts should be the default for investigation.",
        ],
        bullets: [
          "Use separate credentials for production and non-production.",
          "Require review for migrations and bulk data changes.",
          "Wrap manual changes in transactions where the database supports it.",
          "Label production terminals and dashboards clearly.",
        ],
      },
      {
        heading: "Make recent backups available",
        body: [
          "The value of a backup after a mistake depends on how recent it is. If your last backup is from midnight and the error happens at 4 pm, a day of changes is at risk. Match backup frequency to how much work you can afford to redo.",
          "Taking an extra backup before any planned risky change is cheap insurance and covers the most common moment for errors.",
          "Recency is not the only factor. A backup is only useful if someone can find it and restore it quickly. Know which project or job covers each system, and make sure the people likely to respond to an incident can see backup history without hunting for permissions.",
        ],
      },
      {
        heading: "Rehearse the recovery",
        body: [
          "Under pressure, people skip steps. A written restore runbook, tested beforehand, keeps the recovery from becoming a second incident. It should cover where backups live, who can access them, how to restore into a separate environment first, and how to verify the result.",
          "Practice also reveals slow steps. Many teams find on their first rehearsal that downloading or loading the backup takes far longer than they assumed. Discovering that during a drill, rather than during an outage, lets you plan around it or set expectations with stakeholders.",
        ],
      },
      {
        heading: "Learn without blame",
        body: [
          "After recovery, write a short review: what happened, how long recovery took, and which guardrail would have prevented or shortened it. Track these improvements like any other engineering work.",
          "Share the review widely. Other teams often have the same gaps, and a short written account of a real incident is more persuasive than any policy document. Over time these reviews build a record of improvements that shows the backup process is maturing.",
        ],
      },
    ],
    faqs: [
      { q: "Can I undo a bad UPDATE without a backup?", a: "Sometimes, if the database keeps change logs you can replay or the transaction was not committed. In most setups a backup is the reliable path." },
      { q: "How often should we back up to cover human error?", a: "Often enough that losing the gap since the last backup is acceptable. That is your recovery point objective, and it varies by system." },
      { q: "Does Data Safeguard record who changed backup settings?", a: "Yes. It keeps a complete activity and audit log, and per-role permissions control who can change what." },
    ],
    related: ["/learn/recovering-from-accidental-deletion", "/learn/writing-a-restore-runbook", "/learn/least-privilege-database-users", "/learn/rpo-vs-rto", "/features/roles-rbac-and-audit"],
  },
  {
    slug: "recovering-from-accidental-deletion",
    title: "Recovering From Accidental Deletion",
    seoTitle: "Recovering From Accidental Deletion: A Calm Approach",
    description: "Step-by-step thinking for the first hour after someone deletes production data: stop the damage, pick the right backup, restore safely and verify the result.",
    h1: "Recovering from an accidental deletion",
    intro: "When data is deleted by mistake, the first hour decides whether recovery is clean or messy. A clear sequence of steps keeps the team from making things worse.",
    sections: [
      {
        heading: "Stop further damage first",
        body: [
          "Before restoring anything, make sure the deletion has stopped. If a script or job is still running, halt it. If the application is writing new data that depends on missing records, consider maintenance mode.",
          "Note the time the deletion happened as precisely as you can. Application logs, query logs and audit logs help establish the window.",
          "Resist the urge to start fixing things before you understand the scope. Ask which tables, collections, files or repositories were affected, and whether anything else ran at the same time. A few minutes of investigation prevents restoring the wrong thing.",
        ],
      },
      {
        heading: "Choose the right backup",
        body: [
          "Pick the most recent backup taken before the deletion. Check its completion time as well as the date it started, and confirm the job succeeded. A backup history view with timestamps and statuses makes this quick.",
        ],
        bullets: [
          "Confirm the backup finished before the incident.",
          "Check that the backup was verified or at least completed without errors.",
          "Identify which database, repository or bucket it covers.",
        ],
      },
      {
        heading: "Restore somewhere safe",
        body: [
          "Restoring directly over production can overwrite valid data created after the backup. A safer pattern is to restore into a separate staging database, inspect it, and then copy back only what was lost.",
          "Copying back selected records is a manual, database-specific task. It takes care, especially with foreign keys and auto-increment values.",
        ],
      },
      {
        heading: "Verify and communicate",
        body: [
          "Compare row counts, spot-check important records and run application smoke tests. Tell stakeholders what was lost, what was recovered and whether any changes made after the backup need to be re-entered.",
          "Keep a short running log of what you did and when during the recovery. It helps the next person who picks up the incident, and it makes the follow-up review much easier to write accurately.",
        ],
      },
      {
        heading: "Close the gap afterwards",
        body: [
          "Ask why the deletion was possible and why the backup was as old as it was. The answers usually point to tighter permissions, more frequent schedules, or a pre-change backup habit.",
          "Also look at detection time. If the deletion was only noticed because a customer complained, consider monitoring that would have caught it sooner, such as alerts on sudden drops in row counts for important tables.",
        ],
      },
    ],
    faqs: [
      { q: "Should I restore over production directly?", a: "Usually not. Restoring to a separate environment first lets you inspect the data and avoid overwriting changes made after the backup." },
      { q: "Can Data Safeguard restore a single deleted table?", a: "Single-table restore is not a verified feature. Data Safeguard provides a Restore Guide and backup downloads; check with Data Safeguard sales for specifics." },
      { q: "What if the deletion went unnoticed for days?", a: "You need a retention period long enough to reach back before the deletion, and you may need to merge old and new data carefully." },
    ],
    related: ["/learn/restoring-to-a-staging-environment", "/learn/human-error-and-recovery-planning", "/learn/choosing-retention-periods", "/guides/postgresql-restore-checklist", "/glossary/restore"],
  },
  {
    slug: "backups-and-schema-migration-safety",
    title: "Backups and Schema Migration Safety",
    seoTitle: "Schema Migration Safety: Backups Before You Migrate",
    description: "Schema migrations are a frequent source of data loss. Learn how to pair migrations with backups, reversible steps and checks so a bad change is recoverable.",
    h1: "Making schema migrations safe with backups",
    intro: "Schema migrations change the shape of production data, often irreversibly. A backup taken just before the migration is the simplest way to make a bad change recoverable.",
    sections: [
      {
        heading: "Why migrations are risky",
        body: [
          "A migration that drops a column, changes a type or rewrites values can destroy information that no down-migration can restore. Data type conversions may truncate strings or round numbers. Migrations also run against far larger tables in production than in development, which can expose locking and timeout problems.",
          "Migration frameworks make it easy to treat schema changes as routine code. That is mostly a good thing, but it can hide the fact that some steps are destructive. Reviewers should flag any migration that drops, renames or rewrites data, and those are the ones that most need a fresh backup.",
        ],
      },
      {
        heading: "Take a backup right before",
        body: [
          "Scheduled backups may be hours old when the migration runs. A backup taken immediately before the change narrows the gap to minutes.",
          "Confirm the backup completed and record its time in the deployment notes, so anyone responding to a problem knows exactly which copy to use.",
          "For large databases, factor in how long the backup takes. If a full backup needs an hour, the deployment plan has to allow for that hour, or the backup must be scheduled to finish shortly before the release window opens.",
        ],
      },
      {
        heading: "Design migrations to be reversible",
        body: [
          "Backups are the last line of defence, not the first. Good migration practice reduces how often you need them.",
        ],
        bullets: [
          "Add new columns before removing old ones (expand, then contract).",
          "Copy data to the new structure and keep the old one until verified.",
          "Avoid destructive changes in the same release as application changes.",
          "Test migrations against a recent copy of production data.",
        ],
      },
      {
        heading: "Testing against realistic data",
        body: [
          "Restoring a recent backup into a staging environment gives you realistic data to test migrations against. This catches problems with unexpected values, nulls and table sizes that synthetic fixtures miss, and it doubles as a restore test.",
          "Be careful with sensitive data when restoring production copies for testing. Restrict access to the test environment and remove the copy when testing is done, or use masking if many people need access.",
        ],
      },
      {
        heading: "Deciding when to roll back",
        body: [
          "Agree in advance what failure looks like and who decides to restore. If the migration fails halfway, restoring the pre-migration backup may be faster than fixing forward, but any data written since the backup must be accounted for.",
        ],
      },
    ],
    faqs: [
      { q: "Is a down-migration enough protection?", a: "Not for destructive changes. A down-migration can recreate a dropped column, but it cannot bring back the data that was in it." },
      { q: "How long should I keep the pre-migration backup?", a: "At least until the change has run in production long enough to confirm the data is correct, which may be weeks for subtle problems." },
      { q: "Can I schedule backups around deployments in Data Safeguard?", a: "You can set cron schedules and retention per project. Check with Data Safeguard sales about on-demand backups triggered from a deployment pipeline." },
    ],
    related: ["/learn/taking-backups-before-deployments", "/learn/restoring-to-a-staging-environment", "/learn/backing-up-before-a-database-upgrade", "/features/scheduled-hands-free-backups", "/learn/testing-your-restores"],
  },
  {
    slug: "taking-backups-before-deployments",
    title: "Taking Backups Before Deployments",
    seoTitle: "Why You Should Back Up Before Every Risky Deployment",
    description: "How to fit a backup step into your release process, which deployments warrant one, and how to keep pre-deploy backups from clogging storage and retention.",
    h1: "Backing up before deployments",
    intro: "Deployments are the moment production changes most. A backup that lines up with the release gives you a known-good point to return to if something goes wrong.",
    sections: [
      {
        heading: "Which deployments need a backup",
        body: [
          "Not every release changes data. A CSS fix does not need a pre-deploy backup. Releases that include migrations, data backfills, changes to how records are written, or new background jobs that modify data are the ones to protect.",
          "A simple checklist item in the release template, \"Does this release write or transform stored data?\", is enough to trigger the step.",
          "Make the default to take a backup when unsure. The cost of an unnecessary backup is a little storage and time; the cost of a missing one can be days of reconstruction. Over time, your team will develop a good sense of which releases carry data risk.",
        ],
      },
      {
        heading: "Fitting the step into the pipeline",
        body: [
          "Teams handle this in different ways. Some schedule deployments shortly after a regular backup. Others trigger a backup as a pipeline step and wait for it to finish before continuing.",
        ],
        bullets: [
          "Wait for the backup to complete, and not only start.",
          "Record the backup time in the release notes.",
          "Stop the deployment if the backup fails.",
        ],
      },
      {
        heading: "Coordinate with your schedule",
        body: [
          "If deployments happen at predictable times, you can align a cron schedule so a backup completes just before the usual release window. This avoids collisions where a heavy backup and a migration compete for the same database resources.",
        ],
      },
      {
        heading: "Managing extra backups",
        body: [
          "Pre-deploy backups add up. Make sure retention prunes them on the same rules as other backups, and budget storage for them. Frequent deploys with large databases can noticeably increase storage use.",
          "Label or record pre-deploy backups so they are easy to find later. When something goes wrong a day after a release, responders should be able to identify the backup that matches the release without comparing timestamps across dozens of copies.",
        ],
      },
      {
        heading: "Rollback is not the same as restore",
        body: [
          "Rolling back code is usually quick. Restoring data is slower and loses anything written since the backup. Use the backup when data is damaged, and code rollback when only behaviour is wrong.",
          "Write this distinction into the runbook. In the stress of a bad release, teams sometimes restore data when a code rollback would have been enough, losing hours of valid writes in the process.",
        ],
      },
    ],
    faqs: [
      { q: "Should every deploy trigger a backup?", a: "Only deploys that change stored data or schema. Backing up for every static change adds cost without much benefit." },
      { q: "What if the pre-deploy backup takes too long?", a: "Schedule a regular backup to land just before the release window, or deploy data changes separately from code releases." },
      { q: "Does Data Safeguard integrate with CI pipelines?", a: "CI integration and API triggers are not listed features. Data Safeguard runs backups on cron schedules per project; check with Data Safeguard sales for other options." },
    ],
    related: ["/learn/backups-and-schema-migration-safety", "/learn/avoiding-backup-window-collisions", "/learn/cron-for-backups", "/cron/off-peak-nightly-backup-cron", "/features/scheduled-hands-free-backups"],
  },
  {
    slug: "backing-up-before-a-database-upgrade",
    title: "Backing Up Before a Database Upgrade",
    seoTitle: "Database Upgrades: Back Up Before You Change Versions",
    description: "Major version upgrades of MySQL, PostgreSQL or MongoDB can be hard to reverse. Learn why a portable backup matters and how to plan the upgrade around it.",
    h1: "Backing up before a database upgrade",
    intro: "Major database upgrades often change on-disk formats, so the old version may not be able to read the new files. A backup taken beforehand is your way back.",
    sections: [
      {
        heading: "Why upgrades are one-way",
        body: [
          "Upgrading PostgreSQL, MySQL or MongoDB across major versions can rewrite system catalogs and data files. Downgrading in place is often unsupported. If the application misbehaves on the new version, the reliable route back is restoring the pre-upgrade data onto the old version.",
          "Minor version updates are usually less risky, often touching only binaries rather than data formats. Even so, a recent backup is sensible before any change to the database server, because unexpected issues can still occur.",
        ],
      },
      {
        heading: "Prefer a portable backup",
        body: [
          "Logical backups, such as SQL dumps or exported documents, can usually be restored into another version of the same database engine. Physical copies of data files are typically tied to a specific version.",
          "For upgrade safety, a logical backup is often the more flexible choice, even if your routine backups are physical.",
        ],
      },
      {
        heading: "Rehearse on a copy",
        body: [
          "Restore a recent backup into a test environment, perform the upgrade there, and run your application test suite against it. This reveals deprecated features, changed defaults and performance differences before production is involved.",
        ],
        bullets: [
          "Note how long the upgrade takes on realistic data.",
          "Check extensions, plugins and drivers for compatibility.",
          "Confirm your backup process still works after the upgrade.",
        ],
      },
      {
        heading: "On the day",
        body: [
          "Stop writes or enter maintenance mode, take a final backup, verify it completed, then upgrade. Keep the old version available until the new one has run cleanly for a while.",
          "Write down the exact steps in advance, including how you will roll back and how long you are prepared to wait before deciding to. Assign one person to make the rollback decision so the team is not debating it under pressure.",
        ],
      },
      {
        heading: "Managed databases",
        body: [
          "Managed providers often offer upgrades with automatic snapshots. Those snapshots usually live in the same account and may be removed with the instance, so an independent backup is still worth having.",
          "Also check that your backup method still connects and runs correctly after the upgrade. Changes to authentication methods or default settings in new versions sometimes break existing backup jobs, and the first sign is a failure alert the next night.",
        ],
      },
    ],
    faqs: [
      { q: "Can I restore a newer-version backup into an older version?", a: "Logical backups sometimes can, with adjustments. Physical backups generally cannot. Test it before relying on it." },
      { q: "How long should I keep the pre-upgrade backup?", a: "Until you are confident you will not roll back, which is often a few weeks. Make sure retention does not prune it too early." },
      { q: "Which databases does Data Safeguard back up?", a: "MySQL, PostgreSQL and MongoDB, alongside GitHub, DigitalOcean and Amazon S3 sources." },
    ],
    related: ["/learn/logical-vs-physical-backups", "/learn/backing-up-managed-databases", "/learn/backups-and-schema-migration-safety", "/glossary/logical-backup", "/integrations/postgresql"],
  },
  {
    slug: "grandfather-father-son-retention-explained",
    title: "Grandfather-Father-Son Retention Explained",
    seoTitle: "GFS Retention Explained: Daily, Weekly, Monthly Copies",
    description: "The grandfather-father-son scheme keeps daily, weekly and monthly backups so you get long reach-back without storing every copy. Here is how it works.",
    h1: "Grandfather-father-son retention explained",
    intro: "Grandfather-father-son (GFS) is a classic retention scheme that keeps many recent backups and progressively fewer older ones, balancing reach-back against storage cost.",
    sections: [
      {
        heading: "The three tiers",
        body: [
          "In a GFS scheme, the \"sons\" are frequent backups, often daily, kept for a short period. The \"fathers\" are weekly backups kept longer. The \"grandfathers\" are monthly backups kept longest.",
        ],
        bullets: [
          "Sons: daily backups kept for about one to two weeks.",
          "Fathers: one backup per week kept for one to three months.",
          "Grandfathers: one backup per month kept for a year or more.",
        ],
      },
      {
        heading: "Why it works",
        body: [
          "Most restores need a very recent copy, so recent backups are kept at high density. Problems discovered later, such as slow corruption, need older copies, but rarely at daily precision. GFS gives you reach-back of a year while storing only a few dozen backups.",
          "The scheme is also easy to explain to non-engineers. Saying that you can go back to any day in the last two weeks, any week in the last three months and any month in the last year gives stakeholders a clear picture of your recovery options.",
        ],
      },
      {
        heading: "Choosing the numbers",
        body: [
          "The exact counts depend on how quickly you detect problems and any business or contractual requirements for history. If your team typically notices data issues within days, a short daily tier is fine. If issues surface at month-end reconciliation, keep weekly copies long enough to cover that cycle.",
          "Remember that each tier multiplies storage. Estimate the total by counting how many copies each tier holds at steady state and multiplying by the backup size. Adjust the counts until the total fits your budget while still covering your realistic detection windows.",
        ],
      },
      {
        heading: "Implementing GFS in practice",
        body: [
          "Some tools implement GFS directly. Others offer simpler retention, such as keeping backups for a number of days. You can approximate GFS with separate schedules, for example a daily job with short retention and a monthly job with long retention.",
          "Data Safeguard lets you set cron schedules and retention policies per project, and old backups are pruned automatically. Whether it offers a built-in GFS tier is not verified, so check with Data Safeguard sales.",
          "Whichever way you implement it, check periodically that the expected copies exist. A misconfigured schedule can quietly leave a tier empty, and you will only notice when you need a copy from that period.",
        ],
      },
    ],
    faqs: [
      { q: "Is GFS the same as backup rotation?", a: "GFS is one rotation scheme. Rotation more broadly means any rule for replacing or retiring old backups." },
      { q: "Do I need GFS for a small project?", a: "Not necessarily. A simple rule such as keeping 14 daily backups may be enough if long reach-back is not required." },
      { q: "Does GFS reduce storage cost?", a: "Compared with keeping every daily backup for a year, yes, substantially, because older periods are represented by one copy each." },
    ],
    related: ["/glossary/gfs-rotation", "/learn/choosing-retention-periods", "/learn/pruning-old-backups-safely", "/features/retention-control", "/learn/estimating-backup-storage"],
  },
  {
    slug: "pruning-old-backups-safely",
    title: "Pruning Old Backups Safely",
    seoTitle: "How to Prune Old Backups Without Losing What You Need",
    description: "Automatic pruning keeps storage under control, but careless deletion rules can remove your only good copy. Learn the safeguards that make pruning safe.",
    h1: "Pruning old backups safely",
    intro: "Backups that are never deleted eventually fill storage and budgets. Pruning fixes that, but it needs rules that never remove the copies you will actually need.",
    sections: [
      {
        heading: "Why pruning matters",
        body: [
          "Without pruning, storage grows indefinitely and costs follow. Large collections of old backups also make it harder to find the right copy during an incident. Pruning should be automatic, because manual cleanup is easy to forget and easy to get wrong.",
          "Pruning also has a privacy dimension. Data that has been deleted from production for good reasons may still exist in old backups. Keeping backups no longer than necessary limits how long such data lingers.",
        ],
      },
      {
        heading: "Base rules on retention policy",
        body: [
          "Pruning should follow a written retention policy, not ad-hoc decisions. Define how long each kind of backup lives, then let the system delete what falls outside that window.",
        ],
        bullets: [
          "Prune by age or count, consistently per project.",
          "Keep longer retention for databases with slower-to-detect problems.",
          "Document any exceptions, such as backups kept for legal reasons.",
        ],
      },
      {
        heading: "Never prune your last good copy",
        body: [
          "A dangerous failure mode happens when backups start failing and pruning continues. After a couple of weeks, every successful backup has aged out and only failed attempts remain. Watch for this by acting on failure alerts promptly and checking that recent successful backups exist.",
          "Some tools guard against this by always keeping a minimum number of successful backups regardless of age. If yours does not, compensate with monitoring that checks the age of the newest successful backup for each source.",
        ],
      },
      {
        heading: "Protect against malicious deletion",
        body: [
          "If an attacker can change retention settings or delete backups, pruning becomes a weapon. Limit who can modify retention, record changes in an audit log, and consider an immutable or offsite copy that pruning on the main system cannot touch.",
          "Treat changes to retention as sensitive operations. A sudden reduction from ninety days to one day should be visible to more than one person, and ideally reviewed before it takes effect.",
        ],
      },
      {
        heading: "Review regularly",
        body: [
          "Check storage trends and the oldest available backup per source each month. If the oldest copy is younger than your policy says it should be, something is pruning too aggressively.",
          "Include pruning in your restore tests too. Try to restore the oldest backup your policy promises. If it is missing or unreadable, you have found a gap before it mattered.",
        ],
      },
    ],
    faqs: [
      { q: "Does Data Safeguard prune old backups automatically?", a: "Yes. You define how long backups live per project, and old ones are pruned automatically to keep storage lean." },
      { q: "What happens to pruning if backups fail?", a: "In many systems, pruning keeps running on schedule. That is why prompt failure alerts are important; Data Safeguard sends email alerts on failures." },
      { q: "Should pruning be count-based or age-based?", a: "Age-based rules are easier to reason about for policy, while count-based rules guarantee a minimum number of copies. Some teams combine both." },
    ],
    related: ["/features/retention-control", "/learn/grandfather-father-son-retention-explained", "/learn/storage-quotas-and-cost-control", "/glossary/pruning", "/learn/immutable-and-offsite-copies"],
  },
  {
    slug: "compression-and-backup-size",
    title: "Compression and Backup Size",
    seoTitle: "Backup Compression: How It Affects Size, Speed and Cost",
    description: "A general explanation of how compression shrinks backups, what kinds of data compress well, and the CPU and restore-time trade-offs to keep in mind.",
    h1: "How compression affects backup size",
    intro: "Compression reduces the space backups take by encoding repeated patterns more efficiently. It is a general technique with real trade-offs in CPU time and restore speed.",
    sections: [
      {
        heading: "What compresses well",
        body: [
          "Text-heavy data compresses well. SQL dumps, JSON exports and logs contain repeated keywords, column names and values that compression algorithms exploit. Data that is already compressed, such as images, video, zip archives or encrypted blobs, barely shrinks at all.",
          "The ratio you get depends entirely on the content, so measure on your own data rather than relying on rules of thumb.",
          "Databases with large binary columns, such as stored images or documents, may compress poorly even though the surrounding tables compress well. If a few tables dominate the size, their contents decide the overall ratio.",
        ],
      },
      {
        heading: "Compress before you encrypt",
        body: [
          "Encrypted output looks random and does not compress. If a pipeline both compresses and encrypts, compression has to come first to have any effect. This is a general property of encryption, not a description of any specific product.",
          "The same applies to transfers. Compressing data before sending it over a network can reduce transfer time, which matters for large backups moving between regions or providers.",
        ],
      },
      {
        heading: "Trade-offs",
        body: ["Compression costs CPU time on both backup and restore."],
        bullets: [
          "Higher compression levels save more space but take longer.",
          "Faster algorithms finish quickly with a smaller saving.",
          "Restores must decompress, which adds to recovery time.",
          "Compressing on the database server can affect application performance.",
        ],
      },
      {
        heading: "Estimating impact on storage",
        body: [
          "To estimate, take a sample backup, compress it with a common tool, and compare sizes. Multiply by the number of copies your retention policy keeps. This gives a realistic figure for planning storage and quotas.",
          "Compression ratios can change as data changes. A table full of repetitive log text compresses very differently from one filled with random tokens. Re-measure occasionally, especially after significant changes to what your application stores.",
          "If storage costs are a concern, retention length usually has a larger and more predictable effect than compression settings. Halving retention halves the number of copies; compression gains vary with the data.",
        ],
      },
      {
        heading: "Product support",
        body: [
          "Data Safeguard tracks storage usage against plan limits and warns when quotas approach. Whether it compresses backups, and how, is not a verified feature. Check with Data Safeguard sales if compression affects your sizing.",
          "Whatever the platform does internally, the storage figure that matters for planning is the one your plan counts. Measure actual usage after a few weeks and use that, rather than theoretical ratios, to forecast.",
        ],
      },
    ],
    faqs: [
      { q: "Does compression make backups less reliable?", a: "Not inherently, but a corrupted compressed file can be harder to partially recover. Integrity checks matter either way." },
      { q: "Should I compress database dumps myself?", a: "That depends on your tooling. Many teams compress dumps in their own scripts; managed tools may handle storage formats differently." },
      { q: "Does Data Safeguard compress backups?", a: "That is not a verified feature. Check with Data Safeguard sales for details on storage format." },
    ],
    related: ["/glossary/compression", "/learn/deduplication-basics", "/learn/estimating-backup-storage", "/learn/storage-quotas-and-cost-control", "/pricing"],
  },
  {
    slug: "deduplication-basics",
    title: "Deduplication Basics",
    seoTitle: "Backup Deduplication Basics: How It Saves Storage",
    description: "A plain explanation of backup deduplication: how repeated data blocks are stored once, where it helps most, and the complexity it adds to restores.",
    h1: "Deduplication basics for backups",
    intro: "Deduplication stores identical chunks of data once, even when they appear in many backups. It is a general storage technique that can sharply reduce space for repetitive data.",
    sections: [
      {
        heading: "How deduplication works",
        body: [
          "A deduplicating system splits data into chunks, computes a fingerprint for each, and keeps only one copy of any chunk it has seen before. Each backup becomes a list of references to chunks. If most of a database is unchanged between nights, most chunks are shared.",
          "There are two broad approaches. Fixed-size chunking splits data at regular byte offsets, which is simple but sensitive to insertions. Variable-size, content-defined chunking finds boundaries based on the data itself, so an insertion only affects nearby chunks. The second approach usually deduplicates better.",
          "Deduplication can happen at the source, before data is sent, or at the target, after it arrives. Source-side deduplication saves network bandwidth as well as storage, at the cost of more work on the machine being backed up.",
        ],
      },
      {
        heading: "Where it helps most",
        body: ["Deduplication pays off when backups repeat a lot of content."],
        bullets: [
          "Many full backups of a slowly changing dataset.",
          "Several environments holding similar copies of data.",
          "Repository backups where most files rarely change.",
        ],
      },
      {
        heading: "Where it helps less",
        body: [
          "Data that changes heavily, data that is already compressed, and data encrypted before deduplication see little benefit. Small changes that shift byte positions can also reduce efficiency, depending on how chunks are defined.",
          "Logical database dumps can be a mixed case. If row order is stable, consecutive dumps share a lot of content. If the dump order changes between runs, much less is shared.",
        ],
      },
      {
        heading: "Costs and risks",
        body: [
          "Deduplication adds an index that must be maintained and protected. If a shared chunk is damaged, every backup that references it is affected. Restores have to reassemble data from many chunks, which can be slower than reading one file. Well-designed systems mitigate these with checksums and redundancy.",
          "Deduplication also complicates deletion. Removing an old backup only frees chunks that no other backup references, so pruning a backup may free much less space than its nominal size suggests.",
        ],
      },
      {
        heading: "Deduplication and Data Safeguard",
        body: [
          "Deduplication is not a verified Data Safeguard feature. Plan storage on the assumption that each backup takes its own space unless you confirm otherwise, and check with Data Safeguard sales if it matters for your sizing.",
          "Assuming no deduplication is the conservative choice. If your actual usage turns out lower than estimated, you have headroom; if you assumed savings that do not exist, you hit quota warnings early.",
        ],
      },
    ],
    faqs: [
      { q: "Is deduplication the same as incremental backup?", a: "No. Incremental backups store only changes since the last backup. Deduplication stores unique chunks across any backups. They can be combined." },
      { q: "Does deduplication work with encrypted data?", a: "Only if deduplication happens before encryption, or the system uses an encryption scheme designed for it." },
      { q: "Does Data Safeguard deduplicate backups?", a: "That is not a verified feature. Check with Data Safeguard sales." },
    ],
    related: ["/glossary/deduplication", "/learn/compression-and-backup-size", "/glossary/incremental-backup", "/learn/estimating-backup-storage", "/learn/choosing-a-backup-plan-size"],
  },
  {
    slug: "verifying-backup-integrity",
    title: "Verifying Backup Integrity",
    seoTitle: "Verifying Backup Integrity: From Checksums to Restores",
    description: "A completed backup job is not proof of a usable backup. Learn the layers of verification, from job status and checksums to full test restores.",
    h1: "How to verify backup integrity",
    intro: "A backup that finished is not necessarily a backup you can restore. Verification is the work of proving, at increasing levels of confidence, that a copy is complete and usable.",
    sections: [
      {
        heading: "Level one: the job succeeded",
        body: [
          "The most basic check is that the backup process exited without errors and produced output of a plausible size. This catches outright failures such as bad credentials, network timeouts and full disks.",
          "Watch for size anomalies. A dump that is suddenly much smaller than usual may indicate a permissions problem or an empty table, even when the job reports success.",
          "Track duration as well as size. A job that usually takes ten minutes but suddenly finishes in ten seconds deserves a look, even if it reports success.",
        ],
      },
      {
        heading: "Level two: the file is intact",
        body: [
          "Checksums confirm that a file has not changed since it was written. Comparing a checksum computed at backup time with one computed later detects corruption during transfer or storage.",
          "Checksums are cheap enough to run on every backup. They are most useful when compared at the point of use, for example just before a restore, to rule out damage in storage or transfer.",
        ],
      },
      {
        heading: "Level three: the content is readable",
        body: [
          "A file can be intact but still contain an incomplete or malformed dump. Parsing the archive, listing its contents or validating its structure catches this without a full restore.",
          "For logical dumps, simple checks such as confirming the file ends with the expected trailer, or that expected table names appear, catch many truncated or partial dumps without the cost of a full restore.",
        ],
      },
      {
        heading: "Level four: a real restore works",
        body: [
          "The strongest proof is restoring into a separate environment and checking the result.",
        ],
        bullets: [
          "Compare table or collection counts with production.",
          "Run a few application queries against the restored copy.",
          "Record how long the restore took.",
          "Repeat on a schedule rather than only once.",
        ],
      },
      {
        heading: "Where Data Safeguard fits",
        body: [
          "Data Safeguard runs scheduled jobs that verify automatically, records results in Backup History, and emails on failures. Its Restore Guide and Downloads help with test restores. The exact checks its verification performs are not detailed publicly, so periodic test restores remain good practice.",
          "Record each test restore with its date, the backup used, the time it took and anything that went wrong. Over time this log becomes both an operational tool and useful evidence for reviews.",
        ],
      },
    ],
    faqs: [
      { q: "Is a successful job status enough?", a: "It is a useful first signal but not proof. A job can succeed while backing up the wrong database or an incomplete dataset." },
      { q: "How often should I do a full test restore?", a: "Many teams aim for at least quarterly per critical system, and after any major change to the backup setup." },
      { q: "Does Data Safeguard verify backups?", a: "Jobs run and verify automatically. For the specifics of what verification checks, contact sales." },
    ],
    related: ["/learn/checksums-explained", "/learn/testing-your-restores", "/glossary/backup-verification", "/learn/restoring-to-a-staging-environment", "/learn/backup-monitoring-metrics"],
  },
  {
    slug: "checksums-explained",
    title: "Checksums Explained",
    seoTitle: "Checksums Explained: How Backups Detect Corruption",
    description: "What a checksum is, how hash functions detect changed or corrupted files, and how to use them sensibly as part of verifying backups and downloads.",
    h1: "Checksums explained for backup users",
    intro: "A checksum is a short fingerprint calculated from a file's contents. If even one byte changes, the fingerprint changes, which makes checksums a simple tool for spotting corruption.",
    sections: [
      {
        heading: "How a checksum works",
        body: [
          "A checksum algorithm reads every byte of a file and produces a fixed-length value. Common examples include CRC32, MD5 and the SHA-2 family. Feeding the same file in always gives the same output. Changing the file almost always gives a different one.",
          "You store the checksum when the backup is created and recompute it later. If the values match, the file is unchanged.",
          "Because the output is short and fixed in length, a checksum is easy to store, compare and record in logs. Comparing two long files byte by byte is slow; comparing two checksums is instant.",
        ],
      },
      {
        heading: "What checksums catch",
        body: [
          "Corruption of this kind is rare on well-run storage, but backups are kept for long periods and moved between systems, which gives rare events more chances to happen. A checksum check costs little and removes doubt.",
        ],
        bullets: [
          "Bit rot or silent corruption on storage media.",
          "Truncated or interrupted uploads and downloads.",
          "Accidental modification of a stored file.",
        ],
      },
      {
        heading: "What checksums do not catch",
        body: [
          "A checksum only proves the file is the same as when the checksum was taken. If the backup was wrong from the start, for example missing tables, the checksum will happily confirm the wrong file. That is why checksums complement test restores rather than replacing them.",
          "Simple checksums such as CRC32 and MD5 are fine for accidental corruption but not for detecting deliberate tampering. For that, use a cryptographic hash such as SHA-256 or authenticated encryption.",
          "Checksums also say nothing about whether the right data was captured. A backup of the wrong database, taken correctly and stored safely, will pass every checksum check.",
        ],
      },
      {
        heading: "Authenticated encryption as integrity",
        body: [
          "Modes such as AES-GCM include an authentication tag. Decryption fails if the ciphertext has been altered, which provides an integrity check as a side effect of encryption. Data Safeguard encrypts backups at rest with AES-256-GCM.",
        ],
      },
      {
        heading: "Using checksums on downloads",
        body: [
          "When you download a backup to restore elsewhere, compute a checksum after the transfer if one is available to compare against. It is a quick way to rule out a damaged download before spending time on a restore.",
          "Many command-line tools compute checksums, such as sha256sum on Linux or Get-FileHash in PowerShell. Compare the result exactly, character by character, with the expected value.",
        ],
      },
    ],
    faqs: [
      { q: "Is MD5 still acceptable for backups?", a: "For detecting accidental corruption it works. For security against tampering, prefer SHA-256 or authenticated encryption." },
      { q: "Do checksums slow down backups?", a: "They add a pass over the data, but hashing is usually fast relative to network and disk time." },
      { q: "Does Data Safeguard publish checksums for downloads?", a: "That is not a verified detail. Contact sales to confirm what integrity information is shown with downloads." },
    ],
    related: ["/glossary/checksum", "/learn/verifying-backup-integrity", "/glossary/aes-256-gcm", "/glossary/data-integrity", "/features/encrypted-vaults"],
  },
  {
    slug: "restoring-to-a-staging-environment",
    title: "Restoring to a Staging Environment",
    seoTitle: "Restoring Backups to Staging: Safer Recovery and Testing",
    description: "Why restoring into a separate staging environment first is safer than restoring over production, and how to use staging restores for routine testing.",
    h1: "Restoring backups to a staging environment",
    intro: "Restoring into a separate environment lets you inspect data before it touches production. It is the safest default for incidents and the most practical way to test backups.",
    sections: [
      {
        heading: "Why not restore straight to production",
        body: [
          "Restoring over production replaces everything with the backup's contents, including discarding valid changes made after the backup was taken. If you picked the wrong backup, you have now made two mistakes. A staging restore gives you time to check before committing.",
          "A staging restore also gives stakeholders something to look at. Product or support teams can confirm that the restored data looks right before anyone commits to replacing production.",
        ],
      },
      {
        heading: "Preparing the environment",
        body: [
          "Staging should be able to hold a full copy of production data and run the same database version. It should also be isolated, so restored data does not trigger emails, webhooks or payments.",
          "Size matters. If staging normally runs on small instances, a full production restore may be slow or fail for lack of disk space. Know in advance whether you need to scale staging up temporarily for a restore.",
        ],
        bullets: [
          "Match the database engine and major version.",
          "Disable outbound integrations and scheduled jobs.",
          "Restrict access, because staging now holds production data.",
          "Plan for cleanup after the restore.",
        ],
      },
      {
        heading: "Inspect, then decide",
        body: [
          "Once restored, check that the data you need is present and correct. From there you can either promote the restored copy, or extract specific records and apply them to production by hand. Both are valid; the choice depends on how much has changed since the backup.",
          "Write down the decision and the reason for it. If you choose to promote the staging copy, note what data written since the backup must be recovered or re-entered. If you choose to copy selected records, keep the queries you used.",
        ],
      },
      {
        heading: "Staging restores as routine tests",
        body: [
          "Running a restore into staging on a regular schedule proves your backups work and keeps the team practised. It also produces a realistic dataset for testing migrations and performance.",
          "Automating the routine restore, even partly, makes it easier to keep doing. A scheduled job that restores last night's backup and runs a few checks gives you continuous evidence that backups are usable.",
        ],
      },
      {
        heading: "Data handling",
        body: [
          "Staging copies of production data carry the same sensitivity as production. Apply the same access controls, and consider masking personal data if staging is used widely. Consult your compliance team on data handling rules.",
        ],
      },
    ],
    faqs: [
      { q: "Does restoring to staging take longer?", a: "It adds a step, but the time spent inspecting is usually far less than recovering from a wrong restore." },
      { q: "How do I get a backup into staging with Data Safeguard?", a: "Data Safeguard provides a Restore Guide and backup Downloads in the app. Follow the Restore Guide for your source type." },
      { q: "Should staging use real production data?", a: "For restore testing, yes. For general development, many teams prefer masked or synthetic data." },
    ],
    related: ["/learn/testing-your-restores", "/learn/recovering-from-accidental-deletion", "/learn/partial-restores-explained", "/learn/writing-a-restore-runbook", "/guides/mysql-restore-checklist"],
  },
  {
    slug: "partial-restores-explained",
    title: "Partial Restores Explained",
    seoTitle: "Partial Restores: Recovering Only the Data You Need",
    description: "A general look at partial restores, how teams recover a subset of data from a full backup, and the consistency problems to watch out for along the way.",
    h1: "Partial restores explained",
    intro: "Often you do not need to restore everything, only the records, files or collections that were lost. A partial restore recovers that subset while leaving the rest of production alone.",
    sections: [
      {
        heading: "What partial restore means",
        body: [
          "A partial restore brings back part of a backup: some tables, some documents, some files in a bucket or a single repository. It contrasts with a full restore, which replaces the whole dataset with the backup's state.",
          "Some tools support this directly. In many cases teams achieve it manually by restoring the full backup elsewhere and copying across only what they need.",
          "Partial restores are often the most realistic need. Incidents tend to affect a specific customer, table or folder rather than a whole system, and the rest of production is usually healthy and in active use.",
        ],
      },
      {
        heading: "The manual approach",
        body: [
          "Keep the isolated copy until production has been checked thoroughly. If you find that something else is missing, you can extract it without restoring the backup a second time.",
        ],
        bullets: [
          "Restore the full backup into an isolated environment.",
          "Identify the records or objects that are missing or damaged.",
          "Export just those items.",
          "Import them into production, resolving conflicts carefully.",
        ],
      },
      {
        heading: "Consistency pitfalls",
        body: [
          "Data rarely lives in isolation. Restoring orders without their line items, or users without their permissions, can leave production in an inconsistent state. Foreign keys, counters and caches all need attention.",
          "Records may also have been updated since the backup. Decide whether the restored version or the current version wins for each conflict.",
          "Document the decisions you make about conflicts. If a customer later asks why a record looks a certain way, the notes from the restore explain it.",
        ],
      },
      {
        heading: "Format matters",
        body: [
          "Logical backups, such as SQL dumps, are generally easier to extract from than physical ones, because you can filter statements for specific tables. Object storage and repositories are naturally item-based, which makes selecting a subset simpler.",
          "For document databases such as MongoDB, dumps are typically organised by collection, which makes extracting one collection relatively easy. Picking individual documents still requires filtering after restore.",
        ],
      },
      {
        heading: "Product support",
        body: [
          "Partial restore is not a verified Data Safeguard feature. Data Safeguard provides a Restore Guide and backup Downloads, which you can use with the manual approach above. If built-in partial restore matters to you, check with Data Safeguard sales.",
        ],
      },
    ],
    faqs: [
      { q: "Is a partial restore faster than a full one?", a: "Applying it to production is usually faster, but you often still need to restore the full backup somewhere first to extract from it." },
      { q: "Can I partially restore an S3 bucket?", a: "In general, object storage backups make it straightforward to retrieve specific objects, depending on the tool." },
      { q: "Does Data Safeguard support partial restores?", a: "That is not verified. Check with Data Safeguard sales." },
    ],
    related: ["/learn/restoring-a-single-table", "/learn/restoring-to-a-staging-environment", "/learn/logical-vs-physical-backups", "/glossary/restore", "/faq/restores-faq"],
  },
  {
    slug: "restoring-a-single-table",
    title: "Restoring a Single Table",
    seoTitle: "How to Restore a Single Database Table From a Backup",
    description: "General techniques for recovering one table from a MySQL or PostgreSQL backup, including extracting it from a dump and handling related data safely.",
    h1: "Restoring a single table from a backup",
    intro: "The most common restore request is not \"bring everything back\" but \"bring back this one table\". Here is how teams generally approach it with standard database tools.",
    sections: [
      {
        heading: "Restore everything elsewhere first",
        body: [
          "The most reliable route is to restore the whole backup into a scratch database, then copy the table you need. It costs time and space, but avoids parsing large dump files by hand and gives you a consistent snapshot of related tables too.",
          "This approach also helps when you are not sure the table alone is enough. Having the whole old database available lets you check related tables and pull those too if needed.",
        ],
      },
      {
        heading: "Extracting from a logical dump",
        body: [
          "With PostgreSQL custom-format archives, pg_restore can restore named tables using its table option. Plain SQL dumps from mysqldump or pg_dump are text, so a table's CREATE and INSERT statements can sometimes be extracted with text tools, though this is fiddly for large files.",
          "For MySQL, a common general approach is to restore the dump into a temporary schema and then copy the table across with INSERT ... SELECT. It avoids editing large text files and keeps data types intact.",
        ],
        bullets: [
          "Check the dump format before you start.",
          "Restore the table under a different name to compare.",
          "Watch for triggers, sequences and indexes tied to the table.",
        ],
      },
      {
        heading: "Merging back into production",
        body: [
          "Once you have the old table alongside the current one, decide how to combine them. You might replace the table entirely, insert only missing rows, or update specific columns. Use a transaction and test the SQL against staging first.",
          "If the application is still writing to the table, coordinate with the team. Pausing writes briefly, or running the merge during a quiet period, reduces the chance of conflicts.",
        ],
      },
      {
        heading: "Mind the relationships",
        body: [
          "Other tables may reference the one you restore. Rows deleted and re-inserted may get new IDs if you are not careful, breaking those references. Keep original primary keys and check foreign key constraints after the merge.",
          "Sequences and auto-increment counters deserve special attention. After inserting rows with original IDs, make sure the counter is set above the highest restored ID so new inserts do not collide.",
        ],
      },
      {
        heading: "Product support",
        body: [
          "Single-table restore is not a verified Data Safeguard feature. You can use its Restore Guide and backup Downloads with the techniques above. Check with Data Safeguard sales for anything more specific.",
        ],
      },
    ],
    faqs: [
      { q: "Can I restore one MongoDB collection?", a: "In general, mongorestore can target specific collections from a dump. The same caution about related data applies." },
      { q: "Is it safe to edit dump files by hand?", a: "It works for small files but is error-prone. Restoring to a scratch database is usually safer." },
      { q: "Does Data Safeguard restore individual tables?", a: "That is not a verified feature. Check with Data Safeguard sales." },
    ],
    related: ["/learn/partial-restores-explained", "/learn/backing-up-postgresql-explained", "/learn/backing-up-mysql-explained", "/guides/postgresql-restore-checklist", "/glossary/database-dump"],
  },
  {
    slug: "restoring-git-repositories",
    title: "Restoring Git Repositories",
    seoTitle: "Restoring Git Repositories From Backup: What to Expect",
    description: "How Git repository restores work in general, what a mirror backup includes, and which hosted-platform data like issues and settings may need separate handling.",
    h1: "Restoring Git repositories from backup",
    intro: "Git is distributed, so it is tempting to assume someone always has a copy. In practice, deleted repositories, force-pushes and lost branches still happen, and a proper backup makes restores predictable.",
    sections: [
      {
        heading: "What a repository backup contains",
        body: [
          "A mirror clone captures all branches, tags and refs, including the default branch. Restoring it means pushing the mirror to a new or existing remote, which recreates the refs exactly as they were at backup time.",
          "Hosted platforms also store data outside Git itself, such as issues, pull request discussions, wikis, settings and access rules. Whether those are captured depends on the backup method.",
          "Large file storage is another detail to check. If repositories use Git LFS, the large files live separately from normal Git objects, and a backup needs to capture them explicitly to be complete.",
        ],
      },
      {
        heading: "Common restore scenarios",
        body: [],
        bullets: [
          "A repository was deleted by mistake.",
          "A force-push removed commits from a shared branch.",
          "A branch with unmerged work was deleted.",
          "An account was compromised and history rewritten.",
        ],
      },
      {
        heading: "Restoring in general",
        body: [
          "Create an empty repository, then push the mirror to it with all refs. For a single lost branch, fetch from the backup into a local clone and push only that branch. Check commit hashes against what you expect.",
          "Re-apply settings such as branch protection, webhooks and deploy keys by hand, since a Git mirror does not include them.",
          "After restoring, ask developers to fetch and check their local branches. If someone force-pushed history away, local clones may contain commits that were never in the backup, and those may need to be pushed again.",
        ],
      },
      {
        heading: "Local clones are not a backup",
        body: [
          "Developer laptops usually hold only the branches they use, may be out of date, and leave when people leave. A scheduled, independent repository backup is more reliable.",
          "Clones also cannot help when the problem is a compromised account rewriting history across every branch, because developers will pull the rewritten history on their next fetch.",
          "They also miss branches that were never fetched, tags created by automation and refs used by the hosting platform. An independent mirror captures the full set in one place.",
        ],
      },
      {
        heading: "Data Safeguard and GitHub",
        body: [
          "Data Safeguard supports GitHub as a source, with scheduled backups, retention per project and a Repositories area in the app. Exactly which non-Git data such as issues is included is not detailed publicly; contact sales to confirm.",
        ],
      },
    ],
    faqs: [
      { q: "Does a mirror include pull requests?", a: "A Git mirror includes refs and commits. Pull request discussions are platform data and need separate handling." },
      { q: "How often should repositories be backed up?", a: "Daily is common for active repositories. Busy teams may choose more often." },
      { q: "Can I restore to a different account?", a: "In general, yes. A mirror can be pushed to any remote you control." },
    ],
    related: ["/learn/why-back-up-git-repositories", "/integrations/github", "/guides/github-repository-restore-checklist", "/glossary/git-mirror", "/glossary/repository-backup"],
  },
  {
    slug: "s3-bucket-versioning-vs-backups",
    title: "S3 Bucket Versioning vs Backups",
    seoTitle: "S3 Versioning vs Backups: Why You Need Both",
    description: "Amazon S3 versioning keeps old object versions, but it is not a full backup. Compare what versioning protects against with what an independent copy adds.",
    h1: "S3 bucket versioning versus backups",
    intro: "S3 versioning keeps previous versions of objects when they are overwritten or deleted. It is valuable, but it shares fate with the bucket and account, which is where independent backups come in.",
    sections: [
      {
        heading: "What versioning protects against",
        body: [
          "With versioning on, overwriting an object keeps the old version, and deleting one adds a delete marker rather than removing data. That makes accidental overwrites and deletions recoverable, as long as old versions have not been expired by lifecycle rules.",
          "Restoring a previous version is usually a matter of copying it back as the current version or removing the delete marker. For a handful of objects this is quick. For thousands, it needs scripting.",
        ],
      },
      {
        heading: "Where versioning falls short",
        body: [
          "Permissions matter here. If the same role that writes objects can also delete object versions, a compromised application credential can erase history as easily as it writes data.",
        ],
        bullets: [
          "Anyone with sufficient permissions can delete versions permanently.",
          "Deleting the bucket or losing the account takes versions with it.",
          "Lifecycle rules may expire old versions sooner than you expect.",
          "Versions stay in the same region and account as the original.",
        ],
      },
      {
        heading: "What an independent backup adds",
        body: [
          "A backup copies objects to separate storage, ideally under different credentials. If the source account is compromised or misconfigured, the backup is not affected by the same mistake. Combined with its own retention, it also gives you a clear history independent of lifecycle settings.",
          "Object lock and similar write-once features add another layer by preventing deletion for a set period. Whether to use them depends on your threat model and the provider's options.",
        ],
      },
      {
        heading: "Cost considerations",
        body: [
          "Versioning stores every version of frequently changing objects, which can grow quickly. Backups add another copy. Use lifecycle rules sensibly and size retention on both sides deliberately rather than by default.",
          "Review costs a month after enabling versioning. Buckets with frequent overwrites, such as those holding generated reports, can surprise you with how many versions accumulate.",
        ],
      },
      {
        heading: "Using both",
        body: [
          "Versioning is good for fast, fine-grained recovery of individual objects. Backups protect against account-level failures and malicious deletion. Data Safeguard supports Amazon S3 as a source, with scheduled backups, retention per project and encryption at rest.",
          "When planning, write down which failures each layer is meant to handle. That makes it clear whether a gap exists, and prevents teams assuming versioning covers more than it does.",
        ],
      },
    ],
    faqs: [
      { q: "Is S3 versioning enough on its own?", a: "For accidental overwrites, often yes. For account compromise or bucket deletion, no." },
      { q: "Does versioning cost extra?", a: "You pay for storage of every retained version, so costs grow with change rate." },
      { q: "Does Data Safeguard back up S3 versions?", a: "Whether all object versions are captured is not detailed publicly. Contact sales to confirm." },
    ],
    related: ["/integrations/amazon-s3", "/learn/object-storage-for-backups", "/learn/immutable-and-offsite-copies", "/guides/amazon-s3-backup-strategy", "/glossary/s3-bucket"],
  },
  {
    slug: "backup-encryption-key-practices",
    title: "Backup Encryption Key Practices",
    seoTitle: "Backup Encryption Keys: Practical Management Habits",
    description: "Encrypted backups are only as safe as their keys. General practices for storing, rotating and controlling access to keys without locking yourself out.",
    h1: "Good practice for backup encryption keys",
    intro: "Encryption turns a stolen backup into unreadable data, but it moves the risk to the key. Losing the key means losing the backups, and leaking it means losing the protection.",
    sections: [
      {
        heading: "Keep keys apart from data",
        body: [
          "A key stored next to the backups it protects offers little protection. Keep keys in a dedicated secret manager or key management service, with separate access controls from the storage itself.",
          "Equally, avoid putting keys in source code or configuration files committed to repositories. Leaked repository contents are one of the most common ways secrets escape.",
        ],
      },
      {
        heading: "Limit who can use keys",
        body: [
          "Few people need direct access to encryption keys. Most should interact through systems that use the key on their behalf, so that the key itself is never displayed or copied.",
          "Separation of duties helps too. The people who manage backup storage do not necessarily need to manage keys, and splitting those roles means a single compromised account cannot both reach and decrypt data.",
        ],
        bullets: [
          "Grant decrypt rights only to restore processes and named roles.",
          "Log every use of keys where your tooling allows.",
          "Remove access promptly when people change roles.",
        ],
      },
      {
        heading: "Plan for rotation",
        body: [
          "Rotating keys limits the damage if one leaks. Rotation must keep old keys available for older backups until those backups expire, or the old data becomes unreadable. Write down how rotation interacts with retention before you rotate.",
          "Rotation schedules vary. Some organisations rotate yearly, others more often, and almost everyone rotates immediately when a leak is suspected. Choose a rhythm you can actually maintain.",
        ],
      },
      {
        heading: "Avoid locking yourself out",
        body: [
          "The most painful key failure is losing it entirely. Make sure keys are backed up securely, recovery procedures are documented, and more than one trusted person can authorise a restore.",
          "Test key recovery as part of restore testing. Decrypting an old backup with a recovered key is the only real proof that your key backup works.",
        ],
      },
      {
        heading: "Managed platforms",
        body: [
          "With a managed backup platform, key handling is largely the provider's responsibility. Data Safeguard encrypts backups at rest with AES-256-GCM and treats credentials as write-only. Its specific key management arrangements are not detailed publicly; check with Data Safeguard sales if you need specifics such as customer-managed keys.",
          "Even with a managed platform, you remain responsible for secrets outside it, such as the database credentials you enter and any keys protecting downloaded copies.",
        ],
      },
    ],
    faqs: [
      { q: "Should each backup use a different key?", a: "Some systems use per-object data keys wrapped by a master key. It limits exposure but adds complexity." },
      { q: "What happens if I lose the key?", a: "The backups it protects are unreadable. Strong encryption has no back door." },
      { q: "Does Data Safeguard support customer-managed keys?", a: "That is not a verified feature. Check with Data Safeguard sales." },
    ],
    related: ["/learn/encryption-at-rest-explained", "/glossary/key-management", "/features/encrypted-vaults", "/learn/rotating-backup-credentials", "/security"],
  },
  {
    slug: "sharing-backup-access-with-contractors",
    title: "Sharing Backup Access With Contractors",
    seoTitle: "Giving Contractors Backup Access Without Extra Risk",
    description: "How to give contractors and agencies the backup access they need using scoped roles, time limits and audit trails, and how to remove it cleanly afterwards.",
    h1: "Sharing backup access with contractors",
    intro: "Contractors often need to check backups, set up schedules or run a restore. Giving them access is fine, as long as it is scoped, recorded and removed on time.",
    sections: [
      {
        heading: "Start from the task",
        body: [
          "Define what the contractor actually needs to do. Viewing backup history needs far less access than changing retention or downloading production data. Pick the narrowest role that covers the task.",
          "Write the scope into the engagement terms as well as the tool. If a contractor's role changes mid-project, update their access deliberately rather than granting more on request without review.",
        ],
      },
      {
        heading: "Use individual accounts",
        body: [
          "Never share a team login. Invite each contractor as their own member so that every action is attributed to them in the audit log, and so that removing access does not affect anyone else.",
          "Individual accounts also make it easier to answer questions later. If a schedule changed unexpectedly, the audit log shows whether it was the contractor, a team member or an automated process.",
        ],
        bullets: [
          "Invite by individual email.",
          "Assign a specific role rather than admin.",
          "Limit access to the relevant project where possible.",
        ],
      },
      {
        heading: "Treat downloads carefully",
        body: [
          "Downloading a backup puts a full copy of production data on someone else's machine. Decide in advance whether contractors may download, and if so, agree how the copy will be stored and deleted.",
          "If the contractor only needs to confirm backups exist and run correctly, viewing history and reports is usually enough. Reserve download rights for tasks that genuinely require a copy of the data.",
        ],
      },
      {
        heading: "Review the activity",
        body: [
          "Check the audit log periodically during the engagement. It shows what was changed and by whom, which is useful for both oversight and troubleshooting.",
          "Agree with the contractor that reviews will happen. Most professionals welcome clear oversight, and it removes any awkwardness when you ask about a particular change.",
        ],
      },
      {
        heading: "End the engagement cleanly",
        body: [
          "Set a reminder for the contract end date. Remove the member, rotate any credentials they could have seen outside the platform, and record the removal. Data Safeguard supports member invites, per-role permissions and a complete audit log, which covers the platform side of this process.",
          "If the contractor set up schedules or projects, make sure an internal person understands and owns them before the engagement ends. Otherwise knowledge leaves with the contractor even though their access has gone.",
        ],
      },
    ],
    faqs: [
      { q: "Can contractors see database credentials in Data Safeguard?", a: "Credentials are write-only and never exposed, so members cannot read them back after entry." },
      { q: "Do contractors count against member limits?", a: "Members count toward plan limits, for example 3 on Free and 15 on Pro. Confirm specifics with sales." },
      { q: "Should agencies get admin access?", a: "Only if their task requires it. A narrower role is safer by default." },
    ],
    related: ["/learn/offboarding-members-securely", "/learn/rbac-for-backup-platforms", "/features/roles-rbac-and-audit", "/learn/audit-logs-why-they-matter", "/glossary/member-invite"],
  },
  {
    slug: "offboarding-members-securely",
    title: "Offboarding Members Securely",
    seoTitle: "Offboarding Team Members From Your Backup Platform",
    description: "A practical offboarding checklist for backup systems: remove access, rotate exposed secrets, review recent activity and keep a record of what was done.",
    h1: "Offboarding members from backup systems",
    intro: "People with access to backups can read or destroy some of your most sensitive data. When someone leaves, removing that access promptly and completely is part of protecting the backups themselves.",
    sections: [
      {
        heading: "Remove platform access the same day",
        body: [
          "Remove the person from the backup platform as part of the standard leaver process, not weeks later. If you use single sign-on, disabling their identity account should cut off access, but confirm the platform membership is removed too.",
          "Include the backup platform explicitly in the leaver checklist. Backup tools are easy to forget because people log in rarely, which is exactly why stale accounts linger there.",
        ],
      },
      {
        heading: "Rotate what they could have seen",
        body: [
          "Think about secrets the person handled outside the platform: database passwords in a password manager, cloud keys in scripts, tokens in CI. Rotate any that were shared or could have been copied.",
          "Prioritise by impact. Credentials with access to production data or the ability to delete backups come first. Lower-risk tokens can follow on a normal schedule.",
        ],
        bullets: [
          "Database users used by backup jobs.",
          "Cloud storage access keys.",
          "Repository access tokens.",
          "Encryption keys they had direct access to.",
        ],
      },
      {
        heading: "Review recent activity",
        body: [
          "Look at the audit log for the person's recent actions. Changes to retention, deleted backups or unusual downloads are worth a second look, whatever the circumstances of departure.",
          "For contractors and agencies, perform the same review at the end of every engagement. A short, routine check is easier than a special investigation.",
        ],
      },
      {
        heading: "Reassign ownership",
        body: [
          "If the person owned projects, schedules or alert subscriptions, reassign them. Otherwise failure alerts may go to an inbox nobody reads.",
          "Check scheduled reports too. Reports sent to a former employee's address may leak information outside the organisation if the mailbox is forwarded or reassigned.",
        ],
      },
      {
        heading: "Record it",
        body: [
          "Write down what was removed and rotated, and when. This is useful for audits and for confirming nothing was missed. Data Safeguard records member changes in its audit log, and write-only credentials mean members never had the stored secrets displayed to them.",
          "A consistent offboarding record also helps with the next leaver. Over time the checklist improves as you notice items that were missed.",
        ],
      },
    ],
    faqs: [
      { q: "Does disabling SSO remove access everywhere?", a: "Only for systems that rely on it. Always confirm membership removal in each tool." },
      { q: "Do I need to rotate credentials stored in Data Safeguard?", a: "Stored credentials are write-only, so members could not read them in the app. Rotate them if they were shared elsewhere." },
      { q: "Should alerts be sent to individuals or shared inboxes?", a: "Shared inboxes or groups survive staff changes better than individual addresses." },
    ],
    related: ["/learn/sharing-backup-access-with-contractors", "/learn/rotating-backup-credentials", "/learn/why-credentials-should-be-write-only", "/features/roles-rbac-and-audit", "/learn/sso-for-internal-tools"],
  },
  {
    slug: "documenting-your-backup-policy",
    title: "Documenting Your Backup Policy",
    seoTitle: "How to Document a Backup Policy Your Team Will Use",
    description: "What a useful backup policy document covers, from scope and schedules to retention, ownership and restore testing, and how to keep it current over time.",
    h1: "Documenting your backup policy",
    intro: "A backup policy written down is easier to follow, review and improve than one that lives in someone's head. It does not need to be long, but it does need to be specific.",
    sections: [
      {
        heading: "Scope: what is covered",
        body: [
          "List every system that holds data you would miss: databases, repositories, object storage, file shares. For each, note whether it is backed up, by what method, and who owns it. Gaps are easier to see in a list.",
          "Include systems you have decided not to back up, with the reason. Recording a deliberate decision, such as a cache that can be rebuilt, prevents someone later assuming it was an oversight or that it is protected.",
        ],
      },
      {
        heading: "Schedules and retention",
        body: [
          "For each system, record the backup frequency and how long copies are kept. Tie these to recovery objectives, so the reasoning is visible.",
          "Explain the reasoning briefly. A note such as \"hourly because orders cannot be recreated\" helps future readers decide whether a change is safe without hunting down the original author.",
        ],
        bullets: [
          "Backup schedule, for example a cron expression.",
          "Retention period or rotation scheme.",
          "Target recovery point and recovery time.",
          "Where copies are stored.",
        ],
      },
      {
        heading: "Ownership and access",
        body: [
          "Name who is responsible for backups of each system, who receives alerts, and who may restore. Describe the roles that grant access, and how access is reviewed.",
          "Keep names current. A policy that lists people who have left is a sign the document is not being maintained, and reviewers will notice.",
        ],
      },
      {
        heading: "Testing and review",
        body: [
          "State how often restores are tested and how results are recorded. Set a review date for the policy itself, at least yearly or after significant infrastructure changes.",
          "Link test records from the policy so readers can see the evidence rather than just the intention.",
          "Describe what counts as a passed test. For example, a restore completes within the target time and key record counts match production within an expected margin.",
        ],
      },
      {
        heading: "Keep it close to reality",
        body: [
          "A policy that disagrees with actual configuration is worse than none. Compare the document with your backup platform's project settings during each review. In Data Safeguard, schedules and retention are configured per project, which maps naturally onto a per-system policy table.",
        ],
      },
    ],
    faqs: [
      { q: "How long should a backup policy be?", a: "Long enough to be specific. For many teams, a few pages with a table per system is enough." },
      { q: "Who should approve the policy?", a: "Usually an engineering lead plus whoever owns business risk. Larger organisations may involve security or compliance." },
      { q: "Should the policy include restore steps?", a: "Keep detailed steps in a separate restore runbook and link to it from the policy." },
    ],
    related: ["/learn/preparing-your-backup-policy-for-audits", "/learn/writing-a-restore-runbook", "/learn/choosing-retention-periods", "/learn/rpo-vs-rto", "/use-cases/backups-and-audit-preparation"],
  },
  {
    slug: "preparing-your-backup-policy-for-audits",
    title: "Preparing Your Backup Policy for Audits",
    seoTitle: "Backup Policies and Audits: What Reviewers Ask For",
    description: "Auditors and security reviewers usually want evidence, not promises. Learn what backup evidence to keep and how to present it without overclaiming.",
    h1: "Getting your backup policy ready for audits",
    intro: "Security questionnaires and audits almost always ask about backups. Reviewers generally want to see a written policy and evidence that you follow it.",
    sections: [
      {
        heading: "What reviewers typically ask",
        body: [
          "Questions tend to cover whether backups exist, how often they run, how long they are kept, whether they are encrypted, who can access them, and whether restores are tested. Exact requirements vary by framework and reviewer, so consult your compliance team for specifics.",
          "Questionnaires often repeat across customers. Maintaining a standard set of answers, reviewed periodically, saves time and keeps responses consistent.",
        ],
      },
      {
        heading: "Evidence beats description",
        body: [
          "A statement that backups run daily is weaker than a history showing they did.",
          "Make sure evidence covers the whole period under review. A single good month is less convincing than a continuous record with failures and their resolutions visible.",
        ],
        bullets: [
          "Backup history with dates and statuses.",
          "Configuration showing schedules and retention.",
          "Records of restore tests and their results.",
          "Access lists and change logs for backup settings.",
          "Alert records and how failures were handled.",
        ],
      },
      {
        heading: "Answer accurately",
        body: [
          "Describe what you actually do, not what you plan to do. If restore tests happen quarterly, say quarterly. If a system is not backed up, say so and describe the plan. Overstated answers create problems when evidence is requested.",
          "Where you have gaps, describe compensating measures and timelines. Reviewers generally respond better to an honest plan than to an answer that later proves inaccurate.",
        ],
      },
      {
        heading: "Collecting evidence continuously",
        body: [
          "Gathering evidence the week before an audit is stressful. Scheduled reports and regular exports throughout the year make it routine. Data Safeguard offers reports and scheduled reports, a weekly digest, backup history and a complete audit log, all of which can serve as evidence.",
          "Store evidence in a predictable place, organised by period. When a reviewer asks for proof of backups in a given month, you should be able to find it in minutes.",
        ],
      },
      {
        heading: "Vendor questions",
        body: [
          "If you use a backup vendor, reviewers may ask about the vendor's own controls. Ask your vendor directly for documentation. Data Safeguard does not publish compliance certifications, so contact sales for what is available.",
          "Keep your own records rather than relying entirely on vendor dashboards. Exported reports and screenshots taken at the time remain available even if you later change tools.",
        ],
      },
    ],
    faqs: [
      { q: "Is Data Safeguard certified for any compliance framework?", a: "No certifications are published. Contact sales and consult your compliance team." },
      { q: "How far back should evidence go?", a: "That depends on the audit period. Ask the reviewer and keep reports at least that long." },
      { q: "Do audit logs count as evidence?", a: "Commonly, yes. They show who changed backup settings and when." },
    ],
    related: ["/learn/documenting-your-backup-policy", "/learn/audit-logs-why-they-matter", "/learn/weekly-backup-reports", "/use-cases/backups-and-audit-preparation", "/features/alerts-and-reports"],
  },
  {
    slug: "choosing-a-backup-plan-size",
    title: "Choosing a Backup Plan Size",
    seoTitle: "Choosing the Right Backup Plan Size for Your Team",
    description: "How to choose a backup plan by counting databases, estimating storage and members, and leaving room for growth, with Data Safeguard plan limits as reference.",
    h1: "Choosing the right backup plan size",
    intro: "Backup plans are usually priced on a few limits: how many sources, how much storage and how many people. Picking the right tier starts with counting what you have.",
    sections: [
      {
        heading: "Count your sources",
        body: [
          "List every database you need to protect, including staging databases you would hate to rebuild. Plans often cap the number of databases, so this is usually the first limit you hit.",
          "Do not forget databases that are easy to overlook: analytics stores, internal tools, and services run by other teams. A quick survey across the organisation often finds more than expected.",
          "Separate must-protect sources from nice-to-have ones. If a plan limit forces a choice, it should be a deliberate decision about risk rather than an accident of which databases were added first.",
        ],
      },
      {
        heading: "Estimate storage",
        body: [
          "Storage depends on backup size multiplied by the number of copies retention keeps. A 2 GB database backed up daily with 14 days of retention needs roughly 28 GB, before any growth.",
          "Add a growth allowance and room for any extra backups you take before deployments. Storage limits are reached gradually, then suddenly, when a large database is added.",
        ],
      },
      {
        heading: "Count people",
        body: [
          "Include everyone who needs to view backups, receive alerts or perform restores, including contractors. Member limits matter more for agencies and larger teams.",
          "Think about who needs to act rather than who wants to watch. Some people may be better served by the weekly digest or scheduled reports than by a membership.",
        ],
      },
      {
        heading: "Data Safeguard plan limits",
        body: ["Data Safeguard publishes these plans:"],
        bullets: [
          "Free, $0: 3 databases, 10 GB storage, 3 members.",
          "Pro, $49/month: 15 databases, 250 GB, 15 members.",
          "Business, $199/month: 30 databases, 500 GB, 50 members.",
          "Enterprise, custom: unlimited, with SSO/SAML, SLA and onboarding.",
        ],
      },
      {
        heading: "Leave headroom",
        body: [
          "Pick a plan with room for the next six to twelve months of growth. Storage-quota warnings help you notice when you approach a limit, but upgrading in a calm moment beats reacting to a full quota. Plan & Usage in the app shows current consumption.",
          "Review usage at least quarterly. A short check of databases, storage and members against limits takes minutes and avoids surprises.",
        ],
      },
    ],
    faqs: [
      { q: "What counts as a database?", a: "Contact sales to confirm how databases are counted for plan limits, especially for multiple databases on one server." },
      { q: "Can I change plans later?", a: "Plans are tiered, and moving between them as you grow is the normal path. Confirm billing details with sales." },
      { q: "What happens when I hit the storage limit?", a: "Data Safeguard sends storage-quota warnings as you approach it. Contact sales for what happens beyond it." },
    ],
    related: ["/pricing", "/learn/estimating-backup-storage", "/learn/free-vs-paid-backup-tiers", "/pricing/pro-plan", "/learn/storage-quotas-and-cost-control"],
  },
  {
    slug: "estimating-backup-storage",
    title: "Estimating Backup Storage",
    seoTitle: "How to Estimate Backup Storage Needs Accurately",
    description: "A simple method to estimate backup storage from source size, frequency, retention and growth, plus the factors that make real usage differ from estimates.",
    h1: "Estimating backup storage needs",
    intro: "Storage is often the biggest ongoing cost of backups. A rough estimate made up front prevents surprise quota warnings and helps you pick a sensible plan.",
    sections: [
      {
        heading: "The basic formula",
        body: [
          "For full backups, storage is approximately the size of one backup multiplied by the number of copies retained. Add up this figure for each source.",
          "Example: a 5 GB database backed up daily and kept for 30 days needs about 150 GB. The same database kept for 7 days needs about 35 GB.",
          "Incremental schemes change the formula. A full backup plus daily increments uses the full size once per cycle plus the size of each day's changes. This is usually much smaller, but restores depend on every increment in the chain.",
        ],
      },
      {
        heading: "Measure backup size, not database size",
        body: [
          "A logical dump can be smaller or larger than the database's on-disk size. Indexes are rebuilt rather than stored, but text formats can be verbose. Take a real backup and measure it.",
          "Measure several sources rather than assuming they behave alike. A repository, a document database and a relational database of similar nominal size can produce very different backup sizes.",
        ],
      },
      {
        heading: "Factor in growth",
        body: [
          "Databases grow. Look at size over the last few months and project forward. If a database doubles each year, today's estimate will be half of what you need next year.",
          "Also account for new systems. Planned launches, new services and acquisitions all add sources, and they are easier to budget for if they are on the list from the start.",
        ],
      },
      {
        heading: "What changes the numbers",
        body: [],
        bullets: [
          "Incremental or differential backups store less per copy.",
          "Compression and deduplication, where used, reduce size.",
          "Extra pre-deployment backups add copies.",
          "Repositories with large binary files can be bigger than expected.",
        ],
      },
      {
        heading: "Check against reality",
        body: [
          "After a month, compare your estimate with actual usage. Data Safeguard shows consumption in Plan & Usage and sends storage-quota warnings, which makes it easy to spot drift. Do not assume compression or deduplication when estimating for it; those are not verified features, so check with Data Safeguard sales.",
          "Keep the estimate in the same document as your backup policy, so that changes to retention or frequency prompt an update to the storage forecast as well.",
        ],
      },
    ],
    faqs: [
      { q: "Should I estimate per source or overall?", a: "Per source, then add up. Different sources have very different sizes and retention." },
      { q: "How much headroom should I leave?", a: "Many teams plan for at least 30 to 50 percent above current needs to absorb growth." },
      { q: "Does retention affect storage more than frequency?", a: "Both multiply together. Doubling either roughly doubles storage for full backups." },
    ],
    related: ["/learn/choosing-a-backup-plan-size", "/learn/storage-quotas-and-cost-control", "/learn/compression-and-backup-size", "/glossary/storage-quota", "/pricing"],
  },
  {
    slug: "free-vs-paid-backup-tiers",
    title: "Free vs Paid Backup Tiers",
    seoTitle: "Free vs Paid Backup Tiers: When Free Is Enough",
    description: "When a free backup tier is genuinely enough, when it stops being enough, and how to judge the move to a paid plan by limits rather than features alone.",
    h1: "Free versus paid backup tiers",
    intro: "A free tier is a good way to start protecting data. Knowing when it stops being enough helps you upgrade at the right moment rather than after a problem.",
    sections: [
      {
        heading: "When free works well",
        body: [
          "Free tiers suit side projects, early prototypes and small teams with a handful of databases. They let you set up schedules, retention and alerts without a purchase decision, so backups start on day one rather than after the first incident.",
          "A free tier is also a low-risk way to evaluate a tool. You can test schedules, alerts and restores on real but less critical data before committing anything important.",
          "Treat a free setup with the same discipline as a paid one: test a restore, check alerts reach someone, and write down what is covered. The plan tier does not change the basics.",
        ],
      },
      {
        heading: "Signals you have outgrown it",
        body: [],
        bullets: [
          "You need more databases than the tier allows.",
          "Storage warnings arrive regularly.",
          "More people need access than the member limit covers.",
          "You want longer retention than storage allows.",
          "Customers or reviewers ask about your backup arrangements.",
        ],
      },
      {
        heading: "Do not trade safety for limits",
        body: [
          "A common mistake is shortening retention or dropping databases to stay within a free tier. That saves a small amount of money at the cost of real risk. If protecting everything needs a paid plan, the plan is usually cheaper than a single data loss incident.",
          "Think about the cost of a single incident in staff time alone. Rebuilding a lost database from memory, emails and logs can easily take more hours than a year of a paid plan represents.",
        ],
      },
      {
        heading: "Data Safeguard tiers",
        body: [
          "Data Safeguard's Free plan covers 3 databases, 10 GB of storage and 3 members at $0, with no credit card required. Pro at $49 per month raises this to 15 databases, 250 GB and 15 members. Business at $199 per month covers 30 databases, 500 GB and 50 members.",
        ],
      },
      {
        heading: "Making the decision",
        body: [
          "Compare your current and projected usage against each tier's limits, and pick the smallest plan that covers everything you need to protect with sensible retention.",
          "Revisit the decision every few months. Growth that was months away at signup can arrive faster than expected, and storage-quota warnings are a prompt to check.",
        ],
      },
    ],
    faqs: [
      { q: "Is the Free plan time-limited?", a: "It is listed as a free plan with no credit card required. Contact sales for any terms." },
      { q: "Do paid plans add features or just limits?", a: "Published differences are in databases, storage and members, with Enterprise adding SSO/SAML, SLA and onboarding." },
      { q: "Can I start free and upgrade?", a: "Yes, that is the usual path. Confirm migration details with sales." },
    ],
    related: ["/pricing/free-plan", "/pricing/pro-plan", "/learn/choosing-a-backup-plan-size", "/learn/backups-for-startups", "/use-cases/backups-for-side-projects"],
  },
  {
    slug: "when-to-move-to-an-enterprise-plan",
    title: "When to Move to an Enterprise Plan",
    seoTitle: "When Does an Enterprise Backup Plan Make Sense?",
    description: "The signs that a team needs an enterprise backup plan: scale beyond tier limits, SAML single sign-on, contractual SLAs and help with onboarding.",
    h1: "When to move to an enterprise backup plan",
    intro: "Enterprise plans are more than bigger versions of paid tiers. They usually exist for organisations whose needs include identity integration, contractual commitments and guided rollout.",
    sections: [
      {
        heading: "Scale beyond fixed tiers",
        body: [
          "If you protect more databases, store more data or have more members than the largest standard tier allows, a custom plan is the natural next step. Data Safeguard's Business plan covers 30 databases, 500 GB and 50 members; Enterprise is listed as unlimited.",
          "Scale is not only about counts. Organisations with many teams may want projects and roles designed carefully so that each team sees only its own data, which is easier with planning help.",
        ],
      },
      {
        heading: "Identity requirements",
        body: [
          "Larger organisations often require every internal tool to use their identity provider through SAML-based single sign-on, so that access is granted and revoked centrally. Data Safeguard lists SSO/SAML on the Enterprise plan. Google OAuth sign-in is available in the app.",
          "Central identity also simplifies offboarding. Disabling a person in the identity provider removes access to every connected tool at once, rather than relying on separate removals.",
        ],
      },
      {
        heading: "Contractual commitments",
        body: [
          "Procurement and legal teams may require a service level agreement. Enterprise plans are where SLAs are typically negotiated. Data Safeguard lists SLA on Enterprise; the terms are agreed with sales.",
          "Bring procurement into the conversation early. Their requirements, such as security questionnaires and contract terms, often take longer than the technical evaluation.",
        ],
      },
      {
        heading: "Help getting started",
        body: [
          "Rolling backups out across many teams and systems is a project. Onboarding support helps with planning schedules, retention and roles consistently.",
          "Onboarding is most valuable when the organisation has already decided who owns backups. If ownership is unclear, settle that internally first so the rollout has a clear sponsor.",
        ],
        bullets: [
          "Mapping systems to projects.",
          "Agreeing retention policies per data class.",
          "Designing roles for many teams.",
          "Setting up alert routing.",
        ],
      },
      {
        heading: "Preparing the conversation",
        body: [
          "Before talking to sales, gather counts of databases and members, current storage, identity provider details and any SLA requirements from procurement. It makes quoting faster and more accurate.",
          "Also think about timing. If an audit, a large customer contract or a reorganisation is coming, starting the enterprise conversation early gives time for onboarding before the deadline.",
        ],
      },
    ],
    faqs: [
      { q: "Is SAML available below Enterprise?", a: "SSO/SAML is listed on Enterprise. Google OAuth SSO appears in the app; confirm plan details with sales." },
      { q: "What does the Enterprise SLA cover?", a: "Terms are custom. Contact sales for specifics." },
      { q: "Is Enterprise pricing published?", a: "No. It is custom, quoted by sales." },
    ],
    related: ["/pricing/enterprise-plan", "/learn/sla-questions-to-ask-a-backup-vendor", "/learn/sso-for-internal-tools", "/pricing/business-plan", "/contact"],
  },
  {
    slug: "sla-questions-to-ask-a-backup-vendor",
    title: "SLA Questions to Ask a Backup Vendor",
    seoTitle: "SLA Questions to Ask Any Backup Vendor Before Signing",
    description: "A list of practical questions to ask about a backup vendor's service level agreement: what is measured, what is excluded and what happens when it is missed.",
    h1: "SLA questions to ask a backup vendor",
    intro: "A service level agreement is only useful if you understand what it measures. These questions help you read past the headline number.",
    sections: [
      {
        heading: "What exactly is measured",
        body: [
          "An SLA might cover dashboard availability, successful job execution, support response times or restore assistance. These are very different. Availability of a web app says little about whether your backups ran.",
          "Ask for an example of how a past incident would have been treated under the SLA. Concrete examples reveal how definitions work in practice.",
        ],
        bullets: [
          "Which service components are covered?",
          "How is availability or success calculated?",
          "Over what period is it measured?",
        ],
      },
      {
        heading: "What is excluded",
        body: [
          "Exclusions often include scheduled maintenance, problems caused by the customer's own systems and third-party outages. Failures because a source database was unreachable are usually your responsibility, not the vendor's.",
          "Ask how maintenance is announced and how much notice you get. Scheduled maintenance that overlaps your backup window can matter more than unplanned downtime.",
        ],
      },
      {
        heading: "Support and escalation",
        body: [
          "During a restore, support speed matters more than uptime percentages. Ask about response times by severity, the hours support is available and how to escalate.",
          "Ask whether support can help with restores or only with the platform itself. During an incident, guidance on restoring a specific database can save significant time.",
        ],
      },
      {
        heading: "Remedies",
        body: [
          "Most SLAs offer service credits, which rarely match the business cost of an outage. Understand them, but do not treat them as insurance. Your own backup practices remain your main protection.",
          "Ask how credits are claimed. Some agreements require the customer to request them within a short window and provide evidence, which is easy to miss during an incident.",
        ],
      },
      {
        heading: "Data and exit questions",
        body: [
          "Ask how you get your backups out if you leave, how long data is kept after cancellation, and where data is stored. Data Safeguard lists SLA on its Enterprise plan; terms are agreed directly with sales, so bring these questions to that conversation.",
          "Also ask about data handling when the contract ends: whether backups can be exported in usable form, and how deletion is confirmed.",
        ],
      },
    ],
    faqs: [
      { q: "Is a higher uptime percentage always better?", a: "Only if it measures something you care about. Check what is covered first." },
      { q: "Do SLAs guarantee my backups succeed?", a: "Rarely in full, because many failures stem from source systems outside the vendor's control." },
      { q: "Which Data Safeguard plan includes an SLA?", a: "SLA is listed on Enterprise. Contact sales for terms." },
    ],
    related: ["/learn/when-to-move-to-an-enterprise-plan", "/learn/checklist-for-evaluating-backup-tools", "/glossary/service-level-agreement-sla", "/pricing/enterprise-plan", "/compare"],
  },
  {
    slug: "checklist-for-evaluating-backup-tools",
    title: "Checklist for Evaluating Backup Tools",
    seoTitle: "Evaluating Backup Tools: A Practical Buyer Checklist",
    description: "A structured checklist for comparing backup tools on coverage, security, restore experience, alerting, access control and cost, with questions for trials.",
    h1: "A checklist for evaluating backup tools",
    intro: "Backup tools look similar in feature lists. A structured checklist, tested during a trial, separates what matters to you from what merely sounds good.",
    sections: [
      {
        heading: "Coverage",
        body: [],
        bullets: [
          "Does it support every source you need to protect?",
          "Can you set schedules and retention per system?",
          "Where are backups stored, and can you choose?",
        ],
      },
      {
        heading: "Security",
        body: [
          "Look at how backups are encrypted, how credentials are stored, and how customers are separated from each other. Ask whether stored credentials can be read back by users of the tool, and how access is controlled and logged.",
          "Ask how the vendor isolates tenants. Shared databases with row-level separation, separate schemas and dedicated databases per organisation are all used in the industry, with different risk profiles.",
        ],
      },
      {
        heading: "Restore experience",
        body: [
          "Restores are why backups exist. During a trial, actually restore something. Note how you find the right backup, how you get it out and how long the process takes. Ask which restore types are supported rather than assuming.",
          "Include someone less familiar with the tool in the trial restore. If they can follow the documentation, your on-call team will be able to as well.",
          "Check what the documentation says about restores for each source type. Clear, source-specific restore guidance is a good sign that restores were considered in the product's design.",
        ],
      },
      {
        heading: "Operations",
        body: [
          "Check how failures are reported, whether you get regular summaries, and how usage is tracked against limits. Consider how the tool handles teams: invites, roles and audit logs.",
          "Consider how the tool fits your existing processes: who receives alerts, how reports reach managers, and how evidence is gathered for reviews.",
        ],
      },
      {
        heading: "Cost and fit",
        body: [
          "Estimate cost at your current scale and at two or three times that. Compare against the time cost of running your own scripts. As a reference point, Data Safeguard covers MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, with AES-256-GCM encryption at rest, write-only credentials, per-organization isolated databases, RBAC, audit logs and email alerts. For anything outside that list, check with Data Safeguard sales.",
          "Write down your scoring before the trial starts. Deciding the criteria afterwards tends to favour whichever tool was tried last or demonstrated best.",
        ],
      },
    ],
    faqs: [
      { q: "How long should a trial last?", a: "Long enough to run scheduled backups for a couple of weeks and complete at least one restore." },
      { q: "Should I weight features equally?", a: "No. Weight restore experience and coverage of your sources highest." },
      { q: "Can I trial Data Safeguard free?", a: "Yes. The Free plan is $0 with no credit card required." },
    ],
    related: ["/learn/sla-questions-to-ask-a-backup-vendor", "/learn/self-hosted-scripts-vs-managed-backups", "/compare", "/features", "/get-started"],
  },
  {
    slug: "self-hosted-scripts-vs-managed-backups",
    title: "Self-Hosted Scripts vs Managed Backups",
    seoTitle: "Backup Scripts vs Managed Backup Platforms Compared",
    description: "An honest comparison of homegrown backup scripts and managed backup platforms across control, maintenance, visibility, security and cost for small teams.",
    h1: "Self-hosted backup scripts versus managed backups",
    intro: "Many teams start with a shell script and a cron job. That can work well, but the hidden costs grow as systems and teams grow.",
    sections: [
      {
        heading: "What scripts do well",
        body: [
          "Scripts are flexible, cheap and transparent. You choose the exact dump flags, storage location and naming. For one or two databases run by someone who understands them, a script can be entirely adequate.",
          "Scripts also have no vendor dependency. If you have strong reasons to keep everything inside your own infrastructure, they give you full control over where data goes.",
        ],
      },
      {
        heading: "Where scripts struggle",
        body: [
          "Scripts also tend to drift. A script written for one database version may break quietly after an upgrade, and without monitoring the first sign is a failed restore.",
        ],
        bullets: [
          "Silent failures when nobody checks the output.",
          "Retention and pruning logic that is easy to get wrong.",
          "Credentials stored in plain text on servers.",
          "Knowledge held by one person.",
          "No shared view of history across many systems.",
        ],
      },
      {
        heading: "What a managed platform adds",
        body: [
          "A managed platform centralises schedules, history, alerts and access. You trade some flexibility for consistency and visibility. Data Safeguard, for example, provides cron schedules and retention per project, automatic verification, email alerts on failures, a weekly digest, encrypted storage and an audit log.",
          "A platform also changes who can help. With a shared tool, anyone on the team with access can check status and history, instead of relying on the one person who wrote the script.",
        ],
      },
      {
        heading: "Cost comparison",
        body: [
          "Scripts look free, but engineering time is not. Count time spent writing, monitoring, fixing and explaining them. Compare that with subscription costs at your scale.",
          "Include the cost of failures that went unnoticed. A script that silently failed for a month is a common story, and the cost only appears when someone needs a restore.",
        ],
      },
      {
        heading: "A middle path",
        body: [
          "Some teams keep scripts for niche systems and move mainstream databases to a managed platform. That keeps flexibility where it matters and visibility everywhere else.",
          "Whatever mix you choose, keep one place that lists every system and how it is protected. Mixed approaches fail when nobody can say which method covers which database.",
        ],
      },
    ],
    faqs: [
      { q: "Are scripts less secure?", a: "Not inherently, but they often store credentials in readable files. A platform with write-only credentials reduces that exposure." },
      { q: "When should I switch away from scripts?", a: "When you have more systems than one person can watch, or when a failure went unnoticed." },
      { q: "Can I keep using my own dump formats?", a: "Internal formats used by Data Safeguard are not published. Contact sales if format matters." },
    ],
    related: ["/learn/migrating-from-cron-backup-scripts", "/learn/cron-for-backups", "/learn/checklist-for-evaluating-backup-tools", "/how-it-works", "/use-cases/backups-for-devops-teams"],
  },
  {
    slug: "migrating-from-cron-backup-scripts",
    title: "Migrating From Cron Backup Scripts",
    seoTitle: "Migrating From Cron Backup Scripts to a Managed Platform",
    description: "A step-by-step approach to moving from homegrown cron backup scripts to a managed platform without gaps in coverage, including a parallel-run period.",
    h1: "Migrating from cron backup scripts",
    intro: "Replacing backup scripts is low risk if you do it in stages. The key rule is simple: never turn off the old backups until the new ones are proven.",
    sections: [
      {
        heading: "Inventory what the scripts do",
        body: [
          "Read every backup script and crontab entry. Note sources, schedules, retention logic, storage destinations and any side effects such as uploads or notifications. Scripts often do more than anyone remembers.",
          "Check where script output goes. Some scripts email logs, write to monitoring systems or upload files to several places. Each of these behaviours needs a replacement or a deliberate decision to drop it.",
        ],
      },
      {
        heading: "Recreate schedules and retention",
        body: [
          "Translate each cron expression and retention rule into the new platform. In Data Safeguard you set cron and retention per project, so existing expressions usually carry over directly.",
          "Treat the migration as a chance to revisit choices. Schedules picked years ago may not match current traffic patterns, and retention may be shorter or longer than the business now needs.",
        ],
        bullets: [
          "Group related sources into projects.",
          "Use dedicated, least-privilege database users.",
          "Offset schedules to avoid collisions with the old jobs.",
        ],
      },
      {
        heading: "Run both in parallel",
        body: [
          "Keep the old scripts running for a few weeks while the new platform builds up history. Compare sizes and timings. Do at least one test restore from the new backups.",
          "Watch the source databases during this period. Two backup processes can add noticeable load, especially on smaller servers.",
        ],
      },
      {
        heading: "Switch off carefully",
        body: [
          "Disable the old cron entries, but keep existing script backups until their retention would have expired naturally. Remove stored credentials from servers once scripts are gone.",
          "Remove or archive the scripts themselves rather than leaving them disabled on servers. Disabled scripts tend to get re-enabled by accident during maintenance.",
        ],
      },
      {
        heading: "Update documentation",
        body: [
          "Update the backup policy, restore runbook and alert routing. Make sure the people who used to watch script output now receive the platform's failure alerts and weekly digest.",
          "Announce the change to everyone who might go looking for backups in the old location. During an incident, nobody should waste time searching an old server.",
        ],
      },
    ],
    faqs: [
      { q: "How long should the parallel run last?", a: "Long enough to complete a test restore and see a full retention cycle start, often two to four weeks." },
      { q: "Will running both overload the database?", a: "It can. Offset schedules so the jobs do not overlap." },
      { q: "Can Data Safeguard import my old backups?", a: "Importing existing backups is not a verified feature. Check with Data Safeguard sales." },
    ],
    related: ["/learn/self-hosted-scripts-vs-managed-backups", "/learn/cron-for-backups", "/cron/cron-syntax-reference-for-backups", "/learn/avoiding-backup-window-collisions", "/features/scheduled-hands-free-backups"],
  },
  {
    slug: "backups-for-mongodb-replica-sets",
    title: "Backups for MongoDB Replica Sets",
    seoTitle: "Backing Up MongoDB Replica Sets: Key Considerations",
    description: "How MongoDB replica sets affect backups in general: choosing which member to read from, consistency with the oplog, and why replicas are not a backup.",
    h1: "Backing up MongoDB replica sets",
    intro: "A MongoDB replica set keeps several copies of your data in sync. That improves availability, but it does not replace backups, and it changes how backups are best taken.",
    sections: [
      {
        heading: "Replicas are not backups",
        body: [
          "Every write, including a mistaken deleteMany or a dropped collection, replicates to all members. A replica set protects against a server failing, not against bad writes. You still need copies taken at points in time and kept separately.",
          "Sharded clusters add complexity. Each shard is its own replica set, and a consistent backup across shards needs coordination. If you run sharding, research the approaches carefully for your version.",
        ],
      },
      {
        heading: "Which member to back up from",
        body: [
          "Reading a full backup from the primary adds load to the node handling writes. A common general practice is to read from a secondary instead, accepting a small replication lag. Hidden or delayed members are sometimes dedicated to this purpose.",
          "Read preference settings in the connection string control which member a backup tool reads from. Check them, because defaults vary by tool and driver.",
        ],
      },
      {
        heading: "Consistency and the oplog",
        body: [
          "The oplog is a capped collection recording every change applied to the replica set. In general, mongodump's oplog option captures changes during the dump so the restored data is consistent to a single moment. Oplog-based approaches are also what continuous point-in-time recovery tools build on.",
          "Point-in-time recovery and oplog capture are not verified Data Safeguard features. Check with Data Safeguard sales if you need them.",
        ],
      },
      {
        heading: "Practical checklist",
        body: [
          "Also confirm that the backup user can reach the member you intend to read from, since network rules sometimes allow access to the primary only.",
        ],
        bullets: [
          "Use a dedicated backup user with read-only roles.",
          "Schedule during lower traffic.",
          "Check that the oplog window is longer than the backup duration.",
          "Test restores into a standalone or test replica set.",
        ],
      },
      {
        heading: "With Data Safeguard",
        body: [
          "Data Safeguard supports MongoDB as a source with scheduled backups, retention per project, AES-256-GCM encryption at rest and failure alerts. Credentials, including connection strings, are write-only once entered.",
          "Group the replica set's backups into a project with retention that matches how quickly your team usually detects problems, and route failure alerts to the people who own the cluster.",
        ],
      },
    ],
    faqs: [
      { q: "Is a delayed secondary a backup?", a: "It gives a short buffer against mistakes, but it is still part of the live cluster. Treat it as a complement, not a replacement." },
      { q: "Does backing up from a secondary miss data?", a: "It may lag slightly behind the primary. For most schedules the difference is small." },
      { q: "Does Data Safeguard capture the oplog?", a: "That is not a verified feature. Check with Data Safeguard sales." },
    ],
    related: ["/learn/backing-up-mongodb-explained", "/integrations/mongodb", "/glossary/oplog", "/glossary/replica-set", "/guides/mongodb-backup-strategy"],
  },
  {
    slug: "postgresql-wal-and-backups",
    title: "PostgreSQL WAL and Backups",
    seoTitle: "PostgreSQL WAL Explained: How It Relates to Backups",
    description: "A general explanation of the PostgreSQL write-ahead log, WAL archiving and how it enables point-in-time recovery alongside base backups and dumps.",
    h1: "PostgreSQL WAL and how it relates to backups",
    intro: "PostgreSQL records every change in its write-ahead log (WAL) before applying it. Understanding WAL helps explain the difference between periodic dumps and continuous recovery approaches.",
    sections: [
      {
        heading: "What the WAL is",
        body: [
          "Before PostgreSQL changes a data file, it writes a description of the change to the WAL. After a crash, it replays the WAL to bring data files back to a consistent state. WAL files are written in segments and recycled once no longer needed.",
          "The amount of WAL produced depends on write volume, not database size. A small but busy database can generate much more WAL than a large, mostly static one.",
        ],
      },
      {
        heading: "WAL archiving and point-in-time recovery",
        body: [
          "If completed WAL segments are copied somewhere safe instead of recycled, you can combine a physical base backup with archived WAL to restore the database to any moment after the base backup. This is the general basis of point-in-time recovery in PostgreSQL.",
        ],
        bullets: [
          "Base backup: a physical copy of the data directory.",
          "WAL archive: every change since the base backup.",
          "Recovery target: the time or transaction to stop replaying at.",
        ],
      },
      {
        heading: "Dumps work differently",
        body: [
          "pg_dump produces a logical snapshot of a database at the moment it starts. It does not use the WAL archive, so you can restore only to the times when dumps were taken. Dumps are portable across versions and simple to handle, which is why many teams use them.",
          "pg_dump takes a consistent snapshot without blocking normal reads and writes. Large dumps can still add load and hold resources for a long time, so scheduling matters.",
        ],
      },
      {
        heading: "Choosing an approach",
        body: [
          "Periodic logical backups are simpler and often sufficient when losing a few hours of data is acceptable. WAL archiving suits systems where the recovery point must be minutes or less, at the cost of more storage and operational complexity. Many teams combine both.",
          "Whichever you choose, test restores. WAL-based recovery has more moving parts, and missing a single WAL segment can stop recovery at that point.",
        ],
      },
      {
        heading: "Data Safeguard and PostgreSQL",
        body: [
          "Data Safeguard supports PostgreSQL with scheduled backups and per-project retention. WAL capture and point-in-time recovery are not verified features, and the internal backup method is not published. Check with Data Safeguard sales if you need WAL-based recovery.",
        ],
      },
    ],
    faqs: [
      { q: "Do managed PostgreSQL services archive WAL?", a: "Many offer point-in-time recovery built on WAL within their platform. Check your provider's documentation and retention window." },
      { q: "Does WAL archiving replace dumps?", a: "Not necessarily. Dumps remain useful for portability, version upgrades and single-table extraction." },
      { q: "Does Data Safeguard support point-in-time recovery?", a: "That is not a verified feature. Check with Data Safeguard sales." },
    ],
    related: ["/learn/backing-up-postgresql-explained", "/glossary/write-ahead-log-wal", "/glossary/point-in-time-recovery-pitr", "/integrations/postgresql", "/learn/mysql-binary-logs-and-backups"],
  },
  {
    slug: "mysql-binary-logs-and-backups",
    title: "MySQL Binary Logs and Backups",
    seoTitle: "MySQL Binary Logs and Backups: A General Guide",
    description: "What MySQL binary logs record, how they combine with full backups for point-in-time recovery, and the retention and storage trade-offs involved.",
    h1: "MySQL binary logs and backups",
    intro: "MySQL's binary log records changes made to the database. Alongside a full backup, it is the standard building block for recovering to a moment between backups.",
    sections: [
      {
        heading: "What the binary log records",
        body: [
          "The binary log captures events that modify data, such as inserts, updates, deletes and schema changes. It is used for replication and for recovery. Depending on the format setting, it records statements, changed rows, or a mix.",
          "Row-based logging records the actual changed rows, which makes replay more predictable. Statement-based logging records the SQL itself, which is compact but can behave differently on replay if statements are non-deterministic.",
        ],
      },
      {
        heading: "Full backup plus binlog",
        body: [
          "In general, point-in-time recovery for MySQL works by restoring a full backup, then replaying binary log events from the backup's position up to just before the incident, using a tool such as mysqlbinlog.",
          "Practise this before you need it. Finding the right stop position in a large binlog under pressure is error-prone without a rehearsed procedure.",
        ],
        bullets: [
          "Record the binlog position or GTID at backup time.",
          "Keep binlogs at least back to the oldest full backup you rely on.",
          "Identify the exact event to stop before, such as a bad DELETE.",
        ],
      },
      {
        heading: "Retention and storage",
        body: [
          "Binary logs grow with write volume. MySQL can expire them automatically after a configured period. If they expire before you need them, point-in-time recovery to that period is impossible. Copying binlogs off the server also protects them if the server itself is lost.",
          "Binary logs can contain sensitive data, since they record the values written. Protect copies with the same care as full backups, including encryption and access control.",
        ],
      },
      {
        heading: "When dumps alone are enough",
        body: [
          "If losing changes since the last backup is acceptable, regular mysqldump-style logical backups are simpler. Increasing backup frequency is often a reasonable alternative to managing binlogs for small databases.",
          "Consistency matters for dumps too. For InnoDB tables, the mysqldump single-transaction option produces a consistent snapshot without locking tables for the whole dump.",
        ],
      },
      {
        heading: "Data Safeguard and MySQL",
        body: [
          "Data Safeguard supports MySQL with scheduled backups, per-project retention and encryption at rest. Binlog capture and point-in-time recovery are not verified features. Check with Data Safeguard sales if you need them.",
        ],
      },
    ],
    faqs: [
      { q: "Is the binary log enabled by default?", a: "In recent MySQL versions it generally is, but check your configuration and managed provider settings." },
      { q: "Can I use binlogs without a full backup?", a: "No. Binlogs record changes, so you need a starting point to apply them to." },
      { q: "Does Data Safeguard capture binlogs?", a: "That is not a verified feature. Check with Data Safeguard sales." },
    ],
    related: ["/learn/backing-up-mysql-explained", "/glossary/binary-log-mysql-binlog", "/glossary/point-in-time-recovery-pitr", "/integrations/mysql", "/learn/postgresql-wal-and-backups"],
  },
  {
    slug: "digitalocean-backup-options-overview",
    title: "DigitalOcean Backup Options Overview",
    seoTitle: "DigitalOcean Backup Options: Snapshots, Backups and More",
    description: "An overview of the general backup options on DigitalOcean, from built-in Droplet backups and snapshots to managed database backups and independent copies.",
    h1: "An overview of DigitalOcean backup options",
    intro: "DigitalOcean offers several built-in ways to protect Droplets and managed databases. Knowing what each covers helps you decide whether an independent backup is also needed.",
    sections: [
      {
        heading: "Droplet backups and snapshots",
        body: [
          "DigitalOcean provides automated backups for Droplets as a paid option, and on-demand snapshots you take yourself. Both capture the whole disk image. They are convenient for rebuilding a server, but restoring a single file or database from a disk image takes extra work.",
          "Check DigitalOcean's current documentation for frequency and retention, since provider details change.",
          "Snapshots taken while a database is running may capture data files mid-write. Databases are generally designed to recover from this like a crash, but a logical backup taken through the database is a more predictable source for data restores.",
        ],
      },
      {
        heading: "Managed database backups",
        body: [
          "Managed databases on DigitalOcean include provider backups within the platform. These are useful for quick recovery but live in the same account as the database.",
          "Check how long provider backups are kept and whether they survive deletion of the database cluster. Those two details decide how far they can be relied on.",
        ],
      },
      {
        heading: "Limits of provider-only backups",
        body: [],
        bullets: [
          "Same account, same credentials and same billing relationship.",
          "Retention set by the provider, not your policy.",
          "Deleting a resource may remove its backups.",
          "Disk images are not always the best format for data restores.",
        ],
      },
      {
        heading: "Adding an independent copy",
        body: [
          "An independent, logical backup of your databases, stored with its own retention, complements provider snapshots. It is portable and lets you restore data without restoring a whole server.",
          "Storing the independent copy outside the DigitalOcean account adds protection against account-level problems. Storing it inside, but under different credentials, still adds separation from the production resources.",
        ],
      },
      {
        heading: "Data Safeguard and DigitalOcean",
        body: [
          "Data Safeguard lists DigitalOcean as a source and as a storage target in the app, alongside MySQL, PostgreSQL and MongoDB sources. Exactly which DigitalOcean resources are covered is not detailed publicly, so check the integration page and contact sales for specifics.",
          "Whatever mix you choose, document which layer handles which failure: provider snapshots for quick server rebuilds, independent backups for data recovery and account-level problems.",
        ],
      },
    ],
    faqs: [
      { q: "Are Droplet snapshots enough?", a: "They help rebuild servers, but an independent data backup protects against account-level problems and simplifies data restores." },
      { q: "Do managed database backups cost extra?", a: "Check DigitalOcean's current pricing; included backups and add-ons vary by product." },
      { q: "Can Data Safeguard store backups in DigitalOcean?", a: "DigitalOcean appears as a storage target in the app. Contact sales to confirm configuration options." },
    ],
    related: ["/integrations/digitalocean", "/learn/cloud-provider-snapshots-are-not-enough", "/learn/backups-vs-snapshots", "/guides/digitalocean-backup-strategy", "/glossary/droplet"],
  },
  {
    slug: "google-drive-as-a-backup-target",
    title: "Google Drive as a Backup Target",
    seoTitle: "Using Google Drive as a Backup Target: What to Consider",
    description: "The practical considerations of storing backups in Google Drive: quotas, sharing, account ownership, encryption and how it compares with object storage.",
    h1: "Considerations for Google Drive as a backup target",
    intro: "Google Drive is familiar and often already paid for, which makes it an appealing place for backups. It works, but it has trade-offs compared with object storage.",
    sections: [
      {
        heading: "Why teams consider it",
        body: [
          "Many organisations already have Google Workspace storage, and Drive is easy to browse when you need a file quickly. For small teams, it can be a sensible offsite location separate from their cloud hosting provider.",
          "It is also familiar to non-technical colleagues, which can help when someone outside engineering needs to retrieve a file. That convenience needs to be balanced against access control.",
        ],
      },
      {
        heading: "Account ownership matters",
        body: [
          "Files in Drive belong to an account. If backups land in an individual's Drive and that person leaves, the files may be removed with the account. Use a shared drive or a dedicated account owned by the organisation.",
          "Document which account owns the backup storage, who administers it, and what happens to it if the organisation changes Workspace plans or providers.",
        ],
      },
      {
        heading: "Sharing and access risk",
        body: [
          "Drive makes sharing easy, which is a risk for backups. A folder shared with \"anyone with the link\" by mistake exposes the data.",
        ],
        bullets: [
          "Restrict the backup folder to a small group.",
          "Review sharing settings regularly.",
          "Encrypt backups before or as they are stored.",
        ],
      },
      {
        heading: "Quotas and file handling",
        body: [
          "Drive storage counts against Workspace quotas, and very large files or high volumes may be slower to handle than in object storage. Plan retention carefully so backups do not crowd out everyday files.",
          "Watch for storage limits on the Workspace side as well as in your backup tool. A full Drive can cause backups to fail even when the backup platform shows room in your plan.",
        ],
      },
      {
        heading: "Data Safeguard and Google Drive",
        body: [
          "Google Drive appears as a storage target in the Data Safeguard app. Backups are encrypted at rest with AES-256-GCM. For specifics on how Drive storage is configured and how retention applies there, contact sales.",
          "If you use Drive for backups, include it in access reviews. Check who can see the folders, and remove access for people who no longer need it, just as you would for any other storage.",
        ],
      },
    ],
    faqs: [
      { q: "Is Google Drive as durable as object storage?", a: "Both are run by large providers. Object storage offers more controls designed for backups, such as lifecycle rules and object locking." },
      { q: "Should backups in Drive be encrypted?", a: "Yes. Encryption limits the damage if sharing is misconfigured." },
      { q: "Can I use Drive with the Free plan?", a: "Contact sales to confirm which storage targets are available on each plan." },
    ],
    related: ["/integrations/google-drive", "/learn/object-storage-for-backups", "/guides/google-drive-backup-strategy-using-drive-as-a-storage-target", "/learn/immutable-and-offsite-copies", "/glossary/offsite-backup"],
  },
  {
    slug: "backup-notification-best-practices",
    title: "Backup Notification Best Practices",
    seoTitle: "Backup Notifications: Best Practices for Useful Alerts",
    description: "How to set up backup notifications that people act on: routing to the right owners, separating urgent from informational, and checking that alerts arrive.",
    h1: "Best practices for backup notifications",
    intro: "Backup notifications only help if the right person sees them and knows what to do. A little design up front turns them from noise into a reliable safety net.",
    sections: [
      {
        heading: "Separate urgent from informational",
        body: [
          "Failures need attention soon. Summaries and trends can wait for a weekly review. Mixing both in one stream trains people to ignore everything.",
          "Severity levels help. A single failed nightly backup may be acceptable to fix next morning; three consecutive failures on a critical database warrant immediate attention.",
        ],
        bullets: [
          "Failure alerts: immediate, to owners.",
          "Quota warnings: prompt, to whoever manages plans.",
          "Weekly digest: for review, to the wider team.",
        ],
      },
      {
        heading: "Route to owners",
        body: [
          "Each project should have a clear owner who receives its alerts. Shared mailboxes or group addresses survive holidays and staff changes better than a single person's inbox.",
          "Review routing whenever teams change. Reorganisations often leave alerts going to groups that no longer own the systems concerned.",
        ],
      },
      {
        heading: "Make alerts actionable",
        body: [
          "A useful alert says what failed, when, and where to look. Link the alert to a short runbook entry describing common causes, such as expired credentials, network access changes or storage limits.",
          "Test alerts deliberately. Temporarily break a non-critical backup, for example by revoking a test user's access, and confirm the alert arrives at the right place with useful content.",
        ],
      },
      {
        heading: "Notice silence",
        body: [
          "If no alerts arrive, it might mean everything is fine, or that alerting is broken. A weekly digest that summarises successes provides a heartbeat; if it stops arriving, investigate.",
          "Treat the digest as a review prompt. A few minutes each week scanning successes, failures and storage trends catches slow-building problems that individual alerts never highlight.",
        ],
      },
      {
        heading: "With Data Safeguard",
        body: [
          "Data Safeguard sends email alerts on failures, storage-quota warnings and a weekly digest, and supports reports and scheduled reports. Integrations with chat or paging tools are not listed features; check with Data Safeguard sales if you need them.",
          "If you need alerts in another channel, many email systems can forward messages matching a rule to a team inbox or other tool. Test any forwarding so it does not become a silent point of failure.",
        ],
      },
    ],
    faqs: [
      { q: "Should successes generate alerts?", a: "Usually not individually. A periodic summary of successes is more useful than one email per job." },
      { q: "Who should receive failure alerts?", a: "The owner of the affected system, ideally through a group address." },
      { q: "Can Data Safeguard send alerts to Slack?", a: "Chat integrations are not listed features. Alerts are sent by email; check with Data Safeguard sales for other channels." },
    ],
    related: ["/learn/reducing-backup-alert-fatigue", "/learn/alerting-on-backup-failures", "/learn/weekly-backup-reports", "/features/alerts-and-reports", "/glossary/alerting"],
  },
  {
    slug: "reducing-backup-alert-fatigue",
    title: "Reducing Backup Alert Fatigue",
    seoTitle: "Reducing Alert Fatigue in Backup Monitoring",
    description: "When backup alerts fire too often, people stop reading them. Practical ways to cut noise, fix flaky jobs and keep the alerts that matter visible.",
    h1: "Reducing alert fatigue in backup monitoring",
    intro: "Alert fatigue sets in when people receive so many notifications that they stop reading them. For backups, that is how a real failure goes unnoticed for weeks.",
    sections: [
      {
        heading: "Recognise the symptoms",
        body: [
          "These symptoms are worth taking seriously, because each one means a real failure would probably be missed. Fatigue is a reliability problem. It is more than an annoyance.",
        ],
        bullets: [
          "Alerts are filtered into a folder nobody opens.",
          "The same job fails and recovers repeatedly.",
          "People say \"that one always fails\".",
          "Alerts go to people who cannot act on them.",
        ],
      },
      {
        heading: "Fix the flaky jobs",
        body: [
          "Recurring failures usually have a cause: a schedule that collides with heavy load, a timeout too short for a growing database, or intermittent network access. Fixing the cause is better than muting the alert.",
          "Keep a short list of noisy jobs and work through it like technical debt.",
          "Common fixes include moving a schedule away from peak hours, giving a backup user the permissions it actually needs, and splitting one very large job into several smaller ones where your tooling allows.",
        ],
      },
      {
        heading: "Send alerts to the right people",
        body: [
          "Alerts sent to everyone are owned by no one. Route each project's alerts to its owners. Others can follow the weekly digest.",
          "Clear ownership also creates accountability for fixing recurring problems, rather than each person assuming someone else will.",
        ],
      },
      {
        heading: "Remove unnecessary sources",
        body: [
          "Old test databases and abandoned projects that still run backups generate failures nobody cares about. Remove them, or move them to their own project with different recipients.",
          "Removing sources also frees plan capacity and storage, which is a small but welcome side benefit.",
          "Keep a short note of why each remaining source is backed up and who cares about it. That makes the next cleanup faster.",
        ],
      },
      {
        heading: "Review regularly",
        body: [
          "Once a month, count alerts per project and look at which led to action. Alerts that never lead to action are candidates for fixing or removing. Data Safeguard's backup history and reports help with this review.",
          "Share the review results with the team. Seeing alert volume fall over time reinforces the habit of fixing causes rather than muting symptoms.",
        ],
      },
    ],
    faqs: [
      { q: "Should I mute a job that fails often?", a: "Only temporarily while you fix it. A muted job can fail silently for weeks." },
      { q: "How many backup alerts is too many?", a: "If people no longer read them, there are too many, whatever the number." },
      { q: "Can I change who receives Data Safeguard alerts?", a: "Alerts are sent by email. Contact sales to confirm recipient configuration options." },
    ],
    related: ["/learn/backup-notification-best-practices", "/learn/backup-monitoring-metrics", "/learn/avoiding-backup-window-collisions", "/features/alerts-and-reports", "/glossary/weekly-digest"],
  },
  {
    slug: "measuring-recovery-time",
    title: "Measuring Recovery Time",
    seoTitle: "How to Measure Your Real Recovery Time From Backups",
    description: "Recovery time objectives mean little until you measure an actual restore. How to time each phase of recovery and use the results to set realistic targets.",
    h1: "Measuring your actual recovery time",
    intro: "Most teams have a recovery time objective. Far fewer know how long a restore really takes. Measuring it turns a guess into a number you can plan around.",
    sections: [
      {
        heading: "Recovery is more than the restore",
        body: [
          "The restore command is only one part of recovery. Real recovery time includes noticing the problem, deciding to restore, finding the right backup, getting access, restoring, verifying and switching traffic.",
        ],
        bullets: [
          "Detection: when did anyone notice?",
          "Decision: how long to agree on restoring?",
          "Retrieval: finding and downloading the backup.",
          "Restore: loading data into the database.",
          "Verification and cut-over.",
        ],
      },
      {
        heading: "Time a real restore",
        body: [
          "Run a full restore of a production-sized backup into a test environment and time each phase. Large databases can take far longer to restore than to back up, because indexes are rebuilt and constraints checked.",
          "Do the test with the people who would actually respond, using the documentation they would actually use. A restore performed by the person who built the system is not representative.",
        ],
      },
      {
        heading: "Compare with your objective",
        body: [
          "If the measured time exceeds your recovery time objective, either the objective needs adjusting or the process does. Options include smaller databases split by function, faster storage, pre-provisioned restore environments and clearer runbooks.",
          "Sometimes the right answer is to change the objective. If the business accepts a longer recovery time for a less critical system, write that down and stop spending effort on shortening it.",
        ],
      },
      {
        heading: "Track over time",
        body: [
          "Recovery time grows as data grows. Measure at least a few times a year and after major changes. Record results alongside the date and database size so trends are visible.",
          "A simple spreadsheet is enough: date, system, backup size, time per phase and notes. The trend is more informative than any single measurement.",
        ],
      },
      {
        heading: "Making retrieval quick",
        body: [
          "Retrieval is often slower than expected because people cannot find the right backup or lack access. Data Safeguard's Backup History, Restore Guide and Downloads help with this phase, and role-based access lets you decide in advance who can restore.",
          "Download speed matters for large backups. Test retrieval from the network location where you would actually restore, since speeds can differ greatly between a laptop and a cloud server.",
        ],
      },
    ],
    faqs: [
      { q: "What is a good recovery time?", a: "It depends on what downtime costs your business. Set it with stakeholders, then measure against it." },
      { q: "Is mean time to recovery the same as RTO?", a: "No. RTO is the target; mean time to recovery is the measured average across incidents." },
      { q: "How often should I measure?", a: "Quarterly is a common rhythm for critical systems, plus after major changes." },
    ],
    related: ["/learn/rpo-vs-rto", "/learn/testing-your-restores", "/glossary/mean-time-to-recovery-mttr", "/learn/tabletop-exercises-for-data-loss", "/learn/backing-up-large-databases"],
  },
  {
    slug: "tabletop-exercises-for-data-loss",
    title: "Tabletop Exercises for Data Loss",
    seoTitle: "Running Tabletop Exercises for Data Loss Scenarios",
    description: "How to run a tabletop exercise for data loss: pick a realistic scenario, walk through decisions as a team, and turn gaps into concrete improvements.",
    h1: "Running tabletop exercises for data loss",
    intro: "A tabletop exercise walks a team through a simulated incident in conversation, without touching systems. It is a cheap way to find gaps in plans before a real event does.",
    sections: [
      {
        heading: "Choose a realistic scenario",
        body: [
          "Pick something plausible for your organisation, not a film plot.",
        ],
        bullets: [
          "A migration silently corrupted a table a week ago.",
          "An engineer's credentials were used to delete backups.",
          "The cloud account hosting production was suspended.",
          "A repository was force-pushed and history lost.",
        ],
      },
      {
        heading: "Gather the right people",
        body: [
          "Include engineers who would perform the restore, someone who can make business decisions, and whoever communicates with customers. A facilitator presents the scenario and adds new information as the discussion moves on.",
          "Keep the group small enough for real discussion, usually under ten people. Larger groups tend to become presentations rather than exercises.",
        ],
      },
      {
        heading: "Walk through decisions",
        body: [
          "Ask concrete questions. How would we notice? Who is called? Which backup do we use, and is it old enough to predate the problem? Who has access? Where is the runbook? Write down every point where someone is unsure.",
          "Introduce complications as the scenario develops. The person who usually restores is on holiday. The newest backup is also corrupted. The runbook refers to a server that no longer exists.",
        ],
      },
      {
        heading: "Turn gaps into actions",
        body: [
          "Each uncertainty is a potential improvement: a missing runbook step, too-short retention, an access gap or unclear ownership. Assign owners and dates, and check progress at the next exercise.",
          "Prioritise the gaps that would most slow down or block recovery. Not everything needs fixing at once, but access and ownership gaps are usually quick wins.",
        ],
      },
      {
        heading: "Repeat with variations",
        body: [
          "Run an exercise every few months with a different scenario. Over time, follow-up with a real restore test to confirm the plan works in practice. Records from your backup platform, such as backup history and the audit log, make useful props during the exercise.",
          "Rotate the facilitator role as well. Different people notice different weaknesses, and facilitating is a good way for engineers to learn the whole recovery process.",
        ],
      },
    ],
    faqs: [
      { q: "How long should a tabletop exercise take?", a: "Sixty to ninety minutes is common. Shorter sessions can work for focused scenarios." },
      { q: "Do we need to touch production?", a: "No. The exercise is a discussion. Pair it with separate, real restore tests." },
      { q: "Who should facilitate?", a: "Someone who knows the systems but is not the main responder, so they can observe." },
    ],
    related: ["/learn/disaster-recovery-plan-template", "/learn/writing-a-restore-runbook", "/learn/measuring-recovery-time", "/learn/business-continuity-basics", "/learn/ransomware-and-backups"],
  },
  {
    slug: "backup-terms-for-non-engineers",
    title: "Backup Terms for Non-Engineers",
    seoTitle: "Backup Glossary for Non-Engineers: Plain-English Terms",
    description: "Plain-English explanations of the backup terms managers, founders and finance teams hear most often, from RPO and RTO to retention and encryption at rest.",
    h1: "A backup glossary for non-engineers",
    intro: "Conversations about backups are full of jargon. This short guide explains the terms non-engineers hear most, so you can ask the right questions and understand the answers.",
    sections: [
      {
        heading: "The two numbers that matter",
        body: [
          "Recovery point objective (RPO) is how much recent data you could afford to lose, measured in time. If backups run daily, you could lose up to a day of changes. Recovery time objective (RTO) is how long you can afford to be down while restoring.",
          "Both numbers are business decisions as much as technical ones. Engineers can tell you what each option costs; leadership decides how much loss and downtime is acceptable.",
        ],
      },
      {
        heading: "Types of backup",
        body: [],
        bullets: [
          "Full backup: a complete copy of the data.",
          "Incremental backup: only changes since the last backup.",
          "Snapshot: a point-in-time image, often of a disk.",
          "Offsite backup: a copy stored away from the original system.",
        ],
      },
      {
        heading: "Keeping and removing copies",
        body: [
          "Retention is how long backups are kept. Pruning is the automatic deletion of copies older than the retention period. Longer retention lets you go back further but costs more storage.",
          "A backup schedule describes when backups run, often written as a cron expression such as \"0 2 * * *\", which means every day at 2 am. Monitoring and alerting tell people when a scheduled backup did not succeed.",
        ],
      },
      {
        heading: "Security terms",
        body: [
          "Encryption at rest means stored backups are scrambled so they are unreadable without a key. Write-only credentials can be entered into a system but never displayed again. Role-based access control (RBAC) means people get permissions according to their role. An audit log records who did what and when.",
          "Multi-tenancy means one platform serves many separate customers. Tenant isolation is how their data is kept apart so one customer cannot see another's information.",
        ],
      },
      {
        heading: "Questions worth asking your team",
        body: [
          "How old would our newest backup be if something went wrong right now? When did we last test a restore? Who gets told if a backup fails? Where are copies stored? Clear answers to these four questions say more about backup health than any dashboard.",
          "Ask these questions periodically rather than once. Answers change as systems grow, people move and providers change, and regular check-ins keep backup health visible to leadership.",
        ],
      },
    ],
    faqs: [
      { q: "Is replication the same as a backup?", a: "No. Replication copies changes instantly, including mistakes. Backups are copies from earlier points in time." },
      { q: "What is a restore?", a: "Putting data from a backup back into use, either replacing damaged data or into a separate copy." },
      { q: "Where can I find more definitions?", a: "The Data Safeguard glossary covers many more terms in plain language." },
    ],
    related: ["/glossary", "/learn/rpo-vs-rto", "/learn/the-3-2-1-backup-rule", "/use-cases/backups-for-engineering-leaders", "/learn/business-continuity-basics"],
  },
];
