import type { Extra } from "../types";

export const extra: Record<string, Extra> = {
  "the-3-2-1-backup-rule": {
    "sections": [
      {
        "heading": "A worked example: one SaaS product, three copies",
        "body": [
          "Picture a small SaaS product with a PostgreSQL database on a managed host, a GitHub organization holding its code, and user uploads in an S3 bucket. Copy one is the live data itself. Copy two is a scheduled backup written to object storage that belongs to a different account from the production workload. Copy three is a further backup kept with a different provider or storage target, so a single account problem cannot reach every copy.",
          "Applying the rule source by source makes gaps obvious. The database may already have provider snapshots, but those usually live beside the database and share its account. The repositories may have no copy at all outside GitHub. The uploads may rely on bucket versioning alone. Writing each source down with its three locations shows where the rule is met and where it is only assumed.",
          "Once the map exists, the work becomes a short list of concrete changes rather than a vague goal. That list is also easy to review each quarter, because new sources tend to appear quietly as the product grows."
        ],
        "bullets": [
          "List every data source, including the main database.",
          "For each source, name the three locations explicitly.",
          "Mark which copies share an account, a provider or a region.",
          "Treat any copy that shares fate with production as not offsite."
        ]
      },
      {
        "heading": "A quarterly 3-2-1 self-audit checklist",
        "body": [
          "The rule is easy to satisfy on the day a system is set up and easy to drift away from afterwards. A short quarterly audit keeps it honest. The goal is not paperwork but a quick confirmation that every copy still exists, is recent, and is stored where the plan says it is.",
          "In Data Safeguard, the Backups and Backup History areas show which jobs ran and when, and the Plan & Usage area shows storage consumption against your plan. Those views answer most audit questions in a few minutes. Anything the platform does not cover, such as a manual export or a provider snapshot, should be checked in its own console and noted in the same review."
        ],
        "bullets": [
          "Confirm each source has a recent successful backup.",
          "Check that the offsite target is still reachable and owned by a separate account.",
          "Review retention settings against what the plan promises.",
          "Restore at least one backup to prove the copies are usable.",
          "Record the result so the next review can compare."
        ]
      },
      {
        "heading": "Team roles in keeping the rule",
        "body": [
          "The rule is a technical pattern, but it only holds when someone owns it. Assign one person to own the backup map for each product or client, and make it part of their regular duties rather than a side task. That owner decides when a new source needs protection and checks that the offsite copy still exists.",
          "Access matters too. The people who can delete production data should not automatically be able to delete every backup copy. In Data Safeguard, per-role permissions and member invites let you give engineers the access they need while keeping destructive actions with a smaller group, and the audit log records who changed what."
        ],
        "bullets": [
          "Name an owner for each product's backup map.",
          "Separate delete rights for production and backups.",
          "Review membership when people change teams."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Does the 3-2-1 rule apply to source code as well as databases?",
        "a": "Yes. Code hosted on a platform such as GitHub is still a single copy from the point of view of your organization, plus whatever clones happen to exist on laptops. Laptop clones are not managed, may be stale and rarely include issues, pull requests or wiki content. Treat repositories as a source in their own right, with a scheduled backup to a target you control and a second copy elsewhere if the code is critical."
      },
      {
        "q": "What is the simplest first step toward 3-2-1 for a small team?",
        "a": "Start by getting one automated, scheduled backup of your most important database into storage that is outside your production account. That single change usually moves a team from one effective copy to two, with one of them offsite. Once that runs reliably and has been restore-tested, add the remaining sources and a second target. Doing it in steps keeps the work manageable and gives early protection."
      }
    ]
  },
  "rpo-vs-rto": {
    "sections": [
      {
        "heading": "Worked example: setting targets for three systems",
        "body": [
          "Consider a company with an orders database, an internal analytics database and a marketing website repository. For orders, losing even a few hours of transactions means refunds, support load and lost trust, so the business might ask for an RPO of one hour and an RTO of a few hours. For analytics, which can be rebuilt from source data, a day of loss and a day of downtime may be acceptable.",
          "The website repository changes rarely and can be redeployed from any recent copy, so a daily backup and a relaxed RTO are reasonable. Writing these three pairs side by side shows that one schedule for everything would either overspend on the analytics data or underprotect the orders data.",
          "The exercise also produces a clear request to engineering: the orders database needs hourly backups and a practised restore, while the other two can stay on a simpler daily plan."
        ],
        "bullets": [
          "Orders database: tight RPO, tight RTO, frequent backups and regular restore drills.",
          "Analytics database: relaxed RPO and RTO, daily backups are usually enough.",
          "Website repository: daily backup, redeploy-based recovery."
        ]
      },
      {
        "heading": "Common mistakes when stating RPO and RTO",
        "body": [
          "The most frequent mistake is setting targets that were never measured. An RTO of one hour is only real if someone has restored the database in under an hour, including the time to find credentials, provision a target and reconnect the application. Until it has been tested, it is a wish rather than an objective.",
          "Another mistake is forgetting that the backup schedule sets a floor on RPO. If backups run nightly, the worst-case loss is close to a full day regardless of what a document says. In Data Safeguard, the cron schedule you set per project is the practical expression of your RPO, and Backup History shows whether jobs actually ran on that cadence."
        ],
        "bullets": [
          "Targets copied from another company without checking fit.",
          "RTO measured only for the restore command, not the whole recovery.",
          "One target applied to every system regardless of importance.",
          "No review after the database grows or the business changes."
        ]
      },
      {
        "heading": "Turning targets into a practical plan",
        "body": [
          "Once targets are agreed, translate each into something concrete. The RPO becomes a backup schedule and a retention policy. The RTO becomes a documented restore procedure, a known target environment, and people who have practised the steps. Without those pieces, the numbers have nothing to stand on.",
          "Write the plan in the same place as the targets so they stay linked. When someone proposes changing the schedule to save cost, the RPO next to it makes the trade-off visible. When the database doubles in size, the RTO reminds the team to rerun the restore drill and check that recovery still fits."
        ],
        "bullets": [
          "RPO maps to schedule and retention.",
          "RTO maps to runbook, target environment and practice.",
          "Keep targets and plan together and review them yearly."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who should sign off on RPO and RTO targets?",
        "a": "The people who own the business impact should agree to the targets, usually a product or business leader together with the engineering owner of the system. Engineers can describe what is achievable and what it costs, but the decision about how much loss and downtime is acceptable is a business one. Recording who agreed, and when, makes later reviews much easier."
      },
      {
        "q": "How do I measure my real RTO?",
        "a": "Run a timed restore drill. Start the clock when someone is told the system is down, and stop it when the application is working against the restored data. Include finding the right backup, downloading it, provisioning a target, restoring and reconnecting. The total is your measured RTO. Repeat it after major changes, since database growth tends to lengthen restores over time."
      }
    ]
  },
  "how-often-to-back-up-a-database": {
    "sections": [
      {
        "heading": "A step-by-step way to pick a frequency",
        "body": [
          "A repeatable method helps avoid guessing. First, ask the business how much recent data it could lose before the impact becomes serious; that is your starting RPO. Second, measure how long one backup of the database takes today and how much load it adds. Third, choose the least frequent schedule that still meets the RPO with margin to spare.",
          "Then test it. Run the schedule for a couple of weeks and look at job durations, failures and storage growth. If jobs are running into each other, or storage is growing faster than expected, adjust before the schedule becomes a habit nobody questions.",
          "In Data Safeguard, the frequency is set as a cron expression per project, which makes it easy to change once you have real numbers."
        ],
        "bullets": [
          "Ask for the acceptable data loss in plain business terms.",
          "Time a backup and note its impact on the database.",
          "Pick a schedule that meets the target with margin.",
          "Review durations, failures and storage after two weeks."
        ]
      },
      {
        "heading": "Signals that your schedule needs to change",
        "body": [
          "A schedule that fit at launch may not fit a year later. Warning signs include backups taking much longer than they used to, jobs overlapping with busy periods, or the team quietly relying on manual exports before risky changes because the scheduled backup feels too old.",
          "Business changes matter too. A new payment flow, a feature that stores user content, or a large customer joining can all make recent data more valuable. When that happens, revisit the frequency rather than waiting for an incident to reveal the gap. Email alerts on failures and the weekly digest in Data Safeguard help surface the operational signals, while the business signals need a regular conversation."
        ],
        "bullets": [
          "Backup duration creeping toward the interval between runs.",
          "Engineers taking ad hoc dumps before deployments.",
          "New features that create data users cannot recreate.",
          "Storage growing faster than retention would predict."
        ]
      },
      {
        "heading": "Frequency for different kinds of data",
        "body": [
          "Not every table in a database changes at the same rate, but backups usually operate on the whole database, so the most valuable fast-changing data tends to set the pace. If a small table of orders changes every minute while a large catalogue changes weekly, the orders drive the schedule.",
          "Where that becomes expensive, some teams split data across databases or projects so that each can have its own schedule. In Data Safeguard, schedules and retention are configured per project, which makes this kind of split straightforward to manage once the data is separated."
        ],
        "bullets": [
          "Let the most valuable fast-changing data set the frequency.",
          "Consider separating data with very different change rates.",
          "Document why each schedule was chosen."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should development and staging databases be backed up as often as production?",
        "a": "Usually not. Development and staging data is often seeded or copied from production and can be recreated. A daily or weekly backup, or none at all for disposable environments, is common. The exception is staging data that took real effort to build, such as curated test fixtures, which deserves a schedule that reflects the effort needed to rebuild it."
      },
      {
        "q": "Is it better to back up more often or keep backups longer?",
        "a": "They answer different questions. Frequency limits how much recent data you can lose, while retention determines how far back you can go, which matters for slow-to-notice problems like silent corruption. Most teams need both: frequent recent backups and a smaller number of older ones kept for longer. Tiered retention lets you have both without storing every backup forever."
      }
    ]
  },
  "choosing-retention-periods": {
    "sections": [
      {
        "heading": "Worked example: from risk list to retention policy",
        "body": [
          "Start by listing the problems you want retention to cover and how long each might go unnoticed. An accidental table drop is usually noticed within hours. A buggy migration that corrupts a column might take days. A slow data quality issue or a compromised account could take weeks to surface. The longest realistic detection delay sets a minimum for how far back you need to reach.",
          "Suppose the team decides that problems are almost always found within three weeks, but a month-end financial reconciliation sometimes reveals issues later. A reasonable policy might keep daily backups for a month and a smaller set of monthly backups for longer. The numbers come from the risks, not from a default."
        ],
        "bullets": [
          "Write down the failure modes you care about.",
          "Estimate how long each could go unnoticed.",
          "Set retention to cover the longest realistic delay.",
          "Check storage cost and adjust tiers rather than cutting coverage."
        ]
      },
      {
        "heading": "Mistakes that make retention fail when you need it",
        "body": [
          "A common mistake is setting retention once and never revisiting it while the database grows. Storage pressure then pushes someone to shorten retention in a hurry, often without asking whether the shorter window still covers the risks. Another is keeping long retention on paper while the storage target has its own lifecycle rule that deletes older objects sooner.",
          "Teams also forget that retention applies per project in many tools. In Data Safeguard, retention policies are set per project, so a new project created in a hurry may not inherit the policy the team intended. Reviewing projects side by side in the app helps catch these mismatches before they matter."
        ],
        "bullets": [
          "Conflicting lifecycle rules on the storage target.",
          "New projects created without the agreed retention.",
          "Retention shortened under cost pressure without a risk review.",
          "No record of why the current numbers were chosen."
        ]
      },
      {
        "heading": "Team process for changing retention",
        "body": [
          "Retention changes should be deliberate. Shortening retention can permanently remove backups that someone might later need, so treat it like any other risky change: write down the reason, check the risks it was covering, and get agreement from the system owner before applying it.",
          "Lengthening retention is lower risk but affects cost and storage quotas. Check the Plan & Usage area in Data Safeguard before and after the change so the team knows how storage will grow, and watch for storage-quota warnings in the following weeks. The audit log records who made the change, which helps if questions come up later."
        ],
        "bullets": [
          "Require an owner's agreement before shortening retention.",
          "Check storage impact before lengthening it.",
          "Record the reason alongside the new policy."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should retention be longer for databases than for repositories?",
        "a": "Not necessarily. Git history already preserves past commits, so older repository backups matter mainly for recovering from deleted branches, rewritten history or account loss. Databases usually hold only current state, so older backups are the only way back to past data. Many teams end up with longer retention for databases, but the decision should follow the risks for each source."
      },
      {
        "q": "How do I explain a retention policy to non-technical stakeholders?",
        "a": "Describe it in terms of questions they care about. For example: we can recover any day from the last month, and the first day of each month for the past year. Then explain what that means for scenarios they understand, such as an accidental deletion noticed two weeks later. Avoid jargon about tiers and pruning unless they ask."
      }
    ]
  },
  "testing-your-restores": {
    "sections": [
      {
        "heading": "A step-by-step restore drill",
        "body": [
          "A useful drill follows the same path a real recovery would. Pick a backup from Backup History, ideally not the newest, so you also prove older copies are usable. Download it or follow the Restore Guide in Data Safeguard, restore it into an isolated environment, and point a test instance of the application at it.",
          "Time each stage and write down anything that slowed you down: a missing password, an unclear step, a target server that had to be provisioned. Those notes are often more valuable than the pass or fail result, because they show what would hurt during a real incident.",
          "Finish by tearing down the restored copy so that sensitive data does not linger in a test environment longer than necessary."
        ],
        "bullets": [
          "Choose a backup and record which one.",
          "Restore into an isolated, non-production target.",
          "Run application-level checks as well as a row count.",
          "Record timings, blockers and fixes.",
          "Remove the restored data when finished."
        ]
      },
      {
        "heading": "Mistakes that make restore tests misleading",
        "body": [
          "Tests can give false confidence. Restoring only the smallest database, always using the newest backup, or having the same expert run every drill can all hide problems that would appear in a real incident. A drill run by someone unfamiliar with the system is a better test of the documentation than one run by its author.",
          "Another trap is checking only that the restore command finished. A restore can complete while missing a schema, users, extensions or recent data. Compare a few known records against expectations and make sure the application can actually log in and serve requests."
        ],
        "bullets": [
          "Rotate who runs the drill.",
          "Vary which backup and which source you test.",
          "Validate data the application depends on as well as counts.",
          "Track restore time trends as data grows."
        ]
      },
      {
        "heading": "Building restore testing into team routines",
        "body": [
          "Restore tests are most reliable when they are scheduled like any other recurring work. Put them on a calendar, assign them in rotation, and track them in the same system the team uses for other operational tasks. A test that depends on someone remembering will eventually be skipped.",
          "Tie tests to events as well. After a major schema change, a database upgrade, or a change to backup settings, run a restore to confirm nothing broke. New team members can learn the recovery process by running a supervised drill, which also checks that the Restore Guide and your own runbook make sense to a fresh reader."
        ],
        "bullets": [
          "Calendar restore drills and rotate the owner.",
          "Retest after upgrades and backup configuration changes.",
          "Use drills as onboarding for new engineers."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What should we do when a restore test fails?",
        "a": "Treat it as a finding, not an embarrassment. Record what failed, fix the cause, and rerun the test until it passes. Then check whether other sources share the same weakness, since a missing credential or undocumented step often affects more than one system. A failed test during a drill is far cheaper than discovering the same problem during an outage."
      },
      {
        "q": "How should restore test results be recorded?",
        "a": "Keep a simple log with the date, the source, the backup used, who ran it, how long each stage took, and whether the application worked against the restored data. Note any fixes made. Over time the log shows trends in restore time and gives auditors, managers or clients evidence that recovery has been practised rather than assumed."
      }
    ]
  },
  "backups-vs-replication": {
    "sections": [
      {
        "heading": "Scenarios: which one saves you?",
        "body": [
          "Walking through concrete failures makes the difference clear. If the primary server's disk dies, a replica can be promoted within minutes, and replication is the hero. If a developer runs a DELETE without a WHERE clause, the replica applies the same delete almost immediately, and only a backup taken before the mistake can bring the rows back.",
          "If ransomware or a compromised account drops databases, replicas follow along or are reached by the same credentials. If a migration corrupts data slowly over several days, replicas faithfully copy the corruption. In each of these cases, a backup held separately with enough retention is what makes recovery possible."
        ],
        "bullets": [
          "Hardware or node failure: replication helps most.",
          "Accidental deletes or bad migrations: backups are required.",
          "Account compromise: separated backups are required.",
          "Region outage: cross-region replicas or offsite backups help."
        ]
      },
      {
        "heading": "Designing a combined setup step by step",
        "body": [
          "Start with the availability requirement. If the application must survive a node failure with little downtime, set up replication or choose a managed database with high availability. Then add backups for recoverability: a schedule that meets your RPO, retention that covers slow-to-notice problems, and storage outside the production account.",
          "Decide where backups are taken from. Taking them from a replica can reduce load on the primary, but check that the replica is healthy and not lagging. Finally, test both paths: a failover drill for replication and a restore drill for backups. In Data Safeguard, scheduled backups for MySQL, PostgreSQL and MongoDB can sit alongside whatever replication your database host provides."
        ],
        "bullets": [
          "Define availability needs first, then recoverability needs.",
          "Monitor replica lag if backups read from a replica.",
          "Store backups outside the replication topology.",
          "Practise failover and restore separately."
        ]
      },
      {
        "heading": "Explaining the difference to stakeholders",
        "body": [
          "Non-technical stakeholders often hear that the database is replicated and assume it is backed up. A short explanation helps: replication keeps a live copy so the service stays up if a server fails, while backups keep past copies so data can be recovered after mistakes or attacks.",
          "A concrete example lands well. If someone deletes all customer records by accident, the replicas delete them too within seconds, and only a backup brings them back. Framing it this way usually makes the case for funding both, rather than treating one as a substitute for the other."
        ],
        "bullets": [
          "Replication answers: can we stay online?",
          "Backups answer: can we go back in time?",
          "Use a deletion example to make the gap clear."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can a delayed replica replace backups?",
        "a": "A delayed replica, which applies changes after a fixed lag, can help recover from recent mistakes if you notice them within the delay window. It is still part of the same system and usually shares credentials and infrastructure, so it does not protect against account compromise, region loss or problems discovered after the delay has passed. It is a useful addition, not a substitute."
      },
      {
        "q": "Does replication reduce how often I need backups?",
        "a": "No. Replication reduces downtime from infrastructure failure but does nothing for data you need to go back to. Backup frequency is still driven by how much recent data you can afford to lose from logical errors or attacks. Some teams take backups from a replica to reduce load, but the schedule itself should follow the RPO."
      }
    ]
  },
  "backups-vs-snapshots": {
    "sections": [
      {
        "heading": "A decision checklist for each data store",
        "body": [
          "For every system, ask what kind of recovery you are most likely to need. If the common case is rolling back a whole server after a bad upgrade, snapshots are fast and convenient. If the common case is recovering a deleted table, a few documents or one repository, a backup that can be restored selectively is more useful.",
          "Then ask where the copy lives and who can delete it. Snapshots usually sit in the same cloud account as the resource. Backups can be written to a separate account or provider. If an attacker or a mistake could remove both the resource and its snapshots with one set of credentials, you need something outside that blast radius."
        ],
        "bullets": [
          "What is the most likely recovery: whole system or a small piece?",
          "Does the copy survive loss of the cloud account?",
          "Is the copy application-consistent?",
          "Can it be restored to a different provider or version?"
        ]
      },
      {
        "heading": "Common mistakes when relying on snapshots",
        "body": [
          "One mistake is assuming snapshot retention matches the backup policy. Snapshot schedules are often configured separately, sometimes by a different person, and can keep far fewer copies than expected. Another is never restoring from a snapshot, so the team does not know how long it takes or whether the database comes up cleanly.",
          "A third is treating snapshots as offsite. They are convenient but tied to the provider. Pairing them with scheduled, encrypted backups stored elsewhere, such as Data Safeguard backups sent to a separate storage target, covers the cases snapshots cannot.",
          "Finally, check what happens to snapshots when the underlying resource is deleted. Some providers remove them along with the volume or managed instance unless they were copied or retained explicitly. A cleanup script or a hurried teardown can therefore remove both the system and its only copies at once, which is exactly the scenario an independent backup is meant to survive."
        ],
        "bullets": [
          "Snapshot retention set and forgotten.",
          "No test restore from a snapshot.",
          "Snapshots deleted together with the resource.",
          "Database snapshots taken without consistency steps."
        ]
      },
      {
        "heading": "How the two fit with Data Safeguard",
        "body": [
          "Data Safeguard is a backup platform rather than a snapshot tool. It schedules backups for sources such as MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, with retention set per project and encryption at rest using AES-256-GCM. That makes it a natural home for the independent copies that snapshots alone do not provide.",
          "A practical split is to keep provider snapshots for quick whole-server rollback and use scheduled backups for granular, separately stored recovery points. Backup History and email alerts on failures give visibility into the backup side, while snapshot health is checked in the provider console."
        ],
        "bullets": [
          "Snapshots for quick rollback within the provider.",
          "Scheduled backups for separated, granular recovery.",
          "Monitor each in the place it is managed."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Are snapshots faster to restore than backups?",
        "a": "For whole-volume recovery, snapshots are often faster because the provider can create a new disk from them directly. For recovering specific data, a logical backup can be quicker because you restore only what you need. The right answer depends on the scenario, which is why many teams keep both and choose at recovery time."
      },
      {
        "q": "Should snapshots and backups run at the same time?",
        "a": "It is usually better to stagger them. Both can add load to the system, and running them together can slow production or make either job take longer. Spreading them across the off-peak window also means that if one fails, the other gives you a recent copy from a slightly different point in time."
      }
    ]
  },
  "logical-vs-physical-backups": {
    "sections": [
      {
        "heading": "Worked example: one database, two needs",
        "body": [
          "Imagine a PostgreSQL database that has grown large. The team wants fast recovery of the whole server after a failure and the ability to pull back a single table that someone truncated by accident. A physical backup is well suited to the first need because it copies data files and can be restored without replaying every insert. A logical dump suits the second because individual objects can be extracted from it.",
          "Rather than picking one, the team may run physical backups with frequent cadence for full recovery and a logical dump less often for granular restores and portability. Writing down which recovery each backup type serves stops the debate from becoming a matter of preference.",
          "The same reasoning applies to MySQL and MongoDB. Each has logical tools that export data in a portable form and physical approaches that copy files or storage-level snapshots. The details differ, but the question is always which recoveries you expect to perform and how quickly each must happen."
        ],
        "bullets": [
          "Full-server recovery speed: physical backups often help.",
          "Single-table or single-collection recovery: logical backups help.",
          "Moving to a new version or host: logical backups are more portable."
        ]
      },
      {
        "heading": "Questions to ask your team before choosing",
        "body": [
          "The choice depends as much on people and process as on technology. Who will perform the restore, and are they comfortable with the tooling? Does the managed database host even allow file-level access? Many managed services only expose a client connection, which makes logical backups the practical option for an independent copy.",
          "Also ask how the backup will be verified. Logical dumps can be restored into a fresh instance relatively simply, while physical backups often need matching versions and configuration. Data Safeguard schedules backups for MySQL, PostgreSQL and MongoDB and verifies jobs automatically; for the method details of your setup, contact sales to confirm what fits your environment."
        ],
        "bullets": [
          "Do we have file-level access to the database host?",
          "Which recoveries do we perform most often?",
          "How large will the database be in a year?",
          "Who can restore each type under pressure?"
        ]
      },
      {
        "heading": "Common mistakes with each type",
        "body": [
          "With logical backups, the typical mistakes are forgetting objects outside the dumped database, such as roles or users, and underestimating how long a restore takes when indexes must be rebuilt. With physical backups, the usual problems are inconsistent copies taken without the right database coordination and restores that fail because the target version or configuration differs.",
          "Both types share one failure: they are rarely tested on realistic data sizes. A restore that took minutes when the database was small may take hours a year later. Re-timing restores periodically keeps recovery estimates honest."
        ],
        "bullets": [
          "Logical: missing global objects, slow index rebuilds.",
          "Physical: inconsistent copies, version mismatches.",
          "Both: untested restore times on current data size."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can logical and physical backups be mixed in one strategy?",
        "a": "Yes, and many teams do. A common pattern is physical backups for fast full recovery combined with periodic logical dumps for portability and granular restores. The important thing is to document which backup to use for which situation and to test restores of both, since each has different steps and requirements."
      },
      {
        "q": "Are logical backups slower to restore?",
        "a": "Often, yes, for large databases. Restoring a logical dump means re-inserting rows and rebuilding indexes, which takes time proportional to the data size. Physical restores copy files back and can be faster for large datasets. For smaller databases the difference may not matter, so measure it on your own data rather than assuming."
      }
    ]
  },
  "backing-up-mysql-explained": {
    "sections": [
      {
        "heading": "Choosing a MySQL approach by situation",
        "body": [
          "For a small or medium database on a managed host, a scheduled logical dump is usually the simplest reliable choice. With InnoDB tables, a dump taken in a single transaction gives a consistent view without long table locks. For larger self-managed databases, physical backup tools that copy InnoDB files while the server runs may shorten both backup and restore times.",
          "If you need to recover close to a specific moment, binary logs come into play. Keeping them and copying them off the server lets you replay changes after the last full backup. That adds operational work, so it is worth doing only when the business needs a tighter recovery point than the backup schedule alone provides."
        ],
        "bullets": [
          "Managed host, modest size: scheduled logical dumps.",
          "Large self-managed server: consider physical backups.",
          "Tight recovery point: add binary log retention.",
          "Mixed storage engines: check consistency for non-InnoDB tables."
        ]
      },
      {
        "heading": "Common MySQL backup mistakes",
        "body": [
          "A frequent mistake is dumping only application tables and forgetting stored routines, triggers, events or user accounts. Restoring then appears to succeed, but the application fails on a missing procedure or permission. Another is mixing MyISAM and InnoDB tables and assuming a single-transaction dump keeps them consistent; it does not for non-transactional engines.",
          "Character set issues also cause trouble. A dump restored with a different default character set can quietly mangle text. Testing a restore into a clean server, and comparing a few rows containing non-ASCII text, catches this early. Data Safeguard's Restore Guide gives your team a place to start the recovery steps, and Backup History shows which dump you are restoring."
        ],
        "bullets": [
          "Missing routines, triggers and events.",
          "Non-transactional tables in a single-transaction dump.",
          "Character set mismatches on restore.",
          "Backup user missing privileges for some objects."
        ]
      },
      {
        "heading": "Questions to ask before your next MySQL incident",
        "body": [
          "A short set of questions reveals whether a MySQL backup setup is ready. Do we know which storage engines are in use, and are all tables covered consistently? Does the backup user have every privilege the dump needs? Have we restored a recent backup into a clean server in the last quarter?",
          "Also ask about recovery after the last backup. If the business would lose several hours of orders between nightly backups, is that acceptable, or should the schedule be tighter or binary logs be retained? Answering these in a calm moment is much easier than during an outage."
        ],
        "bullets": [
          "Which engines and objects are in the database?",
          "Does the backup user have enough privileges?",
          "When did we last restore successfully?",
          "Is the gap between backups acceptable?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should I back up the mysql system database?",
        "a": "It depends on how you manage users and grants. If accounts are created by automation or infrastructure code, you can recreate them and may not need the system schema in the backup. If users and grants were created by hand, back them up or export the grants separately, since restoring data without the right accounts leaves the application unable to connect."
      },
      {
        "q": "How do I check a MySQL dump is complete?",
        "a": "Restore it into a separate server and compare table counts, row counts for key tables, and the presence of routines, views and triggers against production. Then run the application or a set of queries it depends on. A dump that ends without an error message can still be incomplete if the backup user lacked privileges, so a restore is the real check."
      }
    ]
  },
  "backing-up-postgresql-explained": {
    "sections": [
      {
        "heading": "Step by step: a dependable pg_dump routine",
        "body": [
          "A simple, reliable routine for many teams starts with a dedicated backup role that can read every object in the database. Use the custom or directory dump format so you can restore selectively later. Schedule the dump during a quiet period, and back up global objects such as roles separately, since a per-database dump does not include them.",
          "After each run, check that the job succeeded and the output size looks reasonable compared with previous runs. On a regular cadence, restore into a fresh instance with the same major version and run a few application queries. In Data Safeguard, the schedule and retention are set per project, failures trigger email alerts, and the Restore Guide supports the recovery side."
        ],
        "bullets": [
          "Create a dedicated backup role with read access.",
          "Use a dump format that supports selective restore.",
          "Capture roles and other globals separately.",
          "Watch size trends and restore regularly."
        ]
      },
      {
        "heading": "Restore considerations specific to PostgreSQL",
        "body": [
          "PostgreSQL restores have a few traps. Extensions used in production must be available on the target server, or objects that depend on them will fail to restore. Ownership and permissions reference roles by name, so those roles should exist before you restore the data. Large restores benefit from parallel jobs when the format supports it.",
          "Version also matters. Restoring a dump into a newer major version is normally supported and is a common upgrade path, while restoring into an older version may fail. Recording the source version alongside each backup saves guesswork during an incident.",
          "Collation and locale settings deserve a note as well. If the target server uses a different default locale, text sorting and some indexes can behave differently after restore. Creating the target database with the same encoding and locale as the source avoids subtle problems that may not show up until users notice odd ordering."
        ],
        "bullets": [
          "Install required extensions on the target first.",
          "Create roles before restoring owned objects.",
          "Use parallel restore for large databases where possible.",
          "Note the source PostgreSQL version with the backup."
        ]
      },
      {
        "heading": "Questions to review with your team",
        "body": [
          "Before relying on a PostgreSQL backup setup, confirm a few basics together. Are roles and other global objects backed up somewhere? Which extensions does production use, and are they documented for the restore target? Does the backup role still have read access to every schema, including ones added recently?",
          "Then check the recovery side. Does everyone on call know where the Restore Guide and runbook are? Has anyone restored onto the current major version? Has the restore been timed since the database last grew significantly? Gaps found here are cheap to fix compared with gaps found during an outage."
        ],
        "bullets": [
          "Globals and roles covered?",
          "Extensions documented for the target?",
          "Backup role access current for new schemas?",
          "Restore timed on current data size?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should I dump each PostgreSQL database separately?",
        "a": "Generally yes. Separate dumps per database let you restore one without touching others and make it easier to apply different schedules or retention. Pair them with a separate export of global objects such as roles. A single cluster-wide plain-text dump is simpler to create but harder to restore selectively."
      },
      {
        "q": "Why does my restore fail with permission errors?",
        "a": "The most common causes are missing roles on the target server, a restoring user without enough privileges, or extensions that require elevated rights to create. Create the roles first, restore as a sufficiently privileged user, and check that extensions are installed. Some teams restore without ownership information and reassign ownership afterwards to avoid these errors."
      }
    ]
  },
  "backing-up-mongodb-explained": {
    "sections": [
      {
        "heading": "Step by step: a basic mongodump routine",
        "body": [
          "For many small and medium deployments, a scheduled logical dump is the most approachable starting point. Create a dedicated user with the built-in backup role or equivalent read permissions, connect to a secondary member of the replica set where possible, and include the oplog option when dumping a replica set so the output reflects a consistent point.",
          "After each run, check that the job completed and that the output size is in line with previous runs. Restore periodically into a separate instance and compare document counts for the most important collections. In Data Safeguard, MongoDB is a supported source, schedules and retention are set per project, and failed jobs trigger email alerts so a broken dump does not go unnoticed."
        ],
        "bullets": [
          "Use a dedicated user with backup-level permissions.",
          "Prefer reading from a secondary in a replica set.",
          "Capture the oplog for a consistent dump of a replica set.",
          "Compare collection counts after test restores."
        ]
      },
      {
        "heading": "Common MongoDB backup mistakes",
        "body": [
          "One common mistake is backing up a single shard or a single member and assuming the whole cluster is covered. Sharded clusters need coordinated backups across shards and the config servers, which is considerably more involved than dumping a replica set. Another is forgetting users and roles defined in the admin database, which leaves restored data inaccessible to the application.",
          "Schema-free data also hides problems. A restore can succeed while documents written by an old application version look different from what the current code expects. Running a few application queries against a restored copy catches this far earlier than a document count alone."
        ],
        "bullets": [
          "Partial coverage of sharded clusters.",
          "Missing users and roles from the admin database.",
          "No application-level check after restoring.",
          "Dumps taken from a lagging secondary."
        ]
      },
      {
        "heading": "Questions to ask your team",
        "body": [
          "Before relying on MongoDB backups, agree on a few answers. Is the deployment a standalone server, a replica set or a sharded cluster, and does the backup method match? Which collections are irreplaceable, and which can be rebuilt from other systems? How long would restoring the full dataset take today?",
          "Also check who can reach the backups. Restored MongoDB data often contains user records and application secrets. In Data Safeguard, per-role permissions control who can download backups, and the audit log shows who did.",
          "Finally, agree where MongoDB backups fit in the wider plan. If the application also stores files in object storage or code in GitHub, a MongoDB restore on its own may not bring the product back. Listing dependencies next to each source keeps recovery planning realistic."
        ],
        "bullets": [
          "Does the method match the deployment topology?",
          "Which collections matter most?",
          "How long does a full restore take now?",
          "Who can download backup files?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should I back up MongoDB from the primary or a secondary?",
        "a": "A secondary is usually preferred because it keeps backup load away from the node handling writes. Make sure the secondary is healthy and not lagging far behind, since a lagging member produces an older backup than you expect. For small deployments where load is not a concern, backing up from the primary is also acceptable."
      },
      {
        "q": "Do I need to back up the config servers in a sharded cluster?",
        "a": "Yes. The config servers hold metadata about how data is distributed across shards. Without a consistent copy of that metadata, restoring the shards alone may not reproduce a working cluster. Sharded cluster backup is a specialised task, so follow the database vendor's guidance and test the full restore path."
      }
    ]
  },
  "why-back-up-git-repositories": {
    "sections": [
      {
        "heading": "Worked example: an organization loses access",
        "body": [
          "Imagine a company whose GitHub organization owner account is compromised. The attacker removes members, deletes several repositories and force-pushes over the default branch of others. Developers still have local clones, but nobody is sure which clone is the most complete, and none of them include issues, pull request discussions or wiki pages.",
          "With a scheduled repository backup stored outside GitHub, recovery becomes a known procedure: pick the most recent backup from before the incident, restore the repositories to a new organization or the recovered one, and compare against developers' clones for any very recent work. Without it, recovery is a scramble across laptops.",
          "The same reasoning applies to quieter failures. A well-meaning cleanup script that deletes stale repositories, a mistaken transfer of a repository to another account, or a billing problem that suspends an organization can all remove access without any attacker involved. Each of these is far easier to handle when a recent copy exists somewhere you control."
        ],
        "bullets": [
          "Account compromise can delete or rewrite many repositories at once.",
          "Local clones are incomplete and inconsistent.",
          "A separate scheduled backup gives a clear recovery point."
        ]
      },
      {
        "heading": "A checklist for repository backup coverage",
        "body": [
          "Repository counts grow quietly. New services, experiments and forks appear, and backup coverage often lags behind. A periodic check compares the list of repositories in the organization against the list being backed up, and flags any that are missing.",
          "In Data Safeguard, GitHub is a supported source and repositories appear in their own Repositories area, which makes it simpler to see what is covered. Pair that with a rule in your team process: when a repository is created, adding it to backups is part of the setup, just like adding CI."
        ],
        "bullets": [
          "Compare organization repositories with backed-up repositories monthly.",
          "Add backups to the new-repository checklist.",
          "Include archived repositories that still hold important history.",
          "Check the backup token still has access after permission changes."
        ]
      },
      {
        "heading": "Common mistakes with repository backups",
        "body": [
          "A frequent mistake is using a personal access token tied to one engineer. When that person leaves or their access changes, backups silently stop. Another is backing up only the default branch, which misses release branches and tags that matter for hotfixes.",
          "Teams also forget that a backup token is itself sensitive. Data Safeguard stores credentials write-only, so they cannot be read back from the app after saving, which reduces the chance of a token leaking through the backup tool.",
          "Finally, include repository backups in the same reviews as database backups. They tend to be treated as an afterthought because Git feels inherently safe, but the organization, its permissions and its non-code content are just as exposed to mistakes and compromise."
        ],
        "bullets": [
          "Tokens tied to individual people.",
          "Only the default branch backed up.",
          "No alert when repository backups fail."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should forks be backed up?",
        "a": "Back up forks only if they contain work that does not exist elsewhere, such as internal patches to an open-source project. Forks that simply mirror an upstream project can be recreated. Making the decision explicit avoids both wasted storage and the surprise of losing a fork that quietly became important."
      },
      {
        "q": "What credential should a repository backup use?",
        "a": "Use a credential owned by the organization rather than an individual, with read access limited to the repositories being backed up. Rotate it on a schedule and when people with access leave. Store it in a place where it cannot be casually viewed, and confirm backups still succeed after each rotation."
      }
    ]
  },
  "object-storage-for-backups": {
    "sections": [
      {
        "heading": "Step by step: preparing a bucket for backups",
        "body": [
          "Setting up a bucket specifically for backups is worth a little care. Create it in an account separate from production where possible, block public access, and enable encryption. Create a dedicated identity for the backup process with permission to write to that bucket and nothing else, so a leak of that credential cannot reach other data.",
          "Decide how lifecycle rules and versioning interact with your backup retention. If the backup tool prunes old backups according to its own retention policy, an aggressive lifecycle rule on the bucket can remove files sooner than expected. Document both settings side by side so nobody changes one without the other.",
          "Finally, write the bucket's purpose and ownership into its tags or description. Months later, someone cleaning up unused resources should be able to see immediately that the bucket holds backups and who to ask before touching it. That small step prevents a surprising number of accidental deletions."
        ],
        "bullets": [
          "Use a dedicated bucket, ideally in a separate account.",
          "Block public access and enable encryption.",
          "Give the backup identity only the permissions it needs.",
          "Align lifecycle rules with the backup retention policy."
        ]
      },
      {
        "heading": "Common mistakes with backup buckets",
        "body": [
          "The most damaging mistake is giving the production application or a broad admin role delete access to the backup bucket. If that role is compromised, the attacker can remove backups as easily as production data. Another is leaving the bucket in the same account as everything else, so a single account lockout affects both.",
          "Cost surprises are common too. Retrieval and request charges, or early deletion fees on colder tiers, can make restores more expensive than expected. Read the provider's pricing for the tier you choose before relying on it.",
          "Another quiet problem is a lack of monitoring on the bucket itself. If the backup identity's permissions are changed or the bucket's policy is edited, writes may start failing. Backup failure alerts usually catch this, but reviewing bucket policy changes during regular access reviews adds a second line of defence."
        ],
        "bullets": [
          "Broad roles with delete access to backups.",
          "Backups and production in one account.",
          "Lifecycle rules that conflict with retention.",
          "Unplanned retrieval costs on cold tiers."
        ]
      },
      {
        "heading": "How object storage fits Data Safeguard",
        "body": [
          "Data Safeguard lists Amazon S3 as a supported source, and Google Drive and DigitalOcean appear as storage targets in the app. Backups are encrypted at rest with AES-256-GCM, and storage use is shown in the Plan & Usage area against your plan limits.",
          "For specific questions about which buckets or providers can be used as destinations for your setup, contact sales to confirm, since the right arrangement depends on your environment and plan."
        ],
        "bullets": [
          "Amazon S3 is supported as a source.",
          "Google Drive and DigitalOcean appear as storage targets.",
          "Contact sales to confirm destination options for your setup."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should backup buckets use object lock?",
        "a": "Object lock, where available, prevents objects from being deleted or overwritten for a set period, which can protect backups from attackers and mistakes. It also means you cannot remove backups early, even legitimately, so align its duration with your retention policy. Test the behaviour in a non-production bucket before applying it widely."
      },
      {
        "q": "How should backup files in a bucket be named?",
        "a": "Use a predictable structure that includes the source, environment and timestamp, so that people can find the right backup quickly during an incident. Consistent naming also makes lifecycle rules and audits easier. If a backup tool manages naming for you, document its pattern in your runbook."
      }
    ]
  },
  "encryption-at-rest-explained": {
    "sections": [
      {
        "heading": "Worked example: what encryption at rest stops",
        "body": [
          "Suppose a backup file is copied out of a storage bucket because of a misconfigured permission. If the file is encrypted at rest and the attacker does not have the key, the copy is unreadable. The incident is still serious and must be investigated, but customer data has not been exposed in plain form.",
          "Now suppose instead that an attacker logs in with a valid account that is allowed to download backups. The platform decrypts data for authorised users, so encryption at rest does not help here. That is why encryption is paired with access control, write-only credentials and an audit log rather than treated as the whole answer.",
          "A third case is a lost or decommissioned disk. When storage hardware is retired or misplaced, encryption at rest ensures that whatever data remains on it cannot be read without the key. This is one of the oldest reasons for encrypting stored data and still applies to backup storage today."
        ],
        "bullets": [
          "Stolen storage files: encryption at rest helps.",
          "Valid but misused accounts: access control and auditing help.",
          "Leaked database passwords: credential handling helps."
        ]
      },
      {
        "heading": "A checklist for evaluating encryption claims",
        "body": [
          "When any vendor says data is encrypted at rest, a few follow-up questions separate solid practice from marketing. Which algorithm and mode are used? Where are keys stored, and who can access them? Is every copy encrypted, including temporary files and downloads? Are credentials for your data sources encrypted too, and can they be read back?",
          "Data Safeguard's verified answers are that backups are encrypted at rest with AES-256-GCM and that credentials are write-only. For details about key management in your deployment, contact sales to confirm."
        ],
        "bullets": [
          "Algorithm and mode stated clearly.",
          "Key storage and access explained.",
          "Coverage of all copies, including the primary store.",
          "Handling of source credentials."
        ]
      },
      {
        "heading": "Responsibilities that stay with your team",
        "body": [
          "Encryption at rest on the platform does not cover copies your team makes elsewhere. A backup downloaded to a laptop, uploaded to a shared drive, or restored into a test database is protected only by whatever controls exist in that new location.",
          "Set simple rules: download backups only when needed, store them on encrypted devices, delete them when the task is done, and restrict who can download in the first place. Per-role permissions and the audit log in Data Safeguard support those rules by limiting and recording downloads.",
          "It also helps to write these rules into onboarding and offboarding material. New engineers should learn early that a restored copy on their machine carries the same sensitivity as production, and departing engineers should confirm they hold no local backup files before their access is removed."
        ],
        "bullets": [
          "Limit who can download backups.",
          "Use encrypted devices for any local copies.",
          "Delete restored test copies when finished."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is encryption at rest the same as encryption in transit?",
        "a": "No. Encryption at rest protects stored data, such as files in a bucket or on disk. Encryption in transit protects data moving across a network, typically using TLS. Backups need both: data should be protected while it travels from the source and while it sits in storage. Ask about each separately when evaluating a tool."
      },
      {
        "q": "Can I add my own encryption on top?",
        "a": "Some teams encrypt data themselves before it reaches any backup system, which adds protection if the platform is compromised. The trade-off is key management: if you lose your own keys, the backups are unrecoverable. If you consider this, document key storage and recovery carefully and test a full restore."
      }
    ]
  },
  "why-credentials-should-be-write-only": {
    "sections": [
      {
        "heading": "Worked example: a compromised dashboard session",
        "body": [
          "Imagine an engineer's browser session for a backup tool is hijacked. If stored database passwords can be viewed in the interface, the attacker can copy them and connect directly to production databases, bypassing the backup tool entirely. The incident has grown from one account to every connected system.",
          "With write-only credentials, the attacker sees only that a credential exists. They cannot read it back, so production databases are not directly exposed through the tool. The session still needs to be revoked and the activity reviewed, but the blast radius is much smaller.",
          "The same logic applies to insiders. A team member who can view stored credentials can copy them before leaving, and nobody may notice. Write-only storage removes that temptation and that risk, so offboarding becomes a matter of removing the person's access rather than rotating every secret they might have seen."
        ],
        "bullets": [
          "Readable credentials turn one compromise into many.",
          "Write-only storage keeps secrets out of view.",
          "The audit log shows what the session did."
        ]
      },
      {
        "heading": "Step by step: adding a source with a write-only credential",
        "body": [
          "Start by creating a dedicated database user or token for backups with the minimum access needed. Generate the password or token in a secrets manager or a password tool, not in a chat message or a ticket. Enter it into the backup tool once and let the first backup run confirm it works.",
          "Then remove any temporary copies of the secret, such as a notes file or clipboard history. Keep the authoritative copy in your secrets manager so it can be rotated later. In Data Safeguard, credentials are write-only, so the tool will not show them again, which is exactly why the secrets manager copy matters."
        ],
        "bullets": [
          "Create a dedicated, least-privilege credential.",
          "Generate and store it in a secrets manager.",
          "Enter it once and confirm with a backup run.",
          "Clean up temporary copies."
        ]
      },
      {
        "heading": "Common mistakes around credentials",
        "body": [
          "Teams sometimes reuse the application's own database user for backups because it is convenient. That gives the backup path far more access than it needs and makes rotation harder, since changing the password affects the application too. Another mistake is sharing credentials over chat, which leaves copies in message history indefinitely.",
          "A third mistake is assuming write-only means no further care is needed. Credentials still need rotation, and offboarding should include reviewing which ones a departing person may have seen.",
          "Finally, some teams store backup credentials in the same secrets manager entry as the application credentials, then rotate one and forget the other. Keeping them as separate, clearly labelled entries makes rotation procedures clearer and reduces surprises."
        ],
        "bullets": [
          "Reusing application credentials for backups.",
          "Sharing secrets over chat or email.",
          "Skipping rotation after staff changes."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can I update a write-only credential?",
        "a": "Yes, write-only means the value cannot be read back, not that it cannot be replaced. You enter a new value to overwrite the old one, typically during rotation. After updating, run or wait for a backup to confirm the new credential works, and check Backup History for the result."
      },
      {
        "q": "Who should be allowed to change backup credentials?",
        "a": "Limit it to a small group who own the backup setup, usually administrators or platform engineers. Changing a credential can break backups or redirect them, so it is a sensitive action. Use role permissions to restrict it, and review the audit log for credential changes during regular access reviews."
      }
    ]
  },
  "multi-tenant-isolation-models": {
    "sections": [
      {
        "heading": "Worked example: one bug, three models",
        "body": [
          "Consider a bug in a query that forgets to filter by tenant. In a shared-table model, that query can return rows belonging to other customers, and the only protection is the filter that was just forgotten. In a separate-schema model, the query might still reach another schema if the connection has broad permissions. In a separate-database model, the connection is usually scoped to one tenant's database, so the bug cannot see other customers' data.",
          "The example shows why the isolation model matters for sensitive systems like backup platforms. Stronger boundaries turn a potential data leak into a contained error.",
          "The same applies to operational mistakes. A migration run against the wrong tenant, or a cleanup job with an incorrect filter, is limited to one database when tenants are separated. With shared tables, the same mistake can touch every customer at once, and recovering only the affected rows from a backup becomes a delicate operation."
        ],
        "bullets": [
          "Shared tables: isolation depends on every query being correct.",
          "Separate schemas: isolation depends on permissions per schema.",
          "Separate databases: isolation is enforced at the connection level."
        ]
      },
      {
        "heading": "How Data Safeguard approaches isolation",
        "body": [
          "Data Safeguard uses a dedicated, isolated database per organization. That places each organization's metadata, such as projects, schedules and audit records, in its own database rather than in shared tables alongside other customers.",
          "Isolation is one layer among several. Within an organization, per-role permissions decide who can do what, backups are encrypted at rest with AES-256-GCM, and the audit log records activity. For deeper architectural questions, such as how isolation is operated in your plan, contact sales to confirm."
        ],
        "bullets": [
          "A dedicated database per organization.",
          "Role permissions within each organization.",
          "Encryption at rest and an audit log on top."
        ]
      },
      {
        "heading": "Decision criteria when building your own product",
        "body": [
          "If you are designing a multi-tenant product yourself, the choice of model depends on tenant count, data sensitivity and operational capacity. Many small tenants with low sensitivity often fit shared tables with strong safeguards. Fewer, larger or more sensitive tenants may justify separate databases despite the extra work of migrations and monitoring.",
          "Backup design follows the model. With a database per tenant, you can back up and restore one tenant without touching others. With shared tables, restoring one tenant means extracting their rows from a full backup, which is slower and riskier.",
          "Whatever model you choose, write it down and explain it to the team. Engineers new to the codebase should understand where tenant boundaries are enforced, because many isolation bugs come from people who did not know which layer was responsible."
        ],
        "bullets": [
          "How many tenants, and how large?",
          "How sensitive is each tenant's data?",
          "Can we restore one tenant independently?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Does a database per tenant make backups harder?",
        "a": "It means more databases to schedule and monitor, which adds operational work. In exchange, each tenant can be backed up and restored independently, retention can differ by tenant, and a problem with one tenant's backup does not affect others. Automation and per-project schedules make the extra volume manageable."
      },
      {
        "q": "Can one tenant's restore affect another tenant?",
        "a": "In a shared-table model, restoring data for one tenant risks overwriting or mixing rows from others unless it is done very carefully. In a database-per-tenant model, a restore targets only that tenant's database, so other tenants are unaffected. This is one of the practical benefits of stronger isolation."
      }
    ]
  },
  "rbac-for-backup-platforms": {
    "sections": [
      {
        "heading": "Worked example: roles for a twelve-person team",
        "body": [
          "Picture a team of twelve: two platform engineers, eight application developers, a support lead and an engineering manager. The platform engineers need to manage sources, schedules, credentials and members. Developers need to see whether backups ran and occasionally help with restores. The support lead needs visibility into status for customer questions. The manager wants reports.",
          "A sensible split gives full administrative rights to the two platform engineers, operational read and restore support to a few senior developers, read-only visibility to the rest, and report access for the manager. Nobody gets more than their work needs, and destructive actions stay with a small group.",
          "Revisit the split when the team changes. If a developer moves into an on-call rotation, they may need restore support permissions. If the support lead changes roles, their access should change too. Treating role assignments as part of team changes, not as a separate security project, keeps them accurate."
        ],
        "bullets": [
          "Admins: sources, credentials, schedules, members.",
          "Operators: monitoring and restore support.",
          "Viewers: status and history only.",
          "Managers: reports and the weekly digest."
        ]
      },
      {
        "heading": "Step by step: rolling out RBAC to an existing team",
        "body": [
          "Start by listing who currently has access and what they actually do. Most teams find several people with admin rights who only ever look at backup status. Draft roles from those real activities, then share the proposed changes before applying them so nobody is surprised by a missing permission during an incident.",
          "Apply the changes, then check the audit log over the following weeks for failed or unexpected actions that suggest a role is too narrow. In Data Safeguard, the Members and Access Control areas handle invites and role permissions, and the Audit Log records changes."
        ],
        "bullets": [
          "Inventory current access and real activity.",
          "Draft roles from actual tasks.",
          "Communicate before applying.",
          "Adjust based on the audit log."
        ]
      },
      {
        "heading": "Common RBAC mistakes",
        "body": [
          "The most common mistake is making everyone an admin to avoid friction. It feels efficient until an accidental deletion or a compromised account shows how much one person could change. Another is never removing access after role changes, so permissions accumulate over time.",
          "A third is forgetting emergency access. If only one person can restore production and they are unavailable, recovery stalls. Plan for at least two people with each critical permission.",
          "Another mistake is designing roles around job titles instead of tasks. Titles change and vary between teams, while tasks such as viewing status, managing credentials or downloading backups are stable. Roles built around tasks are easier to explain, review and keep current."
        ],
        "bullets": [
          "Everyone made an admin.",
          "Permissions never removed after role changes.",
          "A single person holding critical rights."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should contractors get access to the backup platform?",
        "a": "Only if their work requires it, and then with the narrowest role that fits and a planned end date. Contractors often need status visibility rather than download or credential rights. Review their access when the engagement ends and remove it promptly, checking the audit log for their recent activity."
      },
      {
        "q": "How do roles relate to projects?",
        "a": "Projects group sources, schedules and retention, while roles decide what people can do. Together they let you shape access around how your organization is structured. For the exact way permissions can be scoped in your plan, contact sales to confirm."
      }
    ]
  },
  "audit-logs-why-they-matter": {
    "sections": [
      {
        "heading": "Worked example: investigating a missing backup",
        "body": [
          "A team notices that last week's backups for one database are missing. Without an audit log, the investigation relies on memory and guesswork. With one, an engineer can filter for that project and see that a retention policy was shortened two days earlier by a specific member, which pruned the older backups.",
          "The log does not fix the problem, but it turns a mystery into a clear sequence of events. The team can restore the intended policy, talk to the person involved about why it changed, and decide whether retention changes should require approval in future.",
          "The same approach works for questions that are not incidents at all. When a client asks who downloaded their backups last quarter, or a manager wants to know when a schedule was last changed, the audit log answers in minutes. That routine usefulness is what keeps teams in the habit of checking it."
        ],
        "bullets": [
          "Filter by project and time window.",
          "Identify who changed what, and when.",
          "Use the findings to adjust process as well as settings."
        ]
      },
      {
        "heading": "A monthly audit log review checklist",
        "body": [
          "A short monthly review catches problems before they grow. Look for new members and role changes, credential updates, schedule or retention changes, and any downloads of backups. For each, ask whether it was expected and whether someone can explain it.",
          "Keep the review brief and consistent. A checklist and a note of findings are enough. Data Safeguard keeps a complete activity and audit log, which makes these checks practical without building your own logging."
        ],
        "bullets": [
          "New members and role changes.",
          "Credential updates.",
          "Schedule and retention changes.",
          "Backup downloads and restores.",
          "Anything unexpected, with a follow-up owner."
        ]
      },
      {
        "heading": "Common mistakes with audit logs",
        "body": [
          "The biggest mistake is collecting logs and never reading them. A log that nobody checks only helps after the fact. Another is giving shared accounts to several people, which makes the log say that the shared account did something without showing who.",
          "Teams also forget to include audit log review in incident response. When something goes wrong, the log should be one of the first places to look, so make sure responders know where it is and have access to it.",
          "Finally, avoid treating the audit log only as a security tool. It also documents operational decisions, such as when retention was extended or a new project was added, which helps future team members understand why the setup looks the way it does."
        ],
        "bullets": [
          "Logs collected but never reviewed.",
          "Shared accounts hiding individual actions.",
          "Responders without access to the log."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What should we do if the audit log shows something unexpected?",
        "a": "Start by asking the person involved, since many surprises have simple explanations. If the action cannot be explained, treat it as a possible security incident: review the account's other activity, consider suspending its access, rotate any credentials it touched, and check that backups are still intact. Record what you found and what you changed."
      },
      {
        "q": "Can audit logs help with client or auditor questions?",
        "a": "Yes. When a client or auditor asks who can access backups or whether changes are controlled, the audit log provides concrete evidence rather than assurances. Exporting or summarising relevant entries for a period, alongside your role definitions, usually answers these questions clearly. Consult your compliance team on what evidence they need."
      }
    ]
  },
  "alerting-on-backup-failures": {
    "sections": [
      {
        "heading": "Step by step: building an alert response routine",
        "body": [
          "Alerts only help if someone acts on them. Define who receives backup failure alerts for each project, and who is the backup if that person is away. Write a short first-response checklist: open Backup History, read the failure, check whether the source is reachable and whether the credential still works, then rerun or fix.",
          "Agree on a time expectation. For a critical database, a failed nightly backup should be looked at the next morning at the latest. For less critical sources, a day or two may be fine. Writing this down prevents alerts from piling up because nobody felt responsible.",
          "Close the loop by reviewing failures monthly. Group them by cause, such as credential problems, network issues or source changes, and look for patterns. A cause that appears repeatedly usually points to a process gap, like rotations that skip the backup credential, which is better fixed once than handled by alerts forever."
        ],
        "bullets": [
          "Name a primary and backup recipient per project.",
          "Write a first-response checklist.",
          "Set response expectations by criticality.",
          "Record the cause of each failure."
        ]
      },
      {
        "heading": "Worked example: a failure caused by credential rotation",
        "body": [
          "A team rotates a database password on Friday afternoon but forgets the backup credential. That night the backup fails and an email alert goes out. Because the alert goes to a shared team address and nobody is on rotation, it sits until Monday, leaving the database without a fresh backup for the weekend.",
          "The fixes are simple. Add a step to the rotation procedure that updates the backup credential and confirms the next run. Route alerts to a named person with a clear backup. Use the weekly digest to spot any failure that slipped through."
        ],
        "bullets": [
          "Include backup credentials in rotation checklists.",
          "Route alerts to accountable people.",
          "Use digests as a safety net, not the main signal."
        ]
      },
      {
        "heading": "How Data Safeguard alerts fit a wider setup",
        "body": [
          "Data Safeguard sends email alerts on failures, storage-quota warnings and a weekly digest, and supports reports and scheduled reports. Those cover the most common signals that a backup setup needs attention.",
          "Many teams also forward important emails into their team chat or incident tool through their own mail rules. Whatever routing you choose, test it occasionally by checking that a recent alert reached the right people.",
          "Whatever the routing, keep the number of recipients small and named. A failure email that lands with one accountable person and one alternate gets acted on far more reliably than one sent to a large list, where everyone assumes someone else has already looked."
        ],
        "bullets": [
          "Email alerts on failures.",
          "Storage-quota warnings.",
          "Weekly digest and scheduled reports."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should backup alerts page someone at night?",
        "a": "For most teams, no. A failed backup is important but rarely needs a response at 3am, because production is still running and the next run or a manual rerun can catch up. Paging is usually reserved for outages. An exception might be a critical system with a very tight recovery point, where a missed backup matters within hours."
      },
      {
        "q": "How do we test that alerts actually arrive?",
        "a": "Periodically confirm that recent failure emails reached the intended people, and check spam filters and mail rules when team members change. Some teams deliberately break a non-critical test job to confirm the alert path end to end. Record the test so you know when it was last checked."
      }
    ]
  },
  "storage-quotas-and-cost-control": {
    "sections": [
      {
        "heading": "Worked example: estimating storage before it surprises you",
        "body": [
          "Suppose a database produces a compressed backup of around a few gigabytes, backups run daily, and retention keeps thirty days. Storage for that one source is roughly thirty times one backup, plus growth as the database grows. Add other sources the same way, then compare the total with your plan limit.",
          "Repeating the estimate every quarter, using real sizes from Backup History, shows when you will approach the limit. That gives time to adjust retention, clean up unneeded sources, or move to a larger plan, rather than reacting to a warning.",
          "Remember that backup sizes are not fixed. A new feature that stores more data, a table that starts logging events, or a large customer import can change backup size quickly. When planning, look at the trend over recent weeks rather than a single backup, and leave headroom for growth you cannot predict yet."
        ],
        "bullets": [
          "Size of one backup times the number retained.",
          "Add expected growth for the next few months.",
          "Sum across sources and compare with the plan limit.",
          "Repeat quarterly with real sizes."
        ]
      },
      {
        "heading": "Choosing a plan by storage needs",
        "body": [
          "Data Safeguard plans include storage allowances: Free at 10 GB with 3 databases and 3 members, Pro at $49 per month with 250 GB, 15 databases and 15 members, Business at $199 per month with 500 GB, 30 databases and 50 members, and Enterprise with custom, unlimited limits plus SSO/SAML, SLA and onboarding.",
          "Use your storage estimate alongside database and member counts to choose. If you are near a limit on one dimension, check whether trimming unneeded backups or projects is sensible before upgrading. The Plan & Usage area shows current consumption."
        ],
        "bullets": [
          "Free: 3 databases, 10 GB, 3 members.",
          "Pro: 15 databases, 250 GB, 15 members.",
          "Business: 30 databases, 500 GB, 50 members.",
          "Enterprise: custom and unlimited."
        ]
      },
      {
        "heading": "Common cost control mistakes",
        "body": [
          "The most common mistake is cutting retention on critical data to save a small amount of storage. The savings are often minor compared with the cost of being unable to recover. A better first step is removing backups of disposable environments, duplicate sources and abandoned projects.",
          "Another mistake is ignoring storage-quota warnings until backups are affected. Treat a warning as a planning prompt and decide on an action within days.",
          "Teams also overlook sources that nobody uses any more. An old staging database or a repository for a retired product may still be backed up daily. A short review of the source list, with owners confirming each one, often frees more storage than any retention change."
        ],
        "bullets": [
          "Cutting critical retention first.",
          "Backing up disposable environments at full retention.",
          "Ignoring quota warnings."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who should own backup storage costs?",
        "a": "Usually the team that owns the backup platform, with input from the owners of each data source. Making costs visible per project helps owners see the effect of their schedules and retention. A quarterly review between platform and product owners keeps spending aligned with what each system actually needs."
      },
      {
        "q": "Does compression always reduce costs?",
        "a": "Compression usually reduces storage and transfer size, often substantially for text-heavy database dumps. It uses CPU time during backup and restore, and data that is already compressed, such as images, gains little. Measure the effect on your own backups rather than assuming a particular ratio."
      }
    ]
  },
  "ransomware-and-backups": {
    "sections": [
      {
        "heading": "Step by step: recovering after a ransomware incident",
        "body": [
          "Recovery after ransomware starts before any restore. First contain the incident: isolate affected systems, revoke compromised accounts and credentials, and involve whoever handles security incidents in your organization. Restoring into an environment the attacker still controls only gives them a second chance.",
          "Next, identify a clean recovery point. Attackers sometimes sit in systems for a while before acting, so the newest backup may already contain tampered data or planted access. Use the audit log, Backup History and application logs to estimate when the compromise began, and choose a backup from before that time.",
          "Then restore into a clean environment, verify data and application behaviour, rotate every credential the attacker may have touched, and only then reconnect users. Document each step as you go, since the record will matter for later reviews and for anyone you need to notify."
        ],
        "bullets": [
          "Contain first, restore second.",
          "Estimate when the compromise began.",
          "Choose a backup from before that point.",
          "Restore into a clean environment and rotate credentials.",
          "Keep a written timeline of the response."
        ]
      },
      {
        "heading": "A readiness checklist for ransomware",
        "body": [
          "Most of the work that decides whether recovery succeeds happens long before an attack. Backups need to be stored separately from production credentials, kept long enough to reach back before a quiet compromise, and restorable by people who have practised it.",
          "Use a short checklist each quarter. Data Safeguard features support several items: encryption at rest with AES-256-GCM, write-only credentials, per-role permissions, an audit log, and email alerts on failures. The remaining items, such as separation of accounts and practised restores, depend on how your team uses those tools."
        ],
        "bullets": [
          "Backups stored outside the production account.",
          "Delete rights on backups limited to a small group.",
          "Retention long enough to predate a slow compromise.",
          "A restore drill completed recently.",
          "Alerts and the audit log reviewed regularly."
        ]
      },
      {
        "heading": "Common mistakes that help attackers",
        "body": [
          "Attackers often succeed because of ordinary shortcuts. Shared admin accounts, backup credentials stored in plain text on servers, and backup storage reachable from the same compromised machine all make backups easier to find and destroy.",
          "Another mistake is treating backup alerts as noise. Attackers sometimes disable backup jobs days before encrypting data. A sudden run of failures or a schedule change nobody remembers making is worth investigating rather than silencing.",
          "Finally, attackers benefit when recovery plans live only on systems they can encrypt. Keep a copy of the restore runbook, contact list and credential locations somewhere reachable even if the main network is unavailable, and make sure the people named in it know where to find it."
        ],
        "bullets": [
          "Shared admin accounts.",
          "Plain-text credentials on servers.",
          "Backup storage reachable from production hosts.",
          "Ignored failures or unexplained schedule changes."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should we restore immediately after discovering ransomware?",
        "a": "Usually not. Restoring before the attacker's access is removed risks reinfection and may destroy evidence. Contain the incident, understand the scope, and choose a clean recovery point first. Pressure to restore quickly is real, which is why a practised plan and clear decision-maker help keep the response orderly."
      },
      {
        "q": "How do we know a backup is clean?",
        "a": "There is no single test. Combine the timeline of the compromise, evidence from logs, and checks on the restored data, such as looking for unexpected accounts, modified records or unfamiliar code. Restoring into an isolated environment first lets you inspect the data safely before reconnecting it to users."
      }
    ]
  },
  "immutable-and-offsite-copies": {
    "sections": [
      {
        "heading": "Worked example: designing copies for a small team",
        "body": [
          "Consider a team with one production PostgreSQL database and a GitHub organization. Their primary backups go to object storage in a separate account, which gives them an offsite copy outside the production blast radius. To add immutability, they enable a retention lock on that storage for the most recent weeks of backups, so even an administrator cannot delete them early.",
          "They keep a further copy with a different provider for the longest-term backups. This gives three layers: separate account, locked recent copies and a second provider. Each layer addresses a different failure, and none of them depends on the others to work.",
          "The total effort was a few hours of configuration and a short document explaining which copy to use for which scenario."
        ],
        "bullets": [
          "Separate account for primary backups.",
          "Retention lock on recent copies.",
          "Second provider for long-term copies.",
          "A short document mapping scenarios to copies."
        ]
      },
      {
        "heading": "Common mistakes with immutable and offsite copies",
        "body": [
          "A frequent mistake is calling a copy offsite when it lives in the same account, just in a different region. Region separation helps with outages but not with account compromise or billing suspension. Another is enabling immutability with a lock period longer than needed, which then makes cost control and legitimate cleanup impossible.",
          "Teams also forget to test restores from the offsite copy. It is often slower to reach, uses different credentials and may need a different procedure. If nobody has practised it, recovery from it during an incident will be slow and uncertain."
        ],
        "bullets": [
          "Same account counted as offsite.",
          "Lock periods longer than retention needs.",
          "No restore drills from the offsite copy.",
          "Offsite credentials stored only on production hosts."
        ]
      },
      {
        "heading": "Questions to decide with your team",
        "body": [
          "Agree on what each copy is for. Which copy do we use for an accidental deletion? Which one for a compromised account? Who holds credentials for the offsite location, and where are they stored if production systems are unavailable?",
          "Also decide how changes are controlled. Altering lock periods or removing an offsite destination should be rare, deliberate actions with a record. Data Safeguard's audit log records changes made in the platform, and per-role permissions limit who can make them.",
          "Finally, decide how often the arrangement is reviewed. Providers change their offerings, accounts get reorganized and team members move on. A yearly review of where each copy lives, who can reach it and whether it has been restored recently keeps the design from quietly decaying into something nobody fully understands."
        ],
        "bullets": [
          "Which copy for which scenario?",
          "Who can reach the offsite copy during an outage?",
          "How are lock settings changed and recorded?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Does Data Safeguard provide immutable storage?",
        "a": "Immutability is not on Data Safeguard's verified feature list. The platform provides encryption at rest with AES-256-GCM, write-only credentials, role permissions and an audit log. If immutable storage is a requirement, many teams configure it on the storage target itself. Contact sales to confirm what fits your setup."
      },
      {
        "q": "How many offsite copies are enough?",
        "a": "For most teams, one well-separated offsite copy that is tested regularly is a solid baseline. A second, using a different provider, adds protection against provider-level issues for the most critical data. Beyond that, extra copies add cost and management overhead with diminishing benefit, so decide based on the impact of losing that data."
      }
    ]
  },
  "disaster-recovery-plan-template": {
    "sections": [
      {
        "heading": "A worked example: filling in the template",
        "body": [
          "To see how the template works in practice, imagine a small product team with a PostgreSQL database, a MongoDB store for user activity, a GitHub organization and an S3 bucket for uploads. In the scope section they list each system with its owner, its RPO and RTO, and where its backups live. In the roles section they name an incident lead, a communications owner and two people who can perform restores.",
          "The procedures section links each system to its restore runbook and the Restore Guide in Data Safeguard, and notes the order of recovery: database first, then uploads, then dependent services. The communication section lists who to notify internally and how to update customers.",
          "The whole document fits on a few pages, yet it answers the questions people would otherwise argue about during an outage."
        ],
        "bullets": [
          "List systems with owners and targets.",
          "Name people for each role, with alternates.",
          "Link runbooks and specify recovery order.",
          "Prepare communication templates in advance."
        ]
      },
      {
        "heading": "Running a tabletop exercise with the plan",
        "body": [
          "A tabletop exercise tests the plan without touching production. Gather the people named in it, describe a scenario such as a deleted production database or a compromised cloud account, and walk through what each person would do, step by step, using only the plan.",
          "Note every moment someone says they are not sure, needs a password they do not have, or realises the plan is silent on a decision. Those gaps are the output of the exercise. Update the plan within a week while the discussion is fresh, and schedule the next exercise with a different scenario."
        ],
        "bullets": [
          "Pick a realistic scenario.",
          "Walk through it using only the written plan.",
          "Record gaps and unclear decisions.",
          "Update the plan promptly and rotate scenarios."
        ]
      },
      {
        "heading": "Common mistakes in DR plans",
        "body": [
          "Plans often fail because they assume systems that will not be available. A plan stored only on the company wiki is hard to reach if the wiki is down. A plan that relies on one person's laptop or memory fails when that person is away.",
          "Another mistake is letting the plan drift. New services, changed providers and team departures can make a plan inaccurate within months. Linking plan reviews to existing events, such as quarterly planning or major launches, keeps it current.",
          "A further mistake is writing the plan for an imagined large organization rather than the real team. If the plan names five roles but the team has three people, it will not be followed. Fit roles to the people you have, combining duties where needed, and state clearly who covers for whom."
        ],
        "bullets": [
          "Plan stored only on systems that might be down.",
          "Single points of knowledge.",
          "No review after major changes."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should the DR plan include backup credentials?",
        "a": "No. The plan should say where credentials are kept and who can access them, not contain them. Credentials in a widely shared document are a security risk and go stale quickly. Point to the secrets manager or vault, and make sure the named responders have access to it even if primary systems are unavailable."
      },
      {
        "q": "How do we keep the plan short but useful?",
        "a": "Keep the plan itself focused on decisions, roles, order of recovery and communication, and link out to detailed runbooks for technical steps. A short plan is more likely to be read and updated. Detailed procedures belong in runbooks that system owners maintain alongside the systems themselves."
      }
    ]
  },
  "business-continuity-basics": {
    "sections": [
      {
        "heading": "Worked example: a short business impact analysis",
        "body": [
          "A business impact analysis does not need to be elaborate. Take a small company with a customer-facing app, a billing system, an internal analytics dashboard and a support inbox. For each, ask what happens to customers, revenue and obligations if it is unavailable for an hour, a day and a week.",
          "The answers usually sort themselves quickly. The customer app and billing are critical within hours. Support can run on workarounds for a day. Analytics can wait a week. Those rankings then drive backup schedules, restore priority and where to spend effort on redundancy.",
          "Writing the analysis down also exposes dependencies. Billing might depend on the main database, so its recovery cannot start until that database is back."
        ],
        "bullets": [
          "List key business functions.",
          "Assess impact at an hour, a day and a week.",
          "Rank by urgency and note dependencies.",
          "Use rankings to set backup and recovery priorities."
        ]
      },
      {
        "heading": "Questions for a continuity planning session",
        "body": [
          "A useful continuity session brings together technical and business owners. Ask which manual workarounds exist if a system is down, who can authorise them, and how long they can be sustained. Ask which suppliers or providers the business depends on and what happens if one fails.",
          "Then connect the answers to the technical plan. If billing can run manually for two days, the billing database RTO can reflect that. If there is no workaround for the customer app, its recovery needs the most investment. Data Safeguard's scheduled backups, alerts and Restore Guide support the technical side, while workarounds and decisions belong to the business."
        ],
        "bullets": [
          "What manual workarounds exist?",
          "How long can each be sustained?",
          "Which suppliers are critical?",
          "Who decides to invoke the plan?"
        ]
      },
      {
        "heading": "Common continuity mistakes",
        "body": [
          "Many continuity efforts stall because they try to cover everything at once. Start with the few functions that matter most and expand later. Another mistake is treating continuity as a document rather than a practice; plans that are never exercised drift from reality.",
          "Teams also overlook people. If only one person knows how to restore a database or contact a key supplier, that person is a continuity risk. Cross-training and written runbooks reduce it.",
          "Finally, continuity planning can become disconnected from day-to-day engineering. When a new service launches, its recovery needs should be added to the plan as part of the launch checklist. That habit keeps continuity planning current without needing a large separate project each year."
        ],
        "bullets": [
          "Trying to cover everything at once.",
          "Plans written but never exercised.",
          "Key knowledge held by one person."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How often should a business impact analysis be updated?",
        "a": "Review it at least once a year and whenever the business changes significantly, such as launching a new product, entering a new market or changing a critical supplier. The analysis is only useful if it reflects how the business works today, so tie reviews to planning cycles the company already runs."
      },
      {
        "q": "Where should technical teams start with continuity?",
        "a": "Start with reliable, tested backups of the most critical data and a clear restore procedure. Those are the foundation that most continuity plans rely on. Then work with business owners to understand priorities and workarounds, so technical recovery targets reflect what the business actually needs."
      }
    ]
  },
  "writing-a-restore-runbook": {
    "sections": [
      {
        "heading": "A worked example: a runbook outline for one database",
        "body": [
          "Here is how a runbook for a production PostgreSQL database might be laid out. It opens with a one-line purpose and the system owner. It then lists prerequisites: access to the backup platform, a target server or managed instance, the location of credentials, and the expected time for a full restore.",
          "The steps follow: choose a backup in Backup History, download it or follow the Restore Guide, create the target database with matching settings, restore, run a defined set of verification queries, and switch the application over. Each step has an expected result so the person running it knows whether to continue.",
          "The runbook ends with rollback guidance, who to inform, and a link to where restore drills are recorded."
        ],
        "bullets": [
          "Purpose and owner.",
          "Prerequisites and access.",
          "Numbered steps with expected results.",
          "Verification queries.",
          "Rollback and communication."
        ]
      },
      {
        "heading": "Common runbook mistakes",
        "body": [
          "The most common problem is a runbook written by an expert for an expert. It skips steps that feel obvious to the author, uses internal shorthand and assumes access the reader may not have. The test is simple: can someone who has never restored this system follow it without asking for help?",
          "Another mistake is mixing several scenarios into one document, which makes it hard to follow under pressure. Separate runbooks, or clearly separated sections, for full restores, single-table recovery and environment rebuilds are easier to use.",
          "Runbooks also fail when they describe the system as it was rather than as it is. A renamed server, a moved bucket or a new authentication step can make an otherwise good runbook misleading. Assign each runbook an owner and include a review in the change process for the system it covers."
        ],
        "bullets": [
          "Steps that rely on unwritten knowledge.",
          "Several scenarios tangled together.",
          "No expected results after each step.",
          "Outdated screenshots or paths."
        ]
      },
      {
        "heading": "How Data Safeguard features fit into a runbook",
        "body": [
          "A runbook should reference the tools your team will actually use. In Data Safeguard, Backup History is where responders find the backup to restore, Downloads is where backup files are retrieved, and the Restore Guide walks your team through recovery. Note which role a person needs to perform each of those actions.",
          "Also note how to confirm afterwards that scheduled backups are running again, and where to check the audit log if the incident involved an unexpected change.",
          "Finally, include a short section on what to do if the platform itself is hard to reach. Note where downloaded backups are kept, who holds administrative access, and how to contact sales or support for your plan if you need help during an incident."
        ],
        "bullets": [
          "Backup History to choose a backup.",
          "Downloads to retrieve files.",
          "Restore Guide for recovery steps.",
          "Required roles for each action."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who should write the first version of a runbook?",
        "a": "The engineer who knows the system best should draft it, but someone less familiar should test it. The author captures the technical detail, and the tester exposes missing steps and assumptions. Pairing them in a restore drill is an efficient way to produce a runbook that works for the whole team."
      },
      {
        "q": "Should runbooks include commands to copy and paste?",
        "a": "Including exact commands helps under pressure, as long as they are kept current and do not contain secrets. Use placeholders for credentials and environment-specific values, and explain what each command does. Review commands after upgrades, since tool options and defaults change over time."
      }
    ]
  },
  "backup-monitoring-metrics": {
    "sections": [
      {
        "heading": "Worked example: a one-page backup scorecard",
        "body": [
          "A simple scorecard can track the essentials for each source on one page. For every database or repository, show the time of the last successful backup, the success rate over the last thirty days, the latest backup size and duration compared with the previous month, and the date of the last successful restore test.",
          "Reading the scorecard should take a few minutes. A source with an old last-success time needs immediate attention. A size that suddenly dropped may mean the backup is missing data. A restore test date older than the agreed interval is a reminder to schedule a drill.",
          "Much of this information is visible in Data Safeguard's Backup History and reports; restore test dates come from your own drill log."
        ],
        "bullets": [
          "Last successful backup time.",
          "Thirty-day success rate.",
          "Size and duration trends.",
          "Last restore test date."
        ]
      },
      {
        "heading": "Setting thresholds that mean something",
        "body": [
          "Metrics are only useful with thresholds that trigger action. Define what counts as stale for each source, based on its schedule; for a daily backup, more than a day and a half without success is a reasonable warning sign. Define what size change is suspicious, such as a large drop between consecutive runs.",
          "Keep thresholds few and meaningful. Too many warnings lead to alert fatigue, while thresholds set too loosely miss real problems. Review them after any incident to see whether a different threshold would have caught it earlier.",
          "Write thresholds down next to each source rather than keeping them in someone's head. When a new person takes over the weekly review, they can apply the same judgement immediately, and the team can debate a threshold on its merits instead of relying on whoever happens to be looking."
        ],
        "bullets": [
          "Staleness threshold per schedule.",
          "Suspicious size change between runs.",
          "Duration approaching the backup interval.",
          "Restore test overdue."
        ]
      },
      {
        "heading": "Common monitoring mistakes",
        "body": [
          "Teams often track only success and failure. A job can succeed while producing an empty or truncated backup, which is why size trends matter. Another mistake is watching aggregate numbers across all sources, which hides one failing database among many healthy ones.",
          "Finally, metrics without an owner do not get acted on. Assign someone to look at the scorecard weekly and to follow up on anything outside thresholds.",
          "Another subtle mistake is changing a schedule or retention policy without updating the expectations attached to it. If a source moves from daily to hourly backups, its staleness threshold should tighten too; otherwise a missed run may go unnoticed for most of a day."
        ],
        "bullets": [
          "Success counted without checking size.",
          "Aggregates hiding individual failures.",
          "No owner for the weekly review."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should backup metrics be shared outside the engineering team?",
        "a": "A simplified view is often useful for managers, auditors or clients: for example, the share of sources with a recent successful backup and the date of the last restore test. Detailed metrics are usually only useful to the people operating the system. Data Safeguard's reports and scheduled reports can help share status on a regular cadence."
      },
      {
        "q": "How do I spot a backup that succeeded but is incomplete?",
        "a": "Compare its size and duration with recent runs. A sudden drop in either can indicate missing tables, a permission problem or a filter excluding data. Confirm with a restore test that checks row counts or key records. Size alone cannot prove completeness, but it is a cheap early signal."
      }
    ]
  },
  "weekly-backup-reports": {
    "sections": [
      {
        "heading": "Worked example: a weekly review in fifteen minutes",
        "body": [
          "A team can make the weekly report a short standing habit. Each Monday, one person opens the weekly digest from Data Safeguard and checks three things: whether any source had failures, whether storage use is approaching the plan limit, and whether any project shows unusual activity.",
          "Each finding becomes an action with an owner, recorded in the team's usual task tracker. If nothing needs attention, the reviewer notes that in the team channel so others know it was checked. The whole routine takes about fifteen minutes and builds a record of steady attention to backups.",
          "Rotating the reviewer each week spreads knowledge of the backup setup across the team.",
          "Keep a simple log of each weekly review: the date, the reviewer, what was found and what was done. After a few months, the log shows patterns, such as a source that fails every few weeks, and gives managers or clients evidence that backups receive steady attention."
        ],
        "bullets": [
          "Check failures, storage and unusual activity.",
          "Turn findings into owned tasks.",
          "Note when nothing needed action.",
          "Rotate the reviewer weekly."
        ]
      },
      {
        "heading": "Common mistakes with weekly reports",
        "body": [
          "The biggest risk is that reports become background noise. If they arrive and nobody reads them, they provide no protection. Assigning a named reviewer and recording the outcome prevents this.",
          "Another mistake is sending reports to too many people. When everyone receives the report, everyone assumes someone else is handling it. A short list of accountable readers is more effective than a long distribution.",
          "A further mistake is changing the report format too often. Readers learn to scan a familiar layout quickly, and frequent changes make it harder to spot what is new. Keep the structure stable and change it deliberately, telling readers what moved and why."
        ],
        "bullets": [
          "Reports received but not read.",
          "Distribution lists too wide.",
          "Findings discussed but not tracked."
        ]
      },
      {
        "heading": "Adapting reports for different audiences",
        "body": [
          "Engineers need detail: which jobs failed, error messages and trends. Managers need a summary: are backups healthy, is anything at risk, and are there decisions to make. Clients of an agency or service provider usually want reassurance and evidence that their data is protected.",
          "Data Safeguard supports reports and scheduled reports alongside the weekly digest. Use the digest for the operating team and shape scheduled reports for other audiences, so each reader gets what they need without wading through detail.",
          "Whatever the audience, keep reports honest. If a backup failed and was fixed, say so briefly rather than leaving it out. Readers trust reports that show problems and their resolution far more than reports that always look perfect, and that trust matters when a real incident happens."
        ],
        "bullets": [
          "Engineers: detail and errors.",
          "Managers: health summary and decisions.",
          "Clients: status and evidence."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What should happen if the weekly report shows the same problem twice?",
        "a": "A repeated problem means the first fix did not address the cause. Escalate it beyond a quick rerun: investigate why it recurs, assign an owner with a deadline, and track it until resolved. Recurring failures often point to a process gap, such as credentials not being updated during rotation."
      },
      {
        "q": "Can weekly reports replace a monthly review?",
        "a": "They complement each other. Weekly reports catch operational drift quickly, while a monthly or quarterly review looks at bigger questions such as retention, storage trends, access and restore testing. Keep the weekly check short and use the longer review to adjust the overall setup."
      }
    ]
  },
  "cron-for-backups": {
    "sections": [
      {
        "heading": "Worked examples: reading backup schedules",
        "body": [
          "Reading cron expressions aloud is a good habit. The expression 0 2 * * * means minute 0 of hour 2, every day: a daily backup at 2:00. The expression 30 */6 * * * means minute 30 of every sixth hour: 00:30, 06:30, 12:30 and 18:30. The expression 0 3 * * 0 means 3:00 on Sundays, which suits a weekly backup.",
          "Write the plain-language meaning next to each schedule in your documentation. It prevents misreadings, especially for less common patterns, and makes reviews faster. In Data Safeguard, schedules are set per project as cron expressions, so these notes map directly to what is configured."
        ],
        "bullets": [
          "0 2 * * *: daily at 2:00.",
          "30 */6 * * *: every six hours at half past.",
          "0 3 * * 0: Sundays at 3:00.",
          "0 1 1 * *: the first day of each month at 1:00."
        ]
      },
      {
        "heading": "Step by step: changing a backup schedule safely",
        "body": [
          "Changing a schedule seems trivial but can create gaps. First, write down the current expression and its meaning. Second, write the new expression, read it aloud and confirm the next few run times with a cron calculator or by reasoning through the fields. Third, check that the new times do not collide with other jobs or busy periods.",
          "Apply the change, then watch Backup History for the next two or three runs to confirm they happen when expected. If the change reduces frequency, make sure the new interval still meets the RPO agreed for that source."
        ],
        "bullets": [
          "Record the old schedule.",
          "Verify the new expression's next run times.",
          "Check for collisions.",
          "Watch the first runs after the change."
        ]
      },
      {
        "heading": "Common cron mistakes in backup schedules",
        "body": [
          "A classic mistake is writing * in the minute field, such as * 2 * * *, which runs every minute during the 2:00 hour instead of once. Another is confusing day-of-week numbering or combining day-of-month and day-of-week fields without realising that many cron implementations treat them as an either-or condition.",
          "Time zone assumptions also catch teams out. Confirm which time zone the scheduler uses and account for daylight saving changes, which can skip or repeat a run in some setups.",
          "Finally, keep schedules under review as part of change management. A schedule edited by someone in a hurry, without a second person reading the expression, is one of the easiest ways to create a gap that nobody notices until a restore is needed. The audit log shows who changed a schedule and when."
        ],
        "bullets": [
          "Star in the minute field.",
          "Day-of-month and day-of-week combined unintentionally.",
          "Time zone and daylight saving surprises."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do I test a cron expression before using it?",
        "a": "Work out the next several run times by hand, or use a cron expression calculator, and compare them with what you intended. For a backup schedule, also consider the run times across a month boundary and a daylight saving change. Once applied, confirm actual run times in your backup history."
      },
      {
        "q": "Should every project use the same cron schedule?",
        "a": "No. Using the same schedule everywhere tends to pile jobs into the same minute, increasing load and collision risk. Base each schedule on the source's RPO and stagger start times across your off-peak window. Document the reasoning so future changes keep the spread."
      }
    ]
  },
  "avoiding-backup-window-collisions": {
    "sections": [
      {
        "heading": "Worked example: untangling a crowded 2am",
        "body": [
          "Imagine a team with eight databases, all scheduled at 0 2 * * *, plus a nightly data import at 2:30 and provider snapshots at 3:00. Backups start together, compete for network and storage, and run longer each month. Eventually some overlap with the import, which slows it and occasionally causes timeouts.",
          "The fix is a simple timetable. The largest database moves to 0 1 * * *, the import stays at 2:30, small databases spread between 3:15 and 4:30, and provider snapshots move to 5:00. Within a week, durations drop and the import stops timing out. Nothing about the backups changed except their start times."
        ],
        "bullets": [
          "List every scheduled job and its typical duration.",
          "Place the largest jobs first.",
          "Spread smaller jobs across the window.",
          "Keep buffer time between dependent jobs."
        ]
      },
      {
        "heading": "A checklist for scheduling a new backup",
        "body": [
          "Each new project or source is a chance to introduce a collision. Before choosing its schedule, check the timetable of existing backups, imports, maintenance jobs and snapshots. Estimate how long the new backup will take and pick a slot with room to spare.",
          "After a few runs, compare the actual duration with your estimate and adjust if needed. Data Safeguard's Backup History shows when jobs ran, which makes it easy to see whether the new job fits.",
          "Pay special attention to time zones when teams in different regions add jobs. A slot that looks quiet in one office may be peak hours for customers elsewhere. Writing the timetable in a single reference time zone, with local equivalents noted, prevents most of these mix-ups."
        ],
        "bullets": [
          "Review the existing job timetable.",
          "Estimate duration and choose a slot with margin.",
          "Avoid round times that everyone else uses.",
          "Confirm actual run times after a week."
        ]
      },
      {
        "heading": "Team practices that prevent collisions",
        "body": [
          "Collisions usually happen because different people schedule jobs without seeing each other's work. A single shared timetable, kept up to date and checked whenever a job is added, prevents most of them. Assign one owner to approve changes to the timetable.",
          "Review the timetable quarterly. As data grows, job durations stretch and once-safe gaps disappear. A short review catches overlaps before they cause failures.",
          "Also keep an eye on jobs outside your direct control, such as provider maintenance windows or snapshots configured by another team. Adding them to the shared timetable, even as read-only entries, gives a full picture of what competes for resources during the night."
        ],
        "bullets": [
          "One shared timetable for all scheduled jobs.",
          "A named owner for schedule changes.",
          "Quarterly review of durations and gaps."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can backups and database maintenance run at the same time?",
        "a": "It is best to avoid it. Maintenance tasks such as index rebuilds or vacuum operations are resource-intensive and can slow backups or be slowed by them. Some maintenance can also affect backup consistency or size. Schedule them in separate slots and leave buffer time in case either runs long."
      },
      {
        "q": "What if jobs must run in a particular order?",
        "a": "If a backup should run after an import completes, a fixed time gap works only while durations stay predictable. Build in generous buffers, monitor actual durations, and revisit when data grows. Where ordering really matters, consider triggering the second job only after the first completes, using whatever orchestration your team already has."
      }
    ]
  },
  "backing-up-large-databases": {
    "sections": [
      {
        "heading": "Worked example: when a nightly dump stops fitting",
        "body": [
          "Consider a PostgreSQL database that started small and has grown steadily. The nightly logical dump used to finish in twenty minutes and now takes several hours, running into the morning traffic peak. Restores have grown even longer, and the last drill took most of a working day.",
          "The team breaks the problem into parts. First, they move the backup to read from a replica so production is not slowed. Second, they identify large tables of append-only event data that can be rebuilt or archived, and handle those on a less frequent schedule. Third, they evaluate physical backups for the core data to shorten restore time.",
          "After these changes, the critical data has a faster restore path, the event data has its own cheaper schedule, and the backup no longer collides with daytime traffic. None of these steps required exotic tooling, just a clear look at what the data was and how it needed to be recovered.",
          "The key lesson was that the restore time, not the backup time, drove the decision. Users notice a slow recovery far more than a slow backup."
        ],
        "bullets": [
          "Measure both backup and restore time as data grows.",
          "Move backup load off the primary where possible.",
          "Separate bulky, rebuildable data from critical data.",
          "Let restore time drive method choices."
        ]
      },
      {
        "heading": "Decision criteria for large-database methods",
        "body": [
          "Choosing a method for a large database comes down to a handful of questions. How long can a restore take before the business is seriously affected? Do you have file-level access to the server, or only a client connection through a managed service? How much load can production tolerate during backups? How much storage and network capacity do you have?",
          "If restore time is tight and you have file access, physical or incremental approaches usually win. If you only have client access, logical backups from a replica, split by schema or table group, may be the practical route. Data Safeguard schedules backups for MySQL, PostgreSQL and MongoDB; contact sales to confirm how a very large database fits your plan and setup."
        ],
        "bullets": [
          "Required restore time.",
          "Type of access to the database host.",
          "Tolerable production load.",
          "Storage and network capacity."
        ]
      },
      {
        "heading": "Common mistakes with large databases",
        "body": [
          "The most common mistake is never re-testing restores as the database grows, so the RTO on paper becomes fiction. Another is compressing aggressively on a busy server and starving production of CPU. A third is keeping full daily backups of very large, mostly static tables when a less frequent schedule would do.",
          "Large databases also strain storage quotas quickly. Watch storage-quota warnings and the Plan & Usage area, and plan retention with the size of each backup in mind."
        ],
        "bullets": [
          "Restore time never re-measured.",
          "Compression competing with production CPU.",
          "Static bulk data backed up as often as critical data.",
          "Storage growth not planned."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should large tables be excluded from backups?",
        "a": "Only if they can genuinely be rebuilt from another source, such as raw events stored elsewhere, and you have tested that rebuild. Excluding data that later turns out to be irreplaceable is a costly mistake. A safer option is often to back up such tables less frequently rather than not at all."
      },
      {
        "q": "How do I keep restore times manageable as data grows?",
        "a": "Track restore time with regular drills, and act when it approaches your RTO. Options include restoring from physical backups, splitting data across databases so critical parts can be restored first, archiving old data out of the main database, and preparing restore targets in advance so provisioning does not add delay."
      }
    ]
  },
  "consistent-backups-under-load": {
    "sections": [
      {
        "heading": "Worked example: an order without its items",
        "body": [
          "Imagine an e-commerce database where an order and its line items are written in one transaction. A backup that copies tables one after another, without a consistent snapshot, may capture the orders table before a new order arrives and the line items table after. The restored database then has line items pointing to an order that does not exist, or an order with no items.",
          "These inconsistencies can break application logic, reports and foreign key checks after a restore. Using the database's own consistency mechanism, such as a single transaction snapshot for a logical dump, avoids the problem without stopping the application."
        ],
        "bullets": [
          "Related rows written together should be backed up together.",
          "Table-by-table copies without a snapshot risk mismatches.",
          "Use the database's consistency features."
        ]
      },
      {
        "heading": "A checklist for consistent backups",
        "body": [
          "Before trusting a backup process on a busy system, confirm a few points. The backup uses a transactional snapshot or equivalent for the engine involved. Non-transactional tables, if any, are identified and handled. Backups taken from a replica are checked for replication lag. Related data spread across systems has a plan for being restored to a coherent point.",
          "Then prove it with a restore. Load the backup into a separate environment and run integrity checks, such as foreign key validation or counts of related records. If the application has its own consistency checks, run those too.",
          "Repeat the integrity checks periodically rather than only once. Schema changes, new tables or a switch in storage engine can quietly change how consistent a backup is. A restore drill every few months with the same checks gives early warning if something has drifted."
        ],
        "bullets": [
          "Transactional snapshot in use.",
          "Non-transactional tables handled.",
          "Replica lag checked before backup.",
          "Integrity checks run after test restores."
        ]
      },
      {
        "heading": "Team considerations for busy systems",
        "body": [
          "Consistency is partly a coordination problem. Application developers know which data must stay together; operators know how backups run. Bring them together to identify relationships that cross databases or services, since no single database backup can make those consistent on its own.",
          "Agree on how to handle cross-system recovery: which system is the source of truth, how to reconcile differences after a restore, and who decides. Writing this into the restore runbook saves debate during an incident.",
          "Load is part of the coordination too. Agree with application owners on when backups run and what they can expect during that window, such as slightly slower reports. Clear expectations reduce the temptation to disable or move backups without telling anyone when performance dips."
        ],
        "bullets": [
          "Identify data relationships that cross systems.",
          "Decide the source of truth for reconciliation.",
          "Document reconciliation in the runbook."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do long-running backups hold locks that slow the application?",
        "a": "It depends on the engine and method. Many transactional snapshot approaches avoid blocking normal reads and writes, but they can still hold resources or block certain schema changes while running. Check your database's documentation, monitor production during backups, and avoid running migrations during the backup window."
      },
      {
        "q": "How do I keep backups consistent across a database and object storage?",
        "a": "Perfect consistency across separate systems is hard. Common approaches include backing them up close in time, making the application tolerant of missing or extra files, and keeping enough history in both to reconcile after a restore. Document which system wins when they disagree, and test the combined restore."
      }
    ]
  },
  "backing-up-managed-databases": {
    "sections": [
      {
        "heading": "Worked example: a provider account problem",
        "body": [
          "Consider a team using a managed PostgreSQL service with automated daily backups enabled. A billing issue causes the provider to suspend the account, and access to the console, the database and its built-in backups is lost while the problem is resolved. Even though backups exist, the team cannot reach them.",
          "A team with an independent backup, stored with a different provider or account, can restore into another environment and keep serving customers while the account issue is sorted. The managed backups were not wrong; they simply shared fate with the database they protected.",
          "The same reasoning applies to accidental deletion of the instance itself. Depending on the provider and settings, deleting a managed database may also remove its automated backups, or keep them only for a short time. An independent copy removes that uncertainty from the recovery plan."
        ],
        "bullets": [
          "Built-in backups usually live in the same account.",
          "Account suspension or compromise blocks access to both.",
          "An independent copy keeps recovery possible."
        ]
      },
      {
        "heading": "Step by step: adding an independent backup",
        "body": [
          "Start by creating a dedicated database user on the managed service with the access needed for logical backups. Check the provider's network rules so the backup process can connect, and limit that access to what is required. Store the credential in a secrets manager.",
          "Next, add the database as a source in your backup tool. In Data Safeguard, databases are added within a project, credentials are stored write-only, and schedules and retention are set per project. Run the first backup, check Backup History, and then perform a restore into a separate environment to prove the independent copy works."
        ],
        "bullets": [
          "Create a dedicated backup user.",
          "Allow network access narrowly.",
          "Add the source with a schedule and retention.",
          "Restore once to confirm."
        ]
      },
      {
        "heading": "Questions to ask your managed database provider",
        "body": [
          "Understanding provider backups helps decide what to add. Ask how long automated backups are kept, whether they survive deletion of the database instance, whether they can be exported outside the provider, and how restores work, including whether they create a new instance.",
          "Note the answers in your runbook. They help responders choose between the provider restore and the independent backup during an incident, depending on what failed.",
          "Revisit these questions when the provider changes its service or when you change plan tiers, since backup features and retention often differ between tiers. Small changes in provider behaviour can alter which copy is the right one to restore from."
        ],
        "bullets": [
          "How long are backups retained?",
          "Do they survive instance deletion?",
          "Can they be exported?",
          "How does a provider restore work?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Which should I restore from first, provider backups or independent backups?",
        "a": "If the provider and account are healthy and the provider backup covers the point you need, its restore is often fastest. If the account is unavailable, the instance was deleted, or you need a portable copy, use the independent backup. Document this decision in the runbook so responders do not have to work it out under pressure."
      },
      {
        "q": "Do managed databases limit what backup methods I can use?",
        "a": "Often, yes. Managed services usually restrict file-level access, so physical backups made by your own tools may not be possible. Logical backups over a normal client connection are typically the practical route for an independent copy. Check the provider's documentation for any limits on users, permissions or extensions."
      }
    ]
  },
  "cloud-provider-snapshots-are-not-enough": {
    "sections": [
      {
        "heading": "Worked example: a cleanup script gone wrong",
        "body": [
          "A team writes a script to remove unused cloud resources in a test account. A mistake in a filter causes it to run against production and delete several volumes. Because snapshots were configured to be removed with their volumes, or because the script also cleaned up old snapshots, the only copies disappear together.",
          "Independent backups stored in a separate account are untouched by the script. The team restores the affected databases from those backups, losing only the data since the last run. The incident becomes a recovery exercise rather than a permanent loss.",
          "The same pattern appears with infrastructure-as-code. A change that recreates a resource rather than updating it can remove the old volume and, depending on configuration, its snapshots. Reviewing infrastructure changes for resource replacement, and keeping backups outside the managed stack, protects against this quiet failure mode."
        ],
        "bullets": [
          "Automation can delete resources and snapshots together.",
          "Shared credentials reach both.",
          "Separated backups survive the same mistake."
        ]
      },
      {
        "heading": "A checklist for complementing snapshots",
        "body": [
          "Snapshots are still valuable, so the aim is to add what they lack. For each system protected by snapshots, check whether there is a copy outside the cloud account, whether that copy is application-consistent, whether it can be restored granularly, and whether it can be moved to a different provider.",
          "Data Safeguard can provide the separated, scheduled copies for supported sources such as MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, with encryption at rest and failure alerts. The snapshot then remains the quick rollback option, while the backup covers the scenarios it cannot.",
          "Write the result of this check into a short table per system, listing the snapshot policy, the independent backup and the scenarios each covers. The table becomes a quick reference during incidents and a useful starting point for anyone reviewing the setup later."
        ],
        "bullets": [
          "Copy outside the cloud account.",
          "Application-consistent backup.",
          "Granular restore option.",
          "Portability to another provider."
        ]
      },
      {
        "heading": "Explaining the gap to decision-makers",
        "body": [
          "Leaders often hear that snapshots are enabled and consider the matter closed. A short, scenario-based explanation helps: snapshots protect against a disk failing, but not against the account being compromised, a script deleting resources, or a need to recover one table.",
          "Present the cost of an independent backup alongside the impact of those scenarios. The comparison usually makes the decision straightforward.",
          "Revisit the decision when the situation changes, such as a new region, a new provider or a jump in customer data. A decision made when the product was small may no longer fit."
        ],
        "bullets": [
          "Use concrete scenarios, not jargon.",
          "Compare the cost of a backup with the impact of loss.",
          "Ask for an explicit decision and record it."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can I copy snapshots to another account instead of using backups?",
        "a": "Copying snapshots to a separate account does reduce shared-fate risk and is a reasonable step. It still leaves issues of granularity, portability and consistency, since snapshots capture disks rather than databases. Many teams use cross-account snapshot copies alongside logical backups rather than as a replacement."
      },
      {
        "q": "How do I check snapshot retention is what I expect?",
        "a": "Look at the snapshot policy in the provider console, list the existing snapshots and compare their dates with the policy. Check whether deleting a resource also removes its snapshots. Repeat this check periodically, since policies are often changed by different people for cost reasons."
      }
    ]
  },
  "backups-for-startups": {
    "sections": [
      {
        "heading": "A one-afternoon setup plan",
        "body": [
          "A startup can get meaningful protection in a single afternoon. Start by listing your data sources: usually one production database, a GitHub organization and perhaps an S3 bucket. Create a dedicated backup credential for each with the minimum access needed.",
          "Next, add the sources to a backup platform and set a daily schedule with a few weeks of retention. Data Safeguard's Free plan includes 3 databases, 10 GB and 3 members, which covers many early-stage setups; Pro at $49 per month raises those limits as you grow. Turn on failure alerts for the founder or engineer who owns infrastructure.",
          "Finish by restoring the database once into a local or staging environment. That single test turns an assumption into evidence and shows the team exactly how recovery works.",
          "Write a short note describing the setup: what is backed up, how often, where, who gets alerts and how to restore. Even a few paragraphs in the repository or the team wiki makes it possible for the next engineer to understand and maintain the backups without asking the founder."
        ],
        "bullets": [
          "List sources and create backup credentials.",
          "Add sources with a daily schedule and retention.",
          "Make sure failure alerts reach an owner.",
          "Restore once to prove it works."
        ]
      },
      {
        "heading": "Milestones that should trigger a backup review",
        "body": [
          "As a startup grows, certain events should prompt a fresh look at backups. Taking the first paying customers raises the cost of data loss. Hiring the second and third engineer raises questions about access and roles. Closing a funding round or a larger customer deal may bring security questionnaires that ask about backups and recovery.",
          "At each milestone, revisit schedules, retention, who has access and when a restore was last tested. Data Safeguard's per-role permissions, audit log and weekly digest help as the team expands beyond a single owner."
        ],
        "bullets": [
          "First paying customers.",
          "Growing the engineering team.",
          "Security questionnaires from customers.",
          "Moving to a new database or provider."
        ]
      },
      {
        "heading": "Common startup mistakes",
        "body": [
          "Startups often rely on a provider's default backups and assume they are covered, or keep backups only on a founder's laptop. Others set up backups once and never check them again, so a failure goes unnoticed for weeks.",
          "Another mistake is giving everyone full access for speed. Early on it feels harmless, but it makes later tightening awkward. Starting with sensible roles is easier than taking access away.",
          "A further mistake is skipping repository backups because the code also lives on laptops. Those clones miss issues, pull requests and organization settings, and may be out of date. Adding GitHub as a source early is cheap insurance."
        ],
        "bullets": [
          "Relying only on provider defaults.",
          "Backups on a personal device.",
          "No alerts or reviews.",
          "Everyone given full access."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What should a startup back up first?",
        "a": "Start with the production database, because it usually holds customer data that cannot be recreated. Next, back up source code repositories, including the organization's settings where possible. Then add file storage such as an S3 bucket if it holds user uploads. Disposable environments can wait."
      },
      {
        "q": "How should a startup answer security questionnaires about backups?",
        "a": "Answer only with what you actually do: how often you back up, how long backups are kept, where they are stored, whether they are encrypted, and when you last tested a restore. Keep a short internal document with these facts so answers are consistent. Never claim certifications or practices you do not have."
      }
    ]
  },
  "backups-for-agencies-with-many-clients": {
    "sections": [
      {
        "heading": "Step by step: onboarding a new client's backups",
        "body": [
          "A consistent onboarding procedure prevents gaps when a new client arrives. Create a dedicated project for the client, list their data sources, and agree on schedules and retention based on their needs and contract. Obtain dedicated backup credentials from the client rather than reusing personal ones.",
          "Add the sources, apply the agreed schedule and retention, and invite only the team members who work on that client. Run a first backup and a test restore, then send the client a short summary of what is protected and how they will receive reports. Data Safeguard's projects, per-project retention, member invites and scheduled reports support each of these steps."
        ],
        "bullets": [
          "Create a project per client.",
          "Agree schedules and retention in writing.",
          "Use dedicated client-provided credentials.",
          "Test a restore and send a summary."
        ]
      },
      {
        "heading": "Offboarding a client cleanly",
        "body": [
          "When a client leaves, decide in advance what happens to their backups. Typical options are handing over the most recent backup, keeping backups for an agreed period and then deleting them, or deleting them immediately on request. Put the default in the contract so there is no confusion later.",
          "Then follow a checklist: deliver any agreed data, remove team members' access to the project, remove or rotate the client's credentials, and delete backups according to the agreement. The audit log provides a record that the offboarding was completed.",
          "Some clients will ask for their data in a specific format or want confirmation of deletion. Agree on what you can provide, such as the latest backup file from Downloads and a dated note that remaining backups were removed, and keep a record of what was sent and when."
        ],
        "bullets": [
          "Agree the backup handover policy in the contract.",
          "Deliver agreed data.",
          "Remove access and credentials.",
          "Delete backups as agreed and keep a record."
        ]
      },
      {
        "heading": "Common agency mistakes",
        "body": [
          "Agencies often accumulate inconsistent setups because each client was onboarded by a different person at a different time. Standard templates for schedules, retention and roles reduce that drift. Another frequent mistake is using one admin account across all clients, which makes it hard to show any client who accessed their data.",
          "Finally, agencies sometimes forget that the client may have their own backups or provider defaults. Clarify who is responsible for what so neither side assumes the other is covering a gap.",
          "Agencies also benefit from a single internal register listing every client, their sources, schedules and contacts. When an alert arrives at night, the person on duty can see immediately which client is affected and who to inform."
        ],
        "bullets": [
          "Inconsistent per-client setups.",
          "Shared admin accounts across clients.",
          "Unclear responsibility between agency and client."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How should an agency price backup management?",
        "a": "Pricing is a business decision, but it helps to base it on the actual work: number of sources, storage used, reporting and restore support. Make clear in the contract what is included, such as how many restore requests per period, and what counts as extra work. Transparency avoids disputes when a client needs help in a hurry."
      },
      {
        "q": "Which plan suits an agency?",
        "a": "It depends on the number of databases, storage and team members across all clients. Pro supports 15 databases, 250 GB and 15 members, Business supports 30 databases, 500 GB and 50 members, and Enterprise offers custom limits with SSO/SAML, SLA and onboarding. Estimate your totals and contact sales to confirm the best fit."
      }
    ]
  },
  "onboarding-a-team-to-backups": {
    "sections": [
      {
        "heading": "A first-month plan for new team members",
        "body": [
          "Spreading backup onboarding across the first month avoids overload. In the first week, a new engineer reads the backup overview, gets a viewer role and looks around Backup History and the audit log. In the second week, they shadow the weekly backup review and learn how alerts are handled.",
          "In the third week, they run a supervised restore drill in a non-production environment using the Restore Guide and the team's runbook. In the fourth week, they take a turn as weekly reviewer with a teammate available for questions. By the end of the month, they understand the setup and have practised recovery once.",
          "Adapt the plan to the person. An experienced database administrator may move faster, while someone new to operations may need more time with the concepts. The goal is not a fixed timetable but a clear sequence: understand, observe, practise with support, then take responsibility."
        ],
        "bullets": [
          "Week 1: read and explore with a viewer role.",
          "Week 2: shadow the weekly review.",
          "Week 3: supervised restore drill.",
          "Week 4: lead the weekly review with support."
        ]
      },
      {
        "heading": "Common onboarding mistakes",
        "body": [
          "One mistake is granting full access on day one to save time. It skips the learning that comes with gradual access and creates risk before the person understands the system. Another is relying on a single walkthrough by a senior engineer, which leaves no written material for the next hire.",
          "Teams also forget offboarding, the mirror image of onboarding. When someone leaves, remove their membership, review what credentials they may have handled, and check the audit log for their recent actions.",
          "A further mistake is onboarding people only to tools and not to decisions. New members should learn why retention was set as it is, why certain sources have tighter schedules, and who owns each choice. That context helps them make sensible changes later instead of undoing deliberate decisions."
        ],
        "bullets": [
          "Full access on day one.",
          "Knowledge passed only verbally.",
          "Offboarding treated as an afterthought."
        ]
      },
      {
        "heading": "Using the platform to support onboarding",
        "body": [
          "Data Safeguard features fit naturally into an onboarding plan. Member invites bring new people into the organization, per-role permissions let access grow over time, and Google OAuth SSO simplifies sign-in where your team uses Google accounts. The audit log lets a mentor see what a new member has explored or changed.",
          "The weekly digest is also a gentle way for new members to follow backup health without needing to check the app daily.",
          "Mentors can also use Backup History during onboarding to walk through real recent runs, including any failures and how they were handled. Seeing genuine examples teaches more than a slide deck about how the setup behaves day to day."
        ],
        "bullets": [
          "Invite with a limited role.",
          "Expand permissions as skills grow.",
          "Use the weekly digest for ongoing awareness."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do we measure whether onboarding worked?",
        "a": "A practical test is whether the new member can complete a restore drill using only the written material, and whether they can explain where backups live, how failures are alerted and who to contact. If they struggle, update the documentation rather than adding more verbal explanations."
      },
      {
        "q": "Should non-engineers be onboarded to backups?",
        "a": "Some should. Support leads, managers and account managers often benefit from understanding what is backed up and how to read reports, even if they never restore anything. Give them a viewer role or report access and a short explanation tailored to their questions."
      }
    ]
  },
  "sso-for-internal-tools": {
    "sections": [
      {
        "heading": "Step by step: preparing for SSO rollout",
        "body": [
          "Rolling out SSO for a backup platform is mostly about preparation. First, confirm that everyone who needs access has an account in the identity provider, and that former staff do not. Second, decide how roles in the backup tool will be assigned, since SSO handles sign-in but not necessarily permissions.",
          "Third, communicate the change and the date. Fourth, keep at least one emergency administrative path documented, so that an identity provider outage does not lock the team out during an incident. In Data Safeguard, Google OAuth SSO is available, and SSO/SAML is part of the Enterprise plan; contact sales to confirm how it would be configured for your organization.",
          "After the rollout, watch the first week closely. Check that everyone can sign in, that roles look as expected and that nobody is relying on an old password-based login. Collect questions in one place and update your internal documentation with the answers."
        ],
        "bullets": [
          "Clean up identity provider accounts first.",
          "Plan role assignment separately from sign-in.",
          "Communicate the change in advance.",
          "Document emergency access."
        ]
      },
      {
        "heading": "Common SSO mistakes",
        "body": [
          "A common mistake is assuming that SSO alone controls access. If a person is removed from the identity provider but their role in the tool was never reviewed, a later re-enablement can restore more access than intended. Treat roles and identity as two separate checks.",
          "Another mistake is forgetting service accounts and automation. Backup jobs often use credentials that do not go through SSO at all, so they need their own lifecycle and rotation.",
          "A further mistake is not testing what happens when the identity provider has an outage. Run through the emergency access path once, in a calm moment, so that the steps and credentials are known to work before they are needed."
        ],
        "bullets": [
          "Treating SSO as a full access control system.",
          "Ignoring service accounts and automation credentials.",
          "No emergency access plan."
        ]
      },
      {
        "heading": "Offboarding checklist with SSO",
        "body": [
          "SSO makes offboarding faster, but a checklist still helps. Disable the person in the identity provider, confirm they can no longer sign in to the backup platform, remove their membership or role, review the audit log for their recent actions, and rotate any shared credentials they may have handled.",
          "Running this checklist the same day someone leaves closes the window in which a former employee might still have access.",
          "Keep the checklist short enough to finish in a few minutes and assign it to a specific role, such as the team lead or an administrator. Record completion in the same place as other offboarding steps so it is never left half done."
        ],
        "bullets": [
          "Disable in the identity provider.",
          "Remove membership in the backup platform.",
          "Review recent audit log activity.",
          "Rotate credentials they handled."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Which Data Safeguard plans include SSO?",
        "a": "Google OAuth SSO appears in the app, and SSO/SAML is listed as part of the Enterprise plan along with SLA and onboarding. If your organization needs SAML with a particular identity provider, contact sales to confirm the details for your setup."
      },
      {
        "q": "Does SSO help with audits?",
        "a": "It can. Centralised sign-in makes it easier to show that access is tied to managed identities and removed promptly when people leave. Combined with role permissions and an audit log in the tool, it gives a clear picture of who could access what. Consult your compliance team on the evidence they need."
      }
    ]
  },
  "least-privilege-database-users": {
    "sections": [
      {
        "heading": "Step by step: creating a backup user",
        "body": [
          "Start by deciding exactly what the backup process needs to read: which databases, schemas or collections, and whether it needs access to system metadata such as routines or roles. Create a new user dedicated to backups, with a descriptive name that makes its purpose obvious in logs.",
          "Grant only the read permissions required, restrict the hosts or networks it can connect from where the database supports it, and generate a strong password stored in a secrets manager. Test a backup with the new user and confirm the output includes everything expected. In Data Safeguard, credentials are entered write-only, so keep the secrets manager copy as the source for future rotation.",
          "Document the grants alongside the user's purpose, ideally in the same place you keep infrastructure configuration. When someone later wonders why the backup user can read a particular schema, the answer is written down rather than rediscovered by trial and error."
        ],
        "bullets": [
          "List exactly what must be read.",
          "Create a dedicated, clearly named user.",
          "Grant minimal read permissions and restrict hosts.",
          "Test a backup and check completeness."
        ]
      },
      {
        "heading": "Common least-privilege mistakes",
        "body": [
          "The most common mistake is reusing an administrator or the application's own user for backups. It works, but if that credential leaks through the backup path, an attacker gains far more than read access. Another is granting broad permissions to fix a failed backup without understanding which privilege was actually missing.",
          "A subtler mistake is forgetting to update permissions when new schemas or databases are added. The backup user then silently skips new data, and the backup looks successful while being incomplete.",
          "Finally, watch for privilege creep after incidents. When a backup fails late at night, it is tempting to grant broad access to get it working again. That may be reasonable as a short-term fix, but schedule a follow-up to replace the broad grant with the specific privilege that was missing."
        ],
        "bullets": [
          "Reusing admin or application users.",
          "Broad grants to fix one error.",
          "New schemas not covered by existing grants."
        ]
      },
      {
        "heading": "Questions to review quarterly",
        "body": [
          "A short quarterly review keeps backup users tidy. Does each backup user still exist for a source we back up? Do its permissions match what the backup needs today? Are there new schemas or databases it cannot read? Has the password been rotated according to plan?",
          "Record the answers and any changes. Pair the review with a check of Data Safeguard's Databases area and audit log to confirm that sources and credentials match your records."
        ],
        "bullets": [
          "Unused backup users removed?",
          "Permissions match current needs?",
          "New objects covered?",
          "Rotation on schedule?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should each database have its own backup user?",
        "a": "Generally yes. Separate users limit the impact of a leaked credential to one database, make rotation easier and make logs clearer about which backup accessed what. The extra effort is small compared with the benefit, especially when credentials are stored in a secrets manager."
      },
      {
        "q": "How do I find which privileges a backup needs?",
        "a": "Start from the database vendor's documentation for the backup method you use, which usually lists required privileges. Then test with a minimal user and add privileges only when a specific error shows they are needed. Note each grant and why it was added, so later reviews can tell what is essential."
      }
    ]
  },
  "rotating-backup-credentials": {
    "sections": [
      {
        "heading": "Worked example: rotating a PostgreSQL backup password",
        "body": [
          "A team rotates its PostgreSQL backup credential every quarter. Shortly after a nightly backup completes, the engineer generates a new password in the secrets manager and updates the database user. Immediately afterwards, they replace the stored credential in Data Safeguard, which accepts a new value even though the old one cannot be read back.",
          "They then trigger or wait for the next scheduled backup and confirm success in Backup History. Finally, they note the rotation date in the team's credential log. Doing the rotation right after a backup gives the longest possible window to fix any problem before the next scheduled run.",
          "For GitHub sources, the same pattern applies to tokens. Create the new token with the same scope, update it in the backup platform, confirm a successful repository backup, and only then revoke the old token. Revoking first creates a window in which backups fail."
        ],
        "bullets": [
          "Rotate just after a successful backup.",
          "Update the database and backup tool together.",
          "Confirm the next run succeeds.",
          "Log the rotation date."
        ]
      },
      {
        "heading": "Common rotation mistakes",
        "body": [
          "The most common mistake is rotating the database password and forgetting the backup tool, which leads to failed backups until someone notices an alert. Another is rotating late on a Friday, when nobody is around to respond to a failure.",
          "Some teams also rotate only after incidents, never on a schedule. Credentials then live for years, and nobody remembers who has seen them. A regular cadence, plus immediate rotation after staff changes or suspected exposure, is more reliable.",
          "A further mistake is rotating without confirming. Updating both sides is not enough if a typo slipped into the new value. Always watch for the next successful run in Backup History, and keep the old credential available, where safe, until that confirmation arrives."
        ],
        "bullets": [
          "Backup tool not updated after rotation.",
          "Rotations scheduled before weekends.",
          "Rotation only after incidents."
        ]
      },
      {
        "heading": "Team process for rotation",
        "body": [
          "Treat rotation as a routine task with an owner and a calendar entry. Keep a list of every backup credential, its source, its owner and its last rotation date. Review the list during quarterly access reviews.",
          "Limit who can change credentials in the backup platform using role permissions, and check the audit log after each rotation to confirm the change was recorded.",
          "Pair rotation with offboarding and incident response so it happens when it matters most, and not only on the calendar. A credential that may have been exposed should be rotated the same day."
        ],
        "bullets": [
          "Credential inventory with owners and dates.",
          "Calendar reminders for rotation.",
          "Role-limited ability to change credentials."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should rotation be automated?",
        "a": "Automation can make rotation reliable and frequent, but it adds complexity and must update every place the credential is used, including the backup tool. Many teams start with a documented manual procedure and automate once they understand all the dependencies. Whatever the method, confirm a successful backup after each rotation."
      },
      {
        "q": "What should we rotate after an engineer leaves?",
        "a": "Rotate any shared credential they could have seen or used, including backup credentials they created or handled before they were stored write-only. Remove their membership from the backup platform and review the audit log for recent actions. Keeping a credential inventory with owners makes this quick."
      }
    ]
  },
  "common-backup-mistakes": {
    "sections": [
      {
        "heading": "A self-assessment checklist",
        "body": [
          "Use a short checklist to find which common mistakes apply to your setup. Can you name every data source, and does each have a scheduled backup? Is at least one copy stored outside the production account? Have you restored each critical source in the last few months? Do failure alerts reach a named person?",
          "Then look at access and credentials. Do backup jobs use dedicated, least-privilege credentials? Are credentials stored so they cannot be read back? Is the ability to delete backups limited to a small group? Is there an audit log someone actually reviews? Each no is a specific item to fix."
        ],
        "bullets": [
          "Every source listed and scheduled.",
          "Offsite copy outside the production account.",
          "Recent restore test per critical source.",
          "Alerts reach a named owner.",
          "Dedicated credentials and limited delete rights."
        ]
      },
      {
        "heading": "Worked example: fixing mistakes in priority order",
        "body": [
          "Suppose a self-assessment finds five gaps: no restore tests, no offsite copy, alerts going to a shared inbox nobody reads, an admin user used for backups, and repositories not backed up. Fixing everything at once is daunting, so order matters.",
          "First, route alerts to a person, since that is quick and prevents silent failures. Second, run a restore test of the main database, which may reveal other problems. Third, move backups to separate storage. Fourth, replace the admin user with a dedicated backup user. Fifth, add repository backups. Each step is small, and together they remove the most serious risks within a few weeks.",
          "Record the order and the reasoning, then review progress after each step. Often an early fix, such as the restore test, changes priorities by revealing an unexpected problem, and adjusting the plan is better than following the original list rigidly."
        ],
        "bullets": [
          "Quick wins first: alert routing.",
          "Then evidence: a restore test.",
          "Then separation, credentials and coverage."
        ]
      },
      {
        "heading": "How Data Safeguard features address common mistakes",
        "body": [
          "Several common mistakes map directly to verified Data Safeguard features. Scheduled backups with automatic verification address forgotten or irregular backups. Email alerts on failures and the weekly digest address silent failures. Write-only credentials and AES-256-GCM encryption at rest address credential and storage exposure. Per-role permissions and the audit log address over-broad access.",
          "Some mistakes remain a matter of team practice, such as testing restores and keeping copies outside the production account. The Restore Guide helps with the first; the second depends on where you choose to store data."
        ],
        "bullets": [
          "Irregular backups: scheduled jobs.",
          "Silent failures: alerts and digest.",
          "Exposed credentials: write-only storage.",
          "Broad access: roles and audit log."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How often should we repeat the self-assessment?",
        "a": "Once a quarter is a practical cadence for most teams, with an extra check after major changes such as a new database, a provider migration or significant team turnover. Keep the results so you can see whether the same gaps keep reappearing, which usually points to a process problem rather than a one-off oversight."
      },
      {
        "q": "Which mistake is most often discovered during an incident?",
        "a": "Untested restores are commonly discovered during incidents, often as missing credentials, unclear steps or backups that turn out to be incomplete. That is why a restore test is usually the most valuable single action a team can take. It surfaces many other mistakes at the same time, while there is still time to fix them calmly."
      }
    ]
  },
};
