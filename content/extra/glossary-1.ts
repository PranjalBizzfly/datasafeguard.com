import type { Extra } from "../types";
export const extra: Record<string, Extra> = {
  "backup": {
    sections: [
      {
        heading: "A worked example: one database, three failure modes",
        body: [
          "Picture a small team running a PostgreSQL database for an online booking app. On Monday a developer runs an update without a WHERE clause and overwrites every customer email. On Wednesday a disk fails on the host. On Friday a compromised account deletes the production schema. Each of these events is different, but a single good backup answers all three, as long as it was taken before the damage and stored away from the system that failed.",
          "The point of the example is that a backup is defined by what it lets you do afterwards. The Monday mistake needs a copy from a few hours earlier. The disk failure needs a copy that did not live on that disk. The malicious deletion needs a copy the attacker could not reach or erase. Thinking through concrete failure modes like these is the fastest way to decide what your backups must look like."
        ],
        bullets: [
          "Human error: needs a recent copy taken before the mistake",
          "Hardware failure: needs a copy stored on separate infrastructure",
          "Malicious action: needs a copy protected from the compromised account",
          "Software bugs: needs older copies, because corruption may go unnoticed for days"
        ]
      },
      {
        heading: "Common misconceptions about backups",
        body: [
          "Many teams believe they have backups when they actually have something weaker. A sync folder that mirrors deletions, a RAID array that survives one disk failure, or a replica database that faithfully copies a bad DROP TABLE are all useful, but none of them lets you go back in time. A backup must preserve an earlier state independently of the live system.",
          "Another misconception is that a backup job that reports success is the same as a recoverable backup. Jobs can complete while capturing an empty table, the wrong database, or a file that cannot be read later. The only real proof is a restore. A third mistake is keeping every backup in the same account or cloud as production, which leaves a single point of failure for credentials and billing."
        ],
        bullets: [
          "RAID and replication protect availability, not history",
          "File sync tools copy deletions as faithfully as edits",
          "A green job status is not the same as a tested restore"
        ]
      }
    ],
    faqs: [
      { q: "What is the difference between a backup and an archive?", a: "A backup is a copy kept so you can recover data that is still in use. An archive is usually the primary long-term home for data that is no longer active, often moved out of production to save cost. Backups are rotated and pruned over time, while archives are kept for reference or record-keeping and are not expected to be restored into a live system routinely." },
      { q: "Where should I start if my team has no backups today?", a: "Start with the data that would hurt most to lose, usually the production database and source code repositories. Schedule an automatic daily backup, store it outside the production environment, set a retention period, and then perform one test restore. Data Safeguard supports scheduled backups with retention set per project for sources such as MySQL, PostgreSQL, MongoDB and GitHub, and sends email alerts when a job fails." }
    ]
  },
  "full-backup": {
    sections: [
      {
        heading: "Worked example: sizing a nightly full backup",
        body: [
          "Suppose a MySQL database holds 20 GB of data and grows slowly. A nightly full backup copies all 20 GB every night. If you keep 14 nightly copies, you need roughly 280 GB of backup storage before compression, because every copy is complete and independent. Compression often reduces database dumps considerably, but the exact ratio depends on the data, so measure it on your own backups rather than assuming a figure.",
          "Now compare that with your storage budget and the time the job takes. If the dump finishes well inside your quiet hours and the storage fits your plan, a simple full-only strategy is reasonable. If the job starts to overlap with busy periods or storage grows faster than expected, that is the signal to shorten retention, compress more, or consider a mixed strategy with incremental or differential runs."
        ],
        bullets: [
          "Storage needed is roughly size per copy multiplied by copies retained",
          "Measure compressed size on real backups before planning capacity",
          "Watch job duration as the dataset grows"
        ]
      },
      {
        heading: "Full backups in a backup policy",
        body: [
          "A backup policy should state when full backups run, how many are kept and what they are used for. For small and medium datasets, the full backup is often the only type in use, which keeps restores and verification simple. For larger datasets, the full backup becomes the anchor of a weekly or monthly cycle, and the policy must make sure the anchor is never pruned while dependent backups still exist.",
          "It is also worth writing down which full backups are kept for longer periods. Many teams keep a monthly full backup for several months as a safety net against slow, silent corruption that is only discovered weeks later. In Data Safeguard, schedules use cron and retention policies are set per project, so a team can express this kind of rule per project instead of applying one setting to everything."
        ]
      }
    ],
    faqs: [
      { q: "How long does a full backup take?", a: "It depends on the amount of data, the speed of the source system, the network between the source and the storage, and whether the data is compressed. The only reliable answer is to measure it. Record the duration of real runs over time, because a job that takes ten minutes today can take an hour once the dataset has grown." },
      { q: "Is a full backup always the safest option?", a: "It is the simplest to restore, because it does not depend on any other backup. It is not automatically the safest. A full backup still needs to be stored separately, protected from tampering, retained long enough and tested with a real restore. A full backup that has never been restored is an assumption, not a guarantee." },
      { q: "Should a full backup include every table and collection?", a: "Usually yes, unless some data can be rebuilt easily from other sources. Excluding large caches or temporary tables can make backups faster, but every exclusion should be a documented decision. Missing tables are a common surprise during restores, so review the scope whenever the schema changes." }
    ]
  },
  "incremental-backup": {
    sections: [
      {
        heading: "Worked example: restoring from an incremental chain",
        body: [
          "Imagine a full backup taken on Sunday night, followed by incremental backups every night from Monday to Saturday. On Thursday morning someone notices that a batch job corrupted data on Wednesday afternoon. To return to Tuesday night, the restore must load the Sunday full backup, then apply Monday's incremental, then Tuesday's incremental, in that exact order. Wednesday's incremental is skipped because it already contains the corruption.",
          "If Monday's incremental turns out to be unreadable, Tuesday's cannot be applied either, because it only records changes relative to Monday. The furthest you could safely restore is Sunday night. This is why chain length matters: every extra link adds one more file that must exist, be intact and be applied correctly during a stressful recovery."
        ],
        bullets: [
          "Restore order: full backup first, then every incremental in sequence",
          "One broken link stops the restore at the previous point",
          "Shorter chains mean fewer dependencies during recovery"
        ]
      },
      {
        heading: "How incremental backups relate to other techniques",
        body: [
          "Incremental backup is a pattern, and it appears in several forms. File-level tools compare modification times or checksums to find changed files. Block-level tools track changed disk blocks. Databases often provide their own change records, such as the MySQL binary log, the PostgreSQL write-ahead log or the MongoDB oplog, which can be replayed on top of a base backup. These logs are related to incrementals but are usually discussed separately because they record individual operations.",
          "Incrementals should also not be confused with deduplication. Deduplication stores identical chunks only once, so a series of full backups can take up little more space than incrementals while each copy still behaves like a complete backup. When comparing options, look at both storage use and how many pieces a restore depends on."
        ]
      }
    ],
    faqs: [
      { q: "Can retention policies break an incremental chain?", a: "Yes, if they are not chain-aware. A rule that simply deletes anything older than seven days could remove a full backup that newer incrementals still depend on. Good retention logic keeps the whole chain until every backup in it has expired, or the schedule creates a new full backup often enough that old chains can be removed together." },
      { q: "Are incremental backups suitable for small databases?", a: "Often they are unnecessary. For a small database, a full backup is quick and storage is cheap, so the extra complexity of a chain brings little benefit. Incrementals earn their place when full backups take too long, use too much storage, or cannot run as often as your recovery point objective requires." },
      { q: "How often should a new full backup start a fresh chain?", a: "There is no universal answer, but common cycles are weekly or monthly. The decision balances three things: how long a full backup takes, how much storage it uses, and how many incrementals you are willing to depend on during a restore. If restore tests show that applying the chain takes too long or feels fragile, shorten the cycle. If full backups strain the backup window, lengthen it slightly. Whatever you choose, write it into the backup policy and make sure retention rules keep each chain intact until its last incremental expires." }
    ]
  },
  "differential-backup": {
    sections: [
      {
        heading: "Worked example: a weekly cycle with daily differentials",
        body: [
          "Take a file share where a full backup runs every Sunday and a differential runs every other night. Suppose roughly the same amount of new data is written each day. Monday's differential holds one day of changes, Tuesday's holds two days, and by Saturday the differential holds six days of changes. Storage use climbs through the week and drops back when the next full backup starts a new cycle.",
          "To restore Friday's state, you need only two pieces: Sunday's full backup and Friday's differential. Thursday's and Wednesday's differentials are not involved. Compared with an incremental chain, there are fewer files to locate and apply, which makes restores easier to rehearse and less likely to fail because of one missing link."
        ],
        bullets: [
          "Differentials grow each day until the next full backup",
          "Any restore needs exactly two sets: the full and one differential",
          "Older differentials in the same cycle can expire without breaking restores"
        ]
      },
      {
        heading: "Choosing between differential and incremental",
        body: [
          "The decision usually comes down to the change rate of your data and how much restore simplicity is worth to you. If data changes heavily, differentials can become almost as large as a full backup by the end of the cycle, which removes much of their advantage. In that case a shorter cycle or an incremental approach may fit better. If changes are moderate, differentials give a good balance.",
          "It also matters who will perform the restore. A two-step restore is easier to document and easier for someone unfamiliar with the system to carry out at night under pressure. Whatever you choose, write the restore procedure down and test it. Data Safeguard's Restore Guide gives teams a place in the app to follow recovery steps, which supports this kind of documented approach."
        ],
        bullets: [
          "High change rate: differentials lose their storage advantage",
          "Restore simplicity matters most when recovery is performed under stress",
          "Test the procedure with the people who would actually run it"
        ]
      },
      {
        heading: "Retention planning for differential cycles",
        body: [
          "Retention rules need extra care with differentials, because every differential depends on one specific full backup. If a pruning rule deletes a full backup while differentials from its cycle are still kept, those differentials can no longer be restored. A safe policy expires a full backup only after every differential that depends on it has expired too, and many teams simply keep whole cycles together as a unit.",
          "It also helps to think in cycles rather than days. With a weekly full and daily differentials, keeping four weeks means keeping four complete cycles. Writing retention this way makes storage estimates easier and shows clearly which restore points are available. In a platform such as Data Safeguard, where retention is set per project, it is worth recording the intended cycle structure alongside the policy so reviewers understand why copies are kept."
        ],
        bullets: [
          "Never expire a full backup before its dependent differentials",
          "Plan and estimate storage per cycle, not per day",
          "Document the cycle structure next to the retention policy"
        ]
      }
    ],
    faqs: [
      { q: "Does a differential backup reset after each run?", a: "No. A differential always compares against the last full backup, not against the previous differential. That is why it keeps growing. Only a new full backup resets the baseline. Some tools also track an archive flag or change marker for this purpose, and running an unrelated full backup can unexpectedly change that baseline." },
      { q: "Can I mix differential and incremental backups?", a: "Some tools allow it, for example a weekly full, daily differentials and hourly incrementals on top of the latest differential. This can reduce storage and restore steps, but it adds complexity to scheduling and retention. Only combine methods if you can clearly document which sets each restore requires and have tested that procedure." },
      { q: "When does a differential stop being worth it?", a: "When most of the data changes between full backups, each differential approaches the size of a full backup, so you pay for nearly full copies without the independence of a real full backup. At that point, running full backups more often, or switching to another method, is usually simpler. Review the trend in backup sizes to spot this." },
      { q: "How do I verify differential backups?", a: "Verify each differential on its own, for example by checking that it completed and that its checksum matches, and periodically perform a trial restore that combines the full backup with the latest differential. Also confirm that the full backup the differentials depend on is still intact, because a damaged full backup makes every differential in that cycle unusable." }
    ]
  },
  "snapshot": {
    sections: [
      {
        heading: "Worked example: snapshot before a risky migration",
        body: [
          "A team plans to run a schema migration on a database hosted on a cloud virtual machine. Just before the change, they take a volume snapshot. The migration fails halfway and leaves tables in an inconsistent state. Rolling the volume back to the snapshot returns the server to its exact pre-migration state within minutes, which is much faster than restoring from a logical dump.",
          "Two days later, the same team discovers that the cloud account itself was misconfigured and the volume and its snapshots were deleted together during a cleanup. This time the snapshot is no help. The lesson is that snapshots are excellent short-term rollback points, but they usually share an account, provider and region with the original. A separate backup kept elsewhere is what covers the second scenario."
        ],
        bullets: [
          "Use snapshots for quick rollback around planned changes",
          "Pause or flush writes first when you need an application-consistent state",
          "Do not treat snapshots in the same account as your only copy"
        ]
      },
      {
        heading: "How snapshots relate to other backup terms",
        body: [
          "A snapshot is a point-in-time image, which makes it a cousin of a physical backup. Many storage systems implement snapshots with copy-on-write, so the snapshot initially stores only references and grows as the original data changes. That is why snapshots are fast to create but are not always an independent copy; some depend on the original volume until they are copied elsewhere.",
          "By contrast, a logical backup such as a database dump captures data in a portable format that can be restored to a different server or version. Many teams combine the two: snapshots for fast local rollback and logical dumps stored offsite for portability and independence. DigitalOcean is among the sources Data Safeguard lists, alongside database and repository sources, so teams can plan both layers in one place."
        ]
      }
    ],
    faqs: [
      { q: "How long should snapshots be kept?", a: "Snapshots are usually kept for short periods, such as hours or days, because copy-on-write snapshots grow as data changes and some systems slow down when many snapshots accumulate. Keep long-term history as separate backups in independent storage and treat snapshots as short-lived rollback points." },
      { q: "Is a snapshot an incremental backup?", a: "It can behave like one internally, because many systems store only changed blocks between snapshots. From the user's point of view, though, each snapshot normally appears as a complete image. The important question is not how it is stored, but whether it survives the loss of the original volume or account." },
      { q: "What is the difference between crash-consistent and application-consistent snapshots?", a: "A crash-consistent snapshot captures the disk exactly as it was at one instant, like pulling the power cord. Databases are usually designed to recover from that state, but recent in-memory work may be lost and recovery may take time on startup. An application-consistent snapshot is taken after the application has flushed its data and briefly paused writes, so the captured state is clean. For databases, application-consistent snapshots or proper database backups are generally the safer basis for recovery." }
    ]
  },
  "retention-policy": {
    sections: [
      {
        heading: "Worked example: writing a retention rule in plain language",
        body: [
          "Before touching any settings, write the rule as a sentence. For example: keep every daily backup for 14 days, keep the Sunday backup for 8 weeks, and keep the first backup of each month for 12 months. This one sentence answers three questions: how far back you can recover with fine detail, how far back with coarse detail, and how much storage the history will roughly use.",
          "Next, check the rule against real incidents. If corruption is often found a week after it happens, 14 days of dailies gives you room. If month-end reports are sometimes questioned months later, monthly copies help. Then translate the sentence into configuration and record why each number was chosen, so the next person can change it deliberately rather than guessing."
        ],
        bullets: [
          "Write the rule as a sentence before configuring it",
          "Base the numbers on how late problems are typically discovered",
          "Record the reason behind each retention period"
        ]
      },
      {
        heading: "Common retention mistakes",
        body: [
          "The most common mistake is keeping too little. A retention of three days looks economical until a bug that silently damaged records is discovered on day five. The opposite mistake is keeping everything forever without a decision, which raises storage cost and can conflict with privacy obligations to delete personal data. Retention should be chosen, not left at whatever the default happened to be.",
          "Another mistake is forgetting dependencies. With incremental backups, deleting an old full backup can make later incrementals useless. A further problem is applying one policy to all data. Source code, a busy transactional database and a static media bucket have different needs. Data Safeguard sets retention policies per project, which makes it practical to give different workloads different rules."
        ],
        bullets: [
          "Too short: silent corruption outlives every good copy",
          "Too long: cost rises and data may be kept longer than allowed",
          "One-size-fits-all: different data has different recovery needs"
        ]
      }
    ],
    faqs: [
      { q: "How does retention relate to storage quotas?", a: "Retention largely determines how much storage backups use, because every retained copy takes space. If you approach a storage quota, shortening retention or compressing backups are the usual levers. Data Safeguard sends storage-quota warnings by email, and its plans include stated storage amounts, so retention choices should be checked against the plan you use." },
      { q: "Who should approve a retention policy?", a: "Engineering usually proposes it, because they understand change rates and costs. The owners of the data, and where relevant legal or compliance staff, should confirm that the periods meet business and regulatory needs. Consult your compliance team about any legal retention or deletion requirements that apply to your data." },
      { q: "Should retention differ between production and staging?", a: "Usually yes. Production data is typically irreplaceable and may be needed weeks or months later, so it deserves longer retention. Staging and test data can often be rebuilt from production or fixtures, so a few days of history is commonly enough. Setting retention per project lets each environment follow rules that match its real value." }
    ]
  },
  "recovery-point-objective-rpo": {
    sections: [
      {
        heading: "Worked example: turning an RPO into a schedule",
        body: [
          "An e-commerce team agrees that losing more than one hour of orders would be unacceptable, so their recovery point objective is one hour. If backups run every hour on the hour, the worst case is a failure just before the next run, which loses almost an hour of data. That meets the target only if each backup reliably completes and is stored before the next failure could happen.",
          "Now suppose each backup takes 20 minutes to complete. The usable recovery point is the time the data was captured, not when the job finished, but a job that fails silently stretches the gap to two hours or more. That is why the schedule should leave some margin below the RPO and why failure alerts matter. A cron expression such as 0 * * * * runs a job at the start of every hour."
        ],
        bullets: [
          "Worst-case data loss is roughly the interval between successful backups",
          "A missed or failed run doubles the gap",
          "Alerts on failure are part of meeting an RPO, not an extra"
        ]
      },
      {
        heading: "Common misconceptions about RPO",
        body: [
          "One misconception is that RPO is a technical setting. It is a business decision about acceptable loss, and it should be agreed with the people who own the data. Engineering then chooses methods that meet it. Another is that one RPO applies to everything. A customer database, an analytics warehouse and a documentation repository rarely deserve the same target, and a uniform target either wastes money or leaves important data underprotected.",
          "A third misconception is that a stated RPO is the same as an achieved one. If backups fail for three nights and nobody notices, the real recovery point is three days old. Measuring achieved RPO means checking the time of the last successful backup regularly. Data Safeguard records runs in Backup History and sends email alerts on failures, which helps teams see whether their targets are actually being met."
        ]
      }
    ],
    faqs: [
      { q: "Should RPO be different for each data source?", a: "Usually yes. Set it based on how quickly the data changes and how costly a loss would be. A transactional database may need an hourly or tighter target, while a code repository that is also stored on every developer's machine may be fine with a daily backup. Per-project schedules make it practical to apply different targets." },
      { q: "Does a shorter RPO always cost more?", a: "Generally, yes. More frequent backups use more storage, more compute on the source system and more operational attention. Very short RPOs often require continuous techniques such as replication or log shipping in addition to backups. The goal is to find the target the business genuinely needs, not the smallest number possible." },
      { q: "How do I report on RPO to leadership?", a: "Report the agreed target for each critical system alongside the actual age of the most recent successful backup and any periods when the target was missed. A simple weekly summary is often enough. Data Safeguard offers reports, scheduled reports and a weekly digest that can support this kind of regular review." }
    ]
  },
  "recovery-time-objective-rto": {
    sections: [
      {
        heading: "Worked example: adding up a real recovery time",
        body: [
          "A team sets a recovery time objective of four hours for its PostgreSQL database. During a rehearsal, they time each step. Noticing the problem and deciding to restore takes 30 minutes. Finding the right backup and getting credentials takes 20 minutes. Downloading the backup takes 25 minutes. Provisioning a new server takes 30 minutes. Loading the dump takes 90 minutes. Pointing the application at the new database and checking it takes 30 minutes.",
          "The total is three hours and 45 minutes, which only just meets the target. The exercise also shows where time is spent: the data load is the biggest step, but nearly an hour goes on finding backups and access. Those human steps are often the easiest to shorten, through clear runbooks, pre-approved access and knowing exactly where backups live."
        ],
        bullets: [
          "Time every step of a rehearsal, including the data load",
          "Detection and decision time count toward recovery time",
          "Access and location delays are often the cheapest to remove"
        ]
      },
      {
        heading: "How RTO relates to RPO and backup design",
        body: [
          "RTO and RPO pull on different parts of a backup design. RPO is mostly about how often you capture data. RTO is about how quickly you can turn a backup back into a working system. A strategy can have an excellent RPO, with frequent backups, yet a poor RTO because every restore requires replaying a long incremental chain or moving a very large file over a slow link.",
          "Choices that improve RTO include keeping recent backups close to where you would restore, preferring formats that load quickly for your database, keeping incremental chains short and having infrastructure ready to receive a restore. Data Safeguard provides a Restore Guide and a Downloads area, so the starting point of a recovery is documented and backup files can be retrieved from one place."
        ]
      }
    ],
    faqs: [
      { q: "Can I measure RTO without a real outage?", a: "Yes, and you should. Run a scheduled recovery drill on a non-production environment, restore a recent backup and time the whole process from the moment the drill starts until the application is usable. Repeat the drill as data grows, because restore times increase with size." },
      { q: "What should I do if our measured recovery time exceeds the RTO?", a: "Either reduce the recovery time or agree a realistic target with the business. Common improvements are better runbooks, smaller restore units such as restoring one critical database first, faster storage for recent backups and pre-provisioned infrastructure. If none of these is enough, the business may need to fund high-availability options beyond backups." },
      { q: "Should different systems have different RTOs?", a: "Yes. Recovery effort should follow business impact. A customer-facing checkout or login service may need to be back within an hour or two, while an internal reporting database may be acceptable to restore the next working day. Setting one RTO for everything either overspends on minor systems or underprotects critical ones. Agree targets per system with the people who depend on them, record them in the recovery plan, and decide the order in which systems will be restored when several fail at once." }
    ]
  },
  "cron-expression": {
    sections: [
      {
        heading: "Worked examples: reading cron expressions for backups",
        body: [
          "Standard cron uses five fields: minute, hour, day of month, month and day of week. Reading an expression from left to right answers the question at what minute, of what hour, on which days. The expression 30 2 * * * means minute 30 of hour 2 every day, so a backup at 02:30. The expression 0 */6 * * * means minute 0 of every sixth hour, which runs at 00:00, 06:00, 12:00 and 18:00.",
          "Some patterns are less obvious. 0 3 * * 1-5 runs at 03:00 Monday to Friday only. 15 1 1 * * runs at 01:15 on the first day of each month, which is useful for a monthly backup kept longer. When the day-of-month and day-of-week fields are both restricted, classic cron treats them as either-or, so 0 0 1 * 1 runs on the first of the month and also every Monday."
        ],
        bullets: [
          "30 2 * * * runs daily at 02:30",
          "0 */6 * * * runs every six hours",
          "0 3 * * 1-5 runs on weekdays at 03:00",
          "15 1 1 * * runs monthly on the first at 01:15"
        ]
      },
      {
        heading: "Applying cron expressions to a backup policy",
        body: [
          "A backup policy should express schedules as both a cron expression and a plain sentence, so reviewers who do not read cron can check them. It should also say which time zone the schedule uses. Running a nightly job at 02:00 in one time zone may land in the middle of the business day for a team or customers elsewhere, and daylight saving changes can cause skipped or doubled runs at certain times.",
          "Stagger schedules when several backups share resources. If ten databases all start at 0 2 * * *, they compete for network and storage at the same moment. Spreading them across minutes 0, 10, 20 and so on reduces contention. Data Safeguard schedules backups with cron per project, so a team can choose distinct expressions for each workload instead of starting everything together."
        ],
        bullets: [
          "Document every schedule as cron plus a plain-language sentence",
          "State the time zone and check daylight saving transitions",
          "Stagger start times for jobs that share resources"
        ]
      }
    ],
    faqs: [
      { q: "Why do many backup schedules avoid exactly midnight?", a: "Midnight is when many other scheduled tasks start, such as log rotation, reports and maintenance jobs. Picking an offset like 02:17 spreads load and makes it less likely that the backup competes with other work. Be aware that in some time zones daylight saving changes affect times between about 01:00 and 03:00, so check how your scheduler handles them." },
      { q: "How can I test a cron expression before relying on it?", a: "List the next several run times the expression would produce and compare them with what you intended. Many schedulers and online tools can show upcoming runs. Then watch the first few real runs in your backup history to confirm they happened at the expected times." }
    ]
  },
  "backup-window": {
    sections: [
      {
        heading: "Worked example: measuring whether jobs fit",
        body: [
          "A team reserves 01:00 to 04:00 for backups because customer traffic is lowest then. They have three jobs: a 40-minute MySQL dump, a 25-minute MongoDB dump and a 60-minute S3 bucket copy. Run one after another, they take two hours and five minutes, leaving about 55 minutes of headroom. Run all at once, they might finish sooner but could saturate the network or slow the databases.",
          "Over six months the MySQL data doubles and its dump now takes 80 minutes. The sequential total reaches nearly two hours and 45 minutes, with almost no margin. Tracking durations month by month gives early warning that the window is closing, long before a job actually runs into business hours and causes a slowdown that users notice."
        ],
        bullets: [
          "Add up job durations and compare them with the window",
          "Keep headroom for growth and occasional slow runs",
          "Review durations regularly using your backup history"
        ]
      },
      {
        heading: "How the backup window relates to RPO and hot backups",
        body: [
          "The traditional backup window comes from an era when systems had to be stopped or put under heavy load to be copied. Hot backup techniques let many databases be backed up while they keep serving traffic, which relaxes the window but does not remove it. The extra read load and storage traffic still affect performance, so most teams still prefer quiet hours for large jobs.",
          "A tight RPO changes the idea further. If you need a backup every hour, there is no single nightly window; instead, each hourly job must be light enough to run during normal traffic. In that situation the question becomes how much impact each run has, not when the quiet period is. Teams often combine a larger nightly backup inside the window with smaller, more frequent runs during the day."
        ]
      }
    ],
    faqs: [
      { q: "What should I do when backups no longer fit the window?", a: "Options include staggering or parallelizing jobs carefully, compressing data, excluding data that can be rebuilt, switching large datasets to incremental or differential methods, or backing up from a replica instead of the primary. Pick the option that keeps restores simple enough to meet your RTO." },
      { q: "Do cloud object storage sources need a backup window?", a: "They usually have no traffic peak in the same sense as a database, but copying a large bucket still consumes bandwidth and may incur request costs. It is sensible to schedule large bucket copies away from other heavy jobs, and to track how long they take as the bucket grows." },
      { q: "How do I find the right backup window for my systems?", a: "Look at real traffic data over several weeks and find the period with the lowest, most predictable load. Consider every region your users are in, scheduled batch jobs and maintenance tasks that also run at night, and weekly patterns such as quieter weekends. Then measure how long your backups actually take and leave a comfortable margin. Revisit the window whenever you gain users in new time zones or add large data sources, because a window that suited a single-region business may not suit a global one." }
    ]
  },
  "backup-verification": {
    sections: [
      {
        heading: "Worked example: a verification checklist for a database dump",
        body: [
          "Consider a nightly PostgreSQL dump. Level one checks that the job finished and produced a file of plausible size; a 2 KB file from a 10 GB database is an immediate red flag. Level two checks that the file is complete and unaltered, for example by comparing a checksum recorded at creation with one computed later. Level three restores the dump into a temporary database and confirms it loads without errors.",
          "Level four goes further and checks the content. The team runs a few queries: do row counts in key tables roughly match production, is the newest order from yesterday evening, and can the application start against the restored copy? Each level catches failures the one before cannot. Most teams automate the first two on every run and perform the deeper checks on a regular schedule."
        ],
        bullets: [
          "Size and status: catches empty or truncated outputs",
          "Checksum: catches damage after the backup was written",
          "Trial restore: catches files that cannot be loaded",
          "Content checks: catch the wrong database or stale data"
        ]
      },
      {
        heading: "Verification versus restore testing",
        body: [
          "The terms overlap but are not identical. Backup verification often refers to checks performed on the backup itself, many of which can run automatically after every job. Restore testing is a broader exercise in which people follow the documented procedure, restore into a realistic environment and time the work. Verification answers whether the file is good; restore testing answers whether the team can recover.",
          "Both belong in a policy. A useful approach is to verify automatically on every run, perform a technical trial restore on a regular schedule, and run a full rehearsal involving the on-call team less often. Data Safeguard states that jobs run and verify automatically and records runs in Backup History, while its Restore Guide supports the human side of recovery."
        ]
      }
    ],
    faqs: [
      { q: "What should happen when verification fails?", a: "Treat it as seriously as a failed backup, because in practice it is one. Someone should be alerted, the cause should be investigated, and a fresh backup should be taken and verified as soon as possible. Until that happens, your effective recovery point is the last backup that passed verification." },
      { q: "Can verification slow down backups?", a: "Some checks add time, especially trial restores of large datasets. Lightweight checks such as size and checksum comparisons cost very little. Heavier checks can run separately from the backup job, on a different schedule and on different infrastructure, so they do not lengthen the backup window." },
      { q: "Who should own backup verification?", a: "Name a specific owner, usually the team responsible for the system being backed up, rather than leaving it to whoever notices a problem. The owner makes sure automatic checks are running, reviews failures, schedules deeper trial restores and keeps records of the results. Shared ownership without a named person tends to mean no ownership. Reports, scheduled reports and a weekly digest, which Data Safeguard provides, can give that owner a regular prompt to review results." }
    ]
  },
  "restore": {
    sections: [
      {
        heading: "Worked example: restoring one deleted table",
        body: [
          "A developer accidentally drops a table holding product reviews. The rest of the database is healthy and customers are actively placing orders, so restoring the whole database over production would wipe out hours of new orders. Instead, the team restores last night's backup into a separate, temporary database. From there they extract only the reviews table and copy it back into production.",
          "Afterwards they compare row counts, confirm which reviews written since the backup are lost or can be recovered from another source, and remove the temporary database. This side-by-side approach takes a little longer than overwriting production, but it limits the damage to the one table that was lost and leaves a clear record of what was done."
        ],
        bullets: [
          "Restore to a separate location first whenever possible",
          "Copy back only what was lost",
          "Account for changes made since the backup was taken",
          "Clean up temporary copies that contain production data"
        ]
      },
      {
        heading: "Restore decisions to make before an incident",
        body: [
          "Many restore delays come from decisions that could have been made in advance. Who is allowed to approve a restore over production? Where will a temporary restore target come from? Which backup should be chosen if the exact time of corruption is unknown? Writing these answers down turns a stressful debate into a checklist that anyone on call can follow.",
          "Access is another frequent blocker. The people on call need permission to view and download backups, but that access should still be limited to those who need it. Data Safeguard provides per-role permissions, a Downloads area and a Restore Guide, and keeps an audit log of activity, which helps teams plan who can retrieve backups and keep a record of what happened during a restore."
        ],
        bullets: [
          "Name who can approve production restores",
          "Prepare a place to restore into",
          "Decide in advance how to pick the right backup",
          "Confirm on-call staff have the access they need"
        ]
      }
    ],
    faqs: [
      { q: "How do I choose which backup to restore?", a: "Work out when the problem started, then pick the most recent backup taken before that time. If the start time is uncertain, restore a candidate to a temporary location and inspect it before touching production. Keeping enough history through your retention policy gives you options when the problem is discovered late." },
      { q: "Should restores be logged?", a: "Yes. Recording who restored what, when and why helps with troubleshooting, post-incident reviews and accountability. Restores often involve sensitive data being copied to new places, so a record of that activity is valuable. Data Safeguard keeps a complete activity and audit log for actions in the app." },
      { q: "What should I check after a restore completes?", a: "Confirm that the application starts and connects to the restored data, that row or document counts in key tables look plausible, and that the newest records match the expected backup time. Check user logins, permissions and scheduled jobs, which are easy to miss. Finally, make sure backups are running again for the restored system, because a freshly restored database without a backup schedule is an easy gap to overlook." }
    ]
  },
  "disaster-recovery": {
    sections: [
      {
        heading: "Worked example: a regional outage scenario",
        body: [
          "A company runs its application, database and backups in a single cloud region. One afternoon the region suffers a prolonged outage. The team has nightly backups, but they are stored in the same region, so they are unreachable too. Recovery has to wait for the provider, and the company has no control over how long that takes. Their backups existed, but their disaster recovery plan did not account for this kind of event.",
          "A second company stores copies of its database backups with a different provider, keeps infrastructure definitions in a repository that is itself backed up, and has rehearsed building a minimal environment elsewhere. When the same outage hits, they choose to recover to a new location after an agreed waiting period. The difference is not the backup tool but the plan around it."
        ],
        bullets: [
          "Ask which disasters your plan actually covers",
          "Keep at least one backup copy outside the failure domain",
          "Back up the code and configuration needed to rebuild, as well as data"
        ]
      },
      {
        heading: "Questions to ask when reviewing a DR plan",
        body: [
          "A disaster recovery plan is easiest to review with direct questions. If our main database disappeared right now, who would be told, by what means, and how quickly? Where is the newest backup, and who can reach it without the systems that just failed? How would we rebuild the server, and is that procedure written down somewhere that survives the disaster?",
          "Other questions focus on dependencies. Do we rely on a single person who knows the passwords? Are credentials for the backup storage stored only inside the environment we might lose? Do we know the order in which services must come back? Data Safeguard can support parts of the answer through email alerts on failures, a Restore Guide and per-role access for members, but the plan itself is something each team must own."
        ],
        bullets: [
          "Who is alerted, and how, when a disaster starts?",
          "Can backups be reached without the failed environment?",
          "Is recovery knowledge shared by more than one person?",
          "In what order must services be restored?"
        ]
      }
    ],
    faqs: [
      { q: "What is a failure domain?", a: "A failure domain is a set of components that can fail together because they share something, such as a server, a data center, a region, a cloud account or a set of credentials. Disaster recovery planning aims to keep at least one copy of critical data outside each failure domain you are worried about." },
      { q: "Do small teams need a written DR plan?", a: "Yes, though it can be short. A single page listing what is backed up, where copies are kept, who can restore them and the steps to rebuild the main service is far better than knowledge that lives in one person's head. Small teams often have less redundancy in people, which makes documentation more important, not less." },
      { q: "What is a tabletop exercise?", a: "A tabletop exercise is a discussion-based rehearsal in which the team walks through a disaster scenario step by step without touching real systems. It is a low-cost way to find gaps in plans, missing contacts and unclear responsibilities before a technical drill or a real event exposes them." }
    ]
  },
  "business-continuity": {
    sections: [
      {
        heading: "Worked example: keeping a business running while systems recover",
        body: [
          "An online store loses its order database for six hours. Disaster recovery covers restoring the database. Business continuity asks a wider question: what does the company do during those six hours? Perhaps the site shows a maintenance message while support staff take urgent orders by phone and record them in a spreadsheet. Perhaps marketing pauses scheduled campaigns so customers are not sent to a broken checkout.",
          "After the database is back, someone must enter the manually recorded orders and confirm nothing was missed. These steps have nothing to do with backup files, yet they decide how much the outage costs the business. A continuity plan writes them down in advance, assigns owners and makes sure the people involved know what to do without waiting for instructions."
        ],
        bullets: [
          "Define manual workarounds for critical processes",
          "Plan customer communication during an outage",
          "Plan how work done during the outage is reconciled afterwards"
        ]
      },
      {
        heading: "Turning continuity goals into backup requirements",
        body: [
          "Business continuity planning usually starts with a business impact analysis, which identifies critical processes and how long each can be disrupted. Those findings flow down into technical targets. If billing can be down for a day but customer login for only an hour, the systems supporting login need tighter recovery objectives, more frequent backups and more rehearsed restores than the billing system.",
          "This top-down approach prevents a common mismatch in which engineering protects everything equally while the business assumes some systems are far safer than others. Once targets exist, backup schedules and retention can be set per system. Data Safeguard's per-project schedules and retention policies, along with reports and a weekly digest, can help show whether those requirements are being met over time."
        ]
      }
    ],
    faqs: [
      { q: "What is a business impact analysis?", a: "It is an assessment of which business processes matter most, what happens when each is disrupted, and how long each can be unavailable before the damage becomes serious. Its results inform recovery objectives such as RTO and RPO and help decide where continuity and recovery investment should go." },
      { q: "How often should a business continuity plan be reviewed?", a: "Review it whenever the business changes significantly, such as after launching a product, changing a key supplier or reorganizing teams, and on a regular schedule otherwise. Plans become stale quickly when contact details, systems and responsibilities change, so a periodic walkthrough with the people named in the plan is valuable." },
      { q: "How do backups fit into a business continuity plan?", a: "Backups are one of the foundations, because almost every continuity scenario assumes that critical data can eventually be recovered. The continuity plan should reference the backup and disaster recovery procedures, state which data sets are critical, and record the recovery objectives agreed for each. It should also say who decides that a restore is needed and how the business operates while it happens. Without that link, a team can have excellent backups and still be unsure, during an incident, which systems to recover first and what to tell customers in the meantime." }
    ]
  },
  "encryption-at-rest": {
    sections: [
      {
        heading: "Worked example: what encryption at rest does and does not stop",
        body: [
          "Suppose a backup file is copied out of a storage bucket by someone who should not have it, perhaps through a misconfigured permission. If the file was encrypted at rest and the attacker does not have the key, the contents are unreadable. That is the core scenario encryption at rest is designed for: stolen media, leaked storage and copies that end up in the wrong place.",
          "Now suppose instead that the attacker logs in with a legitimate user account that has permission to download backups. The system decrypts data for authorized users, so encryption at rest offers no protection here. Defending against that case depends on access control, strong authentication and monitoring. Understanding both scenarios prevents teams from treating encryption as a complete security answer on its own."
        ],
        bullets: [
          "Protects against: leaked storage, stolen disks, misplaced copies",
          "Does not protect against: misuse of valid accounts with access",
          "Pair it with access control and audit logging"
        ]
      },
      {
        heading: "Layers of encryption at rest",
        body: [
          "Encryption at rest can be applied at several layers. Full-disk or volume encryption protects data if physical drives are removed. Storage-service encryption, offered by many cloud object stores, protects objects inside the provider's systems. Application-level encryption encrypts data before it is written anywhere, so even the storage provider holds only ciphertext. Each layer protects against a different set of threats.",
          "For backups, the application level is particularly valuable because backup files often move between systems and providers. Data Safeguard states that it uses AES-256-GCM encryption at rest. When evaluating any backup approach, ask which layer the encryption applies at, who holds the keys and whether downloaded copies are protected once they leave the platform."
        ],
        bullets: [
          "Disk or volume encryption",
          "Storage-service encryption",
          "Application-level encryption before data is written"
        ]
      }
    ],
    faqs: [
      { q: "Does encryption at rest slow down backups?", a: "Modern processors include hardware support for AES, so the overhead is usually small compared with reading data from the source and moving it over the network. Compression, if used, should normally happen before encryption, because encrypted data looks random and does not compress well." },
      { q: "Are downloaded backups still encrypted?", a: "That depends on the tool and on what happens to the file after download. Once a backup is on a laptop or another server, its protection depends on that environment. Treat downloaded backups as sensitive, store them on encrypted disks and delete them when they are no longer needed. Contact sales to confirm details for Data Safeguard downloads." },
      { q: "Should backups be encrypted even if the source database is not?", a: "Yes, it is generally worth it. Backups are copied, moved and kept for long periods, often in places with different access controls from the production system, so they are frequently more exposed than the source. Encrypting backups at rest limits the damage if a copy ends up somewhere it should not. It does not replace protecting the source itself, which deserves its own review, but backups are a common path to data exposure and are usually simple to protect." }
    ]
  },
  "encryption-in-transit": {
    sections: [
      {
        heading: "Worked example: tracing a backup's journey across the network",
        body: [
          "Follow a MySQL backup from source to storage. First, the backup process connects to the database over the network and reads data. Second, the backup moves from the machine doing the work to the storage location, such as an object storage bucket. Third, an engineer may later download it to restore elsewhere. Each of these hops is a point where data travels and could be intercepted if it is sent in plain text.",
          "Encryption in transit should apply to every hop, and not only the obvious one. A common gap is the first connection: databases often accept unencrypted connections by default, especially inside private networks. If the backup process connects to the database without TLS, the data crosses the network readable, even if every later step is encrypted."
        ],
        bullets: [
          "Hop one: source database to the backup process",
          "Hop two: backup process to storage",
          "Hop three: storage to wherever a restore happens"
        ]
      },
      {
        heading: "Practical checks for encryption in transit",
        body: [
          "Start by listing every connection that backup data uses, then check each one. For databases, confirm whether the server requires TLS and whether clients verify the server certificate, since encryption without verification can still be intercepted by an impostor. For storage, confirm that endpoints use HTTPS. For downloads, make sure staff use secure links rather than copying files over unencrypted file shares.",
          "Certificate management is part of the job. Expired certificates break connections and sometimes tempt people to disable verification as a quick fix, which quietly removes the protection. Record when certificates expire and who renews them. Encryption in transit complements encryption at rest; together they cover data both while it moves and while it is stored."
        ],
        bullets: [
          "Require TLS on database connections where supported",
          "Verify certificates as well as encryption",
          "Track certificate expiry dates and owners",
          "Avoid disabling verification as a workaround"
        ]
      }
    ],
    faqs: [
      { q: "What is TLS?", a: "Transport Layer Security is the standard protocol for encrypting network connections. It is what puts the S in HTTPS and is also supported by most databases. TLS encrypts data in transit and, when certificates are verified, also confirms that you are talking to the intended server rather than an impostor." },
      { q: "Is a private network enough without encryption in transit?", a: "A private network reduces exposure but does not remove it. Other systems, compromised hosts or misconfigurations inside that network could still observe traffic. Many security approaches now assume the internal network may be hostile, so encrypting backup traffic even on private networks is generally considered good practice." },
      { q: "What is certificate verification and why does it matter?", a: "When a client connects using TLS, the server presents a certificate proving its identity. Verification means the client checks that the certificate is valid, issued by a trusted authority and matches the server name it intended to reach. Without verification, traffic is still encrypted, but an attacker positioned on the network could present their own certificate, decrypt the data and pass it along. For backup connections, which carry entire databases, enabling verification is a small configuration step with a large security benefit." }
    ]
  },
  "aes-256-gcm": {
    sections: [
      {
        heading: "How AES-256-GCM works in practice",
        body: [
          "In simple terms, AES-256-GCM takes three inputs: a secret 256-bit key, a unique value called a nonce or initialization vector, and the data to protect. It produces ciphertext plus a short authentication tag. To decrypt, the system needs the same key, the same nonce and the tag. If any byte of the ciphertext or tag has changed, decryption fails instead of returning altered data.",
          "The nonce must never be reused with the same key. Reusing it can seriously weaken the protection, so well-designed systems generate nonces carefully, often randomly or with a counter. GCM can also authenticate extra data that is not encrypted, such as a file header, so that metadata cannot be swapped without detection. These details are handled inside the implementation, not by the user."
        ],
        bullets: [
          "Inputs: key, unique nonce, data",
          "Outputs: ciphertext and authentication tag",
          "Any tampering causes decryption to fail",
          "Nonces must be unique for each encryption with a given key"
        ]
      },
      {
        heading: "AES-256-GCM compared with neighbouring options",
        body: [
          "AES is the block cipher; GCM is one mode of using it. Older modes such as CBC provide confidentiality but not built-in integrity, so they must be paired with a separate message authentication code to detect tampering. GCM combines both, which is why it is called authenticated encryption. Another widely used authenticated scheme is ChaCha20-Poly1305, often chosen on hardware without AES acceleration.",
          "For backups, authenticated encryption matters because a backup is only useful if it is both private and unaltered. Data Safeguard states that it uses AES-256-GCM encryption at rest. As with any encryption, its strength in practice also depends on how keys are generated, stored and protected, which is the domain of key management."
        ]
      }
    ],
    faqs: [
      { q: "What is a nonce in AES-GCM?", a: "A nonce, short for number used once, is a value that must be unique for every encryption performed with the same key. It does not need to be secret and is usually stored alongside the ciphertext. Its uniqueness is what keeps repeated encryptions of similar data from revealing patterns or weakening the authentication." },
      { q: "Does AES-256-GCM protect against ransomware?", a: "Not directly. Encryption protects backup contents from being read by unauthorized parties and reveals tampering, but ransomware usually works by encrypting or deleting your data and backups. Protection against that comes from separate, access-controlled and ideally immutable or offline backup copies, combined with monitoring and restricted credentials." },
      { q: "What happens if an AES-GCM encrypted backup is altered?", a: "Decryption fails. When the system decrypts the file, it recalculates the authentication tag from the ciphertext and key and compares it with the stored tag. If even a single bit of the ciphertext, the tag or any authenticated metadata has changed, the values will not match and a correct implementation refuses to return any data. That is useful behaviour for backups: rather than silently restoring tampered or damaged data, the problem is detected immediately. It also means you should keep more than one backup copy, so a damaged file does not leave you with nothing to restore." }
    ]
  },
  "key-management": {
    sections: [
      {
        heading: "Worked example: the key lifecycle for encrypted backups",
        body: [
          "A key goes through stages. It is generated using a secure random source. It is stored somewhere protected, such as a key management service or hardware security module, rather than beside the data. It is used to encrypt new backups for a period. It is rotated, meaning a new key takes over for new backups. Finally, once no backup encrypted with it remains, it can be destroyed.",
          "The tricky stage for backups is the gap between rotation and destruction. A backup encrypted a year ago still needs its original key to be read. If the old key is destroyed early, that backup becomes unreadable. A key management policy must therefore track which keys protect which backups and keep each key at least as long as the retention period of the data it protects."
        ],
        bullets: [
          "Generate keys securely",
          "Store keys separately from the encrypted data",
          "Rotate keys on a defined schedule",
          "Retain old keys as long as backups depend on them",
          "Destroy keys only when nothing still needs them"
        ]
      },
      {
        heading: "Common key management mistakes",
        body: [
          "The most frequent mistake is storing the key next to the data it protects, for example in the same bucket or the same configuration file as the backup location. Anyone who obtains one obtains both, and the encryption adds little. Another mistake is keeping keys in source code repositories, where they spread to every clone and may survive in history even after removal.",
          "A quieter mistake is losing keys. Teams sometimes rotate or clean up keys without checking what still depends on them, and only discover the problem during a restore. Clear ownership, written procedures and access logs reduce these risks. Data Safeguard's write-only handling of credentials and its audit log reflect similar principles for the secrets used to reach backup sources."
        ]
      }
    ],
    faqs: [
      { q: "What is envelope encryption?", a: "Envelope encryption uses two levels of keys. Data is encrypted with a data key, and the data key is then encrypted with a master key held in a key management system. Rotating the master key means re-encrypting only the small data keys, not all the data. It is a common pattern in cloud storage and backup systems." },
      { q: "Who should have access to encryption keys?", a: "As few people and systems as possible. Ideally, applications request cryptographic operations from a key management system and never see the raw master key at all. Human access should be limited, logged and reviewed. Consult your security team about any specific requirements that apply to your organization." },
      { q: "Should key management be part of a disaster recovery plan?", a: "Yes. If keys live only inside the environment that fails, encrypted backups may be impossible to read during recovery. The disaster recovery plan should state where keys are held, who can access them in an emergency and how that access is approved and logged. Test this as part of recovery drills, alongside the data restore itself." }
    ]
  },
  "write-only-credentials": {
    sections: [
      {
        heading: "Worked example: rotating a database password",
        body: [
          "A team stores the password for a backup user in their backup platform. Their security policy requires rotating it every quarter. With write-only credentials, the procedure is simple: create a new password on the database, enter it into the backup platform, which replaces the old value without ever displaying either one, then run a backup to confirm the new credential works, and finally revoke the old password on the database.",
          "At no point does anyone need to read the existing credential back from the platform. That is the key benefit. If a team member's account were compromised, the attacker could not harvest stored passwords by viewing settings pages, because those pages never reveal them. The rotation is also a natural moment to check the activity log and confirm who made the change."
        ],
        bullets: [
          "Create the new credential at the source",
          "Replace the stored value in the backup platform",
          "Run a backup to confirm it works",
          "Revoke the old credential at the source"
        ]
      },
      {
        heading: "How write-only credentials fit with least privilege",
        body: [
          "Write-only storage protects the secret after it has been entered, but it does not limit what the secret can do. If the stored credential is a database superuser, anyone who obtains it elsewhere still has full control. The two ideas work best together: give the backup system a dedicated account with only the permissions needed to read data for backups, then store that credential write-only.",
          "The same applies to cloud and repository sources. For Amazon S3 or DigitalOcean, create keys scoped to the buckets or resources being backed up. For GitHub, prefer tokens limited to the repositories involved. Data Safeguard states that credentials are write-only, which handles the storage side; scoping the credential tightly is the part each team controls at the source."
        ],
        bullets: [
          "Use a dedicated account for backups",
          "Grant read access only to what is backed up",
          "Rotate on a schedule and after staff changes"
        ]
      }
    ],
    faqs: [
      { q: "What if I forget which credential I entered?", a: "With write-only storage you cannot look it up in the platform, by design. Instead, treat the source system as the place of record: reset or create a new credential there, enter it into the backup platform and revoke the old one. Keeping credentials in a separate team password manager is another common practice." },
      { q: "Are write-only credentials the same as encryption?", a: "No. Encryption protects stored data from being read without the key. Write-only is an interface rule meaning the application never shows the stored secret back to users. A platform can, and ideally should, do both. Data Safeguard states that it uses AES-256-GCM encryption at rest and that credentials are write-only." },
      { q: "Where else are write-only credentials used?", a: "The pattern is common in deployment and automation tools, where secrets such as API keys and database passwords can be added to settings but not viewed afterwards. Password managers and secret stores take a related approach by controlling and logging who can reveal a secret. The shared idea is to reduce how often secrets are displayed." }
    ]
  },
  "multi-tenancy": {
    sections: [
      {
        heading: "An everyday analogy and a worked example",
        body: [
          "An apartment building is a useful analogy. Tenants share the structure, plumbing and front entrance, but each apartment has its own lock. Multi-tenant software works the same way: many customers share the same application and infrastructure, while each one should only ever see its own data. The quality of the locks, and how far apart the apartments are, is what separates strong designs from weak ones.",
          "Consider a backup service used by two agencies. Both log in to the same web application. When Agency A opens its backup history, the application must load only Agency A's records, and when Agency B downloads a file, it must be impossible for that request to return Agency A's data. Every query, file path and permission check has to respect that boundary."
        ],
        bullets: [
          "Shared: application code, servers and operations",
          "Separate: each tenant's data, users and settings",
          "Enforced: by every query, path and permission check"
        ]
      },
      {
        heading: "Questions to ask a multi-tenant backup provider",
        body: [
          "Because backups contain copies of your most important data, it is reasonable to ask how a provider separates tenants. Is customer data stored in shared tables with a tenant column, in separate schemas, or in separate databases? How are encryption keys separated? Can staff of the provider access tenant data, and is that access logged? How are users invited and removed from a tenant?",
          "Data Safeguard describes itself as a multi-tenant backup platform with a dedicated, isolated database per organization, per-role permissions, member invites and a complete audit log. For questions beyond those verified points, such as internal access procedures or specific contractual terms, contact sales to confirm. Asking these questions of any provider is part of normal due diligence."
        ],
        bullets: [
          "How is tenant data physically and logically separated?",
          "How are keys and credentials separated?",
          "Who can access tenant data, and is it logged?",
          "How are members invited and removed?"
        ]
      }
    ],
    faqs: [
      { q: "Why do SaaS products use multi-tenancy?", a: "Sharing infrastructure lets a provider operate one well-maintained system instead of many separate copies. Updates, monitoring and security fixes apply to everyone at once, and costs are spread across customers. The trade-off is that tenant separation must be designed and tested carefully, since a flaw could affect more than one customer." },
      { q: "Is an organization the same as a tenant?", a: "In many products, yes. The tenant is the unit that owns data and members, and the product may call it an organization, workspace or account. In Data Safeguard, each organization has its own dedicated, isolated database, so the organization is the boundary within which projects, backups and members live." },
      { q: "How does multi-tenancy affect plan limits?", a: "In a multi-tenant service, limits such as the number of databases, storage and members are usually applied per tenant, so each organization gets a defined share of the platform. Data Safeguard's plans are an example: Free includes 3 databases, 10 GB and 3 members; Pro includes 15, 250 GB and 15; Business includes 30, 500 GB and 50; and Enterprise is custom." }
    ]
  },
  "tenant-isolation": {
    sections: [
      {
        heading: "Worked example: how a cross-tenant bug happens",
        body: [
          "A typical isolation bug is surprisingly ordinary. An application has an endpoint that returns a backup record by its ID. The developer checks that the user is logged in, but forgets to check that the record belongs to the user's organization. A user who changes the ID in the URL can now view another organization's record. This class of bug is often called an insecure direct object reference.",
          "Defence in depth reduces the impact. If each organization's data lives in its own database, the application must first connect to the right database for the logged-in organization, so a forgotten check in one query is less likely to reach another tenant's records. Good designs still check ownership in code as well, because no single layer should be trusted to catch every mistake."
        ],
        bullets: [
          "Always check ownership as well as authentication",
          "Scope every query to the current tenant",
          "Use structural separation as an extra layer"
        ]
      },
      {
        heading: "Isolation beyond the database",
        body: [
          "Data isolation is the most discussed layer, but tenants share other things too. Background jobs might process work for several tenants on the same worker, so temporary files and memory must not leak between them. Storage paths for backup files must include the tenant boundary. Logs, caches, search indexes and email notifications all need the same care, because each is a place where one tenant's information could appear in another's view.",
          "Resource isolation also matters. If one tenant runs very large jobs, others should not be starved. Quotas and limits help here. Data Safeguard provides a dedicated, isolated database per organization and shows plan limits and storage usage in its Plan & Usage area, which are two of the visible ways the boundaries between organizations are expressed."
        ],
        bullets: [
          "Background workers and temporary files",
          "Storage paths and download links",
          "Logs, caches and notifications",
          "Compute and storage limits per tenant"
        ]
      }
    ],
    faqs: [
      { q: "How is tenant isolation tested?", a: "Common approaches include automated tests that try to access one tenant's data while logged in as another, code reviews focused on ownership checks, and independent security testing. Teams also review logs for unexpected cross-tenant access patterns. Testing should cover web pages, downloads and background processes, not only the main interface." },
      { q: "Does tenant isolation matter if I only have one organization?", a: "Yes, because the boundary that matters is between your organization and every other customer of the service. Even if you only ever see your own data, the strength of isolation determines whether other customers could ever see yours, so it is relevant to every user of a multi-tenant platform." },
      { q: "What is the noisy neighbour problem?", a: "It describes one tenant consuming so much shared capacity, such as processing time, network bandwidth or storage throughput, that other tenants on the same infrastructure experience slowdowns. It is a resource isolation issue rather than a data leak. Providers address it with quotas, rate limits and scheduling that keeps any one tenant from monopolizing shared resources." }
    ]
  },
  "role-based-access-control-rbac": {
    sections: [
      {
        heading: "Worked example: a role plan for a backup platform",
        body: [
          "Consider a 12-person engineering team. Two platform leads manage billing, members and access settings. Six engineers create and edit backup schedules for the projects they work on. Two on-call engineers need to view backup history and download backups during incidents. Two people from finance and compliance only need to read reports and the audit log.",
          "Instead of setting permissions for each person, the team defines four roles that match these groups and assigns each member to one. When someone joins the on-call rotation, they get the on-call role; when they leave, it is removed. The access review becomes a short question: is each person in the right role? That is the practical value of RBAC."
        ],
        bullets: [
          "Admins: billing, members and access control",
          "Engineers: manage backups for their projects",
          "On-call: view history and download for restores",
          "Auditors: read reports and audit log"
        ]
      },
      {
        heading: "Common RBAC mistakes",
        body: [
          "The first mistake is giving everyone the administrator role because it is easier. It removes every safeguard and makes the audit log the only line of defence. The second is role explosion, where a new role is created for every special case until nobody understands the set. A handful of well-named roles with clear purposes is easier to review and harder to misconfigure.",
          "A third mistake is forgetting to remove roles. People change teams and projects, and permissions that made sense last year may no longer apply. Schedule periodic reviews and tie role changes to joining, moving and leaving. Data Safeguard provides per-role permissions, an Access Control area, member invites and an audit log, which together support this kind of routine review."
        ],
        bullets: [
          "Avoid making everyone an administrator",
          "Keep the number of roles small and named clearly",
          "Review assignments when people change roles or leave"
        ]
      }
    ],
    faqs: [
      { q: "What is the difference between a role and a permission?", a: "A permission allows one specific action, such as downloading a backup or inviting a member. A role is a named bundle of permissions that matches a job function. Users are given roles, and roles carry permissions, so changing what a job function can do means editing one role instead of many individual users." },
      { q: "How often should role assignments be reviewed?", a: "Many teams review at a regular interval, such as quarterly, and also whenever someone joins, changes team or leaves. The right frequency depends on how sensitive the data is and how often people move. Consult your security or compliance team if your organization has a specific requirement." },
      { q: "Who should be allowed to download backups?", a: "Only people who genuinely need to restore data, such as on-call engineers or database administrators. A downloaded backup is a complete copy of potentially sensitive data that leaves the controls of the backup platform, so this permission deserves more care than viewing history or editing schedules. Grant it through a specific role, review the list of holders regularly and check download activity in the audit log as part of those reviews." }
    ]
  },
  "least-privilege": {
    sections: [
      {
        heading: "Worked example: least privilege for a backup source",
        body: [
          "A team wants to back up a PostgreSQL database. The quick option is to give the backup system the main administrative account. The least-privilege option is to create a dedicated user that can connect and read the tables in scope, but cannot write, drop tables or change other users. If the backup credential ever leaked, the damage would be limited to reading data, not destroying it.",
          "The same reasoning applies elsewhere. For an Amazon S3 source, a key that can list and read one bucket is safer than an account-wide key. For GitHub, a token scoped to the repositories being backed up is safer than a token that can administer the whole organization. Each step takes a few extra minutes and removes a large category of risk."
        ],
        bullets: [
          "Databases: dedicated read-only backup user",
          "Object storage: keys scoped to specific buckets",
          "Repositories: tokens limited to the repositories in scope"
        ]
      },
      {
        heading: "Least privilege for people as well as systems",
        body: [
          "Least privilege applies to team members too. Not everyone who views backup history needs to change schedules, and not everyone who edits schedules needs to invite members or change billing. Separating these abilities limits what a single compromised account can do and reduces the chance of an honest mistake, such as deleting the wrong project.",
          "A helpful technique is to start new members with the most limited role that lets them do their job and raise it only when there is a clear need. Temporary elevation for incidents, followed by removal, is better than permanent broad access. Data Safeguard supports per-role permissions and member invites, and its audit log gives a record to check whether access is used as expected."
        ],
        bullets: [
          "Start new members with minimal access",
          "Grant extra access for a specific need",
          "Remove elevated access when the need ends"
        ]
      }
    ],
    faqs: [
      { q: "Does a backup user need write access to the source?", a: "For taking backups, usually not; reading data is enough for most logical backup methods, though some databases require specific additional privileges to obtain a consistent view. Restores are different, because they write data. Many teams use a separate, more privileged account only for restores, used under supervision." },
      { q: "How do I find excessive permissions?", a: "Compare what each account and role is allowed to do with what it actually does. Audit logs and activity logs show actual use. Permissions that are never exercised over several review periods are candidates for removal. Review service accounts and tokens as well as human users, since they are easy to forget." },
      { q: "How does least privilege relate to RBAC?", a: "RBAC is a mechanism and least privilege is a principle. RBAC groups permissions into roles that are assigned to users. Least privilege says each of those roles should contain only the permissions its holders need. A system can use RBAC and still violate least privilege if roles are too broad, so the two work best together: well-designed roles that are intentionally narrow, assigned to the right people and reviewed over time." }
    ]
  },
  "audit-log": {
    sections: [
      {
        heading: "Worked example: investigating an unexpected change",
        body: [
          "On Monday morning a team notices that the retention period for their production project dropped from 30 days to 3 days over the weekend, and older backups have already been pruned. The first question is who changed it and when. An audit log answers that directly: it shows that a particular member changed the retention setting on Saturday evening.",
          "From there the investigation has a clear path. Was the change intentional and simply not communicated? Was the member's account compromised, in which case other entries from that session need review? Without an audit log, the team would be left guessing, and every member would be a suspect. With one, the review takes minutes and the outcome can be documented."
        ],
        bullets: [
          "Identify who made the change and when",
          "Check other actions from the same account and time",
          "Decide whether the change was a mistake or misuse",
          "Record the outcome and any process change"
        ]
      },
      {
        heading: "What a good audit log entry contains",
        body: [
          "A useful audit entry answers who, what, when, where and to which object. Who is the user or service account that acted. What is the action, such as invited a member, changed a schedule or downloaded a backup. When is a precise timestamp with time zone. Where may include the source address or session. The object is the specific project, backup or member affected.",
          "Equally important is what the log should not contain: secrets such as passwords or tokens should never appear in audit entries. Logs should also be protected from editing by the people whose actions they record. Data Safeguard provides a complete activity and audit log in its Audit Log area, which teams can use as part of regular access reviews."
        ],
        bullets: [
          "Actor, action, timestamp, source and target object",
          "No secrets recorded in the log",
          "Protected from modification by ordinary users"
        ]
      }
    ],
    faqs: [
      { q: "Who should review the audit log?", a: "Typically a team lead, security owner or administrator who is not the only person being monitored. Reviews can be routine, such as a monthly scan for unusual actions, or triggered by incidents. Restricting who can view the log is also sensible, since it can reveal sensitive operational detail." },
      { q: "What events in a backup platform are most important to audit?", a: "Changes to schedules and retention, deletion of projects or backups, backup downloads and restores, credential updates, and changes to members and roles. These are the actions that could cause data loss or exposure, so they deserve the closest attention during reviews." },
      { q: "Can an audit log help after a security incident?", a: "Yes, it is often the main source of facts. After a suspected account compromise, the audit log shows what the account did, which settings it changed, what data it downloaded and when activity started and stopped. That timeline helps decide what needs to be reversed, which credentials need rotating and what must be reported internally. It is far easier to answer those questions when the log already exists than to reconstruct events afterwards." }
    ]
  },
  "activity-log": {
    sections: [
      {
        heading: "Worked example: using the activity log during an incident",
        body: [
          "An on-call engineer receives an email alert that the nightly MongoDB backup failed. Before digging into the database, they open the activity log for the project. It shows that earlier in the day a colleague updated the source credential. The likely cause is now obvious: the new credential is wrong or lacks permissions. The engineer contacts the colleague, the credential is corrected and a manual check confirms the next run succeeds.",
          "Without that timeline, the engineer might have spent an hour checking network rules, disk space and database health. Activity logs are valuable precisely because most failures follow a change. Reading the recent history first is one of the quickest diagnostic habits a team can adopt."
        ],
        bullets: [
          "Check recent changes before deep technical investigation",
          "Correlate the failure time with configuration changes",
          "Contact the person who made the change for context"
        ]
      },
      {
        heading: "How the activity log complements backup history and alerts",
        body: [
          "A backup platform produces several kinds of records. Backup history shows each job: when it ran, whether it succeeded and how large the output was. Alerts notify people when something needs attention. The activity log shows what people did: who changed settings, invited members or downloaded files. Each answers a different question, and they are most useful together.",
          "For example, a weekly summary might show backup sizes dropping sharply. Backup history confirms the drop began on a particular day, and the activity log shows a source configuration change that same day. In Data Safeguard these views correspond to Backup History, email alerts and the weekly digest, and the Audit Log area, which together give a full picture."
        ]
      }
    ],
    faqs: [
      { q: "How long should activity logs be kept?", a: "Long enough to cover the period in which problems are usually discovered and any review cycles you run. For many teams that means at least several months. If your organization has specific record-keeping obligations, consult your compliance team about the period that applies." },
      { q: "Should automated actions appear in the activity log?", a: "It is helpful when they do, clearly marked as automated. Seeing scheduled jobs, automatic pruning and system notifications alongside human actions makes timelines easier to read. The key is that each entry identifies whether a person or the system acted, so responsibility is never ambiguous." },
      { q: "What is a good habit for reading an activity log?", a: "Read it in context rather than line by line. Start with the time window around the event you care about, filter to the relevant project or member, and look for changes that came just before a failure or unexpected result. Note patterns as well as single entries: a burst of setting changes late at night, a member who suddenly downloads many backups, or repeated failed actions can all deserve a closer look. Many teams also schedule a short, regular review of recent activity so that unusual entries are noticed even when nothing has visibly gone wrong. That habit turns the log from an investigation tool into an early-warning tool." }
    ]
  },
  "single-sign-on-sso": {
    sections: [
      {
        heading: "Worked example: the life of an SSO account",
        body: [
          "A new engineer joins a company that uses an identity provider for SSO. On their first day, IT creates one account for them. When they open the backup platform and choose to sign in with the company identity, they are authenticated by the identity provider and arrive already signed in, with no separate password to create or remember.",
          "Two years later the engineer leaves. IT disables the single identity account, and from that moment the engineer can no longer sign in to any connected application, including the backup platform. This central off-switch is one of the strongest arguments for SSO. Without it, someone must remember to remove the person from every tool individually, and forgotten accounts are a common source of risk."
        ],
        bullets: [
          "One identity created at joining",
          "Sign-in delegated to the identity provider",
          "One central switch removes access at leaving"
        ]
      },
      {
        heading: "Rolling out SSO for a team",
        body: [
          "Introducing SSO is usually straightforward but benefits from a plan. Confirm which identity provider your organization uses, test sign-in with a small group, and then move everyone over. Decide what happens to existing password-based accounts, and keep at least one emergency administrator path documented in case the identity provider itself is unavailable.",
          "Also remember that SSO handles authentication, not authorization. It confirms who someone is, but the application still decides what they may do. Roles should still be assigned carefully inside each tool. Data Safeguard supports Google OAuth SSO, and its Enterprise plan lists SSO/SAML; contact sales to confirm details for a specific identity provider."
        ],
        bullets: [
          "Identify your identity provider",
          "Pilot with a small group first",
          "Plan emergency access if the provider is down",
          "Keep roles and permissions configured in each app"
        ]
      }
    ],
    faqs: [
      { q: "What happens if the identity provider has an outage?", a: "Users who depend on it may be unable to sign in to connected applications until it recovers. That is why many organizations keep a documented emergency access procedure for critical tools. Consider this when planning incident response, since an outage that blocks sign-in could also block a restore." },
      { q: "Does SSO make passwords irrelevant?", a: "It reduces the number of passwords, but the identity provider account becomes very valuable, so it must be protected with a strong password and multi-factor authentication. SSO concentrates risk in one place in exchange for easier, more consistent control." },
      { q: "What is the difference between SSO and a shared login?", a: "A shared login is one username and password used by several people, which makes it impossible to tell who did what and hard to remove a single person's access. SSO is the opposite: each person has their own identity, managed centrally, and uses it to sign in to many applications. Every action can be traced to an individual in audit logs, and access can be removed for one person without affecting anyone else. Shared logins should generally be avoided for tools that touch sensitive data, including backup platforms, and replaced with individual accounts and roles." }
    ]
  },
  "saml": {
    sections: [
      {
        heading: "Worked example: a SAML login step by step",
        body: [
          "A user opens a company application, called the service provider, and clicks sign in. The application creates a SAML authentication request and redirects the browser to the identity provider. The identity provider checks the user's credentials, often with multi-factor authentication, then builds a signed assertion stating who the user is and sometimes which groups they belong to.",
          "The browser carries the assertion back to the application, which verifies the signature using the identity provider's certificate. If the signature is valid and the assertion has not expired, the user is signed in. Notice that the application never sees the user's password; it only trusts the signed statement. This is why certificate handling and clock accuracy matter in SAML setups."
        ],
        bullets: [
          "Application sends an authentication request",
          "Identity provider authenticates the user",
          "Identity provider returns a signed assertion",
          "Application verifies the signature and signs the user in"
        ]
      },
      {
        heading: "Common SAML configuration pitfalls",
        body: [
          "Many SAML problems come from small mismatches. The entity ID or callback URL configured in the identity provider must exactly match what the application expects. The certificate used to sign assertions eventually expires, and if nobody rotates it in time, every user is locked out on the same day. Clock differences between systems can make assertions appear expired or not yet valid.",
          "Attribute mapping is another source of confusion. The application might expect an email address in one attribute while the identity provider sends it in another. Write down the agreed values and keep them with your access documentation. Data Safeguard lists SSO/SAML as part of its Enterprise plan; contact sales to confirm the specific setup steps and supported identity providers."
        ],
        bullets: [
          "Mismatched entity IDs or callback URLs",
          "Expired signing certificates",
          "Clock differences between systems",
          "Incorrect attribute mapping"
        ]
      }
    ],
    faqs: [
      { q: "What is a SAML assertion?", a: "It is an XML document issued and digitally signed by the identity provider that states facts about a user, such as their identity, when they authenticated and optional attributes like email or group membership. The service provider trusts the assertion because it can verify the signature." },
      { q: "What is IdP-initiated login?", a: "In IdP-initiated login, the user starts at the identity provider's portal and clicks an application tile, and the identity provider sends an assertion to the application without a prior request. It is convenient but needs careful configuration, which is why some organizations prefer SP-initiated flows." },
      { q: "How does SAML relate to user provisioning?", a: "SAML handles sign-in: it tells an application who the user is at the moment they log in. It does not by itself create, update or remove accounts ahead of time. Some setups create an account automatically at first login, known as just-in-time provisioning, while others use a separate provisioning standard to keep accounts in sync with the identity provider. Either way, plan how roles are assigned and how access is removed when someone leaves, since disabling a user in the identity provider stops future sign-ins but may not remove the account record inside each application." }
    ]
  },
  "oauth": {
    sections: [
      {
        heading: "Worked example: signing in with Google through OAuth",
        body: [
          "When a user clicks a Sign in with Google button, the application redirects the browser to Google with a request describing what it needs, usually basic profile and email information. Google asks the user to sign in, if they are not already, and may show a consent screen. Google then redirects back to the application with a short-lived authorization code.",
          "The application exchanges that code directly with Google for tokens, and uses them to learn who the user is. Strictly speaking, the identity layer used for sign-in is OpenID Connect, which is built on top of OAuth 2.0. The user's Google password never reaches the application, and the access granted is limited to the scopes the user approved."
        ],
        bullets: [
          "Application redirects the user to the provider",
          "User authenticates and consents",
          "Provider returns a short-lived code",
          "Application exchanges the code for tokens"
        ]
      },
      {
        heading: "OAuth compared with SAML and API tokens",
        body: [
          "OAuth and SAML both avoid sharing passwords with applications, but they come from different traditions. SAML is an older, XML-based standard focused on enterprise single sign-on. OAuth was designed for delegated authorization, letting one application act on a user's behalf with limited permissions, and OpenID Connect adds identity on top. Many consumer and developer tools use OAuth-based sign-in, while many enterprises still standardize on SAML.",
          "Personal API tokens are a simpler, related idea: a long-lived secret that grants access to an account. They are easy to use but must be stored and rotated carefully. Data Safeguard supports Google OAuth SSO for signing in, and lists SSO/SAML on the Enterprise plan. Credentials for backup sources are a separate matter and are stored write-only."
        ]
      }
    ],
    faqs: [
      { q: "What is the difference between OAuth and OpenID Connect?", a: "OAuth 2.0 is a framework for granting limited access to resources. OpenID Connect is a layer on top of it that standardizes how an application learns who the user is, using an ID token. Sign in with a provider buttons usually rely on OpenID Connect, even when they are informally described as OAuth." },
      { q: "Can I revoke access granted through OAuth?", a: "Yes. Most providers let users and administrators view and revoke the applications that have been granted access. Revoking access stops future token use, though the application may still hold data it already obtained. Removing a user from your identity provider also stops new sign-ins." },
      { q: "What is an OAuth access token versus a refresh token?", a: "An access token is a short-lived credential an application presents to call an API on the user's behalf. A refresh token is a longer-lived credential used to obtain new access tokens without asking the user to sign in again. Because refresh tokens last longer, they must be stored securely and revoked when no longer needed. Short access token lifetimes limit the damage if one leaks, while the refresh mechanism keeps the experience smooth for users. When you remove an application's access in your provider's settings, its refresh tokens should stop working, which cuts off future access." }
    ]
  },
  "storage-quota": {
    sections: [
      {
        heading: "Worked example: forecasting when you will hit a quota",
        body: [
          "A team has a 250 GB storage allowance. Their nightly compressed database backup is about 6 GB, and they keep 30 daily copies, so dailies use roughly 180 GB. They also keep four weekly copies for longer, adding about 24 GB. Total usage is around 204 GB, which leaves about 46 GB of headroom.",
          "If the database grows by 10 percent each quarter, each backup grows too, and so does the total, because every retained copy gets bigger. Within a few quarters the team will cross the limit unless they act. Doing this arithmetic early lets them choose calmly between shortening retention, excluding rebuildable data or moving to a larger plan, instead of reacting to a warning email."
        ],
        bullets: [
          "Usage roughly equals backup size multiplied by retained copies",
          "Growth multiplies across every retained copy",
          "Forecast quarterly to avoid surprises"
        ]
      },
      {
        heading: "Responding to a storage-quota warning",
        body: [
          "A quota warning is a prompt to review, not a reason to delete backups hastily. Start by finding which projects use the most space and whether that matches their importance. Check for backups of data that no longer matters, such as decommissioned databases. Look at whether retention periods are longer than your policy actually requires.",
          "Avoid the tempting shortcut of deleting the oldest backups across everything at once. Those may be your only protection against slow, silent corruption. Make targeted changes, document them, and watch the next few runs. Data Safeguard sends storage-quota warnings by email and shows current usage in Plan & Usage, and its plans state storage amounts: 10 GB on Free, 250 GB on Pro and 500 GB on Business, with Enterprise custom."
        ],
        bullets: [
          "Identify the largest projects first",
          "Remove backups of decommissioned sources deliberately",
          "Align retention with the written policy",
          "Consider a larger plan if the data genuinely needs it"
        ]
      }
    ],
    faqs: [
      { q: "Do compressed backups count less toward a quota?", a: "Quotas generally count the stored size, so compressed backups use less of it than uncompressed ones. How much less depends on the data. Text-heavy database dumps often compress well, while already-compressed content such as images or archives barely shrinks. Measure your own backups to plan accurately." },
      { q: "Should I set my own internal limits below the quota?", a: "Many teams do, treating a level below the hard limit as the point where they review usage. This leaves room for unexpected growth, such as a one-off large backup, without risking failed jobs. Warnings from the platform then act as a second safety net rather than the first." },
      { q: "Does a storage quota include all retained copies?", a: "Generally, a storage quota counts everything stored against the account, which for backups means every retained copy across all projects, not only the latest one. That is why retention settings have such a strong effect on usage. Check the Plan & Usage view or equivalent regularly to see where space is going. If usage keeps climbing, compare each project's retention with the written policy before deciding whether a larger plan is genuinely needed." }
    ]
  },
  "object-storage": {
    sections: [
      {
        heading: "Worked example: how a backup lands in object storage",
        body: [
          "A nightly job produces a compressed database dump. Rather than writing it to a server's disk, the job uploads it as a single object into a bucket, with a key such as a project name followed by the date. Large files are often uploaded in parts and assembled by the storage service, so an interrupted upload can resume rather than start over.",
          "Later, retention rules or lifecycle policies decide when old objects are deleted or moved to cheaper storage classes. To restore, someone downloads the object by its key. Because each backup is a separate, complete object, there is no file system to corrupt and no server to maintain. That simplicity is a large part of why object storage has become a common home for backups."
        ],
        bullets: [
          "Backups are uploaded as whole objects with descriptive keys",
          "Large uploads are often split into parts",
          "Lifecycle rules can expire or move older objects",
          "Restores download objects by key"
        ]
      },
      {
        heading: "Object storage compared with file and block storage",
        body: [
          "Block storage presents raw disk volumes to a server, which formats them with a file system; it is fast and suited to running databases. File storage offers shared folders over a network. Object storage exposes a simple interface over HTTP for storing and retrieving whole objects, scaling to very large amounts of data at relatively low cost, but objects are generally replaced rather than edited in place.",
          "For backups, those trade-offs usually favour object storage: backups are written once, read rarely and replaced by newer copies, which matches the object model. Data Safeguard lists Amazon S3 among its sources and shows Google Drive and DigitalOcean as storage targets in the app. Contact sales to confirm specific storage configuration options for your plan."
        ]
      }
    ],
    faqs: [
      { q: "What is a storage class?", a: "Many object storage services offer classes with different prices and access characteristics, such as frequently accessed, infrequently accessed and archive tiers. Cheaper classes may charge more to retrieve data or take longer to return it. Older backups that are rarely needed are common candidates for lower-cost classes." },
      { q: "Is object storage S3-compatible everywhere?", a: "Many providers offer an interface compatible with the Amazon S3 API, which allows tools written for S3 to work with them. Compatibility varies in detail, though, so features such as versioning, object locking or lifecycle rules may behave differently. Check the specific provider's documentation before relying on a feature." },
      { q: "What is object locking?", a: "Object locking is a feature offered by some object storage services that prevents an object from being deleted or overwritten for a set period, even by users with broad permissions in some modes. It is one way to create immutable backups that ransomware or a compromised account cannot remove before the lock expires. Locking must be planned carefully, because locked data also cannot be removed early by mistake-correcting administrators, and it continues to use storage until the period ends. Support and behaviour vary between providers, so check the documentation for the service you use before relying on it." }
    ]
  },
  "s3-bucket": {
    sections: [
      {
        heading: "Worked example: the accidental overwrite",
        body: [
          "A web application stores user uploads in an S3 bucket. A deployment bug causes the application to write a blank placeholder over thousands of existing images with the same keys. The bucket's high durability does nothing to help, because S3 faithfully stored exactly what it was told to store. If versioning was off and no separate backup exists, the original images are gone.",
          "Two safeguards change the outcome. With versioning enabled, previous versions of each object are retained and can be recovered, although restoring thousands of objects still takes scripting. With a separate scheduled backup of the bucket kept in another location, the team can recover even if versioning was misconfigured or the bucket itself was deleted. The two protections complement each other."
        ],
        bullets: [
          "Durability does not protect against bad writes or deletions",
          "Versioning keeps previous object versions",
          "A separate backup covers bucket deletion and account problems"
        ]
      },
      {
        heading: "Planning a backup policy for S3 data",
        body: [
          "Start by deciding which buckets matter. Some hold irreplaceable user content, while others hold logs or build artifacts that can be regenerated. Back up the first category on a schedule that matches how quickly new data arrives, and decide whether the backup should be kept in a different account or provider so that a single compromised credential cannot remove both copies.",
          "Use a credential scoped to read only the buckets in scope, and consider how deleted objects should be handled: should a deletion in the source also remove the object from the backup immediately, or only after a retention period? Data Safeguard lists Amazon S3 as a source and schedules backups with cron and per-project retention, with credentials stored write-only."
        ],
        bullets: [
          "Classify buckets by how replaceable their data is",
          "Keep backups outside the source account where practical",
          "Use read-only, bucket-scoped credentials",
          "Decide how long deleted objects remain recoverable"
        ]
      }
    ],
    faqs: [
      { q: "Is S3 versioning a backup?", a: "Versioning is a useful protection against overwrites and accidental deletions, but it lives inside the same bucket and account. Someone with sufficient permissions can still delete versions or the bucket, and a compromised account affects both. A separate backup in another location is still recommended for important data." },
      { q: "How are S3 buckets named?", a: "Bucket names follow rules set by the provider, such as allowed characters and length, and in Amazon S3 general purpose bucket names must be globally unique. Choose names that identify the owner and purpose without exposing sensitive information, since bucket names can appear in URLs and logs." },
      { q: "Should public access be blocked on buckets that hold backups?", a: "Yes. Backup buckets should never be publicly readable, because they contain complete copies of data. Most providers offer account-level and bucket-level settings that block public access, and enabling them is a simple, effective safeguard. Combine that with narrowly scoped credentials and logging so you can see who accesses backup objects. Review these settings after any infrastructure change, because a new bucket or policy created in a hurry is a common way for public access to slip back in." }
    ]
  },
  "data-durability": {
    sections: [
      {
        heading: "Worked example: durable storage, lost data",
        body: [
          "A team stores its only database backups in an object storage bucket advertised as extremely durable. One day a script with the wrong path runs a recursive delete and removes every backup. The storage service did exactly what it promised: it never lost data through hardware failure. It also obeyed a valid deletion request immediately. The data is gone despite the excellent durability figure.",
          "This example shows what durability measures. It describes the likelihood that stored data survives physical failures such as disks, servers or devices breaking. It says nothing about human mistakes, malicious deletion, software bugs or account loss. Those risks are addressed by separate backups, versioning, access control and immutability, not by the storage layer's redundancy."
        ],
        bullets: [
          "Durability covers hardware and media failure",
          "It does not cover deletion, overwrites or account loss",
          "Combine durable storage with independent backups"
        ]
      },
      {
        heading: "How durability is achieved and how it relates to other terms",
        body: [
          "Storage systems achieve durability through redundancy. Replication keeps several full copies of data on different devices or sites. Erasure coding splits data into pieces with extra parity pieces, so the original can be rebuilt even if some pieces are lost, using less space than full copies. Background processes check stored data and repair damaged pieces before too many fail.",
          "Durability is often confused with availability, which is about whether you can reach data right now, and with integrity, which is about whether the data is correct. A system can be durable but temporarily unavailable, or available but serving corrupted data that was written incorrectly. A good backup design considers all three, together with the separation and history that only backups provide."
        ]
      }
    ],
    faqs: [
      { q: "How should I read durability figures from providers?", a: "Treat them as a statement about hardware-related loss within the provider's systems under normal operation, as defined in the provider's own documentation. They do not cover deletions you request, account suspension, or errors in your own software. Read the exact definition before using such numbers in planning." },
      { q: "Does storing backups with two providers improve durability?", a: "It reduces dependence on any single provider, which protects against risks that durability figures do not cover, such as account problems, provider-wide incidents or billing issues. It also adds complexity and cost, so many teams keep a second copy only for their most important data." },
      { q: "How should durability factor into a backup policy?", a: "Use durability to choose where backups are stored, not to decide whether to back up. A highly durable storage service is a sensible destination because you do not want the backup itself lost to hardware failure. The policy should then add what durability cannot provide: retained history to recover from mistakes and corruption, copies outside the primary account or provider for the most important data, restricted credentials so a single compromised key cannot delete everything, and regular restore tests. Put simply, durable storage keeps the bytes you stored safe, while the backup policy makes sure the right bytes, from the right point in time, are available when needed." }
    ]
  },
  "data-integrity": {
    sections: [
      {
        heading: "Worked example: silent corruption discovered late",
        body: [
          "A storage bug causes a small number of rows in an orders table to be written with corrupted values. Nobody notices for nine days, until an accountant finds totals that do not add up. By then, every nightly backup from the past nine days contains the same corrupted rows, because backups faithfully copy whatever the source holds. If retention is only seven days, there is no clean copy left.",
          "If the team keeps 30 days of backups, they can restore an older copy to a temporary database, extract the affected rows and correct them. This scenario is why integrity and retention are closely connected. Integrity checks aim to catch damage early, and longer retention provides a safety net when they do not."
        ],
        bullets: [
          "Backups copy corruption as faithfully as good data",
          "Late discovery requires older clean copies",
          "Retention length is part of integrity protection"
        ]
      },
      {
        heading: "Integrity checks to build into a backup routine",
        body: [
          "Integrity can be checked at several points. At the source, databases offer their own consistency checks and constraints that reject invalid data. During the backup, checksums can be recorded so later damage to the file is detectable. In storage, authenticated encryption such as AES-256-GCM reveals tampering because decryption fails when data has been altered.",
          "During restore tests, application-level checks confirm that the restored data makes sense: totals match, references between tables resolve and recent records are present. No single check covers everything. Data Safeguard states that jobs run and verify automatically and that it uses AES-256-GCM encryption at rest; application-level checks remain something each team designs for its own data."
        ],
        bullets: [
          "Source: constraints and database consistency checks",
          "Backup file: checksums recorded at creation",
          "Storage: authenticated encryption detects tampering",
          "Restore: application-level sanity checks"
        ]
      }
    ],
    faqs: [
      { q: "What is the difference between data integrity and data quality?", a: "Integrity is about data remaining accurate and unaltered compared with what was intended to be stored, protected against corruption or tampering. Quality is broader and covers whether the data was correct, complete and useful in the first place. A backup can preserve perfect integrity of poor-quality data." },
      { q: "Can integrity problems be caught automatically?", a: "Many can. Checksums detect changed files, authenticated encryption detects tampering, and scheduled restore tests with simple queries detect missing or implausible data. Logical errors introduced by application bugs are harder, because the data is technically valid. Monitoring key business totals over time helps catch those." },
      { q: "Can access control protect data integrity?", a: "Yes, it is one of the main defences. Many integrity problems are caused by people or systems changing data they should not be able to change, whether by mistake or on purpose. Limiting write access to production data, using separate accounts for backups and restores, and recording changes in an audit log all reduce the chance of unwanted modification and make it easier to find the cause when it happens. Backups then provide the way back if something still goes wrong, as long as retention keeps a clean copy from before the change." }
    ]
  },
  "checksum": {
    sections: [
      {
        heading: "Worked example: checking a downloaded backup",
        body: [
          "An engineer downloads a 4 GB backup file to restore it on a new server. Before starting the restore, they compute a SHA-256 hash of the downloaded file and compare it with the hash recorded when the backup was created. If the two values match, the file is almost certainly identical to the original. If they differ, the download was interrupted or the file was damaged, and restoring it would waste time or produce broken data.",
          "The comparison takes a minute and can save hours. It is especially useful when files cross several systems, such as from storage to a laptop to a server. On most systems, standard commands such as sha256sum produce the value, and the important habit is recording the expected value somewhere separate from the file itself."
        ],
        bullets: [
          "Record the checksum when the backup is created",
          "Recompute it after every transfer",
          "Do not restore a file whose checksum does not match"
        ]
      },
      {
        heading: "Checksums compared with related integrity tools",
        body: [
          "A checksum detects accidental change. A cryptographic hash such as SHA-256 detects change in a way that is also very hard to fake deliberately. A message authentication code, or the authentication tag in AES-GCM, goes one step further: it can only be produced by someone holding the secret key, so an attacker who alters a file cannot simply recompute a matching value.",
          "Each tool fits a different job. Simple checksums such as CRC32 are fast and suit detecting transmission errors. Cryptographic hashes suit verifying downloads and deduplicating data. Authenticated encryption suits protecting stored backups against tampering. Data Safeguard states that it uses AES-256-GCM encryption at rest, which includes authentication; separate hashes remain a good habit for files once they are downloaded."
        ],
        bullets: [
          "CRC-style checksums: fast, catch accidental errors",
          "Cryptographic hashes: hard to forge, good for verification",
          "Authentication tags: require the key, detect deliberate tampering"
        ]
      }
    ],
    faqs: [
      { q: "Where should I store expected checksums?", a: "Somewhere separate from the backup files themselves, such as a backup catalog, a database or a signed manifest. If the checksum is stored in the same place as the file, anyone or anything that damages the file could also change or delete the checksum, making the comparison meaningless." },
      { q: "Do checksums work on compressed or encrypted files?", a: "Yes. A checksum applies to whatever bytes it is computed over. Just be consistent: compare the checksum of the compressed or encrypted file with one computed on that same form, not with a checksum of the original uncompressed data." },
      { q: "What does it mean when two files have the same checksum?", a: "For a strong cryptographic hash such as SHA-256, matching values mean the files are, for all practical purposes, identical. For weaker checksums, different files can occasionally produce the same value by chance, and some older algorithms can be deliberately manipulated to produce matches. Choose the algorithm according to whether you only need to detect accidental errors or also need protection against intentional tampering. For backups, SHA-256 is a widely used default." }
    ]
  },
  "logical-backup": {
    sections: [
      {
        heading: "Worked example: moving a database with a logical backup",
        body: [
          "A team wants to move a MySQL database from an old server to a new managed service running a newer version. Copying data files directly would be risky, because internal file formats can differ between versions and platforms. Instead they take a logical backup, a file of SQL statements that recreates the tables and inserts the rows, and load it on the new service.",
          "Along the way they discover two warnings about deprecated syntax and fix them before cutover. The process takes longer than copying files would, but it works across versions and gives the team a readable artifact they can inspect. This portability is the main reason logical backups are the default choice for small and medium databases."
        ],
        bullets: [
          "Works across versions and many platforms",
          "Produces readable output that can be inspected",
          "Loads more slowly than copying files for large data"
        ]
      },
      {
        heading: "Logical backups in a backup policy",
        body: [
          "A policy that relies on logical backups should state which databases, schemas or collections are included and how consistency is ensured. Many tools can take a consistent snapshot of the data using a transaction or similar mechanism while the database runs, but this depends on the engine and storage settings, so confirm it for each source rather than assuming it.",
          "The policy should also cover objects that are easy to forget, such as users and permissions, stored procedures and scheduled events, which some dump options include and others skip. Restore tests are the best way to find gaps. Data Safeguard lists MySQL, PostgreSQL and MongoDB as sources with scheduled backups, retention per project and automatic verification; contact sales to confirm the exact backup format used for each source."
        ],
        bullets: [
          "List the databases and objects in scope",
          "Confirm how consistency is achieved for each engine",
          "Check that users, routines and events are covered",
          "Prove the result with regular restore tests"
        ]
      }
    ],
    faqs: [
      { q: "Can I restore only part of a logical backup?", a: "Often yes. Because the backup describes tables or collections individually, tools can usually restore selected objects, and in plain SQL files it is possible to extract specific sections. This makes logical backups convenient for recovering a single dropped table without touching the rest of the database." },
      { q: "Do logical backups take longer to restore than physical ones?", a: "Usually, for large databases. A logical restore has to insert every row and rebuild every index, while a physical restore copies files that already contain the data in its final form. For small databases the difference may not matter, but for large ones it can dominate recovery time." },
      { q: "Are logical backups human-readable?", a: "Many are. SQL dumps are plain text statements that can be opened in an editor, searched and even edited before restoring, though very large files are awkward to handle. Some tools use compressed or custom binary formats for speed and flexibility, which still describe logical objects but need the matching tool to read them. Either way, treat the contents as sensitive data." }
    ]
  },
  "physical-backup": {
    sections: [
      {
        heading: "Worked example: when a physical backup saves hours",
        body: [
          "A team runs a large PostgreSQL database. A logical restore during their last test took many hours, mostly spent rebuilding indexes, which is well beyond their recovery time objective. They add a physical backup that copies the database's data directory using the engine's supported base-backup method, together with the logs needed to make the copy consistent.",
          "In the next drill, they restore the physical copy onto a server with the same major version and start the database. It is ready far sooner, because indexes and data are already in their final on-disk form. The team keeps logical backups too, for portability and single-table recovery, and uses the physical backup as the fast path for full recovery."
        ],
        bullets: [
          "Physical restores skip rebuilding data and indexes",
          "They require a compatible version and platform",
          "Use the engine's supported method, not a raw file copy of a running server"
        ]
      },
      {
        heading: "Physical and logical backups side by side",
        body: [
          "Physical and logical backups answer different needs, and many mature strategies use both. Physical copies are fast to restore and capture the database exactly, including internal structures, but they are tied to a version and often include everything in the server. Logical copies are portable, selective and readable, but slower to restore at scale.",
          "A practical decision guide: if the database is small enough that a logical restore meets your RTO, a logical backup alone is often enough. If restores are too slow, add a physical method. If you need to move between versions or platforms, rely on logical backups. Whichever you choose, test the restore end to end, since both types can fail in ways that only appear during recovery."
        ],
        bullets: [
          "Small databases: logical alone is often enough",
          "Large databases with tight RTO: add physical",
          "Version or platform moves: use logical",
          "Always prove the restore path"
        ]
      }
    ],
    faqs: [
      { q: "Is copying database files with a normal file copy safe?", a: "Not while the database is running and writing, unless you use the engine's supported backup method or a coordinated snapshot. Files copied at different moments can be inconsistent with each other and may not start or may contain damaged data. If the database is fully stopped, a file copy is a valid cold physical backup." },
      { q: "Do physical backups include every database on the server?", a: "Often they do, because they copy the whole data directory or volume. That makes them good for full-server recovery but less convenient for restoring one database or table. Some engines and tools offer more selective physical methods, but logical backups are generally simpler for that purpose." },
      { q: "How do physical backups work with transaction logs?", a: "Many databases keep a log of changes, such as the write-ahead log in PostgreSQL or the binary log in MySQL. A physical backup taken while the database is running is often paired with the log records generated during the copy, so the restored files can be brought to a consistent state. Keeping further log records also allows replaying changes after the backup, which is the basis of point-in-time recovery in many systems." }
    ]
  },
  "hot-backup": {
    sections: [
      {
        heading: "Worked example: a hot backup during business hours",
        body: [
          "An online service cannot accept downtime, so its database is backed up while serving traffic. When the backup starts, the database establishes a consistent view of the data as of that moment. Customers keep placing orders during the 30 minutes the backup runs, but the backup records the state as of its start, not a mixture of before and after.",
          "Behind the scenes, the extra reading adds load. Queries may slow slightly, and if the database must hold old row versions or logs for the backup's duration, storage use can rise until the backup finishes. The team schedules the job for a quieter part of the day and watches response times during the first few runs to make sure the impact is acceptable."
        ],
        bullets: [
          "The service stays online throughout",
          "The backup reflects a single consistent moment",
          "Expect extra load and temporary storage use"
        ]
      },
      {
        heading: "Hot, warm and cold backups compared",
        body: [
          "These terms describe how available the system is during a backup. In a hot backup, the system keeps running normally for both reads and writes. In a warm backup, the system stays up but writes are paused or limited, for example by locking tables briefly. In a cold backup, the system is stopped completely, which makes copying simple but causes downtime.",
          "The choice depends on how much downtime you can tolerate and what your database engine supports safely. Most modern databases have reliable hot backup methods, which is why they dominate for production systems. Data Safeguard runs scheduled backups for sources including MySQL, PostgreSQL and MongoDB; contact sales to confirm how a backup interacts with a particular database configuration."
        ],
        bullets: [
          "Hot: reads and writes continue",
          "Warm: reads continue, writes paused or limited",
          "Cold: system fully stopped"
        ]
      }
    ],
    faqs: [
      { q: "Can a hot backup be taken from a replica instead of the primary?", a: "Yes, and many teams do this to keep backup load off the primary database. The trade-off is that a replica may lag slightly behind, so the backup could miss the most recent changes. Monitor replication lag and make sure the replica itself is healthy before relying on backups taken from it." },
      { q: "Do long-running transactions affect hot backups?", a: "They can. Some engines must retain extra data or logs while a consistent backup is in progress, and long-running transactions or very long backups can increase that retention and resource use. Monitoring backup duration and database health during the job helps spot problems early." },
      { q: "How can I tell whether a hot backup is consistent?", a: "The most reliable way is to restore it and check. Start the restored database, confirm it opens without recovery errors, and run queries that test relationships between tables, such as orders that reference existing customers. Compare row counts and the newest timestamps with what you would expect at the backup's start time. It also helps to understand the method used: engine-supported hot backup tools are designed to produce consistent results, while ad hoc file copies of a running database are not. Regular restore testing turns that understanding into evidence." }
    ]
  },
  "cold-backup": {
    sections: [
      {
        heading: "Worked example: a cold backup before a major upgrade",
        body: [
          "A team plans a major version upgrade of a self-hosted database during a scheduled maintenance window. They announce downtime, stop the application, then stop the database cleanly so that all data is written to disk. With nothing running, they copy the entire data directory to separate storage. Because no process was changing files, the copy is internally consistent by definition.",
          "They then perform the upgrade. If it fails, they can stop the new version, put the copied directory back and start the old version exactly as it was. The cold backup costs some downtime, but during a planned maintenance window that downtime already exists, and the simplicity of the rollback is worth it."
        ],
        bullets: [
          "Stop the application and database cleanly",
          "Copy the full data directory to separate storage",
          "Keep the copy until the change is confirmed successful"
        ]
      },
      {
        heading: "Where cold backups fit in a modern policy",
        body: [
          "For most production systems, routine cold backups are impractical because daily downtime is unacceptable. They remain useful in specific situations: planned maintenance, systems that already have quiet periods when they can be stopped, small internal tools, and archived systems that are rarely used. They are also useful when you are unsure whether a hot method is safe for an unusual setup.",
          "A policy can state these cases explicitly: routine protection uses scheduled hot or logical backups, while cold backups are taken before major upgrades or migrations. Keep the two meanings of cold apart in documentation, since cold storage refers to low-cost, slow-access storage, not to a stopped system. Clear wording prevents confusion during an incident."
        ],
        bullets: [
          "Routine protection: scheduled hot or logical backups",
          "Before risky changes: a cold backup in a maintenance window",
          "Name cold storage and cold backups distinctly in documents"
        ]
      }
    ],
    faqs: [
      { q: "Are cold backups more reliable than hot backups?", a: "They are simpler, because nothing changes while the copy is made, so there is less that can go wrong with consistency. Modern hot backup methods are also reliable when used as designed. Reliability in practice depends more on verification and restore testing than on whether the system was running." },
      { q: "Do cold backups need to be restored to the same version?", a: "If the cold backup is a copy of the database's data files, yes, it generally needs the same major version and a compatible platform to start. If you need to move to a different version, a logical backup is usually the safer route." },
      { q: "What is the main risk of relying on cold backups?", a: "The main risk is that they are taken too rarely. Because each one requires stopping the system, teams tend to schedule them infrequently, which can leave a long gap between the last good copy and a failure. If a cold backup is your only protection, the data written since then is at risk. For systems that change every day, cold backups work best as an extra safety point around planned changes, alongside regular scheduled backups that run without downtime and are checked through restore tests." }
    ]
  }
};
