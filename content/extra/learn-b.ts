import type { Extra } from "../types";
export const extra: Record<string, Extra> = {
  "the-most-common-causes-of-data-loss": {
    "sections": [
      {
        "heading": "A worked example: one incident, several causes",
        "body": [
          "Real incidents rarely have a single cause. Picture a small SaaS team that ships a cleanup script on a Friday afternoon. The script has a bug in its date filter, so it deletes active records instead of stale ones. The person who wrote it is the only reviewer, the script runs with full write access, and the nightly backup job has been failing quietly for a week because a password changed.",
          "Each of those factors is a different category of cause. The bug is a software fault, the missing review is a process gap, the broad access is a permissions problem, and the silent backup failure is a monitoring gap. Any one of them alone might have been survivable. Together they turn a recoverable mistake into lasting data loss, which is why it pays to look at causes as a chain rather than a single event.",
          "The useful lesson is that you do not need to prevent every cause. Breaking the chain at one or two points is usually enough. A working, recent backup and an alert that fires when it fails would have made this incident an inconvenient afternoon rather than a loss of customer data."
        ],
        "bullets": [
          "List the last few near-misses your team had and name every contributing factor, including the trigger.",
          "Mark which factors a backup would have neutralised and which needed a process change.",
          "Check that backup failures themselves are visible, since a silent failure removes your safety net.",
          "Revisit the list after any real incident to see whether a new cause category has appeared."
        ]
      },
      {
        "heading": "Questions to ask your team about exposure",
        "body": [
          "A short structured conversation often reveals more risk than a long document. Start by asking which data would hurt most to lose and how long the business could work without it. Then ask who can delete or overwrite that data today, including automated jobs and third-party tools with write access.",
          "Next, ask how you would find out that data had gone missing. Many teams discover loss only when a customer complains, days after the event. If detection is slow, your retention period must be long enough to still hold a clean copy when someone finally notices. That link between detection time and retention is often missed.",
          "Finally, ask where backups live relative to the systems they protect. A copy stored in the same account, with the same credentials, shares many of the same risks. Data Safeguard supports scheduled backups of MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3 sources, with retention policies per project, email alerts on failures, and a complete audit log of who changed what. Use the answers to decide which of those controls matter most for you."
        ],
        "bullets": [
          "Which datasets are critical, and who owns each one?",
          "Who and what has write or delete access right now?",
          "How quickly would we notice missing or corrupted data?",
          "Is our backup copy exposed to the same failure as the original?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Which cause of data loss should a small team address first?",
        "a": "Usually human error and silent backup failure, because they are the most common everyday risks and the cheapest to reduce. Make sure scheduled backups run, that failures trigger an alert someone actually reads, and that destructive access is limited to the people who need it."
      },
      {
        "q": "How do detection time and retention relate?",
        "a": "If it takes a week to notice that data was deleted or corrupted, any backup taken after the event will contain the damage. Your retention period needs to reach back further than your typical detection time, with some margin, so that a clean copy still exists when you go looking."
      }
    ]
  },
  "human-error-and-recovery-planning": {
    "sections": [
      {
        "heading": "Guardrails that catch mistakes before they land",
        "body": [
          "The cheapest recovery is the one you never need. Several simple guardrails stop common mistakes at the point they happen. Requiring a second person to review any manual change to production data is one. Running destructive statements inside a transaction and checking the affected row count before committing is another. Both add seconds and remove a large share of accidental damage.",
          "Tooling helps too. Separate credentials for read-only investigation and for writes make it harder to run an UPDATE when you meant to run a SELECT. Clear visual cues, such as a different prompt colour for production sessions, reduce the chance of working in the wrong environment. None of these replace backups, but they lower how often you need them.",
          "Guardrails work best when they are lightweight. If a review step is slow or bureaucratic, people will find ways around it, especially during an incident. Design the process so the safe path is also the easy path."
        ],
        "bullets": [
          "Peer review for manual production data changes.",
          "Transactions with a row-count check before commit.",
          "Separate read-only and read-write credentials.",
          "Visible markers for production sessions and consoles."
        ]
      },
      {
        "heading": "A recovery runbook for the first hour",
        "body": [
          "When a mistake does reach production, the first hour matters most. A short runbook removes guesswork. Step one is to stop the damage: pause the job, revert the deploy or revoke the session that caused it. Step two is to record the exact time the error happened, because that time decides which backup is safe to use.",
          "Step three is to find the most recent backup taken before the error. In Data Safeguard, Backup History shows completed backups, and the Restore Guide walks your team through recovery. Step four is to restore into a separate environment and compare it with production, so you can see exactly what changed before touching live data.",
          "Step five is communication. Tell affected stakeholders what happened, what data may be affected and when you expect an update. Keep a running log of actions and timestamps, which becomes the basis for a calm, blameless review afterwards."
        ],
        "bullets": [
          "Stop the source of damage.",
          "Note the time of the error as precisely as possible.",
          "Pick the last backup taken before that time.",
          "Restore elsewhere, compare, then decide how to repair production.",
          "Keep a timestamped log and update stakeholders."
        ]
      },
      {
        "heading": "Team habits that make recovery routine",
        "body": [
          "Recovery from human error is fastest when it feels ordinary. Teams that rehearse restores a few times a year, rotate who performs them, and keep the steps written down tend to respond calmly when a real mistake happens. Teams that restore only during emergencies tend to discover missing permissions and outdated instructions at the worst possible moment.",
          "Make the habits visible. Put restore practice on the team calendar, track who has done one recently, and pair newer members with experienced ones. Data Safeguard's per-role permissions let you decide who can access backups, and the audit log records activity, so you can see whether practice is actually happening."
        ],
        "bullets": [
          "Schedule restore practice like any other recurring task.",
          "Rotate the person performing it.",
          "Pair newer members with experienced ones."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who should own the recovery when someone makes a mistake?",
        "a": "Ideally an incident lead who did not cause the error, with the person who made the mistake supporting them. The person closest to the change usually knows exactly what happened, while a separate lead keeps decisions calm and makes sure steps are recorded."
      },
      {
        "q": "How do we stop the same mistake happening twice?",
        "a": "Treat each incident as evidence about your process. Ask what made the mistake easy and add a guardrail at that point, such as a review step, narrower permissions or a confirmation prompt. Check later that the guardrail is still in use and has not been bypassed."
      }
    ]
  },
  "recovering-from-accidental-deletion": {
    "sections": [
      {
        "heading": "Worked example: a deleted customer table",
        "body": [
          "Suppose an engineer drops a customers table in a PostgreSQL database at 14:20, believing they are connected to a test instance. The application starts throwing errors a few minutes later. The team pauses the application, confirms the table is gone, and notes 14:20 as the cut-off time.",
          "The most recent scheduled backup completed at 02:00 that morning. Restoring the whole database from that backup into a separate staging instance gives the team the table as it stood at 02:00. They now have two problems to solve: bringing the table back, and recovering the rows created or changed between 02:00 and 14:20, which the backup does not contain.",
          "For the gap, teams typically look at other sources: application logs, payment provider records, emails sent to customers, or event queues. Whatever cannot be rebuilt is the true data loss. This is why the backup schedule matters: a more frequent schedule shrinks the gap you have to reconstruct by hand."
        ],
        "bullets": [
          "Pause writes so the gap does not grow.",
          "Restore the full backup to a separate instance.",
          "Copy the recovered table back with care for related rows.",
          "Rebuild the gap from logs or external records where possible.",
          "Document what could not be recovered."
        ]
      },
      {
        "heading": "Mistakes that make deletions worse",
        "body": [
          "Under pressure, teams sometimes compound the original error. A common one is restoring a backup directly over production without checking it first. If the chosen backup is older than expected, or already contains the problem, you overwrite good recent data with bad old data and widen the loss.",
          "Another mistake is letting automated pruning run during an incident. If retention rules delete older backups on schedule, the copy you need could disappear while you investigate. Check your retention settings early and make sure the backup you plan to use is not about to age out. A third mistake is working alone: one tired person running recovery commands at night is how second incidents happen.",
          "Finally, teams often skip the follow-up. Once the table is back, attention moves on, and nobody asks why a production connection looked like a test one. The fix for that confusion is usually small, and it is worth doing while the incident is fresh."
        ],
        "bullets": [
          "Never restore over production without inspecting the backup first.",
          "Confirm the backup you need will not be pruned mid-incident.",
          "Pair up for recovery work rather than going solo.",
          "Schedule the follow-up review before closing the incident."
        ]
      },
      {
        "heading": "Communicating with affected users",
        "body": [
          "Deletions that reach customers need clear, honest communication. Tell affected users what happened in plain language, what data was involved, what has been recovered and what may be missing. Avoid technical detail they cannot act on, and avoid promises you cannot keep, such as full recovery before you have confirmed it.",
          "Give a time for the next update and keep to it, even if the update is that work is still in progress. Afterwards, share a short summary of what you changed to prevent a repeat. Internally, keep a single source of truth for status so support, engineering and leadership all say the same thing."
        ],
        "bullets": [
          "Explain what happened and what data is affected.",
          "Promise only what you have confirmed.",
          "Commit to update times and keep them."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do I know which rows were lost between the backup and the deletion?",
        "a": "Compare the restored copy with what you can reconstruct from other records, such as application logs, audit trails in your own app, or third-party systems like payment processors. Anything created after the backup and not present in those sources should be treated as lost and communicated honestly."
      },
      {
        "q": "Can more frequent backups replace careful recovery?",
        "a": "No, but they help. A tighter schedule reduces the amount of data you may need to rebuild, while the recovery steps, such as restoring elsewhere and checking before you touch production, are still needed to avoid making things worse."
      }
    ]
  },
  "backups-and-schema-migration-safety": {
    "sections": [
      {
        "heading": "A pre-migration checklist",
        "body": [
          "A short checklist turns migration safety from a matter of memory into a routine. Before running a migration that changes or removes data, confirm a recent backup of that database has completed successfully, and note its time. If your regular schedule left a long gap, wait for a fresh one or arrange a backup closer to the change.",
          "Next, confirm the migration has been run against a restored copy of production data, and not only an empty development database. Estimate how long it will take on the real dataset, because long-running locks can be as disruptive as data loss. Check that the rollback plan is written down, including the point at which you would abandon the migration and restore.",
          "Finally, confirm who is watching. Someone should monitor error rates and key queries for a period after the change, and that person should know how to find the pre-migration backup quickly."
        ],
        "bullets": [
          "Recent backup completed and its time recorded.",
          "Migration tested on a restored copy of production data.",
          "Run time and locking behaviour estimated.",
          "Rollback trigger and steps written down.",
          "A named person watching after release."
        ]
      },
      {
        "heading": "Expand and contract: a safer migration pattern",
        "body": [
          "Many teams reduce migration risk by splitting a destructive change into steps, often called expand and contract. Instead of renaming a column in one go, you add the new column, write to both, backfill existing rows, switch reads to the new column, and only remove the old column once everything has run cleanly for a while.",
          "The advantage is that most steps are additive and easy to undo. The only destructive step, removing the old column, comes last, after you have evidence the new structure works. That final step is the one that most deserves a fresh, verified backup immediately beforehand, since it is the point of no return.",
          "The trade-off is time and complexity. Expand and contract takes several deploys instead of one. For small internal tools, a single migration with a backup may be fine. For data that customers depend on, the extra steps are usually worth it."
        ],
        "bullets": [
          "Add new structures first; remove old ones last.",
          "Backfill in batches to limit load.",
          "Take a fresh backup before the contract step.",
          "Keep the pre-contract backup until the change is proven."
        ]
      },
      {
        "heading": "Team roles during a risky migration",
        "body": [
          "Risky migrations go better when roles are clear before the change starts. One person runs the migration and nothing else. A second watches application health, error rates and slow queries. A third, often a lead, owns the decision to continue or roll back, and knows where the time of the pre-migration backup is recorded.",
          "Agree how people will communicate, such as a dedicated channel, and what counts as a reason to stop. Separating these roles keeps the person typing commands focused, and prevents a situation where nobody feels entitled to call off a change that is clearly going wrong."
        ],
        "bullets": [
          "Operator: runs the migration.",
          "Observer: watches health and errors.",
          "Decider: owns go, stop or roll back."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do additive migrations need a backup?",
        "a": "The risk is lower, because adding a column or table rarely destroys data. Many teams still rely on their regular scheduled backup for these, and reserve a deliberate fresh backup for changes that drop, rename or rewrite existing data."
      },
      {
        "q": "How do we test a migration on realistic data without exposing it?",
        "a": "Restore a recent backup into a restricted staging environment with the same access controls you apply to production. Limit who can reach it, delete it when testing is done, and follow your organisation's rules on handling personal data in non-production systems."
      }
    ]
  },
  "taking-backups-before-deployments": {
    "sections": [
      {
        "heading": "Deciding when a deploy is risky enough",
        "body": [
          "Not every deployment warrants special backup handling, so it helps to have clear criteria. A deploy is higher risk if it runs a migration, changes how data is written, introduces a background job that modifies records in bulk, or alters how deletes are handled. Pure front-end changes or read-only features usually fall below the line.",
          "A simple scoring approach works well in practice. Ask three questions: does this change write or delete stored data, is the change hard to undo with a code rollback alone, and would a bug affect many records at once? If the answer to two or more is yes, treat the deploy as one that needs a known-good backup close to release time.",
          "Writing these criteria into your pull request template makes the decision visible. Reviewers can then challenge a classification before release rather than after an incident."
        ],
        "bullets": [
          "Does it write, update or delete stored data?",
          "Would a code rollback leave the data damaged?",
          "Could a bug affect many records at once?",
          "Two or more yes answers: confirm a recent backup before release."
        ]
      },
      {
        "heading": "Team process around release backups",
        "body": [
          "Release backups break down when nobody owns them. Assign the responsibility to whoever approves the deploy, and make confirming the most recent successful backup part of their checklist. In Data Safeguard, Backup History shows recent completed backups, which makes this check quick.",
          "Timing your schedules around release windows is often simpler than adding a separate manual step. If your team deploys most days at 11:00, a cron schedule that completes shortly before then gives you a predictable recent copy. Data Safeguard lets you set cron schedules and retention policies per project, so release-heavy projects can have a different rhythm from quieter ones.",
          "Finally, make sure the people who deploy can also find the Restore Guide and know who can perform a restore. Per-role permissions mean that may not be everyone, which is fine, as long as the deployer knows who to call."
        ],
        "bullets": [
          "Name an owner for the backup check on each release.",
          "Align schedules so a backup lands before the usual release window.",
          "Make sure deployers know who holds restore permissions.",
          "Record the backup time used in the release notes."
        ]
      },
      {
        "heading": "Common release-day mistakes",
        "body": [
          "A few mistakes recur around deployment backups. Teams assume last night's backup succeeded without checking, only to find it failed. They confirm a backup of the wrong database, such as a read replica that lags behind. Or they let a backup and a migration run at the same time, slowing both and creating confusion about which state was captured.",
          "Each is easy to prevent with a minute of checking. Confirm the backup status and time, confirm the source matches the database being changed, and make sure no backup is mid-run when the migration starts. Email alerts on failures help, but a deliberate check before release is still worthwhile."
        ],
        "bullets": [
          "Check status, do not assume success.",
          "Confirm the backup covers the right database.",
          "Avoid overlapping backups and migrations."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What if we deploy many times a day?",
        "a": "Rely on a frequent regular schedule rather than a backup per deploy, and reserve extra care for the deploys that meet your risk criteria. Too many ad hoc backups can create noise and storage cost without adding much protection."
      },
      {
        "q": "Should feature flags change our backup approach?",
        "a": "Flags let you turn off new code paths quickly, which reduces risk for many changes. They do not undo data that a flagged feature has already written incorrectly, so data-changing features still benefit from a recent backup before they are switched on."
      }
    ]
  },
  "backing-up-before-a-database-upgrade": {
    "sections": [
      {
        "heading": "A step-by-step upgrade plan",
        "body": [
          "A database upgrade goes most smoothly when it is planned as a sequence of small, checkable steps. Start by reading the release notes for every version between your current and target version, including the ones before the final one. Note removed features, changed defaults and anything that affects queries your application relies on.",
          "Then restore a recent backup into a test environment running the new version and run your application's test suite against it. Time the upgrade on that copy so you know how long the real maintenance window needs to be. Agree a go or no-go point in advance: the moment at which, if something looks wrong, you stop and roll back rather than push on.",
          "On the day, confirm a fresh backup has completed and recorded its time, announce the window, perform the upgrade, and run a short set of smoke tests. Keep the window open long enough to watch real traffic before declaring success."
        ],
        "bullets": [
          "Read release notes for every intermediate version.",
          "Rehearse on a restored copy and time it.",
          "Set a go or no-go decision point in advance.",
          "Confirm a fresh backup immediately before starting.",
          "Smoke-test and watch real traffic afterwards."
        ]
      },
      {
        "heading": "Common upgrade mistakes",
        "body": [
          "One frequent mistake is assuming the backup taken by the old version will restore cleanly into the new one, or back again. Physical copies and some formats are tied to the version that created them. If your plan relies on rolling back, make sure the backup you hold can be restored into the old version you would return to.",
          "Another is upgrading several layers at once: database version, driver, ORM and application framework in a single release. When something breaks, you cannot tell which change caused it. Upgrading one layer at a time takes longer but makes failures far easier to diagnose.",
          "A third is forgetting about scheduled jobs. If a backup job, a reporting query or a maintenance task runs in the middle of the upgrade window, it can fail or interfere. Check your schedules beforehand. In Data Safeguard you can review and adjust cron schedules per project, and email alerts will tell you if a job fails during the window."
        ],
        "bullets": [
          "Check that rollback backups restore into the old version.",
          "Upgrade one layer at a time where possible.",
          "Review job schedules that overlap the window.",
          "Keep someone on watch after the upgrade completes."
        ]
      },
      {
        "heading": "Communicating the upgrade window",
        "body": [
          "An upgrade affects more people than the engineers running it. Tell support, product and any customers who may notice slower responses or brief downtime. Share the planned window, what users might see, and how you will announce completion or a rollback.",
          "Internally, keep a short timeline document during the upgrade with each step and its time, including when the pre-upgrade backup completed. If you need to roll back, that record helps everyone understand what state the data is in and what, if anything, was written during the window."
        ],
        "bullets": [
          "Announce the window to support and affected users.",
          "Log each step and its time during the upgrade.",
          "Announce completion or rollback clearly."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should we pause scheduled backups during an upgrade?",
        "a": "Often it is sensible to avoid a scheduled job starting mid-upgrade, as it may fail or add load. Take a deliberate backup just before the upgrade, then make sure regular schedules resume and succeed afterwards, watching for failure alerts."
      },
      {
        "q": "How long should the rehearsal environment stay up?",
        "a": "Long enough to run your full test suite and some manual checks of important features. After the real upgrade succeeds, remove it, since a forgotten copy of production data is a security risk in its own right."
      }
    ]
  },
  "grandfather-father-son-retention-explained": {
    "sections": [
      {
        "heading": "A worked GFS example",
        "body": [
          "Consider a team that runs one backup every night. They decide to keep the last 7 daily backups, the last 4 weekly backups taken on Sundays, and the last 12 monthly backups taken on the first of each month. At any moment, they hold at most 23 backups, yet they can reach back a full year.",
          "If someone discovers today that data was corrupted three weeks ago, the team skips the daily tier, which only covers one week, and looks at the weekly tier. The Sunday backup from four weeks ago predates the corruption, so it is a clean candidate. If the problem started eight months ago, the monthly tier still holds a copy from before that time.",
          "The cost is precision. Older copies are spaced further apart, so recovering from an old problem means accepting a larger gap of lost changes. For most teams, that trade is reasonable because old problems are rarer than recent ones."
        ],
        "bullets": [
          "Daily tier: fine-grained recovery for recent mistakes.",
          "Weekly tier: covers problems noticed after a few days.",
          "Monthly tier: reaches back for slow-burning issues.",
          "Total count stays small while the time range stays long."
        ]
      },
      {
        "heading": "Approximating GFS with per-project schedules",
        "body": [
          "Not every tool has explicit GFS tiers, but you can often approximate the idea. One approach is to run separate schedules for different purposes: a frequent schedule with short retention for recent recovery, and a less frequent schedule with longer retention for history. Each schedule keeps its own copies according to its own rules.",
          "In Data Safeguard, schedules use cron expressions and retention policies are set per project. A team could, for example, use one project for nightly backups with a short retention period and another with a weekly schedule and a longer one. Contact sales to confirm the best way to structure this for your sources and plan, since storage use grows with every copy you keep.",
          "Whatever the mechanism, write down which copies exist and why. During an incident, people should not have to reverse-engineer your retention design to find the right backup."
        ],
        "bullets": [
          "Short-retention frequent schedule for recent recovery.",
          "Long-retention infrequent schedule for history.",
          "Check total storage against your plan limits.",
          "Document the design so responders can use it quickly."
        ]
      },
      {
        "heading": "Common GFS mistakes",
        "body": [
          "GFS schemes go wrong in predictable ways. One is choosing the weekly or monthly day so that it coincides with a recurring batch job, capturing half-finished data in exactly the copies you keep longest. Another is forgetting that a failed monthly backup leaves a month-long hole in the long-term tier unless someone notices and reruns it.",
          "A third is designing tiers without asking how long problems usually take to surface. If corruption is typically noticed within days, a long daily tier matters more than many monthly copies. Base the numbers on how your incidents actually unfold, and watch closely for failures on the days that feed the longer tiers."
        ],
        "bullets": [
          "Avoid tier days that clash with batch jobs.",
          "Watch closely for failures on weekly and monthly runs.",
          "Size tiers by how fast problems surface."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Which day should the weekly and monthly backups fall on?",
        "a": "Pick a quiet time that is unlikely to coincide with releases or batch jobs, such as early Sunday for weekly copies and the first of the month for monthly ones. Consistency matters more than the specific day, because responders need to predict which copies exist."
      },
      {
        "q": "Can GFS tiers be adjusted later?",
        "a": "Yes, but changes affect what you can recover in future, and shortening a tier may remove existing copies. Review the impact before reducing retention, and record the change and the reason in your backup policy."
      }
    ]
  },
  "pruning-old-backups-safely": {
    "sections": [
      {
        "heading": "A safe pruning procedure",
        "body": [
          "When you change retention or clean up old backups, a cautious procedure avoids regret. First, list what exists for each source: how many backups, how old the oldest and newest are, and how much storage they use. Second, write down what the new rule will keep and what it will remove, and check that the newest successful backup for each source is on the keep list.",
          "Third, check for holds. Ongoing incidents, legal requests or planned audits may require you to keep specific copies longer than usual. Fourth, apply the change during working hours, when people are available to notice problems. Fifth, confirm afterwards that scheduled backups still run and that the expected copies remain.",
          "Data Safeguard applies retention policies per project and keeps a complete activity log, which gives you a record of who changed the rule and when."
        ],
        "bullets": [
          "Inventory existing backups and storage use.",
          "Confirm the newest good copy survives the new rule.",
          "Check for incident, legal or audit holds.",
          "Apply changes when people are around to watch.",
          "Verify schedules and remaining copies afterwards."
        ]
      },
      {
        "heading": "Pruning mistakes to avoid",
        "body": [
          "A common mistake is shortening retention to free storage just before you need an older copy. Storage pressure tends to arrive at busy times, and the temptation is to cut quickly. Storage-quota warnings, which Data Safeguard sends by email, give you time to plan instead of reacting.",
          "Another mistake is pruning by count without noticing that recent jobs have been failing. If a rule keeps the last ten backups and the last ten attempts produced empty or failed outputs, a count-based rule may keep the wrong things. Age-based rules combined with failure alerts avoid this trap.",
          "Finally, people sometimes delete backups manually to tidy up and forget that they did. Manual deletions should be rare, reviewed by a second person, and visible in the audit log so nobody is surprised later."
        ],
        "bullets": [
          "Act on storage warnings early, not at the limit.",
          "Pair pruning rules with failure alerts.",
          "Require a second person for manual deletions.",
          "Review the audit log for unexpected deletions."
        ]
      },
      {
        "heading": "Questions to ask before changing retention",
        "body": [
          "A short set of questions keeps retention changes deliberate. What is the longest time it has taken us to notice a data problem? Would the new rule still keep a clean copy from before that point? Do any customers, contracts or internal policies expect us to keep backups for a set period?",
          "Also ask who needs to agree. Retention is a business decision as much as a technical one, because it determines how far back you can recover. Record the answers with the change so future reviewers understand why the rule looks the way it does."
        ],
        "bullets": [
          "How long do problems take to surface?",
          "Do contracts or policies set minimum periods?",
          "Who must approve the change?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should we upgrade storage rather than prune?",
        "a": "Sometimes. If your retention is set by genuine recovery or business needs, buying more room is usually better than cutting protection. Data Safeguard plans range from 10 GB on Free to 500 GB on Business, with custom Enterprise limits, so compare the cost of the next tier with the risk of shorter retention."
      },
      {
        "q": "Who should be allowed to change retention?",
        "a": "A small number of people who understand the recovery impact, typically project owners or administrators. Per-role permissions let you restrict this, and the audit log shows any change made."
      }
    ]
  },
  "compression-and-backup-size": {
    "sections": [
      {
        "heading": "Worked example: estimating compressed size",
        "body": [
          "Compression ratios depend heavily on content, so the only reliable figure is one you measure. A practical method is to take a recent uncompressed logical dump of a database, compress a copy with a common general-purpose tool on a test machine, and compare the two sizes. Repeat for each kind of source, because a text-heavy database and an image store behave very differently.",
          "Suppose the test shows a dump shrinking to roughly a quarter of its size. You can then estimate stored size as the uncompressed size multiplied by that ratio, multiplied by the number of copies retained. If the same exercise on an archive of images shows almost no change, plan storage for that source at close to its raw size.",
          "Re-run the measurement occasionally. As data changes, for example when a team starts storing more binary attachments, the ratio drifts."
        ],
        "bullets": [
          "Measure your own data rather than assuming a ratio.",
          "Test each source type separately.",
          "Multiply by copies retained to get total storage.",
          "Re-measure when the shape of your data changes."
        ]
      },
      {
        "heading": "Decision criteria for compressing yourself",
        "body": [
          "If you produce backup files yourself, for example with your own scripts, compression is a choice with costs. It saves storage and transfer time but uses CPU, adds time to the backup job, and adds a decompression step during restore. For small databases, the savings may be too small to matter.",
          "Consider compressing when backups are large, mostly text, and transferred over constrained networks or stored for long periods. Consider skipping it when the data is already compressed, the server is CPU-constrained during the backup window, or restore speed is your top priority.",
          "For Data Safeguard, compression is not a verified feature, so do not plan storage on the assumption that backups are compressed. Use the Plan & Usage area to see actual storage consumption, and contact sales to confirm how backups are stored before relying on any size reduction."
        ],
        "bullets": [
          "Large, text-heavy data: compression usually pays.",
          "Already-compressed data: little benefit.",
          "CPU-constrained servers: weigh the extra load.",
          "Plan storage from measured usage, not assumptions."
        ]
      },
      {
        "heading": "Common compression mistakes",
        "body": [
          "A few mistakes come up repeatedly with self-managed compression. Choosing the highest compression level by default can make backups take far longer for a small extra saving. Compressing files that are already compressed, such as images or archives, wastes CPU for almost no benefit.",
          "Another mistake is forgetting the restore side. If a backup uses a format or tool that is not installed where you restore, recovery stalls while someone hunts for it. Document the tool and settings used, and include decompression in your restore tests so you know the whole chain works."
        ],
        "bullets": [
          "Test moderate levels before choosing the maximum.",
          "Skip already-compressed data.",
          "Document tools and include decompression in restore tests."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How can I check how much storage my backups actually use?",
        "a": "Look at measured usage rather than estimates. In Data Safeguard, Plan & Usage shows consumption against your plan, and storage-quota warnings arrive by email as you approach the limit."
      },
      {
        "q": "Does compression change my restore time?",
        "a": "It can. Decompressing adds a step, though smaller files may also download faster. Time a real restore to find out which effect dominates for your data, rather than guessing."
      }
    ]
  },
  "deduplication-basics": {
    "sections": [
      {
        "heading": "A simple worked example",
        "body": [
          "Imagine you back up a 10 GB file share every night, and only a few hundred megabytes change each day. Without deduplication, thirty nightly full copies store roughly thirty times the data. With block-level deduplication, the system recognises that most blocks are identical to blocks it already holds and stores them once, adding only the changed blocks each night.",
          "Now imagine a database dump of the same size. Even a small change near the start of the file can shift the position of everything after it. Fixed-size block deduplication may then see most blocks as new. Variable-size, content-defined chunking handles this better, which is why the method used matters as much as whether deduplication exists at all.",
          "The example shows why advertised savings vary so much. They depend on how your data changes as well as how much of it there is."
        ],
        "bullets": [
          "Mostly static files deduplicate well.",
          "Dumps with shifting content may deduplicate poorly with fixed blocks.",
          "Content-defined chunking copes better with insertions.",
          "Savings depend on change patterns, not raw size."
        ]
      },
      {
        "heading": "Questions to ask before relying on deduplication",
        "body": [
          "If a vendor offers deduplication, ask how it works and what happens when something goes wrong. Because many backups can share the same stored block, one damaged block can affect several restore points at once. Ask how the system detects and repairs that, and whether it keeps any redundancy.",
          "Ask how deduplication interacts with encryption and tenant boundaries. Deduplicating across different customers can in principle leak information about whether certain data exists, so many careful designs deduplicate only within a single customer's data. Also ask how storage is billed: on logical size before deduplication, or physical size after.",
          "Deduplication is not a verified Data Safeguard feature, so plan storage on actual usage shown in Plan & Usage and contact sales to confirm how storage is counted."
        ],
        "bullets": [
          "How is a damaged shared block detected and handled?",
          "Is deduplication limited to one customer's data?",
          "Does it happen before or after encryption?",
          "Is storage billed on logical or physical size?"
        ]
      },
      {
        "heading": "Deduplication compared with related ideas",
        "body": [
          "Deduplication is often confused with compression and incremental backups. Compression shrinks the data within a single file by encoding patterns more efficiently. Incremental backups store only what changed since the previous backup, which requires the chain of earlier backups to restore. Deduplication stores identical chunks once, wherever they appear, across files and over time.",
          "These techniques can be combined, and each has its own failure modes. Compression adds a decompression step, incrementals depend on an unbroken chain, and deduplication concentrates risk in shared chunks. When comparing tools, ask which techniques are used and how each is verified during restore."
        ],
        "bullets": [
          "Compression: smaller individual files.",
          "Incremental: only changes since the last backup.",
          "Deduplication: identical chunks stored once."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can deduplication make restores slower?",
        "a": "It can. A restore may need to collect blocks from many places and reassemble them, which can be slower than reading one continuous file. Time real restores on any deduplicating system before assuming it meets your recovery objectives."
      },
      {
        "q": "Should a small team care about deduplication?",
        "a": "Usually not much. For modest data volumes, clear retention rules and measured storage use matter more. Deduplication tends to matter at larger scale or when keeping many copies of slowly changing data."
      }
    ]
  },
  "verifying-backup-integrity": {
    "sections": [
      {
        "heading": "Building a verification schedule",
        "body": [
          "Verification is easier to sustain when each level runs on its own rhythm. Job status checks can be continuous: every failure should produce an alert the moment it happens. File integrity checks fit naturally alongside each backup or download. Content checks, such as opening a dump and confirming expected tables exist, can run weekly or after any change to the source. Full restore tests are the most expensive, so many teams schedule them monthly or quarterly per critical source.",
          "The key is to put every level on a calendar with a named owner. A verification plan that depends on someone remembering will quietly lapse within a few months. Record the results somewhere the team can see them, including the date, the backup used, what was checked and how long it took.",
          "Rotate which backup you test. Always testing the newest copy can hide problems with older ones, such as a format change that made last month's backups unreadable."
        ],
        "bullets": [
          "Continuous: alerts on every job failure.",
          "Per backup or download: file integrity checks.",
          "Weekly or after changes: content spot checks.",
          "Monthly or quarterly: full restore tests per critical source.",
          "Rotate between newer and older backups."
        ]
      },
      {
        "heading": "What a good content check looks like",
        "body": [
          "Between a file integrity check and a full restore sits a useful middle step: checking that the content makes sense. For a database, that means restoring into a scratch instance and running a handful of queries. Count rows in key tables and compare them with production at around the time of the backup. Look up a few recent records you know exist. Confirm that the newest timestamps are close to when the backup ran.",
          "For a Git repository, a content check means cloning from the backup, checking that expected branches and tags are present, and confirming the latest commit matches what you expect. For object storage, it means listing a sample of keys and opening a few objects of different types.",
          "Write these queries and steps down once and reuse them. A scripted content check is quick to run, repeatable, and much more convincing to a reviewer than a note saying the backup looked fine."
        ],
        "bullets": [
          "Row counts for key tables compared with production.",
          "Lookups of known recent records.",
          "Newest timestamps close to backup time.",
          "Branches, tags and latest commit for repositories."
        ]
      },
      {
        "heading": "Verification mistakes to avoid",
        "body": [
          "One common mistake is verifying against the wrong baseline. Comparing a restored backup with production today, rather than production at the time of the backup, makes normal changes look like errors. Another is verifying only small sources because large ones are inconvenient, which leaves the most important data the least tested.",
          "A third is never testing the restore path end to end, from retrieving the file through to an application reading the data. Each step can fail independently, so a check that skips retrieval leaves gaps. Data Safeguard jobs run and verify automatically; your own restore tests confirm the rest of the chain."
        ],
        "bullets": [
          "Compare against the right point in time.",
          "Test large and critical sources as well as easy ones.",
          "Cover retrieval through to application use."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What should we do when a verification check fails?",
        "a": "Treat it like a failed backup. Find out whether the problem is in the backup itself, the check, or the environment you restored into. Until it is resolved, assume that backup cannot be relied on, and check whether earlier copies are affected too."
      },
      {
        "q": "Who should run restore tests?",
        "a": "Ideally people who would perform a real restore, rotating between team members so knowledge is not held by one person. Data Safeguard's per-role permissions let you decide who can access backups, and the Restore Guide gives them a consistent starting point."
      }
    ]
  },
  "checksums-explained": {
    "sections": [
      {
        "heading": "Step by step: checking a downloaded backup",
        "body": [
          "Checking a file against a checksum is a short routine. First, obtain the expected checksum from a trusted source, ideally one separate from the file itself, and note which algorithm it uses, such as SHA-256. Second, download the backup file. Third, compute the checksum of the downloaded file locally using the same algorithm. Most operating systems include a built-in command for common hash functions.",
          "Fourth, compare the two values character for character. Any difference, even a single character, means the file you hold is not identical to the original. In that case, download again and check the network path and storage you used. Do not try to restore from a file whose checksum fails, since the restore may partly succeed and leave you with silently incomplete data.",
          "If you generate checksums yourself, for example in your own backup scripts, store them alongside a record of the backup date and source so they are easy to match later."
        ],
        "bullets": [
          "Get the expected checksum and algorithm from a trusted place.",
          "Download the file.",
          "Compute the checksum locally with the same algorithm.",
          "Compare exactly; re-download on any mismatch.",
          "Never restore from a file that fails the check."
        ]
      },
      {
        "heading": "Common checksum mistakes",
        "body": [
          "One mistake is storing the checksum in the same place, with the same access, as the file it protects. Anyone who can tamper with the file can then update the checksum to match. For accidental corruption this does not matter, but for deliberate tampering it defeats the purpose.",
          "Another is comparing checksums produced by different algorithms, or the checksum of a compressed file against the checksum of its decompressed contents. They will never match, which can send a team chasing a problem that does not exist. Always note what exactly was hashed and with which function.",
          "A third is treating a matching checksum as proof that a backup is useful. It only proves the file has not changed since the checksum was taken. If the backup was incomplete when it was created, the checksum will faithfully confirm an incomplete file. Restore tests are still needed."
        ],
        "bullets": [
          "Keep checksums somewhere with separate access when tampering is a concern.",
          "Record the algorithm and exactly what was hashed.",
          "Do not compare compressed and uncompressed hashes.",
          "Pair checksums with real restore tests."
        ]
      },
      {
        "heading": "Where checksums fit in a backup process",
        "body": [
          "Checksums are most valuable at hand-off points, where data moves between systems. Typical points include when a backup is written to storage, when it is copied to a second location, and when it is downloaded for a restore. Comparing values at each point tells you whether the file changed in transit or at rest.",
          "For a self-managed process, record checksums in a simple manifest alongside backup dates and sources. For a managed platform, ask the vendor how integrity is checked at each step. Data Safeguard encrypts data at rest with AES-256-GCM; contact sales to confirm details on download integrity."
        ],
        "bullets": [
          "On write to storage.",
          "On copy to a second location.",
          "On download before restore."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Which hash algorithm should I use for my own backup files?",
        "a": "SHA-256 is a widely used, well-supported choice that protects against both accidental corruption and practical tampering. Older algorithms such as MD5 still detect accidental damage but are not suitable when deliberate modification is a concern."
      },
      {
        "q": "How does AES-256-GCM relate to checksums?",
        "a": "AES-256-GCM is authenticated encryption, which means decryption fails if the encrypted data has been altered. That provides an integrity check for data while it is encrypted at rest. Data Safeguard uses AES-256-GCM for encryption at rest; a checksum is still useful for files after they have been downloaded and decrypted."
      }
    ]
  },
  "restoring-to-a-staging-environment": {
    "sections": [
      {
        "heading": "A staging restore checklist",
        "body": [
          "A repeatable checklist keeps staging restores safe and fast. Before you start, confirm the staging environment is isolated from production: separate credentials, no outbound email or payment integrations, and no jobs that could write back to live systems. A restored database connected to a live mail service can send real messages to real customers, which is an incident of its own.",
          "Next, confirm the target runs a compatible database version and has enough disk space for the restored data plus working room. Choose the backup by time, note its timestamp, and follow your restore procedure. In Data Safeguard, the Restore Guide walks your team through recovery, and the Downloads area is where backup files can be retrieved.",
          "After the restore, run your content checks, record how long each step took, and decide what happens next: copy data back to production, keep the environment for investigation, or tear it down."
        ],
        "bullets": [
          "Isolate staging from production credentials and integrations.",
          "Disable outbound email, payments and webhooks.",
          "Match database versions and allow enough disk.",
          "Record the backup timestamp used.",
          "Decide the environment's fate when you finish."
        ]
      },
      {
        "heading": "Team and access considerations",
        "body": [
          "A staging environment full of restored production data is as sensitive as production itself. Limit who can reach it to the people working on the restore or test, and remove that access when the work is done. If your organisation has rules about personal data in non-production systems, follow them, and consult your compliance team when in doubt.",
          "Decide in advance who is allowed to download backups for staging restores. Data Safeguard's per-role permissions let you restrict this, and the audit log records activity, so you can later show who accessed what and when. Credentials stored in Data Safeguard are write-only, so people performing restores will need their own access to the target environment.",
          "Finally, set an expiry. Temporary environments have a habit of becoming permanent. Put a teardown date in the ticket and check it is honoured."
        ],
        "bullets": [
          "Treat restored data with production-level care.",
          "Restrict and later revoke staging access.",
          "Limit who can download backups.",
          "Set and enforce a teardown date."
        ]
      },
      {
        "heading": "Common staging restore mistakes",
        "body": [
          "The most damaging staging mistake is accidental contact with the real world: sending emails, charging cards or calling webhooks from restored data. Another is pointing a restore at the wrong host because staging and production connection strings look alike. Clear naming and separate credentials reduce both risks.",
          "A quieter mistake is letting staging drift. If its configuration, versions or extensions differ from production, restores may succeed in staging but fail in a real recovery, or the reverse. Review staging alongside production changes so it remains a faithful rehearsal space."
        ],
        "bullets": [
          "Block outbound integrations before restoring.",
          "Use distinct names and credentials for staging.",
          "Keep staging versions aligned with production."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can we keep a permanent staging copy refreshed from backups?",
        "a": "Many teams do, refreshing it on a schedule as a form of continuous restore testing. If you do, apply production-level access controls, mask or limit sensitive data where your policies require, and make sure refreshes are reviewed rather than left to run unattended."
      },
      {
        "q": "What if staging is much smaller than production?",
        "a": "A restore may fail or run very slowly if disk, memory or CPU are much lower. For restore tests, size staging close enough to production that timings are meaningful, or note clearly that your measured recovery time is a lower-bound estimate."
      }
    ]
  },
  "partial-restores-explained": {
    "sections": [
      {
        "heading": "Decision criteria: partial or full restore",
        "body": [
          "Choosing between a partial and a full restore is mostly about the scope of damage and how much good data has been written since the backup. If an entire database is corrupted or lost, a full restore is the obvious path. If a single table, collection or set of records is damaged while the rest of the system keeps working, restoring everything would throw away all changes since the backup, which may be far worse than the original problem.",
          "A useful rule is to compare two losses. Loss A is the data you would lose by rolling the whole system back to the backup. Loss B is the risk and effort of carefully moving a subset of recovered data into a live system. When Loss A is large and the damage is contained, a partial approach usually wins.",
          "Record the reasoning in the incident log. A partial restore involves judgment, and reviewers will want to understand why that path was chosen."
        ],
        "bullets": [
          "Whole system damaged: full restore.",
          "Contained damage, much new data since backup: partial approach.",
          "Weigh lost recent changes against merge risk.",
          "Write down the reasoning for the review."
        ]
      },
      {
        "heading": "A manual partial restore, step by step",
        "body": [
          "In general practice, a manual partial restore follows a predictable pattern. Restore the full backup into an isolated environment. Identify exactly which records or objects you need, using IDs, timestamps or other filters. Export only that subset in a format your production system can import, such as SQL inserts, a CSV file or a set of documents.",
          "Before importing, check for conflicts. Some records may have been recreated or changed since the backup, and blindly inserting old versions can create duplicates or overwrite newer data. Decide a rule for each conflict type, test the import on a copy of production, and only then apply it to the live system inside a transaction where possible.",
          "Data Safeguard's Restore Guide walks your team through recovery. Partial restore is not a verified Data Safeguard feature, so plan for the manual approach above and contact sales to confirm current capabilities."
        ],
        "bullets": [
          "Restore everything into an isolated environment.",
          "Select the subset with precise filters.",
          "Export in an importable format.",
          "Resolve conflicts with newer production data.",
          "Test on a copy before touching production."
        ]
      },
      {
        "heading": "Questions to settle before starting",
        "body": [
          "Before beginning a partial restore, the team should agree on a few points. Which exact records or objects are in scope, and how will we identify them? What happens to records that changed after the backup: do we keep the newer version, the restored one, or decide case by case? Who signs off before data goes into production?",
          "Write the answers into the incident notes. They guide the people doing the work, prevent scope creep under pressure, and give reviewers a clear account of the decisions made and the reasons behind them."
        ],
        "bullets": [
          "Exact scope and selection criteria.",
          "Conflict rule for newer records.",
          "Named approver for the production change."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is the biggest risk in a manual partial restore?",
        "a": "Breaking relationships between records. Restoring orders without their line items, or child records whose parents no longer exist, leaves the data inconsistent. Map dependencies before you export, and validate them after importing."
      },
      {
        "q": "Should partial restores be part of our restore tests?",
        "a": "Yes, at least occasionally. Practising a partial restore on a test dataset reveals how long it really takes and which steps are unclear, which is much better learned before an incident than during one."
      }
    ]
  },
  "restoring-a-single-table": {
    "sections": [
      {
        "heading": "Worked example: recovering an orders table",
        "body": [
          "Imagine a faulty batch job overwrote the status column on every row of a MySQL orders table at 09:00. Other tables are fine, and new orders have kept arriving since. The team restores the most recent backup, taken at 03:00, into a separate scratch database. That copy contains the orders table with correct statuses as of 03:00.",
          "Rather than replace the whole table, the team joins production against the scratch copy by order ID and generates updates only for the status column, and only for orders that existed at 03:00. Orders created after 03:00 keep their current statuses, which the team reviews separately. Before running the updates, they test them on another copy of production and check counts.",
          "This targeted approach recovers the damaged column without discarding six hours of new orders. It takes longer to prepare than a blunt table replace, but it avoids a second round of data loss."
        ],
        "bullets": [
          "Restore the full backup to a scratch database.",
          "Join on stable keys to target only damaged rows.",
          "Touch only the damaged columns where possible.",
          "Handle rows created after the backup separately.",
          "Test the fix on a copy before production."
        ]
      },
      {
        "heading": "Checklist before writing back",
        "body": [
          "Before any recovered table data goes back into production, run through a short list. Confirm the backup time predates the damage. Confirm which columns and rows need changing, and which must be left alone. Check triggers, foreign keys and application caches that may react to the change, since bulk updates can fire triggers or leave stale cache entries.",
          "Plan the write-back to minimise locking. Updating millions of rows in one statement can block the application, so many teams apply changes in batches. Take a fresh backup of the current, damaged state first, so that if the fix itself goes wrong you can return to where you started.",
          "Data Safeguard runs scheduled backups and provides a Restore Guide for recovery. Single-table restore is not a verified feature, so plan for the manual method and contact sales to confirm current capabilities."
        ],
        "bullets": [
          "Backup time is before the damage.",
          "Target rows and columns are clearly defined.",
          "Triggers, foreign keys and caches considered.",
          "Changes applied in batches to limit locking.",
          "Current state backed up before the fix."
        ]
      },
      {
        "heading": "Format-specific considerations",
        "body": [
          "How you extract a single table depends on the backup format. A plain SQL dump can be searched for the table's statements, though very large files are awkward to handle. Some dump formats support selecting individual tables at restore time. A physical copy generally needs to be restored as a whole before you can query a single table.",
          "Because of these differences, the most dependable general approach remains restoring everything into a scratch database first and selecting from there. Note which format your backups use in your runbook, so responders know their options before an incident rather than during one."
        ],
        "bullets": [
          "Plain SQL dumps: searchable but unwieldy when large.",
          "Some formats allow selecting tables on restore.",
          "Physical copies: restore whole, then query."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Why back up the damaged state before fixing it?",
        "a": "Because the fix can go wrong too. A copy of the current state lets you undo a faulty repair and try again, and it preserves evidence for the incident review about exactly what the damage looked like."
      },
      {
        "q": "How do sequences and auto-increment values affect a table restore?",
        "a": "If you reinsert rows with their original IDs, the table's sequence or auto-increment counter may need adjusting so new rows do not collide with restored ones. Check and, if needed, reset the counter as part of the restore procedure."
      }
    ]
  },
  "restoring-git-repositories": {
    "sections": [
      {
        "heading": "Step by step: restoring a deleted repository",
        "body": [
          "When a repository has been deleted from your hosting provider, a calm sequence gets it back. First, confirm the scope: is it one repository, several, or the whole organisation account? Check whether the provider offers its own short-term recovery for deleted repositories, as some do for a limited period, because that may also restore issues and settings.",
          "If not, retrieve the most recent backup of the repository. Create a new empty repository with the same name, making sure it is not initialised with any files. Push all branches and tags from the backup to the new remote, then verify that branch counts, tags and the latest commit on the default branch match your expectations.",
          "Finally, restore the surroundings. Reapply branch protection rules, team permissions, webhooks, deploy keys and CI secrets, which typically live in the hosting platform rather than in Git itself."
        ],
        "bullets": [
          "Confirm scope and check provider-side recovery options.",
          "Retrieve the latest repository backup.",
          "Create an empty repository and push all refs.",
          "Verify branches, tags and latest commits.",
          "Reapply protections, permissions, webhooks and secrets."
        ]
      },
      {
        "heading": "What to document for faster repository restores",
        "body": [
          "Most of the time spent restoring a repository goes into the parts Git does not capture. Keep a short record for each important repository: its branch protection rules, which teams have access, which webhooks and integrations are configured, and where CI secrets are defined. With that record, rebuilding the surrounding configuration becomes a checklist rather than detective work.",
          "Also note any dependencies on the repository's exact URL. Package registries, submodules, deployment scripts and documentation links may all point to it. If you restore under a different name or account, those links break.",
          "Data Safeguard supports GitHub as a backup source, with schedules and retention set per project and failure alerts by email. Keep the repository record alongside your backup policy so responders find both in one place."
        ],
        "bullets": [
          "Branch protection and required reviews.",
          "Team and collaborator access.",
          "Webhooks, apps and integrations.",
          "CI secrets and deploy keys locations.",
          "Places that reference the repository URL."
        ]
      },
      {
        "heading": "Common repository restore mistakes",
        "body": [
          "A common mistake is pushing only the default branch from a backup, leaving feature branches and tags behind. Another is initialising the new repository with a README or licence file, which creates an unrelated history that conflicts with the push. A third is restoring code without checking large files that are stored outside Git itself.",
          "After a restore, ask a couple of developers to fetch and confirm their working branches look right. They often notice missing refs faster than a script does, because they know which branches they were working on."
        ],
        "bullets": [
          "Push all branches and tags, including the default.",
          "Create the target repository empty.",
          "Check large files stored outside Git."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should we restore to the same repository name?",
        "a": "Usually yes, because many tools, links and submodules reference the original URL. Restoring under a new name is useful for inspection or when the original name cannot be reused, but plan to update references if it becomes permanent."
      },
      {
        "q": "How do we handle force-pushed history rather than deletion?",
        "a": "If someone overwrote a branch, the lost commits may still exist in a backup. Restore the backup somewhere separate, find the commits, and push them to a new branch for review before deciding whether to reset the original branch."
      }
    ]
  },
  "s3-bucket-versioning-vs-backups": {
    "sections": [
      {
        "heading": "Worked scenarios: which protection helps",
        "body": [
          "Walking through scenarios shows where each tool earns its place. Scenario one: a developer overwrites a configuration file in a bucket. With versioning enabled, the previous version is still there and can be recovered quickly. An independent backup would also work, but versioning is faster for this case.",
          "Scenario two: an attacker or a compromised automation key deletes the bucket's objects and their old versions, or deletes the bucket itself. Versioning lives inside the same bucket and account, so it may not survive. An independent backup stored under separate credentials is what saves you here.",
          "Scenario three: a bug writes subtly wrong data into thousands of objects over several weeks. Versioning keeps many old versions, but picking the right one per object is hard. A dated backup gives you a single consistent point to compare against and restore from."
        ],
        "bullets": [
          "Single accidental overwrite: versioning is quickest.",
          "Account compromise or bucket deletion: independent backup.",
          "Slow, widespread corruption: dated, consistent backups.",
          "Most teams benefit from both."
        ]
      },
      {
        "heading": "Questions to ask before relying on one approach",
        "body": [
          "Ask who can delete object versions and the bucket itself. If the same credentials used by everyday applications can also remove old versions, versioning offers little protection against a leaked key. Ask how long old versions are kept, since lifecycle rules often expire them to control cost.",
          "Ask whether your backup copy is independent in practice: stored under different credentials, ideally in a different location, and not removable by the same people or keys that manage the source. Ask how you would find the right restore point if a problem were discovered a month late.",
          "Data Safeguard supports Amazon S3 as a backup source, with cron schedules and retention set per project, AES-256-GCM encryption at rest, write-only credentials and email alerts on failures. Whether all object versions are captured is not verified, so contact sales to confirm."
        ],
        "bullets": [
          "Which credentials can delete versions or the bucket?",
          "How long do lifecycle rules keep old versions?",
          "Is the backup truly independent of the source account?",
          "How would we choose a restore point a month later?"
        ]
      },
      {
        "heading": "Common mistakes with versioned buckets",
        "body": [
          "Teams sometimes enable versioning and assume they are protected, without noticing that lifecycle rules expire old versions after a short period. Others find that storage costs grow quietly because noncurrent versions are never cleaned up. Both problems come from not reviewing versioning settings after the initial setup.",
          "Another mistake is never practising recovery from versions. Finding and restoring the right version for many objects at once is harder than for one file. Rehearse it on a test bucket, and compare the effort with restoring from an independent backup."
        ],
        "bullets": [
          "Review lifecycle rules for noncurrent versions.",
          "Watch storage growth from old versions.",
          "Rehearse multi-object version recovery."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should the credentials used for S3 backups be read-only?",
        "a": "Generally yes. A backup process only needs to read the source bucket, so giving it write or delete permissions adds risk without benefit. Follow least-privilege practice and scope the credentials to the buckets being backed up."
      },
      {
        "q": "Does object lock replace backups?",
        "a": "Object lock can stop versions being deleted for a set period, which helps against some attacks and mistakes. It still lives in the same provider and account context, so many teams keep an independent backup as well."
      }
    ]
  },
  "backup-encryption-key-practices": {
    "sections": [
      {
        "heading": "A key management checklist",
        "body": [
          "If you encrypt backups yourself, for example in your own scripts, a short checklist covers most of the risk. Store keys in a dedicated secrets manager or key management service rather than in scripts, environment files or the same bucket as the backups. Restrict access so only the backup process and a small number of named people can use the key.",
          "Document where each key lives, which backups it protects and who can retrieve it in an emergency. Keep a secure, separate recovery copy, such as sealed credentials held by two senior people, so the loss of one account does not lock you out. Log every use of the key where your tooling allows.",
          "Finally, test decryption as part of your restore tests. A key that cannot be found or used during a rehearsal is a key that will fail during a real incident."
        ],
        "bullets": [
          "Keys in a secrets manager, not in scripts or with the data.",
          "Access limited to the process and named people.",
          "Documented mapping of keys to backups.",
          "Separate emergency recovery copy.",
          "Decryption included in restore tests."
        ]
      },
      {
        "heading": "Mistakes that lead to lockouts or leaks",
        "body": [
          "The most damaging key mistakes fall into two groups: losing access and leaking access. Losing access happens when the only person who knew where the key lived leaves, when a key is rotated and old backups are not re-encrypted or the old key is discarded, or when a cloud account holding the key is closed. Each leaves backups perfectly safe and completely useless.",
          "Leaking access happens when keys are committed to a repository, pasted into chat during an incident, or stored next to the encrypted files. After any suspected leak, rotate the key and review which backups were exposed.",
          "On a managed platform, much of this burden shifts to the provider. Data Safeguard encrypts data at rest with AES-256-GCM and treats stored credentials as write-only. Customer-managed keys are not a verified feature, so contact sales to confirm key handling details for your requirements."
        ],
        "bullets": [
          "Do not discard old keys while backups still depend on them.",
          "Avoid single-person knowledge of key locations.",
          "Never paste keys into chat, tickets or repositories.",
          "Rotate and review after any suspected exposure."
        ]
      },
      {
        "heading": "Questions to ask your team about keys",
        "body": [
          "A short review often uncovers key risks. Where exactly are our backup keys stored today? Who can use them, and who could retrieve them if our usual administrator were unavailable? When were they last rotated, and do we still hold the old keys needed for older backups?",
          "Also ask whether any key has ever appeared in a repository, chat or ticket. If the answer is yes or unknown, plan a rotation. Record the answers in your backup policy, and revisit them at each review so the picture stays current."
        ],
        "bullets": [
          "Where are keys stored?",
          "Who can use and recover them?",
          "Are old keys retained for old backups?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "What should happen to keys when a project is shut down?",
        "a": "Keep keys for as long as you keep the backups they protect. Once the retention period ends and backups are deleted, retire the keys and record that you did so, so nobody later wonders whether old backups are still readable."
      },
      {
        "q": "How do write-only credentials relate to key management?",
        "a": "They follow a similar principle: secrets go in but cannot be read back out through the interface. In Data Safeguard, source credentials are write-only, which reduces the chance that someone with platform access can copy them."
      }
    ]
  },
  "sharing-backup-access-with-contractors": {
    "sections": [
      {
        "heading": "Worked example: a two-week database contractor",
        "body": [
          "Suppose you hire a contractor for two weeks to tune slow queries in a PostgreSQL database. They need to see recent backup status and perhaps restore a copy into a test environment to experiment safely. They do not need to change schedules, alter retention, invite members or manage other projects.",
          "A sensible setup gives them an individual account with a role limited to the relevant project and the minimum actions required. Their start and end dates go into the engagement ticket, along with the name of an internal sponsor who reviews their activity. Any restored test environment is isolated, and its teardown is part of the contractor's exit checklist.",
          "At the end of the two weeks, the sponsor removes the account, reviews the audit log for the engagement period, and confirms the test environment and any downloaded files have been deleted."
        ],
        "bullets": [
          "Individual account, never shared logins.",
          "Role limited to one project and the needed actions.",
          "Named internal sponsor and fixed end date.",
          "Isolated test environment with a teardown date.",
          "Audit log review at the end."
        ]
      },
      {
        "heading": "Questions to settle before granting access",
        "body": [
          "Before the contractor starts, agree a few points in writing. What exactly will they do, and which systems does that require? Will they be allowed to download backups, and if so, where may the files be stored and when must they be deleted? Who do they contact if they think they need more access?",
          "Also check plan limits. Data Safeguard counts members toward plan limits, for example 3 on Free, 15 on Pro and 50 on Business, so a group of contractors may affect your plan choice. Member invites make adding people straightforward, and per-role permissions keep their reach narrow.",
          "Finally, make sure your contract covers data handling expectations. Consult your legal or compliance team about the wording, especially if backups contain personal data."
        ],
        "bullets": [
          "Scope of work and systems required.",
          "Rules for downloads and local copies.",
          "Escalation contact for access requests.",
          "Impact on member limits.",
          "Contractual data handling terms."
        ]
      },
      {
        "heading": "Common mistakes with contractor access",
        "body": [
          "The most common mistake is reusing an employee's login or a shared account for a contractor. It removes accountability, because the audit log can no longer tell you who did what, and it makes offboarding unreliable. Another is granting broad administrator access to save time during setup, then never narrowing it.",
          "A third mistake is forgetting the end date. Contractor engagements often finish quietly, and access lingers for months. Put the end date in your calendar, and have the internal sponsor confirm removal in writing.",
          "When the engagement is extended, treat it as a new decision rather than a silent continuation. Confirm the task still needs the same access, update the end date, and note the extension in the ticket so the record matches reality."
        ],
        "bullets": [
          "Never share logins with contractors.",
          "Avoid broad admin roles for convenience.",
          "Diarise and confirm access removal."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should contractors receive failure alerts?",
        "a": "Usually not, unless they are responsible for responding. Alerts should go to the people who own the systems, so contractors' departure does not leave alerts unread. Route alerts to internal owners or shared team addresses."
      },
      {
        "q": "How often should we review contractor access during a long engagement?",
        "a": "Monthly is a reasonable starting point for multi-month work. Check that their role still matches the task, review recent activity in the audit log, and remove any access added temporarily that is no longer needed."
      }
    ]
  },
  "offboarding-members-securely": {
    "sections": [
      {
        "heading": "An offboarding checklist for backup systems",
        "body": [
          "A checklist makes sure nothing is missed when someone leaves. On or before their last day, remove the member from the backup platform and any connected identity provider. Check whether they were the sole owner or administrator of any project, and transfer those responsibilities first so nothing is orphaned.",
          "Then look at what they could reach outside the platform: database credentials they used directly, cloud accounts, API tokens they created, and any local copies of downloaded backups. Rotate shared secrets they knew. Update alert routing so failure emails and the weekly digest go to someone who is still there.",
          "Finally, review their recent activity. Data Safeguard's audit log records who changed backup settings, so you can confirm nothing unusual happened before they left, and then record the offboarding itself."
        ],
        "bullets": [
          "Transfer project ownership before removal.",
          "Remove platform and identity provider access.",
          "Rotate shared secrets and tokens they knew.",
          "Reroute alerts and digests.",
          "Review recent activity and record the offboarding."
        ]
      },
      {
        "heading": "Handling unplanned departures",
        "body": [
          "Not every departure is planned. When someone leaves suddenly, or access must be removed immediately for security reasons, speed matters more than tidiness. Remove access first and reassign ownership second, accepting that a few tasks may need cleaning up afterwards.",
          "Prepare for this by keeping at least two administrators for every important area and by avoiding single-person ownership of critical projects. Per-role permissions in Data Safeguard make it straightforward to give a second person the access needed to take over. If you use Google OAuth SSO, disabling the person's identity account is a quick first step, but still check each system that does not rely on it.",
          "Afterwards, run the normal checklist in full and note any gaps the sudden departure revealed, such as an alert route that only reached the person who left."
        ],
        "bullets": [
          "Remove access first, tidy up second.",
          "Keep two administrators for critical areas.",
          "Disable identity accounts, then check other systems.",
          "Note gaps the departure exposed."
        ]
      },
      {
        "heading": "Common offboarding gaps",
        "body": [
          "Offboarding often misses things outside the main platform. Personal API tokens created by the departing member may keep working. Scheduled reports or alerts may still be addressed to their inbox. Documentation may name them as the owner of sources they no longer look after.",
          "Search your policy, runbooks and alert settings for the person's name as part of the checklist. Updating these references is quick, and it prevents confusion the next time something goes wrong and someone tries to reach the listed owner.",
          "Finally, confirm the checklist was completed by having a second person review it. A brief sign-off, recorded with the date, gives you confidence nothing was skipped and provides useful evidence if anyone later asks how departures are handled."
        ],
        "bullets": [
          "Revoke personal tokens they created.",
          "Update report and alert recipients.",
          "Replace their name in policies and runbooks."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should we delete a former member's activity history?",
        "a": "Usually not. The audit log is most valuable when it is complete, including actions by people who have since left. Keep it according to your retention policy rather than removing entries tied to departed members."
      },
      {
        "q": "What if the departing person held backup downloads on a laptop?",
        "a": "Ask them to delete the files and confirm in writing, and make sure returned devices are wiped according to your normal process. Use the audit log to see which downloads they made so you know what to ask about."
      }
    ]
  },
  "documenting-your-backup-policy": {
    "sections": [
      {
        "heading": "A one-page policy template",
        "body": [
          "A useful backup policy can fit on a single page if it is specific. Start with a purpose line that says what the policy protects and why. Then list each source in a small table: name, owner, schedule, retention, where backups are stored, and the recovery objectives agreed with the business. A reader should be able to find any source in seconds.",
          "Follow the table with short paragraphs on access, testing and alerts. Access covers who can view, download and restore backups and who can change settings. Testing covers how often restores are rehearsed and where results are recorded. Alerts cover who receives failure notifications and how quickly they are expected to respond.",
          "End with the review date, the approver and a change log. A dated change log answers the most common reviewer question, which is whether the policy is current."
        ],
        "bullets": [
          "Purpose: what is protected and why.",
          "Source table: owner, schedule, retention, storage, objectives.",
          "Access, testing and alert paragraphs.",
          "Review date, approver and change log."
        ]
      },
      {
        "heading": "Common mistakes in backup policies",
        "body": [
          "The most common mistake is writing aspirations rather than facts. A policy that says all databases are backed up hourly, when some are nightly, misleads responders and reviewers alike. Write what is actually configured, then list improvements separately as planned work.",
          "Another mistake is vague ownership. A policy that assigns responsibility to the engineering team gives nobody a reason to act. Name a role or person for each source and for the policy itself. A third mistake is letting the document drift. Sources get added, schedules change, and within a year the policy describes a system that no longer exists.",
          "To keep it accurate, compare the policy against your configuration during each review. In Data Safeguard, the Projects, Databases and Repositories areas show what is configured, and the audit log shows what changed since the last review."
        ],
        "bullets": [
          "Describe what is configured, not what is hoped for.",
          "Name owners, not teams.",
          "Compare the document with real settings at each review.",
          "Track planned improvements separately."
        ]
      },
      {
        "heading": "Getting the team to use the policy",
        "body": [
          "A policy that nobody reads does little good. Link it from the places people already look: incident runbooks, onboarding documents and project descriptions. Walk new team members through it during onboarding, and mention it during incident reviews, both when it helped and when it was wrong.",
          "Invite corrections. If someone finds an inaccuracy, make it easy to suggest a fix and quick to approve it. A living document that people trust is far more valuable than a polished one that sits untouched in a folder nobody opens."
        ],
        "bullets": [
          "Link the policy from runbooks and onboarding.",
          "Reference it in incident reviews.",
          "Make corrections easy to propose."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Where should the backup policy be stored?",
        "a": "Somewhere the whole team can find it during an incident, which may not be the same system that could be down. Many teams keep it in a shared wiki or document store and keep a copy with their incident runbooks."
      },
      {
        "q": "How do we handle exceptions to the policy?",
        "a": "Record them explicitly, with the reason, an owner and an expiry date. An exception that is written down and reviewed is manageable. One that exists only in someone's memory becomes an unpleasant surprise during an audit or incident."
      }
    ]
  },
  "preparing-your-backup-policy-for-audits": {
    "sections": [
      {
        "heading": "Building an evidence pack, step by step",
        "body": [
          "An evidence pack is a folder that answers predictable audit questions before they are asked. Step one is to include the current backup policy with its approval and review dates. Step two is to export or screenshot configuration for each in-scope source: schedule, retention and who has access. Step three is to add records of recent successful backups and any failures with how they were resolved.",
          "Step four is restore test records: dates, sources tested, the backup used, outcome and time taken. Step five is access evidence, such as a list of current members and roles and a sample of audit log entries showing configuration changes. Step six is a short note on alerting: who receives failure emails and the weekly digest.",
          "Date every item and note who prepared it. Reviewers are more comfortable with evidence whose origin is clear."
        ],
        "bullets": [
          "Approved policy with review dates.",
          "Configuration per in-scope source.",
          "Backup success and failure records.",
          "Restore test records with timings.",
          "Member, role and audit log samples.",
          "Alert routing summary."
        ]
      },
      {
        "heading": "How Data Safeguard features map to evidence",
        "body": [
          "Several verified Data Safeguard features produce material reviewers commonly ask for. Backup History shows completed backups per source. The audit log records who changed backup settings and when. Members and Access Control show who has access and with which role. Reports and scheduled reports can provide regular summaries, and the weekly digest gives a recurring snapshot.",
          "What these features do not do is make you compliant with any framework. Data Safeguard publishes no compliance certifications, so do not describe it as certified. Instead, present its records as supporting evidence for controls your organisation operates, and consult your compliance team about how they should be framed.",
          "Scheduled reports are especially helpful because they create a dated trail without anyone remembering to collect it, which is exactly what continuous evidence gathering needs."
        ],
        "bullets": [
          "Backup History: proof backups ran.",
          "Audit log: who changed what and when.",
          "Members and Access Control: current access.",
          "Scheduled reports and weekly digest: recurring records.",
          "No certification claims; consult your compliance team."
        ]
      },
      {
        "heading": "Common audit preparation mistakes",
        "body": [
          "Teams often start gathering evidence a week before a review, which leads to gaps and rushed screenshots without dates. Another mistake is overstating controls, such as claiming every source is restore-tested quarterly when only some are. Reviewers tend to find these gaps, and overstatement damages trust more than an honest gap would.",
          "A third mistake is ignoring scope. Collecting evidence for every system wastes time if only some are in scope. Confirm scope with the reviewer first, then focus your effort there."
        ],
        "bullets": [
          "Collect evidence continuously, not at the last minute.",
          "Describe controls exactly as they operate.",
          "Confirm scope before gathering evidence."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What if an audit reveals failed backups we did not notice?",
        "a": "Be candid. Explain what happened, what was affected, and what you changed, such as routing failure alerts to a monitored address. Reviewers generally respond better to a documented fix than to an attempt to minimise the gap."
      },
      {
        "q": "Should restore test evidence include failures?",
        "a": "Yes. A record of a failed test followed by a fix and a successful retest shows the process works. Omitting failures makes the record less credible and hides useful lessons from your own team."
      }
    ]
  },
  "choosing-a-backup-plan-size": {
    "sections": [
      {
        "heading": "Worked example: sizing a growing startup",
        "body": [
          "Picture a startup with a production PostgreSQL database, a MySQL database for an older service, a MongoDB instance for analytics events, and a handful of GitHub repositories. That is three databases, which fits the Free plan's limit of 3 databases. The team has five engineers, though, and Free allows 3 members, so member count is the first constraint.",
          "Next, storage. Suppose their nightly backups measure a few gigabytes each in total, and they want two weeks of daily retention. Multiply the measured backup size by fourteen copies and add headroom for growth. If the result approaches or exceeds 10 GB, Free is out on storage too. Pro offers 15 databases, 250 GB and 15 members at $49 per month, which covers this team comfortably with room for a staging database or two.",
          "The point of the exercise is to find the binding constraint. It is often people or storage, not database count."
        ],
        "bullets": [
          "Count databases and other sources.",
          "Count people who need access.",
          "Estimate storage as backup size times copies kept, plus growth.",
          "Identify which limit binds first."
        ]
      },
      {
        "heading": "Mistakes when choosing a plan",
        "body": [
          "A common mistake is choosing a plan by today's numbers alone. If you expect to add sources or people within a few months, compare where you will be as well as where you are. Another is reducing retention to squeeze into a smaller plan. Saving a modest monthly fee by keeping fewer days of backups can be an expensive trade if an issue is discovered late.",
          "A third mistake is forgetting non-engineers. Someone in operations or leadership may need access to reports or the audit log, and every member counts. Finally, teams sometimes overlook how databases are counted, for example whether staging databases count the same as production. Contact sales to confirm how databases are counted before deciding.",
          "Use Plan & Usage to check real consumption once you are running, and revisit the decision when storage-quota warnings start to arrive."
        ],
        "bullets": [
          "Plan for the next few months as well as today.",
          "Do not shrink retention to fit a cheaper tier.",
          "Count non-engineering members.",
          "Confirm how databases are counted.",
          "Review when quota warnings appear."
        ]
      },
      {
        "heading": "Questions to ask before you commit",
        "body": [
          "Before settling on a plan, ask a few practical questions. How many new sources are we likely to add this year? Will we hire or bring in contractors who need access? Do we expect to lengthen retention as customers or reviewers ask for longer history?",
          "Also ask who will watch usage. Assign someone to review Plan & Usage regularly and respond to storage-quota warnings. A plan chosen well can still become tight if nobody notices growth until the limit is reached."
        ],
        "bullets": [
          "Expected new sources this year.",
          "Expected new members or contractors.",
          "Likely retention changes."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Which plan suits a team that needs SAML single sign-on?",
        "a": "SSO/SAML is listed on the Enterprise plan, which is custom-priced. Google OAuth SSO is available in the app. Contact sales to confirm identity options for your setup."
      },
      {
        "q": "Is it better to start large and scale down?",
        "a": "Usually it is easier to start with a tier that fits your measured needs plus headroom and move up as you grow. Check with sales how moving between plans works before you commit."
      }
    ]
  },
  "estimating-backup-storage": {
    "sections": [
      {
        "heading": "A worked storage estimate",
        "body": [
          "Suppose you back up three sources. A PostgreSQL database produces a measured backup of 4 GB, a MongoDB database 2 GB, and a set of GitHub repositories 1 GB. You run one backup a day for each and keep 14 days. Total today is 4 plus 2 plus 1, which is 7 GB per day, times 14 copies, giving 98 GB.",
          "Now factor in growth. If your largest database grows noticeably each month, estimate what each backup will measure in six or twelve months and redo the calculation with that size. Then add headroom for occasional extra backups, such as before a migration, and for spikes when data is imported in bulk.",
          "In this example, a team expecting moderate growth might plan for well over 150 GB within a year. That points clearly to a plan with more than 10 GB of storage, and suggests checking whether 250 GB will last."
        ],
        "bullets": [
          "Measure each source's backup size.",
          "Multiply by copies kept under your retention.",
          "Project growth over six to twelve months.",
          "Add headroom for extra backups and spikes."
        ]
      },
      {
        "heading": "Keeping estimates honest over time",
        "body": [
          "An estimate is a starting point, not a fact. Compare it with actual consumption a few weeks after setup, then on a regular cadence, such as monthly. If the numbers diverge, find out why. Common reasons include a source growing faster than expected, more frequent schedules than planned, or retention set longer than intended on one project.",
          "In Data Safeguard, Plan & Usage shows storage use against your plan, storage-quota warnings arrive by email as you approach the limit, and the weekly digest gives a recurring overview. Use those signals to update your forecast rather than waiting for a hard limit.",
          "Keep the estimate in a simple spreadsheet next to your backup policy. When someone proposes a new schedule or longer retention, they can see the storage impact immediately."
        ],
        "bullets": [
          "Compare estimate with actual use after setup.",
          "Review monthly and investigate divergence.",
          "Use quota warnings and the weekly digest as signals.",
          "Show the storage impact of proposed changes."
        ]
      },
      {
        "heading": "Common estimation mistakes",
        "body": [
          "A frequent mistake is estimating from the size the database reports on disk rather than the size of an actual backup, which can differ considerably in either direction. Another is forgetting extra copies taken before migrations or upgrades, which add up over a year.",
          "A third is assuming savings from techniques that are not confirmed, such as compression or deduplication. Plan from measured backup sizes, and treat any reduction as a bonus to confirm later rather than a basis for the plan."
        ],
        "bullets": [
          "Measure backups, not database disk usage.",
          "Include occasional extra backups.",
          "Do not assume unconfirmed size reductions."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should staging and development databases be included in the estimate?",
        "a": "Only if you back them up. Many teams back up production and critical shared environments only, and rebuild development databases from fixtures. If you do back them up, include them, since they count toward storage like any other source."
      },
      {
        "q": "What if a single source dominates storage?",
        "a": "Look at its schedule and retention first. A very frequent schedule with long retention multiplies quickly. Consider a tiered approach with frequent short-lived copies and fewer long-lived ones, and check the recovery needs behind each setting."
      }
    ]
  },
  "free-vs-paid-backup-tiers": {
    "sections": [
      {
        "heading": "A simple decision checklist",
        "body": [
          "Moving from a free tier to a paid one is easier with a short checklist. Are you within the Free plan's limits of 3 databases, 10 GB of storage and 3 members, with room to spare? Is the data you are protecting important to customers or revenue? Would losing a few days of it cause real harm? Do more than three people need access, or would you like separate roles for different people?",
          "If you are near any limit, or the data matters to paying customers, a paid tier is usually justified. The cost of Pro at $49 per month is modest compared with the effort of recovering lost data, and the extra headroom lets you keep sensible retention without trimming.",
          "If you are well within limits and the data is low-stakes, such as a side project, Free may be entirely appropriate. The point is to decide deliberately rather than by default."
        ],
        "bullets": [
          "Near any Free limit? Consider upgrading.",
          "Data used by paying customers? Favour paid.",
          "More than three people need access? Paid.",
          "Low-stakes, small project? Free may be fine."
        ]
      },
      {
        "heading": "Making the most of a free tier",
        "body": [
          "If you stay on Free, a few habits keep protection strong. Prioritise your most important sources within the three-database limit rather than spreading thinly. Set retention to cover how long it would realistically take you to notice a problem. Make sure failure alerts reach an address you actually read, because on a small team nobody else will notice.",
          "Run at least an occasional test restore, even for a hobby project, so you know the process works. Keep an eye on Plan & Usage and the weekly digest, and treat storage-quota warnings as a prompt to decide, not a nuisance to dismiss.",
          "When you do outgrow Free, upgrade before you hit a limit rather than after. Running out of storage or seats at a busy moment forces rushed choices about what to stop protecting."
        ],
        "bullets": [
          "Protect the most important sources first.",
          "Set retention to match realistic detection time.",
          "Route alerts to an inbox you read.",
          "Upgrade before limits force hard choices."
        ]
      },
      {
        "heading": "Common mistakes when staying on free",
        "body": [
          "Teams sometimes stay on a free tier long after their needs have grown. Common signs include sharing one login among several people to stay within member limits, shortening retention to stay under storage, or leaving important sources unprotected because the database limit has been reached.",
          "Each of these trades real protection or accountability for a small saving. Shared logins in particular undermine the audit log, since you can no longer tell who made a change. If you notice any of these signs, it is usually time to move up a tier rather than keep working around the limits."
        ],
        "bullets": [
          "Shared logins to fit member limits.",
          "Shortened retention to fit storage.",
          "Important sources left out."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do paid tiers include more security features than Free?",
        "a": "Published differences are mainly in databases, storage and members. Encryption at rest, write-only credentials, roles and the audit log are described as platform features. Contact sales to confirm exactly what is included in each tier."
      },
      {
        "q": "What happens to my backups if I downgrade?",
        "a": "That is not documented in the verified material. Contact sales to confirm how existing backups and storage are handled before moving to a smaller plan."
      }
    ]
  },
  "when-to-move-to-an-enterprise-plan": {
    "sections": [
      {
        "heading": "A readiness checklist for an enterprise conversation",
        "body": [
          "Before talking to sales about Enterprise, gather the facts that shape a custom plan. Count your sources today and in a year, including databases, repositories and object storage. Measure current backup storage and project growth. List how many people need access, grouped by role, and whether contractors or other organisations are involved.",
          "Next, write down your identity requirements. If your organisation requires SAML single sign-on through a central identity provider, note it, since SSO/SAML is listed on Enterprise. Note any contractual needs, such as an SLA, onboarding help or specific review processes, and who internally must approve them.",
          "Finally, list your open questions. Things not covered by published material, such as data location or key handling, should be raised directly. Asking early avoids surprises late in procurement."
        ],
        "bullets": [
          "Sources now and in a year.",
          "Measured storage and growth forecast.",
          "People and roles needing access.",
          "Identity and SAML requirements.",
          "SLA, onboarding and approval needs.",
          "Open questions for sales."
        ]
      },
      {
        "heading": "Signals you are not yet ready",
        "body": [
          "Enterprise is not automatically better for every growing team. If you fit comfortably within Business limits of 30 databases, 500 GB and 50 members, have no requirement for SAML, and do not need contractual commitments, a published tier may serve you well with less procurement effort.",
          "Another signal is an immature internal process. If nobody owns the backup policy, restore tests are not happening and alerts go unread, a larger plan will not fix those gaps. It is often better to improve the basics on your current plan first, then move up when scale or identity requirements genuinely demand it.",
          "When you do move, use the onboarding support listed on Enterprise to set up projects, roles and schedules carefully rather than copying old habits across unchanged."
        ],
        "bullets": [
          "Comfortably within Business limits.",
          "No SAML or contractual requirements.",
          "Internal backup process still immature.",
          "Plan to use onboarding to reset good habits."
        ]
      },
      {
        "heading": "Building the internal case",
        "body": [
          "Moving to a custom plan usually needs internal approval, so prepare a short case. Describe the current setup and its limits, the requirement that published tiers do not meet, such as SAML single sign-on or an SLA, and the risk of not meeting it. Include the measured scale of sources, storage and people.",
          "Keep the case factual. Decision makers respond better to a clear requirement and a measured gap than to general claims about growth. Attach the questions you plan to put to sales so approvers can see what remains to be confirmed before signing anything.",
          "Set a review date after the move as well. Check a few months later whether the requirements that justified the change are actually being met, such as SAML sign-in working for everyone and onboarding having produced a clean project structure. If something is missing, raise it while the relationship is new."
        ],
        "bullets": [
          "Current setup and where it falls short.",
          "Specific unmet requirements.",
          "Measured scale and open questions."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can we trial Enterprise features before committing?",
        "a": "Trial arrangements are not described in the verified material. Contact sales to confirm what is possible, and in the meantime you can evaluate core features on a published plan."
      },
      {
        "q": "Who should join the enterprise sales conversation from our side?",
        "a": "Typically the engineering owner of backups, someone from security or identity, and whoever handles procurement and contracts. Bringing them early avoids repeated rounds of questions later."
      }
    ]
  },
  "sla-questions-to-ask-a-backup-vendor": {
    "sections": [
      {
        "heading": "Turning SLA terms into your own recovery plan",
        "body": [
          "An SLA describes what a vendor commits to, but your recovery plan has to work regardless. Start by mapping each commitment to a risk in your plan. If the SLA covers availability of the service, ask yourself what you would do during an outage that falls within the allowed downtime. If it covers support response times, check whether those times fit your own recovery time objective.",
          "Then identify gaps. Most SLAs do not guarantee that every backup succeeds, because many failures come from customer-side issues like changed credentials or network rules. That means your own monitoring and alert response remain essential. Email alerts on failures and a weekly digest are what tell you a job needs attention.",
          "Write the result into your plan as a short table: commitment, what it protects, what it does not, and your own mitigation."
        ],
        "bullets": [
          "Map each SLA commitment to a risk in your plan.",
          "Compare support times with your recovery objective.",
          "Note what the SLA leaves to you.",
          "Record mitigations for each gap."
        ]
      },
      {
        "heading": "Red flags in SLA discussions",
        "body": [
          "Some answers deserve a closer look. Vague definitions, such as availability without saying of what or measured how, make an SLA hard to rely on. Remedies limited to small service credits may not reflect the real cost of a failed recovery, so treat credits as a signal of commitment rather than compensation.",
          "Be cautious if a vendor cannot explain how you would get your data out at the end of a contract, or how long data is retained after cancellation. Also watch for terms that change without notice, or support channels that only work during hours that do not match yours.",
          "For Data Safeguard, SLA is listed on the Enterprise plan with custom terms. Contact sales for specifics, and bring your list of questions so the conversation covers measurement, exclusions, support, remedies and exit."
        ],
        "bullets": [
          "Undefined or vague measurements.",
          "Remedies limited to small credits.",
          "Unclear data export and post-cancellation retention.",
          "Terms that can change without notice.",
          "Support hours that do not match yours."
        ]
      },
      {
        "heading": "Questions about incident communication",
        "body": [
          "Beyond numbers, ask how the vendor communicates when something goes wrong on their side. Is there a status page or notification channel? How quickly are customers told about an incident affecting backups, and do they receive a written summary afterwards?",
          "Also ask how you report a problem and what information the vendor needs from you. Knowing this in advance saves time during your own incident, when the vendor may be one of several parties you need to reach at once.",
          "Write the answers into your own incident runbook, so whoever is on call knows exactly where to look and whom to contact without searching for the contract."
        ],
        "bullets": [
          "How are vendor incidents announced?",
          "Is a written summary provided afterwards?",
          "How do we report problems quickly?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should restore assistance be part of an SLA?",
        "a": "It is worth asking. Many SLAs cover availability but not help during a restore. If your team would need vendor support during recovery, ask how quickly it is available and whether it is covered by the agreement."
      },
      {
        "q": "How often should we review a vendor's SLA?",
        "a": "At least at each renewal, and whenever your own recovery objectives change. An SLA that fitted a small team may not fit once the data supports many more customers."
      }
    ]
  },
  "checklist-for-evaluating-backup-tools": {
    "sections": [
      {
        "heading": "Running a structured trial",
        "body": [
          "A checklist is only useful if you test against it. A structured trial gives each candidate tool the same tasks. Connect the same representative sources, set the same schedule and retention, and let jobs run for at least a couple of weeks so you see real behaviour, including at least one failure if possible. Deliberately break a credential to see how quickly and clearly the tool alerts you.",
          "Then perform a full restore from each tool into a test environment and time every step, from deciding which backup to use to having a working copy. Invite a team member who was not involved in setup to follow the restore instructions, which reveals how clear they really are.",
          "Finally, review the access model and audit trail. Add a test member with a limited role and check what they can and cannot do, then confirm the change appears in the activity log."
        ],
        "bullets": [
          "Same sources, schedules and retention for every tool.",
          "Run for at least two weeks.",
          "Break a credential to test alerts.",
          "Time a full restore with a fresh pair of hands.",
          "Test roles and the audit trail."
        ]
      },
      {
        "heading": "A simple weighted scoring sheet",
        "body": [
          "After the trial, score each tool on the categories that matter, using weights that reflect your priorities. Restore experience and coverage of your actual sources usually deserve the highest weights, because a tool that cannot back up your systems or restore them clearly fails regardless of other strengths.",
          "Security and access control come next, followed by day-to-day operations such as alerting and reporting. Cost matters, but compare it against the time your team would spend maintaining an alternative. Score from evidence gathered during the trial, not from marketing pages, and note any score that relies on a vendor's unverified statement.",
          "When considering Data Safeguard, score against its verified features: supported sources, per-project schedules and retention, AES-256-GCM encryption at rest, write-only credentials, RBAC, audit log, alerts and reports, and the published plan limits. Contact sales for anything outside that list."
        ],
        "bullets": [
          "Restore experience: highest weight.",
          "Source coverage: highest weight.",
          "Security and access: high weight.",
          "Operations and reporting: medium weight.",
          "Cost against maintenance effort: medium weight."
        ]
      },
      {
        "heading": "Common evaluation mistakes",
        "body": [
          "Evaluations often over-weight setup and under-weight restore. A tool that connects a source in minutes may still make recovery slow or confusing. Another mistake is testing with tiny sample databases, which hides how a tool behaves with realistic data sizes and schedules.",
          "Teams also forget to include the people who will live with the tool. Ask whoever handles alerts and restores day to day to try it, as well as the person running the evaluation, and record their observations on the scoring sheet."
        ],
        "bullets": [
          "Weight restore at least as heavily as setup.",
          "Test with realistic data sizes.",
          "Include day-to-day operators in the trial."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How many tools should we trial at once?",
        "a": "Two or three is usually manageable. More than that spreads attention thin and makes it hard to run a fair restore test on each one."
      },
      {
        "q": "Who should sign off on the final choice?",
        "a": "The engineering owner of backups, with input from security and whoever manages budget. Share the scoring sheet and trial evidence so the decision is transparent and easy to revisit later."
      }
    ]
  },
  "self-hosted-scripts-vs-managed-backups": {
    "sections": [
      {
        "heading": "Decision criteria by team situation",
        "body": [
          "The right choice depends more on your team than on technology. A single developer with one database, strong shell skills and low-stakes data may be well served by a carefully written script with monitoring. The script is cheap, transparent and fully under their control.",
          "A team with several sources, multiple people needing access, and customers who depend on the data usually needs more than a script provides out of the box: role-based access, an audit trail, consistent alerting, retention handled the same way everywhere, and a place where anyone can see backup history. Building all of that yourself is possible but becomes a product in its own right.",
          "Agencies and service providers managing many client environments face the strongest case for a managed platform, because isolation between clients and clear records of who did what become essential."
        ],
        "bullets": [
          "Solo, one source, low stakes: a script can work.",
          "Several sources and people: managed features start to matter.",
          "Many clients or teams: isolation and audit trails are key.",
          "Customer-facing data: favour consistent, monitored tooling."
        ]
      },
      {
        "heading": "Hidden costs of scripts",
        "body": [
          "Scripts look free, but they carry costs that rarely appear in a budget. Someone must update them when database versions change, rotate credentials stored in them, fix them when an upstream API changes, and remember how they work years later. When that person leaves, the knowledge often leaves too.",
          "Monitoring is another hidden cost. A cron script that fails silently gives no protection, so you need to build alerting, and then alerting for the alerting. Retention and pruning logic must be written carefully, because a bug there can delete good backups.",
          "A managed platform shifts much of this work. Data Safeguard provides scheduled backups with cron and per-project retention, jobs that run and verify automatically, email alerts on failures, write-only credentials, roles and an audit log. Compare those against the hours your team spends maintaining scripts today."
        ],
        "bullets": [
          "Maintenance after version and API changes.",
          "Credential storage and rotation.",
          "Building reliable failure alerts.",
          "Correct retention and pruning logic.",
          "Knowledge held by one person."
        ]
      },
      {
        "heading": "Questions that settle the decision",
        "body": [
          "A few direct questions usually settle the choice. If the person who wrote our scripts left tomorrow, could someone else maintain them? Would we know within a day if a backup stopped working? Can we show who changed backup settings last month, and why?",
          "If the honest answers are no, the scripts are carrying hidden risk. That does not automatically mean switching, but it does mean the comparison should include the cost of closing those gaps yourself as well as the cost of a subscription."
        ],
        "bullets": [
          "Could someone else maintain the scripts?",
          "Would a silent failure be noticed within a day?",
          "Can we show who changed settings?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can we keep our scripts and add a managed platform?",
        "a": "Yes, some teams run both during a transition or keep scripts for niche systems the platform does not cover. Make sure each source has a clear primary owner so nobody assumes the other system is handling it."
      },
      {
        "q": "How do we estimate the time spent maintaining scripts?",
        "a": "Look back over the past year at tickets, incidents and commits related to backup scripts, and ask the people involved. Even a rough figure is useful when comparing with a subscription cost."
      }
    ]
  },
  "migrating-from-cron-backup-scripts": {
    "sections": [
      {
        "heading": "Worked example: moving three scripts",
        "body": [
          "Suppose a server runs three cron jobs: a nightly MySQL dump kept for seven days, an hourly PostgreSQL dump kept for two days, and a weekly GitHub mirror kept for a month. The team reads each script and writes down the schedule expression, the source, where output goes, how long files are kept and how failures are reported, which in one case turns out to be not at all.",
          "In Data Safeguard, they create projects that mirror these needs, recreating each cron schedule and retention policy and connecting each source with credentials stored write-only. They route failure alerts to a shared team address. For two weeks both systems run, with schedules offset so the jobs do not hit the databases at the same moment.",
          "At the end of the parallel run they perform a restore test from the new backups for each source, confirm alerts fire when a credential is temporarily broken, and then disable the old scripts one at a time."
        ],
        "bullets": [
          "Record schedule, source, destination, retention and alerting per script.",
          "Recreate each in the new platform.",
          "Offset schedules during the parallel run.",
          "Restore-test every source before switching off.",
          "Disable old scripts one at a time."
        ]
      },
      {
        "heading": "Migration mistakes to avoid",
        "body": [
          "One mistake is migrating the schedule but not the intent. A script might run at 02:00 because a batch job finishes at 01:30. Moving it to a different time without knowing that could capture half-finished data. Ask why each schedule was chosen before copying it.",
          "Another mistake is deleting old backup files on the day you switch. Keep the script-produced backups until the new system has built up equivalent history under its own retention policy, otherwise you briefly have less history than before. A third mistake is leaving old credentials active. Once scripts are disabled, revoke or rotate the database users and tokens they used.",
          "Finally, update the documentation and runbooks. Responders who follow an outdated runbook pointing at old script output will waste time during an incident."
        ],
        "bullets": [
          "Understand why each schedule exists.",
          "Keep old backups until new history catches up.",
          "Revoke credentials used by retired scripts.",
          "Update runbooks and the backup policy."
        ]
      },
      {
        "heading": "Communicating the change to the team",
        "body": [
          "A migration changes where people look for backups and alerts, so tell them. Announce the parallel run, explain where new backups and history can be found, and say when the old scripts will stop. Update on-call notes so responders know which system to check first.",
          "After the switch, confirm that the right people have been invited as members with appropriate roles, and that they can reach Backup History and the Restore Guide. Ask one or two people to walk through finding a recent backup to make sure the new path is clear."
        ],
        "bullets": [
          "Announce the parallel run and cut-over date.",
          "Update on-call and runbook notes.",
          "Confirm members can find backup history."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What if a script does something the platform does not support?",
        "a": "Decide whether that behaviour is still needed. If it is, keep a small script for that part, document it clearly, and give it its own monitoring. Contact sales to confirm whether a capability is supported before assuming it is not."
      },
      {
        "q": "How do we know the migration is complete?",
        "a": "Every source has an owner, a working schedule in the new system, a successful restore test, and alerts going to a monitored address. Old scripts are disabled, their credentials revoked, and documentation points to the new setup."
      }
    ]
  },
  "backups-for-mongodb-replica-sets": {
    "sections": [
      {
        "heading": "Worked example: protecting a three-member replica set",
        "body": [
          "Consider a typical replica set with one primary and two secondaries serving a production application. The team wants a nightly backup without adding load to the primary during the day. A common general approach is to take logical backups from a secondary, since reading the full dataset from the primary can compete with application traffic.",
          "The team checks replication lag before each backup window, because a secondary that has fallen far behind will produce a backup that is older than its timestamp suggests. They also confirm their connection details still point to a suitable member after any failover, since an election can change which node is primary.",
          "Finally, they test restores by loading the backup into a standalone instance and checking document counts in key collections against production. This confirms the backup is usable without touching the replica set at all."
        ],
        "bullets": [
          "Prefer reading from a secondary for large backups.",
          "Check replication lag before the window.",
          "Revisit connection settings after failovers.",
          "Restore-test into a standalone instance."
        ]
      },
      {
        "heading": "Mistakes specific to replica sets",
        "body": [
          "A frequent mistake is treating replication as the backup. If someone drops a collection, the drop replicates to every member within moments. Only an independent copy taken before the drop can bring it back. Another is backing up from a hidden or delayed member without understanding its lag, which can make backups older than expected.",
          "Teams also forget about sharded clusters. When a deployment is sharded, consistent backups across shards need extra care, and simple per-node dumps may not line up in time. Read your database documentation closely for that case.",
          "Data Safeguard supports MongoDB as a backup source, with cron schedules and retention per project, AES-256-GCM encryption at rest and failure alerts by email. Oplog capture and point-in-time recovery are not verified features, so contact sales to confirm details for replica sets and sharded clusters."
        ],
        "bullets": [
          "Replication copies mistakes as well as data.",
          "Understand lag on hidden or delayed members.",
          "Treat sharded clusters as a special case.",
          "Confirm replica set handling with sales."
        ]
      },
      {
        "heading": "Questions to ask your team",
        "body": [
          "A few questions reveal whether replica set backups are in good shape. Which member do our backups read from, and what happens to that choice after a failover? How much replication lag do we see at backup time? When did we last restore a backup into a separate instance and check it?",
          "Also ask who owns the backup configuration and who receives failure alerts. Replica sets often outlive the people who set them up, so make sure ownership and alert routing have kept pace with team changes."
        ],
        "bullets": [
          "Which member do backups read from?",
          "What lag exists at backup time?",
          "When was the last restore test?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should the backup user have write access in MongoDB?",
        "a": "No. A backup process needs to read data, so a role limited to reading the relevant databases follows least-privilege practice. Store those credentials somewhere they cannot be read back; in Data Safeguard, credentials are write-only."
      },
      {
        "q": "How do we know a MongoDB backup is complete?",
        "a": "Restore it into a separate instance and compare collection counts and a sample of recent documents with production at around the backup time. A successful job status alone does not prove every collection was included."
      }
    ]
  },
  "postgresql-wal-and-backups": {
    "sections": [
      {
        "heading": "Decision criteria: dumps alone or dumps plus WAL archiving",
        "body": [
          "Choosing a PostgreSQL protection strategy comes down to how much recent data you can afford to lose and how much operational complexity your team can carry. If losing up to a few hours of changes is acceptable, regular logical dumps on a schedule are simple, portable across versions and easy to restore into a test environment.",
          "If even an hour of lost transactions would be serious, general practice is to add physical base backups with continuous WAL archiving, which allows replay to a chosen moment. That approach needs careful setup, monitoring of the archive, and storage for a steady stream of WAL files. Many managed PostgreSQL services provide it built in.",
          "Plenty of teams combine both: the provider's point-in-time features for short-term recovery, and independent scheduled dumps for portability and separation from the provider."
        ],
        "bullets": [
          "Hours of loss acceptable: scheduled dumps may suffice.",
          "Minutes matter: consider WAL-based recovery.",
          "Check what your managed service already provides.",
          "Independent dumps add separation from the provider."
        ]
      },
      {
        "heading": "Common WAL-related mistakes",
        "body": [
          "A classic mistake is enabling WAL archiving and never checking that it works. If the archive command fails, WAL files can pile up on the server and eventually fill the disk, causing an outage rather than preventing one. Monitor archive success as closely as backup success.",
          "Another is keeping WAL files without a matching base backup, or pruning base backups while their WAL is still needed. Replay requires an unbroken chain from a base backup forward. A third mistake is never rehearsing a replay, so the first attempt happens under pressure.",
          "Data Safeguard supports PostgreSQL with scheduled backups, per-project retention and failure alerts. WAL capture and point-in-time recovery are not verified features. Contact sales to confirm, and use your database or managed service for WAL-based recovery if you need it."
        ],
        "bullets": [
          "Monitor archive success as well as backups.",
          "Keep base backups and WAL chains aligned.",
          "Rehearse replay before you need it.",
          "Do not assume WAL capture without confirmation."
        ]
      },
      {
        "heading": "Questions to ask your team",
        "body": [
          "To clarify your position, ask: what recovery point have we agreed with the business? Does our managed service or server configuration already provide WAL-based recovery, and how far back does it reach? Has anyone on the team actually practised it?",
          "Then ask how independent copies are handled. If all recovery depends on one provider's features, consider whether scheduled dumps kept separately would reduce that dependence. Document the answers so the next person does not have to rediscover them.",
          "Finally, ask how you would recover if the primary server and its local WAL were lost together. The answer shows whether your archive and backups truly live somewhere separate, or whether a single failure could take out both the database and the means to rebuild it."
        ],
        "bullets": [
          "What recovery point have we agreed?",
          "Is WAL-based recovery already available?",
          "Do we keep independent dumps?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do dumps and WAL archiving conflict?",
        "a": "No. They work independently. A logical dump reads the database like a client, while WAL archiving copies the change log. Many teams run both, with schedules arranged so dumps do not add load at busy times."
      },
      {
        "q": "What is a sensible first step for a small team?",
        "a": "Start with reliable scheduled dumps, alerts on failure and regular restore tests. Once those work well, review whether your recovery point needs justify the extra complexity of WAL-based recovery."
      }
    ]
  },
  "mysql-binary-logs-and-backups": {
    "sections": [
      {
        "heading": "Worked example: recovering to just before a bad statement",
        "body": [
          "In general MySQL practice, binary logs make it possible to recover close to the moment before a mistake. Imagine a full backup taken at 01:00 and an accidental mass DELETE at 15:42. A DBA would restore the 01:00 backup into a separate server, then replay binary log events from 01:00 up to just before the DELETE, skipping the harmful statement.",
          "The work requires identifying the exact position or time of the bad statement in the logs, which takes care, and making sure the binary logs covering the whole period are still available. If log retention was set to a few hours, the chain would be broken and the replay impossible.",
          "Without binary logs, recovery stops at the 01:00 backup, and the changes made between then and 15:42 must be rebuilt from other records, if they can be rebuilt at all."
        ],
        "bullets": [
          "Restore the last full backup elsewhere.",
          "Locate the harmful event in the binary log.",
          "Replay events up to just before it.",
          "Ensure log retention covers the whole gap."
        ]
      },
      {
        "heading": "Team checklist for binlog-based recovery",
        "body": [
          "If your team relies on binary logs, a few questions should have clear answers. Is binary logging enabled on the server you would recover from, and in which format? How long are logs kept, and is that longer than the interval between full backups? Are logs copied somewhere independent of the database server, so they survive if the server is lost?",
          "Who on the team knows how to replay logs, and when did they last practise? Is the procedure written down with the specific commands for your version? Without practice, binlog replay is slow and error-prone during an incident.",
          "Data Safeguard supports MySQL with scheduled backups, retention per project and email alerts on failure. Binlog capture is not a verified feature, so manage binary logs through your own server or provider configuration and contact sales to confirm current capabilities."
        ],
        "bullets": [
          "Binary logging enabled and format known.",
          "Log retention longer than the full backup interval.",
          "Logs copied off the database server.",
          "Replay procedure documented and practised."
        ]
      },
      {
        "heading": "Common binary log mistakes",
        "body": [
          "One common mistake is letting binary logs fill the server's disk because no expiry is set, which can halt the database entirely. The opposite mistake is expiring logs so quickly that they no longer cover the gap since the last full backup, which breaks the chain you were relying on.",
          "Another is assuming logs on a replica serve as a recovery source without checking their settings. Review log retention whenever you change the full backup schedule, so the two stay aligned."
        ],
        "bullets": [
          "Set an expiry so logs do not fill the disk.",
          "Keep logs long enough to bridge full backups.",
          "Re-check retention when schedules change."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Does replaying binary logs take long?",
        "a": "It depends on how much activity occurred since the full backup. A busy server can generate large volumes of events, so replay may take significant time. Measure it during a rehearsal so your recovery time estimate is realistic."
      },
      {
        "q": "Should binary logs be encrypted?",
        "a": "They contain the changes made to your data, so they can be just as sensitive as the data itself. Protect them with the same care as backups, including access restrictions and encryption where your setup supports it."
      }
    ]
  },
  "digitalocean-backup-options-overview": {
    "sections": [
      {
        "heading": "Choosing a combination for your setup",
        "body": [
          "Most DigitalOcean users end up combining options rather than picking one. A Droplet running an application server may be fine with provider snapshots, since the server itself can be rebuilt from configuration and code. A database holding customer records deserves more: provider backups for quick recovery, plus an independent copy stored separately.",
          "When deciding, ask what you are protecting against. Provider backups help with server failure and quick rollbacks. An independent backup helps if the account is compromised, a resource is deleted along with its backups, or you need to restore somewhere else entirely.",
          "Also consider portability. A logical database backup can be restored into a different provider or a local machine, while a Droplet snapshot is mainly useful within DigitalOcean."
        ],
        "bullets": [
          "Stateless servers: snapshots or rebuild from code.",
          "Databases: provider backups plus an independent copy.",
          "Account risk: keep a copy outside the same account.",
          "Portability: favour logical backups for data."
        ]
      },
      {
        "heading": "Common gaps in DigitalOcean setups",
        "body": [
          "A frequent gap is assuming a Droplet snapshot captures a consistent database. Snapshotting a running server mid-write can produce a database that needs recovery when started. For databases on Droplets, general practice is to take a logical backup or quiesce writes before snapshotting.",
          "Another gap is relying on a single team account. If one compromised login can delete Droplets, databases and their provider backups, all protection sits behind one door. Separate credentials and an independent backup location reduce that exposure. A third gap is forgetting Spaces or volumes attached to Droplets, which may not be included in a Droplet backup.",
          "Data Safeguard supports DigitalOcean as a source and appears as a storage target in the app, alongside cron schedules, per-project retention, encryption at rest and failure alerts. Contact sales to confirm exactly which DigitalOcean resources are covered."
        ],
        "bullets": [
          "Snapshots of running databases may not be consistent.",
          "One account login should not control everything.",
          "Check volumes and Spaces are covered.",
          "Confirm resource coverage with sales."
        ]
      },
      {
        "heading": "Questions to ask your team",
        "body": [
          "A quick review of a DigitalOcean setup starts with a few questions. Which resources hold data that cannot be rebuilt from code? Are those resources covered by provider backups, an independent backup, or both? Who can delete them, and would that also delete their provider backups?",
          "Finally, ask when anyone last restored one of these resources. Provider backups are convenient, but they still need testing like any other copy, and the restore process may differ from what the team expects.",
          "Record the answers next to your backup policy and revisit them whenever you add a new Droplet, database or Space, so new resources do not slip through without protection."
        ],
        "bullets": [
          "Which resources hold irreplaceable data?",
          "Who can delete them and their backups?",
          "When was the last restore test?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "How often should Droplet snapshots be taken?",
        "a": "That depends on how often the server changes. For servers rebuilt from code, snapshots before major changes may be enough. For servers holding data, rely on a separate, regular data backup rather than snapshot frequency alone."
      },
      {
        "q": "Should DigitalOcean API tokens used for backups be scoped?",
        "a": "Yes. Give tokens only the access they need and rotate them on a schedule or when people leave. Store them where they cannot be read back; Data Safeguard treats stored credentials as write-only."
      }
    ]
  },
  "google-drive-as-a-backup-target": {
    "sections": [
      {
        "heading": "A setup checklist for Drive as a target",
        "body": [
          "If you decide to send backups to Google Drive, a short checklist avoids common traps. Use an account or shared drive owned by the organisation, not an individual employee, so backups survive staff changes. Restrict sharing on the destination folder to the smallest group possible, and turn off link sharing.",
          "Check the storage quota of the account and how much space your retention policy will consume. Decide who receives notifications if uploads fail or space runs low. Document where the folder lives, who owns it and how to retrieve files in an emergency.",
          "Finally, test retrieval. Download a recent backup from Drive, check it, and run a restore. A backup that sits in Drive but cannot be found or opened quickly by the people who need it is not much use during an incident."
        ],
        "bullets": [
          "Organisation-owned account or shared drive.",
          "Tight folder sharing, no public links.",
          "Quota checked against retention.",
          "Failure and low-space notifications routed.",
          "Retrieval tested end to end."
        ]
      },
      {
        "heading": "When another target may suit better",
        "body": [
          "Google Drive is convenient, particularly for small teams already using Google Workspace, but it is not ideal for every case. Very large backups, high-frequency schedules and long retention can strain quotas and make browsing the folder unwieldy. Object storage designed for programmatic access may be a better fit at scale.",
          "Consider also how independent the target is. If your organisation's identity, email and backups all sit in the same Google account, one account problem affects all of them. Some teams use Drive as a secondary copy rather than the primary one for that reason.",
          "Google Drive appears as a storage target in the Data Safeguard app, and Google OAuth SSO is available for signing in. Contact sales to confirm how Drive targets are configured and what limits apply."
        ],
        "bullets": [
          "Large or frequent backups may strain quotas.",
          "Consider dependence on a single account.",
          "Drive can work well as a secondary copy.",
          "Confirm configuration details with sales."
        ]
      },
      {
        "heading": "Common mistakes with Drive targets",
        "body": [
          "A frequent mistake is placing the backup folder inside a broadly shared team drive, giving many people edit access to backups. Another is ignoring quota warnings until uploads fail. A third is relying on the Drive trash as a safety net without knowing how long deleted items actually stay there.",
          "Review folder membership, quota usage and alert routing on a schedule, just as you would for any other backup location. Note the review date in your backup policy so it is easy to see when the next one is due.",
          "It also helps to name a backup owner for the Drive folder specifically, distinct from the general Workspace administrator, so someone is clearly responsible for the health of the backups rather than the account as a whole."
        ],
        "bullets": [
          "Keep backups out of broadly shared drives.",
          "Act on quota warnings early.",
          "Do not rely on trash as a backup."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is a personal Google account acceptable for business backups?",
        "a": "It is risky. If the person leaves or loses access, the backups may go with them. Use an account or shared drive controlled by the organisation, with at least two administrators."
      },
      {
        "q": "Can people accidentally delete backups from Drive?",
        "a": "Anyone with edit access to the folder can, so limit access to the minimum and review it periodically. Treat the folder like any other backup location, with clear ownership and restricted permissions."
      }
    ]
  },
  "backup-notification-best-practices": {
    "sections": [
      {
        "heading": "Designing an alert routing plan",
        "body": [
          "An alert routing plan is a short table that says which notification goes to whom and what they should do. Start by listing the notification types you receive. For Data Safeguard, those include email alerts on failures, storage-quota warnings, the weekly digest, and reports or scheduled reports.",
          "For each type, name a recipient, ideally a shared team address or group rather than one person, and an expected response. A failure alert might require someone to investigate the same working day. A quota warning might require a decision within a week. The weekly digest might be skimmed by the backup owner every Monday.",
          "Review the plan when people join or leave and whenever you add sources. Routing that made sense for three databases may not suit thirty."
        ],
        "bullets": [
          "Failure alerts: shared team address, same-day response.",
          "Quota warnings: owner decides within a set period.",
          "Weekly digest: owner reviews on a fixed day.",
          "Scheduled reports: stakeholders and reviewers."
        ]
      },
      {
        "heading": "Testing that notifications actually arrive",
        "body": [
          "Alerts are only useful if they reach someone who reads them. Test the path deliberately. Temporarily break a credential on a non-critical source, for example by changing a password in a test database, and confirm the failure alert arrives at the expected address within a reasonable time. Then fix the credential and confirm the next run succeeds.",
          "Check that alert emails are not caught by spam filters or buried by inbox rules. Ask recipients to add the sender to their allowed lists if needed. If a shared address forwards to individuals, confirm the forwarding still works after people change roles.",
          "Repeat the test periodically, such as quarterly, and after any change to email systems or team structure. Record the result in your backup policy's testing section."
        ],
        "bullets": [
          "Break a test credential and confirm the alert.",
          "Check spam filters and inbox rules.",
          "Verify shared address forwarding.",
          "Repeat quarterly and after changes."
        ]
      },
      {
        "heading": "Common notification mistakes",
        "body": [
          "Common mistakes include sending alerts to one person who later changes role, mixing backup alerts with unrelated noise so they are missed, and never checking whether the weekly digest is read. Each turns a working alert system into a silent one without anyone noticing.",
          "Review recipients when team membership changes, keep backup notifications distinct from other email, and occasionally ask owners what the latest digest said. If nobody knows, the digest is not doing its job and the routing needs another look.",
          "A simple check during each monthly or quarterly review is to list every notification type, its current recipients and the last time someone acted on it. Gaps in that list are usually easy to fix once they are visible, and fixing them early is far cheaper than discovering them during an incident."
        ],
        "bullets": [
          "Avoid single-person recipients.",
          "Keep backup alerts distinct from other noise.",
          "Check that digests are actually read."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should every team member receive every backup alert?",
        "a": "Usually not. Broad distribution encourages everyone to assume someone else will respond. Send failure alerts to the owners of the affected sources, and use the weekly digest or reports for wider visibility."
      },
      {
        "q": "What should a person do first when a failure alert arrives?",
        "a": "Check whether the failure is isolated or repeated, look at the error details, and confirm when the last successful backup ran. That tells you how exposed you are and how urgently the fix is needed."
      }
    ]
  },
  "reducing-backup-alert-fatigue": {
    "sections": [
      {
        "heading": "Worked example: cleaning up a noisy inbox",
        "body": [
          "Imagine a team receiving dozens of backup failure emails each week. Most come from two sources: a staging database that is often switched off overnight, and a repository whose access token expired months ago. Nobody reads the alerts any more, so when the production database backup fails one night, nobody notices for days.",
          "The team spends an afternoon on cleanup. They remove the staging database from scheduled backups, since it can be rebuilt from fixtures. They replace the expired repository token. They route the remaining alerts to the owners of each source rather than a large distribution list.",
          "After the cleanup, alerts become rare, and each one is meaningful. The next production failure is noticed within the hour because it stands out."
        ],
        "bullets": [
          "Identify the sources generating most alerts.",
          "Remove or reschedule sources that do not need backing up.",
          "Fix root causes like expired tokens.",
          "Route remaining alerts to owners."
        ]
      },
      {
        "heading": "Team habits that keep alerts meaningful",
        "body": [
          "Alert fatigue returns unless the team builds habits around it. Treat every repeated alert as a defect: either fix the underlying cause or change the configuration so the alert stops. Never accept a known recurring failure as normal background noise.",
          "Hold a short monthly review of alert volume per source. The weekly digest from Data Safeguard is a useful input, since it summarises recent activity without anyone collecting data by hand. Look for sources whose alerts have grown and ask why.",
          "Finally, make alert ownership part of onboarding and offboarding. New members learn which alerts they own and what to do with them. Departing members hand their alerts over explicitly, so no source ends up with alerts going to an empty inbox."
        ],
        "bullets": [
          "Treat recurring alerts as defects.",
          "Review alert volume monthly.",
          "Use the weekly digest as an input.",
          "Include alert ownership in onboarding and offboarding."
        ]
      },
      {
        "heading": "Questions to ask your team",
        "body": [
          "Simple questions expose alert fatigue. How many backup alerts did we receive last month, and how many led to action? Which sources produce the most? Who is expected to respond to each one, and do they agree that they own it?",
          "If most alerts led to no action, either the alerts are wrong or the responses are missing. Both need fixing, and the answers point to where to start. Revisit the same questions a month later to see whether the changes worked.",
          "Keep a simple log of the alert counts and actions each month. Even a few rows in a shared spreadsheet make trends obvious, show whether cleanup work paid off, and give you something concrete to discuss in team reviews instead of a general sense that alerts are noisy."
        ],
        "bullets": [
          "How many alerts led to action?",
          "Which sources are noisiest?",
          "Do responders agree they own them?"
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is it ever right to silence a backup alert?",
        "a": "Only when the source genuinely no longer needs backing up, in which case remove the schedule rather than muting the alert. Silencing alerts for a source that still matters hides exactly the failures you need to see."
      },
      {
        "q": "How do we tell whether alert fatigue is a problem?",
        "a": "Ask how long it took to notice the last real failure, and whether people can say what the most recent alert was about. Slow responses and vague answers are clear signs the volume has become noise."
      }
    ]
  },
  "measuring-recovery-time": {
    "sections": [
      {
        "heading": "A timing worksheet for restore tests",
        "body": [
          "Measuring recovery time becomes repeatable with a simple worksheet. Record a timestamp at each phase: when the test incident is declared, when someone starts working on it, when the right backup has been identified, when the file is retrieved, when the restore begins and ends, when the data has been checked, and when the application is confirmed working.",
          "The gaps between these timestamps show where time really goes. Teams are often surprised that the restore itself is not the longest phase. Finding the right person, locating credentials for the target system, or waiting for approval can each take longer than the technical work.",
          "Keep the completed worksheets together. Over several tests, you can see whether recovery is getting faster, which phases vary most, and which improvements made a difference."
        ],
        "bullets": [
          "Incident declared.",
          "Responder engaged.",
          "Backup identified.",
          "File retrieved.",
          "Restore started and finished.",
          "Data checked and application confirmed."
        ]
      },
      {
        "heading": "Ways to shorten each phase",
        "body": [
          "Once you know where time goes, target the slowest phases. If finding a responder is slow, make sure alerts reach a monitored address and that more than one person knows the procedure. If identifying the right backup is slow, keep Backup History easy to reach and record backup times in incident notes. Data Safeguard's Backup History, Downloads area and Restore Guide are designed to be the starting point for this step.",
          "If the restore itself is slow, consider whether the target environment is undersized or whether a large dataset could be restored in a different order, with critical tables first. If checking the data is slow, script your content checks.",
          "Avoid tuning blindly. Change one thing, re-run the timed test, and compare. Otherwise you cannot tell which change helped."
        ],
        "bullets": [
          "Slow engagement: improve alert routing and training.",
          "Slow selection: keep backup history and notes handy.",
          "Slow restore: right-size the target environment.",
          "Slow checks: script them.",
          "Change one thing per test."
        ]
      },
      {
        "heading": "Common measurement mistakes",
        "body": [
          "Teams often time only the restore command and report that as recovery time, leaving out detection, decisions and checks. Others test with small datasets or fast hardware that do not reflect production, producing numbers that are far too optimistic.",
          "A further mistake is measuring once and never again. Data grows and teams change, so recovery time drifts. Repeat measurements on a schedule and note the conditions each time, such as data size and who performed the restore.",
          "Share the results beyond the engineering team. When leaders see measured recovery times next to the agreed objectives, they can make informed decisions about where to invest, whether that is more frequent backups, better tooling or more practice for the people involved."
        ],
        "bullets": [
          "Time the whole process, including the restore.",
          "Use realistic data sizes and environments.",
          "Re-measure regularly."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should we measure recovery time for every source?",
        "a": "Start with the sources that matter most to customers and the business, then extend to others over time. Different sources have very different recovery profiles, so a single number for everything can be misleading."
      },
      {
        "q": "What if measured recovery time exceeds our objective?",
        "a": "Either improve the process until it fits, or revisit the objective with the business so expectations are realistic. Writing down the gap and the plan to close it is better than leaving an objective you cannot meet."
      }
    ]
  },
  "tabletop-exercises-for-data-loss": {
    "sections": [
      {
        "heading": "A sample 60-minute agenda",
        "body": [
          "A tabletop exercise works best with a clear structure. Spend the first five minutes on ground rules: this is a discussion, not a test of individuals, and the goal is to find gaps. Spend the next five introducing the scenario, for example that a customer reports missing orders and the team discovers a table was partly deleted two days ago.",
          "Use the next thirty minutes for injects, short new pieces of information revealed one at a time. The most recent backup failed silently. The person who usually restores is on holiday. The customer asks for a timeline in writing. After each inject, ask participants what they would do, who decides, and which tool or document they would use.",
          "Spend the final twenty minutes listing gaps, assigning owners and agreeing dates. End on time, and circulate notes the same day."
        ],
        "bullets": [
          "5 minutes: ground rules.",
          "5 minutes: scenario introduction.",
          "30 minutes: injects and discussion.",
          "20 minutes: gaps, owners and dates.",
          "Same-day notes."
        ]
      },
      {
        "heading": "Facilitator tips and common pitfalls",
        "body": [
          "The facilitator keeps the exercise realistic and safe. Ask open questions, such as how would you know or who would you call, rather than leading questions. When someone says they would simply restore the backup, ask which backup, where they would find it, and what permissions they need. That is where most gaps appear.",
          "Common pitfalls include choosing a scenario so extreme it feels unreal, letting one senior person answer every question, and ending without concrete actions. Another is skipping non-technical roles; customer communication and leadership decisions are often where real incidents struggle.",
          "Use your actual tools as reference points. Participants can walk through where they would find Backup History, the Restore Guide and the audit log in Data Safeguard, and whether their current role lets them do what the scenario requires."
        ],
        "bullets": [
          "Ask open, specific follow-up questions.",
          "Keep scenarios plausible.",
          "Draw in quieter participants and non-technical roles.",
          "Check real permissions against the scenario.",
          "Always finish with owned actions."
        ]
      },
      {
        "heading": "Following up after the exercise",
        "body": [
          "The value of a tabletop exercise lies in what changes afterwards. Turn each gap into a ticket with an owner and due date, and review progress at the next team meeting. Typical actions include updating the restore runbook, adjusting role permissions, or rerouting alerts.",
          "At the next exercise, start by reviewing the previous actions. Completed items show progress and build confidence; open ones show where help or priority is needed. Over time, this loop is what turns exercises into real resilience.",
          "Share a short summary of the exercise with people who could not attend, including the scenario, the main gaps and the agreed actions. That spreads the learning further and helps build support for the changes the exercise identified."
        ],
        "bullets": [
          "Create tickets with owners and dates.",
          "Review progress at regular meetings.",
          "Open each exercise with last time's actions."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How often should we run tabletop exercises?",
        "a": "Many teams find once or twice a year workable, with an extra session after major changes such as a new platform or a reorganisation. Regularity matters more than frequency."
      },
      {
        "q": "Should we tell participants the scenario in advance?",
        "a": "Usually share the general topic but not the details or injects. That lets people prepare mentally while still revealing how the team reacts to surprises."
      }
    ]
  },
  "backup-terms-for-non-engineers": {
    "sections": [
      {
        "heading": "How to read a backup status report",
        "body": [
          "Non-engineers are often handed backup reports without guidance on what to look for. Start with three questions. Did the backups that were supposed to run actually succeed? How recent is the latest good copy of each important system? Has anything changed that should not have, such as retention being shortened or new people getting access?",
          "In Data Safeguard, reports and scheduled reports summarise activity, the weekly digest gives a regular snapshot, and the audit log records who changed settings. You do not need to understand every technical detail to notice a run of failures, a source with no recent backup, or a setting change nobody mentioned.",
          "When something looks unusual, ask the backup owner a plain question: what happened, are we exposed, and what is being done? A good team will welcome the question."
        ],
        "bullets": [
          "Did scheduled backups succeed?",
          "How recent is the latest good copy?",
          "Did any settings or access change?",
          "Who owns the follow-up?"
        ]
      },
      {
        "heading": "Translating jargon in meetings",
        "body": [
          "Backup conversations are full of shorthand. When engineers say the RPO is four hours, they mean the business could lose up to four hours of recent changes in a bad incident. When they say the RTO is a day, they mean it could take up to a day to get the system working again. Both are choices with costs, and leaders should be part of making them.",
          "Retention describes how far back you can go. Thirty days of retention means a problem discovered after thirty days may not be recoverable. Encryption at rest means stored backups are unreadable without the key. Role-based access means people only get the permissions their job needs.",
          "If a term is unclear, ask for an example in business terms: what would this mean for customers or revenue on a bad day?"
        ],
        "bullets": [
          "RPO: how much recent data could be lost.",
          "RTO: how long until systems work again.",
          "Retention: how far back you can recover.",
          "Encryption at rest: stored copies are unreadable without the key.",
          "Role-based access: permissions match the job."
        ]
      },
      {
        "heading": "Common misunderstandings",
        "body": [
          "A few misunderstandings come up often. A copy kept in the same system is not the same as an independent backup, because one failure can affect both. A successful backup is not proof of a working restore. And replication, which keeps a second database in sync, copies mistakes as quickly as it copies good data.",
          "Keeping these distinctions in mind helps non-engineers ask sharper questions and make better decisions about risk and budget, without needing to learn the underlying technology in depth."
        ],
        "bullets": [
          "A nearby copy is not an independent backup.",
          "Backup success is not restore success.",
          "Replication copies mistakes too."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Which backup reports should a manager see regularly?",
        "a": "A short periodic summary is usually enough: whether backups are succeeding, any notable failures and their fixes, storage use against plan limits, and the date of the last restore test. Data Safeguard's scheduled reports and weekly digest can support this."
      },
      {
        "q": "How can a non-engineer tell whether backups are being tested?",
        "a": "Ask when the last restore test happened, which system it covered, how long it took and whether it worked. If nobody can answer, testing is probably not happening, and that is worth raising."
      }
    ]
  }
};
