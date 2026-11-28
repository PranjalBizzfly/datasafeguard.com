import type { Article } from "./types";

export const learnA: Article[] = [
  {
    slug: "the-3-2-1-backup-rule",
    title: "The 3-2-1 Backup Rule",
    seoTitle: "The 3-2-1 Backup Rule Explained",
    description: "What the 3-2-1 backup rule means, why three copies on two media with one offsite still matters, and how to apply it to databases and repositories.",
    h1: "The 3-2-1 backup rule, explained for modern teams",
    intro: "The 3-2-1 rule is the oldest and most quoted guideline in data protection. It is simple enough to remember and strict enough to survive most real failures, which is why it is still the starting point for any backup strategy.",
    sections: [
      {
        heading: "What the rule actually says",
        body: [
          "Keep at least three copies of your data, store them on at least two different types of storage, and keep at least one copy offsite. The production copy counts as one of the three, so in practice you need two independent backups.",
          "Each part of the rule guards against a different failure. Multiple copies protect against a single corrupted file. Different media protect against a fault that affects one kind of storage. The offsite copy protects against losing an entire location, account or provider."
        ],
        bullets: [
          "3 copies: production plus two backups",
          "2 media or storage systems: for example a database server and object storage",
          "1 offsite: a different location, account or provider from production"
        ]
      },
      {
        heading: "Translating it to cloud infrastructure",
        body: [
          "The rule was written in the era of tapes and disks, but it maps cleanly to the cloud. \"Different media\" today usually means different systems with independent failure modes, such as a managed database and a separate object storage bucket.",
          "\"Offsite\" usually means a separate account, region or provider. A backup stored in the same cloud account as production can be deleted by the same compromised credential, so it is not truly offsite in the sense the rule intends."
        ]
      },
      {
        heading: "Common ways teams break the rule without noticing",
        body: [
          "Most violations are accidental. A team sets up provider snapshots and assumes they are covered, or keeps every backup in one bucket that production credentials can also write to."
        ],
        bullets: [
          "Relying only on snapshots stored with the same provider",
          "Storing backups in a bucket that application credentials can delete",
          "Having copies, but never testing a restore from the offsite one",
          "Backing up databases but forgetting Git repositories and object storage"
        ]
      },
      {
        heading: "Extensions: 3-2-1-1-0 and beyond",
        body: [
          "Some practitioners extend the rule to 3-2-1-1-0: one copy that is immutable or air-gapped, and zero errors when restores are verified. The extra numbers reflect ransomware, which deliberately targets backups.",
          "You do not need to adopt every extension on day one. Start with three copies and one offsite, then add immutability and regular restore tests as your risk grows."
        ]
      },
      {
        heading: "Applying the rule with a managed platform",
        body: [
          "A backup platform can supply one of your independent copies. Data Safeguard runs scheduled backups with cron and retention policies per project, and supports sources such as MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, with Google Drive and DigitalOcean available as storage targets.",
          "Choosing a storage target that is separate from production is what turns a scheduled job into a genuine offsite copy. Document which copy satisfies which part of the rule so the reasoning survives staff changes."
        ]
      }
    ],
    faqs: [
      { q: "Does a replica count as one of the three copies?", a: "Not really. A replica copies deletions and corruption almost instantly, so it protects availability rather than history. Count only copies that preserve earlier points in time." },
      { q: "Is a second region enough to count as offsite?", a: "It covers regional outages, but if the same credentials can delete both copies, a compromised account can still destroy everything. A separate account or provider is stronger." },
      { q: "How often should the offsite copy be updated?", a: "As often as your recovery point objective requires. If you can only tolerate an hour of lost data, an offsite copy that updates weekly does not meet your needs." }
    ],
    related: ["/learn/immutable-and-offsite-copies", "/learn/backups-vs-replication", "/glossary/offsite-backup", "/features/scheduled-hands-free-backups"]
  },
  {
    slug: "rpo-vs-rto",
    title: "RPO vs RTO",
    seoTitle: "RPO vs RTO: Recovery Objectives Explained",
    description: "Recovery point objective versus recovery time objective: what each measures, how they shape backup frequency and restore design, and how to set them.",
    h1: "RPO vs RTO: the two numbers behind every backup plan",
    intro: "Recovery point objective (RPO) and recovery time objective (RTO) turn vague goals like \"don't lose data\" into decisions you can design for. One measures how much data you can lose, the other how long you can be down.",
    sections: [
      {
        heading: "RPO: how much data you can afford to lose",
        body: [
          "RPO is the maximum acceptable age of the data you restore. If your RPO is one hour, then after an incident you must be able to restore to a point no more than an hour old.",
          "RPO is driven mainly by backup frequency. A nightly backup gives an RPO of up to 24 hours. Tighter RPOs need more frequent backups or log-based techniques such as write-ahead logs or binary logs."
        ]
      },
      {
        heading: "RTO: how long you can afford to be down",
        body: [
          "RTO is the maximum acceptable time between an incident and service being restored. It includes detection, decision making, downloading the backup, restoring it and validating the result.",
          "RTO is driven by restore speed and preparation. Large backups, slow storage, missing runbooks and unclear ownership all stretch real recovery time well beyond what teams expect."
        ],
        bullets: [
          "Time to notice the problem",
          "Time to decide which backup to use",
          "Time to transfer and restore data",
          "Time to verify and reconnect applications"
        ]
      },
      {
        heading: "Why they are set separately",
        body: [
          "The two objectives are independent. An analytics database might accept a 24-hour RPO but need a short RTO because dashboards are used all day. A billing ledger might need a very small RPO but tolerate a longer outage while it is restored carefully.",
          "Setting both per system, instead of one number for everything, keeps costs proportional to actual risk."
        ]
      },
      {
        heading: "How to choose realistic targets",
        body: [
          "Start from the business impact, not the technology. Ask owners what an hour of lost orders or a day of downtime would cost, then work backwards to schedules and restore procedures.",
          "Then test. An RTO you have never measured is a guess. Timed restore drills show whether the target is achievable and where the time actually goes."
        ]
      }
    ],
    faqs: [
      { q: "Can RPO be zero?", a: "Near-zero RPO usually requires synchronous replication plus backups, which is expensive and complex. Most teams set a small but non-zero RPO for critical systems." },
      { q: "Which matters more, RPO or RTO?", a: "Neither in general. It depends on the system. Customer-facing systems often prioritise RTO, while financial records often prioritise RPO." },
      { q: "How does a backup schedule relate to RPO?", a: "The interval between successful backups is your worst-case RPO. A job that runs every six hours gives a worst case of roughly six hours of lost data, assuming every run succeeds." }
    ],
    related: ["/learn/how-often-to-back-up-a-database", "/learn/measuring-recovery-time", "/glossary/recovery-point-objective-rpo", "/glossary/recovery-time-objective-rto"]
  },
  {
    slug: "how-often-to-back-up-a-database",
    title: "How Often to Back Up a Database",
    seoTitle: "How Often Should You Back Up a Database?",
    description: "A practical method for choosing database backup frequency based on change rate, recovery point objectives, backup duration and storage cost.",
    h1: "How often should you back up a database?",
    intro: "There is no universal answer, but there is a reliable way to reach one. Backup frequency should follow from how fast your data changes and how much of it you can afford to lose.",
    sections: [
      {
        heading: "Start with the recovery point objective",
        body: [
          "Your recovery point objective sets the ceiling on the interval between backups. If the business can tolerate losing four hours of data, backups must succeed at least every four hours.",
          "If nobody has set an RPO, ask the system owner a concrete question: \"If we lost everything since this morning, what would that cost?\" The answer usually makes the right cadence obvious."
        ]
      },
      {
        heading: "Consider how fast the data changes",
        body: [
          "A configuration database that changes weekly gains little from hourly backups. An order database that takes writes every second may need frequent backups plus log retention.",
          "Look at write volume and at the value of each write, as well as at database size."
        ],
        bullets: [
          "High write rate and high value: frequent backups, consider log-based recovery",
          "Low write rate: daily backups are often enough",
          "Mostly static reference data: weekly backups plus a backup after each change"
        ]
      },
      {
        heading: "Check the backup duration and load",
        body: [
          "A backup that takes three hours cannot run every hour. Measure how long a full backup takes and what load it places on the server before committing to a schedule.",
          "If backups are slow, options include running them against a replica, using physical rather than logical backups, or combining less frequent full backups with log retention."
        ]
      },
      {
        heading: "Common schedules and where they fit",
        body: [
          "Many teams start with a daily off-peak backup and tighten from there. Expressing the schedule as a cron expression makes it explicit and reviewable."
        ],
        bullets: [
          "Daily at 2am: small apps, internal tools, staging",
          "Every 6 hours: production apps with moderate write volume",
          "Hourly: transactional systems with tight RPOs",
          "Before every deployment or migration: all production databases"
        ]
      },
      {
        heading: "Balance frequency with retention and cost",
        body: [
          "More frequent backups multiply storage use unless retention is tuned. A common pattern keeps frequent backups for a short window and fewer, older ones for longer.",
          "Data Safeguard lets you set cron schedules and retention policies per project, and storage-quota warnings help you notice when a new cadence is growing faster than expected."
        ]
      }
    ],
    faqs: [
      { q: "Is daily enough for a production database?", a: "It is enough only if losing up to a day of data is acceptable. For many customer-facing systems it is not, and a shorter interval is needed." },
      { q: "Should backup frequency change over time?", a: "Yes. Revisit it when traffic grows, when a system becomes more important, or when backup duration increases." },
      { q: "Do more frequent backups slow the database?", a: "They can. Schedule them off-peak where possible, measure their impact, and consider backing up from a replica for busy systems." }
    ],
    related: ["/learn/rpo-vs-rto", "/learn/choosing-retention-periods", "/cron/cron-every-6-hours-for-backups", "/cron/daily-backup-at-2-am-cron", "/features/scheduled-hands-free-backups"]
  },
  {
    slug: "choosing-retention-periods",
    title: "Choosing Retention Periods",
    seoTitle: "How to Choose Backup Retention Periods",
    description: "How to decide how long to keep backups, balancing recovery needs, late-detected problems, storage costs and any record-keeping obligations.",
    h1: "Choosing backup retention periods that fit your risks",
    intro: "Retention decides how far back you can go. Too short and a slowly discovered problem becomes unrecoverable; too long and storage costs quietly climb without adding much protection.",
    sections: [
      {
        heading: "Why retention is a recovery decision",
        body: [
          "Many data problems are found late. A bug that silently corrupts records, a mistaken bulk update or a compromised account may go unnoticed for days or weeks.",
          "Your retention window must be longer than the time it typically takes to detect such problems, or every backup you hold will already contain the damage."
        ]
      },
      {
        heading: "Questions to ask before choosing a number",
        body: [
          "Retention should be agreed with the people who own the data, not set by default."
        ],
        bullets: [
          "How long could corruption go unnoticed in this system?",
          "Do we ever need to answer \"what did this look like last month\"?",
          "Are there internal or contractual record-keeping requirements?",
          "Are there obligations to delete personal data after a period?",
          "What does each extra week of retention cost in storage?"
        ]
      },
      {
        heading: "Tiered retention",
        body: [
          "A tiered scheme keeps many recent backups and progressively fewer older ones. For example, keep daily backups for two weeks, weekly backups for two months and monthly backups for a year.",
          "This gives fine-grained recovery for recent mistakes and coarse coverage for older ones at a fraction of the storage cost of keeping everything. The grandfather-father-son pattern is the classic version of this idea."
        ]
      },
      {
        heading: "Retention and deletion obligations",
        body: [
          "Retention is not only about keeping data. If personal data must be deleted after a period, very long backup retention may conflict with that. Consult your legal or compliance team to set limits in both directions.",
          "Write the final policy down so it can be explained to auditors and new team members."
        ]
      },
      {
        heading: "Enforcing retention automatically",
        body: [
          "Manual cleanup tends to be skipped and then done in a hurry. Automated pruning is more reliable. In Data Safeguard, retention is defined per project, and old snapshots prune automatically to keep storage lean.",
          "Monitor storage after changing retention, since the effect only becomes visible after a full retention cycle has passed."
        ]
      }
    ],
    faqs: [
      { q: "Is 30 days a good default retention?", a: "It is a common starting point, but whether it fits depends on how quickly problems are detected in your system and on any record-keeping obligations." },
      { q: "Should staging and production have the same retention?", a: "Usually not. Staging data is often reproducible, so shorter retention is reasonable there." },
      { q: "What happens to old backups when I shorten retention?", a: "With automated pruning, backups outside the new window are typically removed on the next cleanup, so confirm the change before applying it." }
    ],
    related: ["/learn/grandfather-father-son-retention-explained", "/learn/pruning-old-backups-safely", "/learn/storage-quotas-and-cost-control", "/features/retention-control", "/glossary/retention-policy"]
  },
  {
    slug: "testing-your-restores",
    title: "Testing Your Restores",
    seoTitle: "Why and How to Test Your Backup Restores",
    description: "A backup you have never restored is an assumption. Learn how to plan restore tests, what to check, and how often to run them for each system.",
    h1: "Testing your restores: the only proof a backup works",
    intro: "Backups fail quietly. A job can report success while producing an empty file, an incompatible format or a dump missing a critical table. Restore testing is how you find out before an incident does.",
    sections: [
      {
        heading: "What a restore test proves",
        body: [
          "A successful restore test shows that the backup file is readable, complete enough to run the application, and restorable within a known amount of time by the people who would actually do it.",
          "It also exercises access: credentials, decryption keys, download paths and documentation all get checked in the process."
        ]
      },
      {
        heading: "Levels of testing",
        body: [
          "Not every test needs to be a full disaster drill. Mix lighter and heavier checks."
        ],
        bullets: [
          "Integrity check: the file exists, has a plausible size and passes checksums",
          "Technical restore: the backup loads into a scratch database without errors",
          "Application restore: the app runs against restored data and key queries return sensible results",
          "Full drill: a timed, end-to-end recovery following the written runbook"
        ]
      },
      {
        heading: "What to check after restoring",
        body: [
          "A restore that completes without errors can still be wrong. Compare row counts for important tables, check the timestamp of the newest record, and run a few queries the business relies on.",
          "For repositories, confirm that branches, tags and recent commits are present."
        ]
      },
      {
        heading: "How often to test",
        body: [
          "Test critical systems at least quarterly and after any significant change to schema, database version or backup configuration. Less critical systems can be tested less often, but none should go untested indefinitely.",
          "Record the date, the backup used, the time taken and any problems found. Over time this log becomes evidence that your recovery objectives are realistic."
        ]
      },
      {
        heading: "Making tests easy enough to repeat",
        body: [
          "Tests that require heroic effort get skipped. Keep a scratch or staging environment ready, script repetitive steps and keep the runbook current.",
          "Data Safeguard includes a Restore Guide and a Downloads area in the app, which gives the people running tests a consistent place to start."
        ]
      }
    ],
    faqs: [
      { q: "Is automatic backup verification the same as a restore test?", a: "No. Verification confirms a job completed and its output looks valid. A restore test confirms the data actually comes back and works with your application." },
      { q: "Should restore tests use production?", a: "No. Restore into an isolated staging or scratch environment so a mistake cannot overwrite live data." },
      { q: "Who should run restore tests?", a: "Rotate the role. If only one person can restore, recovery depends on them being available during an incident." }
    ],
    related: ["/learn/restoring-to-a-staging-environment", "/learn/verifying-backup-integrity", "/learn/writing-a-restore-runbook", "/glossary/restore-testing"]
  },
  {
    slug: "backups-vs-replication",
    title: "Backups vs Replication",
    seoTitle: "Backups vs Replication: Why You Need Both",
    description: "Replication keeps systems available; backups let you go back in time. Learn the difference and why a replica cannot replace a real backup.",
    h1: "Backups vs replication: availability is not recoverability",
    intro: "Replication and backups are often confused because both create copies of data. They solve different problems, and treating one as a substitute for the other is a common cause of permanent data loss.",
    sections: [
      {
        heading: "What replication does",
        body: [
          "Replication continuously copies changes from a primary database to one or more replicas. If the primary fails, a replica can take over, often within seconds or minutes.",
          "Its goal is availability: keeping the service running through hardware failure, maintenance or a lost node."
        ]
      },
      {
        heading: "What backups do",
        body: [
          "A backup captures the state of data at a point in time and keeps it separately. Its goal is recoverability: getting back to a known good state after something has gone wrong with the data itself.",
          "Backups are retained for days, weeks or months, so you can choose which point in time to restore."
        ]
      },
      {
        heading: "Why a replica is not a backup",
        body: [
          "Replication faithfully copies every change, including bad ones. If someone drops a table, the replica drops it too. If ransomware encrypts rows or an application bug corrupts data, the replica follows within moments."
        ],
        bullets: [
          "Accidental DELETE or DROP statements replicate",
          "Application bugs that write bad data replicate",
          "Malicious changes replicate",
          "Replicas usually share credentials and infrastructure with the primary"
        ]
      },
      {
        heading: "Using both together",
        body: [
          "The strongest setups use replication for fast failover and backups for history. Replicas can also make backups cheaper to run, since taking a backup from a replica avoids loading the primary.",
          "Some systems offer delayed replicas that lag behind by a fixed period. These can help with recent mistakes but are still not a substitute for retained, separately stored backups."
        ]
      },
      {
        heading: "Questions to check your setup",
        body: [
          "Ask yourself: if a table were dropped an hour ago, where would I get it back from? If the answer is \"the replica\", you need backups. If the answer is \"last night's backup\", check whether that meets your recovery point objective."
        ]
      }
    ],
    faqs: [
      { q: "Does a MongoDB replica set count as a backup?", a: "No. A replica set provides redundancy and failover. Deletions and bad writes propagate to all members, so separate backups are still needed." },
      { q: "Can I take backups from a replica?", a: "Often yes, and it reduces load on the primary. Make sure the replica is in sync and that the backup is consistent." },
      { q: "Do managed databases with high availability need backups?", a: "Yes. High availability protects against infrastructure failure, not against deleted or corrupted data." }
    ],
    related: ["/learn/backups-vs-snapshots", "/learn/backups-for-mongodb-replica-sets", "/glossary/replica-set", "/learn/the-3-2-1-backup-rule"]
  },
  {
    slug: "backups-vs-snapshots",
    title: "Backups vs Snapshots",
    seoTitle: "Backups vs Snapshots: Key Differences",
    description: "Snapshots are fast point-in-time images; backups are independent copies. Learn where each fits, their limits, and why most teams need both.",
    h1: "Backups vs snapshots: what each one protects against",
    intro: "Snapshots are quick, cheap to create and often built into cloud platforms, which makes them tempting to treat as a complete backup strategy. Understanding how they differ from backups helps you use each correctly.",
    sections: [
      {
        heading: "What a snapshot is",
        body: [
          "A snapshot captures the state of a disk, volume or virtual machine at a moment in time. Many implementations are copy-on-write, so creating one is fast and initially uses little space.",
          "Snapshots typically live inside the same platform, and often the same account, as the resource they capture."
        ]
      },
      {
        heading: "What a backup is",
        body: [
          "A backup is a copy of data stored independently of the source system, often in a different format such as a database dump, and usually in separate storage.",
          "Because it is independent, a backup can survive the loss of the original volume, account or even provider."
        ]
      },
      {
        heading: "Strengths and limits compared",
        body: [
          "Each tool has a natural role."
        ],
        bullets: [
          "Snapshots: very fast to create and restore whole volumes; good before risky changes",
          "Snapshots: tied to the platform and account; whole-disk granularity",
          "Backups: portable and independent; can restore a single database or table",
          "Backups: slower to create for large data; need separate storage"
        ]
      },
      {
        heading: "Consistency matters",
        body: [
          "A disk snapshot of a running database is crash-consistent at best: it looks like the server lost power at that instant. Most databases can recover from that, but it is not guaranteed for every workload.",
          "Database-aware backups, or snapshots taken with the database flushed or paused, give stronger consistency guarantees."
        ]
      },
      {
        heading: "Combining them",
        body: [
          "A practical pattern is to use snapshots for fast rollback of infrastructure and backups for long-term, portable recovery of data. Data Safeguard schedules backups across databases, repositories and cloud sources such as DigitalOcean and Amazon S3, which can complement platform snapshots with copies stored elsewhere."
        ]
      }
    ],
    faqs: [
      { q: "Are cloud snapshots stored offsite?", a: "Usually they are stored within the same provider and often the same account, so they do not satisfy the offsite part of the 3-2-1 rule on their own." },
      { q: "Can I restore one table from a disk snapshot?", a: "Only indirectly, by restoring the whole volume somewhere and extracting the table. A logical backup makes this much easier." },
      { q: "Are snapshots incremental?", a: "Many platforms store snapshots incrementally, but behaviour varies by provider. Check your provider's documentation for details." }
    ],
    related: ["/learn/cloud-provider-snapshots-are-not-enough", "/learn/backups-vs-replication", "/glossary/snapshot", "/integrations/digitalocean"]
  },
  {
    slug: "logical-vs-physical-backups",
    title: "Logical vs Physical Backups",
    seoTitle: "Logical vs Physical Database Backups",
    description: "Logical backups export data as statements or documents; physical backups copy files. Compare portability, speed, size and restore options.",
    h1: "Logical vs physical database backups",
    intro: "Database backups fall into two broad families. Logical backups export the data itself; physical backups copy the files the database stores on disk. The right choice depends on size, speed and how you plan to restore.",
    sections: [
      {
        heading: "Logical backups",
        body: [
          "A logical backup describes data in a database-independent form, such as SQL statements or exported documents. Familiar examples are mysqldump, pg_dump and mongodump.",
          "Because they describe data rather than files, logical backups are portable across versions and sometimes across platforms, and they allow restoring individual tables or collections."
        ]
      },
      {
        heading: "Physical backups",
        body: [
          "A physical backup copies the database's data files, often with the transaction logs needed to make them consistent. Examples include pg_basebackup for PostgreSQL and file-level tools for MySQL.",
          "Physical backups are usually faster for large databases and restore faster too, but they are tied to the database version and often to the same platform."
        ]
      },
      {
        heading: "Comparing the two",
        body: [
          "The trade-offs are fairly consistent across database engines."
        ],
        bullets: [
          "Portability: logical is high, physical is low",
          "Speed on large data: physical is usually faster",
          "Granular restores: logical makes single-table restores easy",
          "Log-based recovery: usually built on physical backups plus logs",
          "Readability: logical dumps can be inspected with ordinary tools"
        ]
      },
      {
        heading: "Choosing for your situation",
        body: [
          "For small and medium databases, logical backups are simple and flexible. As databases grow into hundreds of gigabytes, physical backups often become necessary to keep backup and restore times reasonable.",
          "Many mature setups use both: physical backups for fast full recovery and logical dumps for portability and selective restores."
        ]
      },
      {
        heading: "Restore implications",
        body: [
          "A logical restore replays inserts and rebuilds indexes, which can take much longer than the backup itself. Measure restore time, not only backup time, before deciding the method meets your recovery time objective."
        ]
      }
    ],
    faqs: [
      { q: "Is a logical backup consistent?", a: "It can be. Tools such as pg_dump take a consistent snapshot, and mysqldump can do so for InnoDB tables with the right options." },
      { q: "Can I move a physical backup to a new major version?", a: "Generally not directly. Major version upgrades usually require a logical export or an upgrade tool." },
      { q: "Which is smaller?", a: "It varies. Logical dumps exclude index data but can be verbose; both compress well." }
    ],
    related: ["/glossary/logical-backup", "/glossary/physical-backup", "/learn/backing-up-large-databases", "/learn/restoring-a-single-table"]
  },
  {
    slug: "backing-up-mysql-explained",
    title: "Backing Up MySQL Explained",
    seoTitle: "Backing Up MySQL: Methods and Practices",
    description: "An overview of MySQL backup methods, consistency with InnoDB, binary logs for recovery, and the habits that make MySQL restores dependable.",
    h1: "Backing up MySQL: methods, consistency and habits",
    intro: "MySQL offers several backup approaches, from simple dumps to physical copies with binary logs. Knowing what each provides helps you match your MySQL backups to your recovery needs.",
    sections: [
      {
        heading: "Logical dumps",
        body: [
          "mysqldump exports schema and data as SQL statements. With InnoDB tables, the --single-transaction option produces a consistent dump without locking tables for the whole run.",
          "Dumps are easy to inspect and restore selectively, which makes them a good default for small and medium databases."
        ]
      },
      {
        heading: "Physical backups",
        body: [
          "For larger databases, physical backup tools copy InnoDB data files while the server runs and record the log position needed for consistency. They are faster to restore than replaying a large SQL file.",
          "Physical backups depend on matching MySQL versions and configurations, so record those details alongside each backup."
        ]
      },
      {
        heading: "Binary logs and recovery",
        body: [
          "The binary log records every change to data. Keeping binary logs between full backups lets you replay changes to approach a specific moment, which is useful after an accidental delete.",
          "This requires binary logging to be enabled and the logs to be retained and stored safely along with your backups."
        ]
      },
      {
        heading: "Practical checklist",
        body: [
          "Whatever method you use, a few habits make MySQL backups more reliable."
        ],
        bullets: [
          "Use a dedicated backup user with only the privileges it needs",
          "Back up stored routines, triggers and events as well as tables",
          "Record the MySQL version and character set settings",
          "Store backups away from the database server",
          "Test restores into a scratch instance regularly"
        ]
      },
      {
        heading: "Scheduling MySQL backups",
        body: [
          "MySQL is one of the sources Data Safeguard supports. You can schedule MySQL backups with cron and set retention per project, with credentials encrypted on entry and write-only afterwards, and email alerts if a job fails."
        ]
      }
    ],
    faqs: [
      { q: "Does mysqldump lock my tables?", a: "For InnoDB with --single-transaction, it avoids long locks. MyISAM tables still require locking for consistency." },
      { q: "Do I need binary logs if I back up nightly?", a: "Only if you need to recover to a point between nightly backups. Without them, your worst-case data loss is the full interval." },
      { q: "Can I back up from a replica?", a: "Yes, and it reduces load on the primary. Check replication lag so the backup is reasonably current." }
    ],
    related: ["/integrations/mysql", "/learn/mysql-binary-logs-and-backups", "/guides/mysql-backup-strategy", "/learn/least-privilege-database-users"]
  },
  {
    slug: "backing-up-postgresql-explained",
    title: "Backing Up PostgreSQL Explained",
    seoTitle: "Backing Up PostgreSQL: Methods Explained",
    description: "PostgreSQL backup options explained: pg_dump, pg_dumpall, base backups and WAL archiving, plus practical tips for consistent, restorable copies.",
    h1: "Backing up PostgreSQL: dumps, base backups and WAL",
    intro: "PostgreSQL ships with solid backup tooling. The main decision is whether logical dumps are enough or whether you need physical base backups with write-ahead log archiving.",
    sections: [
      {
        heading: "pg_dump and pg_dumpall",
        body: [
          "pg_dump exports a single database consistently while it is in use. Its custom and directory formats support compression, parallel restore and restoring selected objects with pg_restore.",
          "pg_dump does not include cluster-wide objects such as roles and tablespaces. pg_dumpall, often with the --globals-only option, captures those."
        ]
      },
      {
        heading: "Base backups and WAL archiving",
        body: [
          "A base backup, for example from pg_basebackup, copies the whole cluster's data files. Combined with archived write-ahead log (WAL) files, it allows recovery to a chosen moment after the base backup.",
          "This approach suits large databases and tight recovery point objectives, but it requires careful management of archived WAL."
        ]
      },
      {
        heading: "Choosing an approach",
        body: [
          "Many teams start with scheduled pg_dump backups and add base backups with WAL archiving when the database grows or recovery requirements tighten."
        ],
        bullets: [
          "Small to medium databases: pg_dump in custom format",
          "Need for selective restores: pg_dump, restored with pg_restore",
          "Large clusters or tight RPO: base backups plus WAL archiving",
          "Always: back up roles and globals separately"
        ]
      },
      {
        heading: "Common pitfalls",
        body: [
          "Forgetting roles means a restored database may fail with missing owner errors. Restoring a dump into a much older PostgreSQL version can fail, since dumps are designed to move forward in version, not back.",
          "Large plain-SQL dumps restore slowly. The custom format with parallel restore is usually faster."
        ]
      },
      {
        heading: "Automating PostgreSQL backups",
        body: [
          "PostgreSQL is a supported source in Data Safeguard. Schedules and retention are set per project, jobs run and verify automatically, and failure alerts arrive by email. The in-app Restore Guide gives your team a starting point for recovery."
        ]
      }
    ],
    faqs: [
      { q: "Is pg_dump safe on a busy database?", a: "Yes. It uses a consistent snapshot and does not block normal reads and writes, though it adds I/O load." },
      { q: "Can I restore one table from a pg_dump file?", a: "With custom or directory format, pg_restore can restore selected tables." },
      { q: "Do I need WAL archiving?", a: "Only if you need recovery between scheduled backups or have very large databases. Otherwise regular dumps may be sufficient." }
    ],
    related: ["/integrations/postgresql", "/learn/postgresql-wal-and-backups", "/guides/postgresql-backup-strategy", "/glossary/write-ahead-log-wal"]
  },
  {
    slug: "backing-up-mongodb-explained",
    title: "Backing Up MongoDB Explained",
    seoTitle: "Backing Up MongoDB: Approaches Explained",
    description: "How MongoDB backups work: mongodump and mongorestore, file-level copies, the oplog, replica sets and sharded clusters, and what to watch out for.",
    h1: "Backing up MongoDB: dumps, snapshots and the oplog",
    intro: "MongoDB's flexible documents and distributed deployments change how backups behave. This overview covers the main approaches and the details that most often trip teams up.",
    sections: [
      {
        heading: "mongodump and mongorestore",
        body: [
          "mongodump exports collections as BSON files along with index definitions, and mongorestore loads them back. It is simple, works per database or collection, and is well suited to small and medium deployments.",
          "On a replica set, the --oplog option captures operations that happen during the dump so the result reflects a single consistent moment."
        ]
      },
      {
        heading: "File-level and snapshot backups",
        body: [
          "For large datasets, copying data files or taking filesystem snapshots is faster than a logical dump. To be safe, the snapshot must capture the journal along with the data, or writes should be paused during the copy.",
          "These backups are tied to the storage engine and MongoDB version, so record both."
        ]
      },
      {
        heading: "Replica sets and sharded clusters",
        body: [
          "On a replica set, taking backups from a secondary reduces load on the primary. Remember that the replica set itself is not a backup: deletions replicate to every member.",
          "Sharded clusters are harder. Each shard and the config servers must be captured at a consistent point, and balancing should be stopped during the backup. Follow MongoDB's documented procedure for your version."
        ]
      },
      {
        heading: "Things to include and check",
        body: [
          "A usable MongoDB backup is more than collection data."
        ],
        bullets: [
          "Index definitions, so restored queries perform normally",
          "Users and roles if you rely on database authentication",
          "Collection options such as validation rules and capped settings",
          "The MongoDB version the backup came from"
        ]
      },
      {
        heading: "Scheduling MongoDB backups",
        body: [
          "MongoDB is a supported source in Data Safeguard, alongside MySQL and PostgreSQL. Each project can have its own cron schedule and retention, connection credentials are write-only once saved, and failures trigger email alerts."
        ]
      }
    ],
    faqs: [
      { q: "Does mongodump capture indexes?", a: "It captures index definitions, and mongorestore rebuilds the indexes, which can take time on large collections." },
      { q: "Is mongodump suitable for large clusters?", a: "It becomes slow and resource-heavy on very large data. File-level or snapshot methods are usually preferred at that scale." },
      { q: "Can I restore a single collection?", a: "Yes. mongorestore can target a specific database and collection from a dump." }
    ],
    related: ["/integrations/mongodb", "/learn/backups-for-mongodb-replica-sets", "/guides/mongodb-backup-strategy", "/glossary/oplog"]
  },
  {
    slug: "why-back-up-git-repositories",
    title: "Why Back Up Git Repositories",
    seoTitle: "Why You Should Back Up Your Git Repositories",
    description: "Git is distributed, but that is not a backup. Learn what can be lost from hosted repositories and how to protect code, history and metadata.",
    h1: "Why your Git repositories need real backups",
    intro: "Because every clone holds the full history, many teams assume Git cannot be lost. In practice, laptops hold stale branches, hosted platforms hold data that never leaves them, and a single force push can erase work everywhere.",
    sections: [
      {
        heading: "The \"every clone is a backup\" myth",
        body: [
          "Developer clones are incomplete and inconsistent. They contain whatever branches someone last fetched, they may be weeks old, and nobody tracks which clone is the most current.",
          "Relying on clones also means that recovery depends on finding the right person and the right laptop during an incident."
        ]
      },
      {
        heading: "How repository data actually gets lost",
        body: [
          "Most losses come from ordinary events rather than dramatic outages."
        ],
        bullets: [
          "Force pushes that rewrite or remove history on shared branches",
          "Deleted repositories or branches, by mistake or by a departing member",
          "Compromised accounts or tokens used to delete or tamper with code",
          "Account suspensions or billing problems that block access",
          "Accidental exposure of secrets leading to emergency history rewrites"
        ]
      },
      {
        heading: "What lives outside Git",
        body: [
          "Hosted platforms store more than commits. Issues, pull request discussions, wikis, release notes and settings are often not part of the Git data you clone. A mirror clone captures all refs, but platform metadata usually needs separate export.",
          "Decide which of these matter to your team and make sure your backup approach covers them, or accept the gap explicitly."
        ]
      },
      {
        heading: "Good practice for repository backups",
        body: [
          "A mirror clone made on a schedule and stored separately from the hosting platform covers the most important data: all branches, tags and history.",
          "Keep several dated copies rather than overwriting one mirror, so a destructive push that was mirrored can still be undone from an older copy."
        ]
      },
      {
        heading: "Automating it",
        body: [
          "GitHub is a supported source in Data Safeguard, with a dedicated Repositories area in the app. Repository backups can follow the same cron schedules, retention policies and failure alerts as your database backups, so code is not a blind spot."
        ]
      }
    ],
    faqs: [
      { q: "Does GitHub back up my repositories for me?", a: "Hosting platforms protect their own infrastructure, but that is different from giving you restorable, independent copies you control. Keep your own backups." },
      { q: "Is a mirror clone enough?", a: "It captures Git data well. It does not include issues, pull request comments or most platform settings." },
      { q: "How often should repositories be backed up?", a: "Daily is common. Active repositories with many contributors may justify more frequent backups." }
    ],
    related: ["/integrations/github", "/learn/restoring-git-repositories", "/glossary/git-mirror", "/use-cases/backups-for-open-source-maintainers"]
  },
  {
    slug: "object-storage-for-backups",
    title: "Object Storage for Backups",
    seoTitle: "Using Object Storage as a Backup Target",
    description: "Why object storage is a common backup destination, how durability, lifecycle rules and access policies work, and the mistakes to avoid with buckets.",
    h1: "Object storage as a backup destination",
    intro: "Object storage such as Amazon S3 and S3-compatible services has become the default place to keep backups. It is durable, scales without planning and is inexpensive per gigabyte, but it still needs careful configuration.",
    sections: [
      {
        heading: "Why object storage suits backups",
        body: [
          "Backups are written once, read rarely and kept for a long time. Object storage is designed for exactly that pattern: you store whole files as objects, pay for what you use and do not manage disks.",
          "Providers typically replicate objects across multiple devices or facilities, which gives high durability for the stored data."
        ]
      },
      {
        heading: "Durability is not the same as protection",
        body: [
          "Durability protects objects against hardware failure. It does nothing if someone with valid credentials deletes the bucket, or if a backup was corrupted before it was uploaded.",
          "That is why access control, versioning or immutability, and verification still matter."
        ]
      },
      {
        heading: "Configuration that matters",
        body: [
          "A few settings make a large difference to how safe a backup bucket is."
        ],
        bullets: [
          "Block public access on every backup bucket",
          "Use credentials that can write backups but not delete them where possible",
          "Enable versioning or object lock if your provider supports it",
          "Use lifecycle rules to move or expire old objects in line with retention",
          "Keep the bucket in a different account from production if you can"
        ]
      },
      {
        heading: "Costs to watch",
        body: [
          "Storage cost is usually small, but request charges, retrieval fees on colder tiers and data transfer when restoring can add up. Understand these before choosing an archive tier for backups you may need quickly.",
          "Lifecycle rules and retention settings should agree, otherwise one may delete what the other expects to keep."
        ]
      },
      {
        heading: "Backing up object storage itself",
        body: [
          "Object storage is also a source of data that needs protection. Amazon S3 is a supported source in Data Safeguard, so buckets holding application uploads or exports can be backed up on a schedule like any database."
        ]
      }
    ],
    faqs: [
      { q: "Is S3 versioning a backup?", a: "Versioning helps recover overwritten or deleted objects, but it lives in the same bucket and account. It complements backups rather than replacing them." },
      { q: "Should backups go to an archive tier?", a: "Only older backups you rarely need. Recent backups should be in a tier you can restore from quickly." },
      { q: "Can I use S3-compatible services?", a: "Many tools work with S3-compatible storage. Check compatibility for any features you rely on, such as object lock." }
    ],
    related: ["/integrations/amazon-s3", "/learn/s3-bucket-versioning-vs-backups", "/glossary/object-storage", "/glossary/data-durability"]
  },
  {
    slug: "encryption-at-rest-explained",
    title: "Encryption at Rest Explained",
    seoTitle: "Encryption at Rest for Backups, Explained",
    description: "What encryption at rest protects, what it does not, how AES-256-GCM works at a high level, and why key handling matters as much as the cipher.",
    h1: "Encryption at rest, explained for backup data",
    intro: "Backups concentrate an organization's most sensitive data into a few files. Encrypting them at rest means that if storage is exposed, the contents remain unreadable without the key.",
    sections: [
      {
        heading: "What encryption at rest means",
        body: [
          "Data is encrypted at rest when it is stored on disk or in object storage in encrypted form. Anyone who obtains the raw files, through a misconfigured bucket or a stolen disk, sees only ciphertext.",
          "It is separate from encryption in transit, which protects data as it moves over the network. A complete approach uses both."
        ]
      },
      {
        heading: "AES-256-GCM at a glance",
        body: [
          "AES is a widely used symmetric cipher, and 256 refers to the key length. GCM (Galois/Counter Mode) is a mode of operation that provides both confidentiality and integrity: it encrypts the data and produces an authentication tag that detects tampering.",
          "Data Safeguard encrypts backups at rest with AES-256-GCM."
        ]
      },
      {
        heading: "What it does not protect against",
        body: [
          "Encryption at rest is one layer. It does not help if an attacker controls an account that is allowed to decrypt and read data."
        ],
        bullets: [
          "Stolen application or user credentials with legitimate access",
          "Data that was already corrupted before it was encrypted",
          "Deletion of the encrypted files themselves",
          "Loss of the keys needed to decrypt"
        ]
      },
      {
        heading: "Keys matter more than the cipher",
        body: [
          "Strong ciphers are rarely the weak point. The weak points are where keys are stored, who can use them and whether they can be recovered. Keys stored next to the data they protect offer little protection.",
          "Document who can access keys, how they are rotated, and how decryption would work during a disaster when normal systems may be unavailable."
        ]
      },
      {
        heading: "Questions to ask about any backup tool",
        body: [
          "When evaluating how a tool encrypts backups, ask which algorithm it uses, whether credentials are also protected, how access to decrypted data is controlled and how that access is logged. Encryption is most useful combined with role-based access and an audit trail."
        ]
      }
    ],
    faqs: [
      { q: "Is AES-256 considered secure?", a: "AES-256 is widely used and considered strong when implemented correctly with good key management." },
      { q: "Why does GCM mode matter?", a: "GCM adds integrity checking, so tampering with the encrypted data is detected during decryption." },
      { q: "Does encryption slow down backups?", a: "On modern hardware the overhead is usually small compared with reading data and transferring it." }
    ],
    related: ["/features/encrypted-vaults", "/glossary/aes-256-gcm", "/learn/backup-encryption-key-practices", "/security"]
  },
  {
    slug: "why-credentials-should-be-write-only",
    title: "Why Credentials Should Be Write-Only",
    seoTitle: "Why Backup Credentials Should Be Write-Only",
    description: "Write-only credential storage means secrets can be set or replaced but never read back. Learn why this design reduces risk in backup platforms.",
    h1: "Why backup credentials should be write-only",
    intro: "A backup platform needs credentials for every system it protects. How those secrets are stored and displayed decides whether the platform becomes a convenient place for an attacker to collect them.",
    sections: [
      {
        heading: "What write-only means",
        body: [
          "A write-only credential can be entered and replaced, but never displayed or retrieved through the interface again. Users can confirm a credential exists and update it, but they cannot read the stored value.",
          "Data Safeguard treats credentials this way: they are encrypted on entry and are write-only, never exposed afterwards."
        ]
      },
      {
        heading: "The risks write-only removes",
        body: [
          "If stored credentials can be viewed, every account with access to the backup tool is a path to every connected database."
        ],
        bullets: [
          "Shoulder surfing or screenshots revealing passwords",
          "A compromised team account harvesting connection strings",
          "Departing members copying credentials before leaving",
          "Credentials leaking into support tickets or chat"
        ]
      },
      {
        heading: "How it changes team workflows",
        body: [
          "Write-only storage means the backup tool is not a password manager. Keep the source of truth for credentials in your secrets manager, and paste them into the backup platform when connecting a source or rotating.",
          "When something fails, the fix is to replace the credential, not to read it back and check it. That habit also encourages regular rotation."
        ]
      },
      {
        heading: "Pairing with least privilege",
        body: [
          "Write-only storage limits who can see a secret. Least privilege limits what that secret can do if it leaks anyway. A backup user that can only read data and cannot modify or drop it is far less dangerous than an admin account.",
          "Combine both and a leaked backup credential becomes an inconvenience rather than a disaster."
        ]
      }
    ],
    faqs: [
      { q: "How do I check a credential is correct if I cannot see it?", a: "Run or test the backup job. If it fails with an authentication error, replace the credential." },
      { q: "Does write-only mean the platform cannot use the credential?", a: "No. The platform uses it internally to connect to sources; it is just never shown back to users." },
      { q: "What if I lose the original credential?", a: "Retrieve it from your secrets manager or generate a new one at the source and update the backup platform." }
    ],
    related: ["/glossary/write-only-credentials", "/learn/rotating-backup-credentials", "/learn/least-privilege-database-users", "/features/encrypted-vaults"]
  },
  {
    slug: "multi-tenant-isolation-models",
    title: "Multi-Tenant Isolation Models",
    seoTitle: "Multi-Tenant Isolation Models Compared",
    description: "Shared tables, separate schemas or a database per tenant: how multi-tenant isolation models differ and why it matters for backup platforms.",
    h1: "Multi-tenant isolation models and why they matter",
    intro: "Any software that serves many organizations must decide how to keep their data apart. For a backup platform, which holds copies of sensitive data and credentials, that decision deserves close attention.",
    sections: [
      {
        heading: "The three common models",
        body: [
          "Multi-tenant systems usually fall somewhere on a spectrum between full sharing and full separation."
        ],
        bullets: [
          "Shared database, shared tables: rows are tagged with a tenant ID",
          "Shared database, separate schemas: each tenant gets its own schema",
          "Database per tenant: each organization has its own dedicated database"
        ]
      },
      {
        heading: "Shared tables",
        body: [
          "Shared tables are efficient and simple to operate. The risk is that isolation depends on every query including the right tenant filter. A single missing condition can expose one tenant's data to another.",
          "Techniques such as row-level security help, but the blast radius of a bug is still the whole dataset."
        ]
      },
      {
        heading: "Separate schemas and separate databases",
        body: [
          "Separate schemas reduce the chance of cross-tenant queries but still share a database server and its users. A database per tenant creates a much stronger boundary: queries, backups and access controls are naturally scoped to one organization.",
          "Data Safeguard uses this stronger model, with a dedicated, fully isolated database per organization."
        ]
      },
      {
        heading: "Trade-offs",
        body: [
          "Stronger isolation costs more to operate. Schema migrations must run across many databases and monitoring must cover each one. For platforms that hold credentials and backups for many organizations, many teams judge that cost worthwhile.",
          "Isolation also simplifies some tasks: exporting or deleting one tenant's data is cleaner when it lives in one place."
        ]
      },
      {
        heading: "Questions to ask vendors",
        body: [
          "When evaluating any multi-tenant service, ask which model it uses, how administrative access across tenants is controlled and logged, and how one tenant's data would be removed on request."
        ]
      }
    ],
    faqs: [
      { q: "Is a database per tenant always better?", a: "It gives stronger isolation but adds operational cost. The right choice depends on data sensitivity and scale." },
      { q: "Does tenant isolation replace access control?", a: "No. Isolation separates organizations; role-based access control governs what each member can do within one." },
      { q: "Does isolation affect performance?", a: "It can reduce noisy-neighbour effects between tenants, though it depends on how the infrastructure is shared." }
    ],
    related: ["/features/tenant-isolation", "/glossary/tenant-isolation", "/glossary/multi-tenancy", "/learn/rbac-for-backup-platforms"]
  },
  {
    slug: "rbac-for-backup-platforms",
    title: "RBAC for Backup Platforms",
    seoTitle: "Role-Based Access Control for Backups",
    description: "How role-based access control applies to backup tools: who should configure jobs, who can restore or download, and how to design sensible roles.",
    h1: "Role-based access control for backup platforms",
    intro: "Backups contain copies of everything, so access to them deserves the same care as access to production. Role-based access control (RBAC) lets you grant each person what they need and no more.",
    sections: [
      {
        heading: "Why backups need careful permissions",
        body: [
          "Anyone who can download a backup can read the data in it. Anyone who can change retention can quietly shorten your recovery window. Anyone who can delete a project can remove protection entirely.",
          "These are powerful actions, and they should not be available to everyone who needs to check whether last night's job succeeded."
        ]
      },
      {
        heading: "Typical actions to separate",
        body: [
          "Start by listing what people actually do in your backup tool."
        ],
        bullets: [
          "View job status and backup history",
          "Create or change schedules and retention",
          "Add or replace source credentials",
          "Download backups or perform restores",
          "Invite members and change roles",
          "Change plan and billing settings"
        ]
      },
      {
        heading: "Designing roles",
        body: [
          "Group those actions into a small number of roles. Too many roles become impossible to reason about; too few force you to over-grant. A viewer, an operator who manages jobs, and an administrator who manages people and settings is a common starting point.",
          "Restrict downloads and restores to people who genuinely need them, since those actions expose data."
        ]
      },
      {
        heading: "Reviewing access over time",
        body: [
          "Roles drift as people change jobs. Review membership and roles on a schedule, and remove access promptly when someone leaves or a contractor's engagement ends.",
          "Data Safeguard supports per-role permissions, member invites and a complete activity log, with Members and Access Control areas in the app, so reviews can be based on actual activity."
        ]
      }
    ],
    faqs: [
      { q: "Should developers be able to download production backups?", a: "Only if their work requires it. Many teams restrict downloads to a few operators and provide sanitised data for development." },
      { q: "How many admins should we have?", a: "Enough for cover during absences, usually at least two, but no more than necessary." },
      { q: "Does RBAC replace audit logs?", a: "No. RBAC controls what people can do; audit logs record what they actually did." }
    ],
    related: ["/features/roles-rbac-and-audit", "/glossary/role-based-access-control-rbac", "/learn/audit-logs-why-they-matter", "/learn/sharing-backup-access-with-contractors"]
  },
  {
    slug: "audit-logs-why-they-matter",
    title: "Audit Logs: Why They Matter",
    seoTitle: "Audit Logs for Backups: Why They Matter",
    description: "What a backup platform's audit log should record, how it helps in investigations and reviews, and how to make reviewing it a regular habit.",
    h1: "Audit logs: why they matter for backup systems",
    intro: "When a backup is deleted, a retention policy changes or a download happens at an odd hour, the first question is \"who did that?\" An audit log is how you answer it.",
    sections: [
      {
        heading: "What an audit log is",
        body: [
          "An audit log is a chronological record of significant actions: who did what, to which resource, and when. Unlike application logs, it is aimed at accountability rather than debugging.",
          "For a backup platform, the important events are those that change protection or expose data."
        ]
      },
      {
        heading: "Events worth recording",
        body: [
          "A useful audit log covers at least these actions."
        ],
        bullets: [
          "Sign-ins and changes to members and roles",
          "Creating, editing or deleting projects, sources and schedules",
          "Changes to retention policies",
          "Credential updates",
          "Backup downloads and restore-related actions"
        ]
      },
      {
        heading: "How audit logs help",
        body: [
          "During an incident, an audit log shortens investigation time by showing exactly what changed. During access reviews, it shows whether granted permissions are actually used. During audits, it provides evidence that controls work as described.",
          "It also deters misuse, since people know actions are recorded."
        ]
      },
      {
        heading: "Making review a habit",
        body: [
          "Logs nobody reads only help after the fact. A short, regular review catches problems earlier.",
          "Look for unexpected role changes, retention reductions, deletions and downloads by people who rarely download. Note anything you investigate and what you found."
        ]
      },
      {
        heading: "Audit logging in Data Safeguard",
        body: [
          "Data Safeguard keeps a complete activity log, available in the Audit Log area of the app, alongside role-based permissions and member management. Reviewing it alongside backup history gives a full picture of both what ran and who changed what."
        ]
      }
    ],
    faqs: [
      { q: "How is an audit log different from backup history?", a: "Backup history records job runs and outcomes. The audit log records actions people took in the platform." },
      { q: "How often should we review the audit log?", a: "Monthly is a reasonable minimum for most teams, with immediate review after any incident." },
      { q: "Should audit logs be editable?", a: "No. An audit log is only trustworthy if ordinary users cannot alter or remove entries." }
    ],
    related: ["/glossary/audit-log", "/features/roles-rbac-and-audit", "/learn/preparing-your-backup-policy-for-audits", "/learn/rbac-for-backup-platforms"]
  },
  {
    slug: "alerting-on-backup-failures",
    title: "Alerting on Backup Failures",
    seoTitle: "Alerting on Backup Failures the Right Way",
    description: "Silent backup failures are the most dangerous kind. Learn what to alert on, who should receive alerts, and how to make sure someone acts on them.",
    h1: "Alerting on backup failures so nothing fails silently",
    intro: "Most painful data-loss stories include the same line: the backups had been failing for weeks and nobody noticed. Good alerting closes that gap.",
    sections: [
      {
        heading: "Why backups fail quietly",
        body: [
          "Backup jobs run unattended, often at night. Credentials expire, disks fill, schemas change and network rules tighten. Without alerts, a failure only surfaces when someone needs to restore.",
          "The goal of alerting is to turn every failure into a visible, owned task within hours, not weeks."
        ]
      },
      {
        heading: "What to alert on",
        body: [
          "Failures are the obvious signal, but not the only one."
        ],
        bullets: [
          "Job failures and errors",
          "Jobs that did not run at all when scheduled",
          "Backups much smaller or larger than usual",
          "Storage approaching quota",
          "Verification failures"
        ]
      },
      {
        heading: "Routing alerts to people who act",
        body: [
          "Send alerts to a shared address or a channel that a named owner watches, not to a single person's inbox. Make sure ownership covers holidays and staff changes.",
          "For critical systems, define how quickly a failed backup must be investigated and who escalates if the owner is unavailable."
        ]
      },
      {
        heading: "Avoiding alert fatigue",
        body: [
          "If alerts fire constantly for known, harmless issues, people stop reading them. Fix the root cause of recurring alerts rather than muting them, and keep informational messages separate from alerts that need action.",
          "A weekly summary is a good home for information that does not need immediate attention."
        ]
      },
      {
        heading: "Alerts in Data Safeguard",
        body: [
          "Data Safeguard sends email alerts on failures and storage-quota warnings, plus a weekly digest. Reports and scheduled reports give a broader view for people who do not need every individual alert."
        ]
      }
    ],
    faqs: [
      { q: "Should we alert on successful backups?", a: "Usually not individually. A summary or digest is better for confirming success; reserve alerts for things that need action." },
      { q: "Who should get backup failure alerts?", a: "The team that owns the system, through a shared channel or address with a clear owner." },
      { q: "What if a job silently stops running?", a: "Watch for missing runs as well as failures, and review backup history regularly." }
    ],
    related: ["/features/alerts-and-reports", "/learn/backup-notification-best-practices", "/learn/reducing-backup-alert-fatigue", "/glossary/alerting"]
  },
  {
    slug: "storage-quotas-and-cost-control",
    title: "Storage Quotas and Cost Control",
    seoTitle: "Backup Storage Quotas and Cost Control",
    description: "Why backup storage grows faster than expected, how quotas and quota warnings help, and practical levers for keeping backup costs predictable.",
    h1: "Storage quotas and cost control for backups",
    intro: "Backup storage rarely grows in a straight line. New sources, tighter schedules and longer retention compound, and the bill or the quota limit arrives before anyone planned for it.",
    sections: [
      {
        heading: "Why backup storage grows",
        body: [
          "Storage use is roughly the size of each backup multiplied by the number of backups retained. Doubling frequency or retention doubles storage unless something else changes.",
          "Databases also grow on their own, and every growth in production is multiplied across every retained copy."
        ]
      },
      {
        heading: "Levers for controlling cost",
        body: [
          "Each lever trades some protection for cost, so make changes deliberately."
        ],
        bullets: [
          "Tiered retention: keep fewer old backups",
          "Compression: reduce the size of each backup",
          "Excluding reproducible data such as caches or temporary tables",
          "Reducing frequency for systems that rarely change",
          "Moving rarely needed backups to cheaper storage tiers"
        ]
      },
      {
        heading: "Quotas as a safety net",
        body: [
          "A quota caps how much storage is used and makes growth visible. The danger is that hitting a quota can stop new backups, which is far worse than a higher bill.",
          "Warnings before the limit is reached give you time to adjust retention or upgrade capacity."
        ]
      },
      {
        heading: "Monitoring growth",
        body: [
          "Track total backup storage and the size of individual backups over time. A sudden jump may signal a data problem; a steady rise tells you when you will need more capacity.",
          "Data Safeguard sends storage-quota warnings by email and shows usage in the Plan & Usage area. Plans include different storage allowances: Free 10 GB, Pro 250 GB, Business 500 GB, and Enterprise with custom limits."
        ]
      }
    ],
    faqs: [
      { q: "What happens when backups reach a storage quota?", a: "Behaviour depends on the tool. Treat quota warnings as urgent so backups do not stop." },
      { q: "Is shortening retention the best way to save money?", a: "It is effective but reduces how far back you can recover. Compression and tiering may save money with less loss of protection." },
      { q: "How do I estimate future storage needs?", a: "Multiply average backup size by the number of backups retained, then add expected data growth." }
    ],
    related: ["/learn/estimating-backup-storage", "/learn/compression-and-backup-size", "/glossary/storage-quota", "/pricing"]
  },
  {
    slug: "ransomware-and-backups",
    title: "Ransomware and Backups",
    seoTitle: "Ransomware and Backups: Staying Recoverable",
    description: "Ransomware now targets backups first. Learn how attacks reach backup systems and the separation, immutability and testing that keep you recoverable.",
    h1: "Ransomware and backups: staying recoverable when attacked",
    intro: "Reliable backups are the main reason organizations can recover from ransomware without paying. Attackers know this, which is why modern attacks try to find and destroy backups before encrypting anything else.",
    sections: [
      {
        heading: "How attacks reach backups",
        body: [
          "Attackers who gain a foothold usually look for credentials with broad access. If the same account that runs production can also delete backups, a single compromise removes both.",
          "Backup consoles, storage buckets and stored credentials are all attractive targets."
        ]
      },
      {
        heading: "Separation is the first defence",
        body: [
          "Keep backups in storage that production systems and everyday accounts cannot delete. Separate accounts, separate credentials and, where possible, a separate provider make it much harder for one compromise to reach everything.",
          "Isolated credentials that are write-only in your backup tool also reduce what a compromised user account can harvest."
        ]
      },
      {
        heading: "Immutability and retention",
        body: [
          "Immutable or write-once storage prevents backups from being changed or deleted for a set period. Even an attacker with credentials cannot remove them until that period ends.",
          "Retention matters too. Attackers sometimes wait before triggering encryption, so a longer retention window improves the chance that a clean backup exists."
        ]
      },
      {
        heading: "Preparing to recover",
        body: [
          "Recovery from ransomware is slower and more stressful than ordinary restores. Plan for it in advance."
        ],
        bullets: [
          "Know which backups predate the compromise",
          "Restore into clean, rebuilt infrastructure, not infected systems",
          "Rotate all credentials before reconnecting systems",
          "Practise large restores so the timing is known",
          "Keep the runbook somewhere that does not depend on affected systems"
        ]
      },
      {
        heading: "Monitoring for warning signs",
        body: [
          "Unusual deletions, retention changes or bursts of downloads can be early signs of an attack. Review audit logs and investigate unexpected changes. Data Safeguard records actions in a complete activity log and alerts by email when jobs fail, which can surface disruption early."
        ]
      }
    ],
    faqs: [
      { q: "Can ransomware encrypt my backups?", a: "Yes, if it can reach them with write or delete access. Separation and immutability are the main defences." },
      { q: "Is paying the ransom a substitute for backups?", a: "No. Payment does not guarantee working decryption, and recovering from your own backups keeps control in your hands." },
      { q: "How far back should backups go for ransomware?", a: "Far enough to predate a likely compromise. Discuss this with your security team when setting retention." }
    ],
    related: ["/learn/immutable-and-offsite-copies", "/glossary/ransomware", "/glossary/immutable-backup", "/security"]
  },
  {
    slug: "immutable-and-offsite-copies",
    title: "Immutable and Offsite Copies",
    seoTitle: "Immutable and Offsite Backup Copies",
    description: "What immutable and offsite backups are, how object lock and separate accounts work, and how to add them without making recovery harder.",
    h1: "Immutable and offsite backup copies",
    intro: "An offsite copy survives the loss of a location or account. An immutable copy survives someone trying to delete it. Together they form the last line of defence when everything else has failed.",
    sections: [
      {
        heading: "Offsite: distance from failure",
        body: [
          "Offsite once meant tapes in another building. Today it means a copy outside the blast radius of production: a different account, region or provider.",
          "The test is simple: if your main cloud account were lost or compromised tomorrow, would this copy still exist and still be reachable?"
        ]
      },
      {
        heading: "Immutable: protection from change",
        body: [
          "An immutable backup cannot be modified or deleted until a retention period ends. Object storage features such as object lock or write-once-read-many settings provide this on many platforms.",
          "Immutability protects against both malicious deletion and well-meaning mistakes, such as a cleanup script with the wrong filter."
        ]
      },
      {
        heading: "Designing the setup",
        body: [
          "A practical design does not need to make every backup immutable."
        ],
        bullets: [
          "Keep regular backups for day-to-day restores",
          "Copy a subset, such as daily or weekly backups, to an offsite location",
          "Apply immutability to that offsite copy for a fixed period",
          "Use separate credentials that cannot shorten immutability settings",
          "Document how to access the offsite copy in an emergency"
        ]
      },
      {
        heading: "Trade-offs",
        body: [
          "Immutable storage cannot be cleaned up early, so mistakes in retention settings cost money until they expire. Offsite copies add transfer costs and another set of credentials to manage.",
          "Start with a modest retention period and extend it once costs are understood."
        ]
      },
      {
        heading: "Choosing targets",
        body: [
          "Choose a storage target that is separate from your production environment. In Data Safeguard, Google Drive and DigitalOcean appear as storage targets in the app, which can help place copies outside the systems they protect."
        ]
      }
    ],
    faqs: [
      { q: "What is the difference between immutable and air-gapped?", a: "Immutable storage is online but cannot be changed. Air-gapped storage is disconnected from networks entirely." },
      { q: "Can administrators delete immutable backups?", a: "In strict modes, no one can until the period ends. Some providers offer a governance mode that privileged users can override." },
      { q: "Do I need both immutable and offsite copies?", a: "They protect against different threats. Many teams combine them in a single offsite, immutable copy." }
    ],
    related: ["/learn/the-3-2-1-backup-rule", "/learn/ransomware-and-backups", "/glossary/immutable-backup", "/glossary/air-gapped-backup"]
  },
  {
    slug: "disaster-recovery-plan-template",
    title: "Disaster Recovery Plan Template",
    seoTitle: "Disaster Recovery Plan Template for Teams",
    description: "A practical outline for a disaster recovery plan: scope, roles, recovery objectives, procedures and communication, ready to adapt to your systems.",
    h1: "A disaster recovery plan template you can adapt",
    intro: "A disaster recovery plan does not need to be long. It needs to tell a stressed team what to recover first, who decides, where the backups are and how to talk to everyone else.",
    sections: [
      {
        heading: "1. Scope and systems",
        body: [
          "List the systems the plan covers, their owners and their dependencies. Rank them by priority, since you cannot restore everything at once.",
          "For each system, note where its backups live and how to reach them if your usual tools are unavailable."
        ],
        bullets: [
          "System name and owner",
          "Dependencies (databases, repositories, storage, DNS)",
          "Backup location and schedule",
          "RPO and RTO"
        ]
      },
      {
        heading: "2. Roles and decisions",
        body: [
          "Name an incident lead who makes decisions, a technical lead for each system, and a communications owner. Include deputies.",
          "Define who can declare a disaster and trigger the plan, so the team does not wait for permission while the situation worsens."
        ]
      },
      {
        heading: "3. Recovery procedures",
        body: [
          "Link to a runbook for each system rather than copying steps into the plan. Runbooks change more often than the plan, and duplication leads to drift.",
          "Include steps for verifying restored data and for switching traffic back."
        ]
      },
      {
        heading: "4. Communication",
        body: [
          "Prepare templates for internal updates and customer notices. Agree on update frequency and channels, including a fallback if your usual chat or email is affected."
        ]
      },
      {
        heading: "5. Testing and maintenance",
        body: [
          "A plan is only useful if it reflects reality. Review it after every major infrastructure change and at least twice a year. Run tabletop exercises and timed restore tests, and record what you learned.",
          "Keep a copy of the plan outside your primary systems so it remains available during an outage."
        ]
      }
    ],
    faqs: [
      { q: "How long should a DR plan be?", a: "As short as possible while still being usable. A few pages plus linked runbooks is often enough for smaller teams." },
      { q: "Where should the plan be stored?", a: "Somewhere reachable during an outage, with a copy outside your main infrastructure." },
      { q: "Who should approve the plan?", a: "The system owners and the leadership responsible for accepting the recovery objectives." }
    ],
    related: ["/learn/business-continuity-basics", "/learn/writing-a-restore-runbook", "/learn/tabletop-exercises-for-data-loss", "/glossary/disaster-recovery"]
  },
  {
    slug: "business-continuity-basics",
    title: "Business Continuity Basics",
    seoTitle: "Business Continuity Basics for Tech Teams",
    description: "Business continuity explained for technical teams: how it relates to disaster recovery, impact analysis, and where backups fit into the bigger picture.",
    h1: "Business continuity basics for technical teams",
    intro: "Disaster recovery restores systems. Business continuity keeps the organization operating while that happens. Technical teams benefit from understanding both, because backup decisions only make sense in the context of the business.",
    sections: [
      {
        heading: "Continuity vs disaster recovery",
        body: [
          "Business continuity planning asks how the organization will keep serving customers, paying staff and meeting obligations during a disruption. Disaster recovery is the technical part of that: getting systems and data back.",
          "A continuity plan might include manual workarounds, alternative suppliers or temporary communication channels, none of which involve restoring a database."
        ]
      },
      {
        heading: "Business impact analysis",
        body: [
          "A business impact analysis identifies critical processes, the systems they depend on and the cost of those processes stopping over time.",
          "Its output is a ranked list of what matters most, which drives recovery objectives and backup priorities."
        ],
        bullets: [
          "Which processes generate revenue or serve customers?",
          "Which systems do they depend on?",
          "How does the impact grow after an hour, a day, a week?",
          "What manual workarounds exist?"
        ]
      },
      {
        heading: "Where backups fit",
        body: [
          "Backups are a prerequisite for continuity, not the whole of it. Without restorable data, no workaround lasts long. With backups but no plan, recovery is slow and chaotic.",
          "Align backup schedules and retention with the priorities from the impact analysis rather than treating all systems equally."
        ]
      },
      {
        heading: "Keeping it practical",
        body: [
          "Smaller organizations do not need heavyweight frameworks. A short document with priorities, contacts, workarounds and links to recovery runbooks is a solid start.",
          "Revisit it when the business changes: a new product line or major customer can change what counts as critical."
        ]
      }
    ],
    faqs: [
      { q: "Do small companies need a continuity plan?", a: "A simple one is worthwhile. Small teams often depend on a few people and systems, which makes disruption more severe." },
      { q: "Who owns business continuity?", a: "Usually business leadership, with technical teams owning the disaster recovery parts." },
      { q: "How do continuity and backups relate?", a: "Continuity priorities determine which systems need the tightest backup schedules and fastest restores." }
    ],
    related: ["/learn/disaster-recovery-plan-template", "/learn/rpo-vs-rto", "/glossary/business-continuity", "/use-cases/backups-for-engineering-leaders"]
  },
  {
    slug: "writing-a-restore-runbook",
    title: "Writing a Restore Runbook",
    seoTitle: "How to Write a Database Restore Runbook",
    description: "How to write a restore runbook that works under pressure: prerequisites, exact steps, verification, rollback and the details people forget.",
    h1: "Writing a restore runbook that works under pressure",
    intro: "During an incident, people make mistakes they would never make on a calm afternoon. A good runbook removes guesswork so that whoever is on call can restore data correctly and quickly.",
    sections: [
      {
        heading: "Who the runbook is for",
        body: [
          "Write for a competent engineer who has never restored this particular system. Do not assume knowledge that only the original author has.",
          "Assume they are tired, under pressure and possibly working at night."
        ]
      },
      {
        heading: "What to include",
        body: [
          "A complete runbook covers the whole path from decision to verification."
        ],
        bullets: [
          "When to use this runbook and when not to",
          "Prerequisites: access, tools, credentials and where to find them",
          "How to choose the right backup",
          "Step-by-step restore commands or actions",
          "How to verify the restored data",
          "How to switch the application back and roll back if needed",
          "Who to notify and when"
        ]
      },
      {
        heading: "Writing the steps",
        body: [
          "Use numbered steps with one action each. Include exact commands where possible, with placeholders clearly marked. State the expected output so the reader knows each step worked.",
          "Call out dangerous steps explicitly, especially anything that overwrites existing data."
        ]
      },
      {
        heading: "Testing and maintaining it",
        body: [
          "The only way to know a runbook works is to follow it. During restore tests, have someone other than the author follow it exactly and note every point of confusion.",
          "Update it after every test, incident and infrastructure change. Date each revision."
        ]
      },
      {
        heading: "Starting points",
        body: [
          "Data Safeguard's app includes a Restore Guide and a Downloads area for retrieving backups. Your runbook can link to these and add the system-specific steps your team needs."
        ]
      }
    ],
    faqs: [
      { q: "Should each database have its own runbook?", a: "Systems with different engines or dependencies usually need separate runbooks. Similar systems can share one with clearly marked variations." },
      { q: "Where should runbooks live?", a: "Somewhere accessible during an outage, ideally with an offline or external copy." },
      { q: "How detailed should runbooks be?", a: "Detailed enough that someone unfamiliar with the system can follow them without asking questions." }
    ],
    related: ["/learn/testing-your-restores", "/learn/disaster-recovery-plan-template", "/guides/postgresql-restore-checklist", "/faq/restores-faq"]
  },
  {
    slug: "backup-monitoring-metrics",
    title: "Backup Monitoring Metrics",
    seoTitle: "Backup Monitoring Metrics Worth Tracking",
    description: "The backup metrics that reveal problems early: success rate, freshness, duration, size trends, storage use and restore test results.",
    h1: "Backup monitoring metrics worth tracking",
    intro: "Alerts tell you something just broke. Metrics tell you something is drifting. A few well-chosen measurements reveal slow problems before they become failures.",
    sections: [
      {
        heading: "Freshness",
        body: [
          "Freshness is the age of the most recent successful backup for each system. It is the single most useful metric because it directly reflects your actual recovery point.",
          "Compare it with each system's recovery point objective. If the newest good backup is older than the RPO, you are out of compliance with your own plan."
        ]
      },
      {
        heading: "Success rate and failures",
        body: [
          "Track the share of scheduled jobs that succeed. A slowly declining success rate often points to growing data, tightening timeouts or flaky network paths.",
          "Look at failure reasons as well as counts. Repeated authentication failures suggest credential problems; timeouts suggest capacity problems."
        ]
      },
      {
        heading: "Duration and size",
        body: [
          "Backup duration and size usually grow steadily with data. Sudden changes are warning signs."
        ],
        bullets: [
          "A sharp drop in size can mean missing tables or failed exports",
          "A sharp rise can mean runaway data or a logging table out of control",
          "Duration approaching the schedule interval risks overlapping jobs",
          "Duration growth affects the load on production systems"
        ]
      },
      {
        heading: "Storage and restore metrics",
        body: [
          "Track total storage used against your quota and forecast when you will reach it. Track restore tests too: when each system was last tested and how long the restore took.",
          "Restore duration is the metric that tells you whether your recovery time objective is realistic."
        ]
      },
      {
        heading: "Where to see these",
        body: [
          "Data Safeguard provides Backup History, reports and scheduled reports, storage-quota warnings and a weekly digest, which together cover much of this picture. Restore test results are usually best tracked in your own records alongside the runbook."
        ]
      }
    ],
    faqs: [
      { q: "What is the most important backup metric?", a: "Freshness, the age of the latest successful backup, because it shows your real recovery point." },
      { q: "How often should metrics be reviewed?", a: "Glance weekly and review trends monthly or quarterly." },
      { q: "Should we track restore times?", a: "Yes. Without measured restore times, recovery time objectives are guesses." }
    ],
    related: ["/learn/weekly-backup-reports", "/learn/measuring-recovery-time", "/features/alerts-and-reports", "/guides/monitoring-mysql-backups"]
  },
  {
    slug: "weekly-backup-reports",
    title: "Weekly Backup Reports",
    seoTitle: "Weekly Backup Reports: What to Include",
    description: "How a weekly backup report keeps teams and stakeholders informed: what to include, who should read it and how to act on what it shows.",
    h1: "Weekly backup reports: a habit that catches drift",
    intro: "Individual alerts handle emergencies. A weekly report handles everything else: the slow trends, the quietly skipped jobs and the questions managers ask about whether data is protected.",
    sections: [
      {
        heading: "Why a weekly cadence works",
        body: [
          "Daily reports become noise and monthly reports arrive too late. Weekly is frequent enough to catch problems while they are small and infrequent enough that people actually read it.",
          "It also gives a natural rhythm for small maintenance tasks such as adjusting retention or replacing expiring credentials."
        ]
      },
      {
        heading: "What to include",
        body: [
          "Keep the report short enough to read in a couple of minutes."
        ],
        bullets: [
          "Jobs run, succeeded and failed during the week",
          "Systems whose latest good backup is older than expected",
          "Storage used and change since last week",
          "Notable changes to schedules, retention or members",
          "Open issues and their owners"
        ]
      },
      {
        heading: "Audience",
        body: [
          "Engineers need detail; managers need confidence and exceptions. One report can serve both if it leads with a summary and puts detail below.",
          "Clients of agencies and service providers often value a simplified version, as long as it is accurate and avoids promises the data does not support."
        ]
      },
      {
        heading: "Turning reports into action",
        body: [
          "A report nobody acts on is decoration. Assign each exception to a person and check it is resolved by the next report.",
          "Watch for the same exception appearing week after week, which signals a deeper problem worth fixing properly."
        ]
      },
      {
        heading: "Weekly digest in Data Safeguard",
        body: [
          "Data Safeguard sends a weekly digest by email and supports reports and scheduled reports, so a regular summary can arrive without anyone assembling it manually."
        ]
      }
    ],
    faqs: [
      { q: "Is a weekly digest enough without alerts?", a: "No. Failures should trigger immediate alerts; the digest summarises and catches slower trends." },
      { q: "Who should receive the weekly report?", a: "System owners, whoever is on call, and managers who need assurance that backups are working." },
      { q: "Should clients see backup reports?", a: "Many agencies share summaries with clients. Keep them accurate and avoid exposing sensitive details." }
    ],
    related: ["/glossary/weekly-digest", "/learn/backup-monitoring-metrics", "/features/alerts-and-reports", "/learn/backups-for-agencies-with-many-clients"]
  },
  {
    slug: "cron-for-backups",
    title: "Cron for Backups",
    seoTitle: "Using Cron Expressions to Schedule Backups",
    description: "How cron expressions work for backup scheduling, common patterns, time zone pitfalls and how to read a schedule correctly before you rely on it.",
    h1: "Using cron expressions to schedule backups",
    intro: "Cron is the long-standing standard for describing recurring schedules. Learning to read and write cron expressions makes backup schedules precise, reviewable and easy to compare.",
    sections: [
      {
        heading: "The five fields",
        body: [
          "A standard cron expression has five fields: minute, hour, day of month, month and day of week. An asterisk means \"every\".",
          "For example, 0 2 * * * means minute 0 of hour 2, every day: a daily backup at 2am."
        ],
        bullets: [
          "Minute: 0-59",
          "Hour: 0-23",
          "Day of month: 1-31",
          "Month: 1-12",
          "Day of week: 0-6 (Sunday is 0; many systems also accept 7)"
        ]
      },
      {
        heading: "Common backup patterns",
        body: [
          "A handful of patterns cover most backup schedules."
        ],
        bullets: [
          "0 * * * *: hourly, on the hour",
          "0 */6 * * *: every six hours",
          "30 1 * * *: daily at 1:30am",
          "0 3 * * 0: weekly on Sunday at 3am",
          "0 4 1 * *: monthly on the first day at 4am"
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "Time zones cause the most confusion. Know whether the scheduler uses UTC or a local zone, and remember that daylight saving changes can skip or repeat local times.",
          "When both day-of-month and day-of-week are set, traditional cron runs the job if either matches, not both. Monthly last-day schedules need workarounds because standard cron has no \"last day\" value."
        ]
      },
      {
        heading: "Choosing times wisely",
        body: [
          "Avoid the top of the hour if many jobs share infrastructure; offset minutes such as 7 or 23 spread load. Schedule heavy backups away from peak traffic and away from other maintenance jobs.",
          "Data Safeguard uses cron for scheduling with retention set per project, so these patterns apply directly."
        ]
      }
    ],
    faqs: [
      { q: "Does */15 mean every 15 minutes?", a: "In the minute field, yes: it runs at minutes 0, 15, 30 and 45." },
      { q: "Can cron run a job on the last day of the month?", a: "Not directly in standard syntax. Common workarounds run on the first day of the next month or use a check inside the job." },
      { q: "What time zone does cron use?", a: "It depends on the scheduler. Check before relying on a schedule, especially around daylight saving changes." }
    ],
    related: ["/cron", "/cron/cron-syntax-reference-for-backups", "/cron/last-day-of-month-cron-workaround", "/glossary/cron-expression", "/features/scheduled-hands-free-backups"]
  },
  {
    slug: "avoiding-backup-window-collisions",
    title: "Avoiding Backup Window Collisions",
    seoTitle: "Avoiding Backup Window Collisions",
    description: "When backups overlap each other or other maintenance, everything slows down. Learn how to map backup windows and stagger jobs to avoid collisions.",
    h1: "Avoiding backup window collisions",
    intro: "As the number of backup jobs grows, they start competing for the same disks, networks and database servers. Collisions slow everything down and can push jobs into business hours or cause failures.",
    sections: [
      {
        heading: "What a collision looks like",
        body: [
          "A collision happens when jobs that share a resource run at the same time. Two large databases on one server, a backup overlapping a nightly batch job, or many jobs uploading to the same storage at midnight are typical examples.",
          "Symptoms include longer durations, timeouts, slow application performance and failures that only happen on certain days."
        ]
      },
      {
        heading: "Map your windows",
        body: [
          "Before changing schedules, list everything that runs off-peak."
        ],
        bullets: [
          "Backup jobs and their typical durations",
          "ETL, reporting and batch processing jobs",
          "Database maintenance such as vacuuming or index rebuilds",
          "Deployments and migrations",
          "Provider maintenance windows"
        ]
      },
      {
        heading: "Stagger and spread",
        body: [
          "Offset start times so heavy jobs on shared resources do not overlap. Spread jobs across the night rather than starting them all at midnight, and use minutes other than :00 to avoid the busiest moment.",
          "Leave buffer time. If a job usually takes 40 minutes, give it an hour before the next job on the same server."
        ]
      },
      {
        heading: "Watch for drift",
        body: [
          "Durations grow as data grows, so a schedule that fitted last year may collide this year. Review durations periodically and move jobs before they overlap.",
          "If a single job no longer fits its window, consider backing up from a replica or changing the backup method."
        ]
      },
      {
        heading: "Time zones and global teams",
        body: [
          "\"Off-peak\" depends on where your users are. For global products there may be no quiet window, which makes low-impact backup methods more important than clever timing."
        ]
      }
    ],
    faqs: [
      { q: "Should all backups run at midnight?", a: "No. Clustering jobs at one time creates contention. Spread them across the off-peak window." },
      { q: "How do I know if jobs are colliding?", a: "Compare start and end times in backup history and look for longer durations when jobs overlap." },
      { q: "What if there is no off-peak period?", a: "Use replicas or low-impact backup methods, and keep each job's load predictable." }
    ],
    related: ["/glossary/backup-window", "/cron/off-peak-nightly-backup-cron", "/learn/cron-for-backups", "/learn/consistent-backups-under-load"]
  },
  {
    slug: "backing-up-large-databases",
    title: "Backing Up Large Databases",
    seoTitle: "Strategies for Backing Up Large Databases",
    description: "Techniques for backing up large databases: physical backups, replicas, incremental approaches, compression, parallelism and realistic restore planning.",
    h1: "Strategies for backing up large databases",
    intro: "Approaches that work well for a few gigabytes often break down at hundreds of gigabytes or more. Large databases need backup methods chosen for speed, low impact and, above all, realistic restore times.",
    sections: [
      {
        heading: "Where simple dumps struggle",
        body: [
          "Logical dumps read every row and write it out as text or documents. At large sizes they take hours, add sustained load and produce restores that take even longer because indexes must be rebuilt.",
          "If a backup cannot finish between scheduled runs, it cannot meet its own schedule."
        ]
      },
      {
        heading: "Techniques that scale",
        body: [
          "Several techniques are commonly combined for large databases."
        ],
        bullets: [
          "Physical backups that copy data files rather than rows",
          "Backups taken from a replica to protect the primary",
          "Incremental or differential backups between full backups",
          "Log archiving (WAL, binary log, oplog) for finer recovery points",
          "Parallel dump and restore where the tools support it",
          "Compression to reduce storage and transfer time"
        ]
      },
      {
        heading: "Plan the restore first",
        body: [
          "The restore is what counts. Measure how long a full restore takes, including transfer from storage and any index builds. If it exceeds your recovery time objective, change the method before an incident forces the issue.",
          "Consider whether partial restores, such as a single table, can meet common needs faster than restoring everything."
        ]
      },
      {
        heading: "Reduce what you back up",
        body: [
          "Large databases often contain data that does not need the same protection: caches, session tables, logs or derived data that can be rebuilt. Excluding or separately handling these can shrink backups significantly.",
          "Archiving old data out of the main database also helps both backups and performance."
        ]
      }
    ],
    faqs: [
      { q: "At what size is a database considered large?", a: "There is no fixed threshold. It becomes large when your backup or restore method no longer fits your schedule or recovery time objective." },
      { q: "Are incremental backups safe?", a: "Yes, if the chain is intact and tested. A damaged link in the chain can affect every later incremental." },
      { q: "Should large backups be compressed?", a: "Usually. Compression reduces storage and transfer time, at some CPU cost." }
    ],
    related: ["/learn/logical-vs-physical-backups", "/glossary/incremental-backup", "/learn/compression-and-backup-size", "/learn/partial-restores-explained"]
  },
  {
    slug: "consistent-backups-under-load",
    title: "Consistent Backups Under Load",
    seoTitle: "Taking Consistent Backups Under Load",
    description: "How to take backups that are internally consistent while a database is busy, using transactions, snapshots, replicas and careful scheduling.",
    h1: "Taking consistent backups while the database is busy",
    intro: "A backup is only useful if it represents a single, coherent moment. Capturing that moment while users keep writing data is one of the central challenges in database backup.",
    sections: [
      {
        heading: "What consistency means",
        body: [
          "A consistent backup reflects the database as it existed at one instant. Orders and their line items match, foreign keys point to existing rows and totals agree with details.",
          "An inconsistent backup might capture one table before a transaction and another after it, leaving data that looks valid but contradicts itself."
        ]
      },
      {
        heading: "How databases help",
        body: [
          "Most modern databases provide a way to read a consistent snapshot without stopping writes."
        ],
        bullets: [
          "PostgreSQL: pg_dump uses a single transaction snapshot",
          "MySQL with InnoDB: mysqldump --single-transaction",
          "MongoDB replica sets: mongodump --oplog captures changes during the dump",
          "Filesystem or volume snapshots with the database flushed or with journal included"
        ]
      },
      {
        heading: "Reducing the impact on production",
        body: [
          "Consistent reads still consume I/O and memory, and long-running snapshots can hold back cleanup in some engines. On busy systems, take backups from a replica, schedule them in quieter periods and monitor their effect.",
          "Throttling or lower process priority can help, at the cost of longer durations."
        ]
      },
      {
        heading: "Consistency across systems",
        body: [
          "Applications often span several stores: a relational database, a document store and object storage for uploads. Backing each up at a different time means a restore may reference files that do not exist, or the reverse.",
          "Perfect cross-system consistency is hard. Practical steps include scheduling related backups close together, recording timestamps and writing reconciliation steps into your restore runbook."
        ]
      }
    ],
    faqs: [
      { q: "Do I need to stop my application to take a consistent backup?", a: "Usually not. Most databases offer consistent online backup methods, though some storage engines or setups still require locks." },
      { q: "Is a crash-consistent snapshot good enough?", a: "Often, because databases are designed to recover from crashes. Test restores to confirm it works for your workload." },
      { q: "Can backing up from a replica cause inconsistency?", a: "The backup is consistent with the replica's state, which may lag behind the primary. Monitor replication lag." }
    ],
    related: ["/glossary/consistent-backup", "/glossary/hot-backup", "/learn/avoiding-backup-window-collisions", "/learn/backing-up-large-databases"]
  },
  {
    slug: "backing-up-managed-databases",
    title: "Backing Up Managed Databases",
    seoTitle: "Do Managed Databases Need Extra Backups?",
    description: "Managed database services include backups, but with limits. Learn what built-in backups cover, where the gaps are and when to add independent copies.",
    h1: "Backing up managed databases: what the provider covers",
    intro: "Managed databases remove much operational work, including routine backups. That convenience makes it easy to stop thinking about recovery, even though built-in backups have limits you should understand.",
    sections: [
      {
        heading: "What built-in backups usually provide",
        body: [
          "Most managed database services take automatic backups and allow restores to a recent point within a retention window. This is valuable and should be enabled.",
          "Details such as retention length, restore granularity and where backups are stored vary by provider and plan, so read your provider's documentation carefully."
        ]
      },
      {
        heading: "Common gaps",
        body: [
          "Built-in backups are tied to the provider and the account that owns the database."
        ],
        bullets: [
          "Deleting the database instance may delete its automatic backups too",
          "Backups live in the same account, so one compromise can reach both",
          "Retention windows may be shorter than you need",
          "Restores often create a new instance rather than recovering a single table",
          "Exporting to another provider can be awkward"
        ]
      },
      {
        heading: "Adding an independent copy",
        body: [
          "An independent logical backup stored outside the provider's account covers these gaps. It gives you a portable copy you control, with retention you choose.",
          "This is the managed-database version of the 3-2-1 rule: the provider's backups are one copy, and your independent backup is the offsite one."
        ]
      },
      {
        heading: "Practical considerations",
        body: [
          "Managed databases often limit superuser access, so use a backup user with the read privileges your dump tool needs. Allow network access only from the systems that run backups.",
          "Data Safeguard can back up MySQL, PostgreSQL and MongoDB sources and supports DigitalOcean, which covers many managed database setups. Check connectivity and permissions for your specific provider."
        ]
      }
    ],
    faqs: [
      { q: "Are managed database backups enough on their own?", a: "They cover many failures, but not account loss, accidental instance deletion in some cases, or needs for long retention." },
      { q: "Can I run pg_dump against a managed PostgreSQL database?", a: "Generally yes, with a user that has sufficient read privileges and network access." },
      { q: "Do independent backups conflict with provider backups?", a: "No. They run separately. Schedule them to avoid peak load." }
    ],
    related: ["/glossary/managed-database", "/learn/cloud-provider-snapshots-are-not-enough", "/learn/digitalocean-backup-options-overview", "/integrations/digitalocean"]
  },
  {
    slug: "cloud-provider-snapshots-are-not-enough",
    title: "Cloud Provider Snapshots Are Not Enough",
    seoTitle: "Why Cloud Provider Snapshots Are Not Enough",
    description: "Provider snapshots are convenient, but they share your account, your provider and your credentials. Learn the scenarios where they fail you.",
    h1: "Why cloud provider snapshots are not enough on their own",
    intro: "Snapshots are one click away in almost every cloud console, and for many teams they are the whole backup strategy. They are a good tool with a specific blind spot: they fail in the same situations your infrastructure does.",
    sections: [
      {
        heading: "Shared fate",
        body: [
          "Snapshots usually live in the same provider and the same account as the resources they protect. Anything that removes access to that account removes access to the snapshots as well.",
          "This shared fate is the core weakness. A backup is supposed to survive the failure of the thing it protects."
        ]
      },
      {
        heading: "Scenarios where snapshots fail",
        body: [
          "These situations are uncommon individually, but together they are a real risk."
        ],
        bullets: [
          "A compromised account deletes resources and snapshots",
          "A billing dispute or suspension locks the account",
          "An automation script deletes resources along with their snapshots",
          "Snapshot retention is short and a problem is discovered late",
          "You need to move to another provider quickly"
        ]
      },
      {
        heading: "Granularity and portability",
        body: [
          "Snapshots usually capture entire volumes or instances. Restoring one table or one repository means restoring a whole disk somewhere and extracting what you need.",
          "Snapshots are also provider-specific formats. A logical backup can be restored almost anywhere."
        ]
      },
      {
        heading: "Using snapshots well",
        body: [
          "Keep snapshots for what they are good at: quick rollback before risky changes and fast recovery of whole machines. Add independent backups stored outside the account for everything you cannot afford to lose.",
          "Data Safeguard supports DigitalOcean and Amazon S3 as sources alongside databases and GitHub, with Google Drive and DigitalOcean as storage targets, which can help place copies outside a single provider's account."
        ]
      }
    ],
    faqs: [
      { q: "Should I stop using snapshots?", a: "No. Snapshots are useful. They simply should not be your only copy." },
      { q: "Are snapshots in another region enough?", a: "They protect against regional failure, but not against account-level problems if they remain in the same account." },
      { q: "How do snapshots and backups fit the 3-2-1 rule?", a: "Snapshots can be one copy. An independent backup stored elsewhere provides the offsite copy." }
    ],
    related: ["/learn/backups-vs-snapshots", "/learn/the-3-2-1-backup-rule", "/learn/backing-up-managed-databases", "/glossary/snapshot"]
  },
  {
    slug: "backups-for-startups",
    title: "Backups for Startups",
    seoTitle: "A Practical Backup Strategy for Startups",
    description: "A lean backup approach for startups: what to protect first, a simple schedule, who owns it, and when to invest more as the company grows.",
    h1: "A practical backup strategy for startups",
    intro: "Startups move fast and run on small teams, which is exactly why data loss hurts so much. A lean, well-chosen backup setup takes little time and protects the thing investors and customers trust you with.",
    sections: [
      {
        heading: "Protect the irreplaceable first",
        body: [
          "Start with data you cannot recreate: the production database, customer uploads and source code. Infrastructure can often be rebuilt from code; customer data cannot.",
          "Make a short list and agree on it as a team."
        ],
        bullets: [
          "Production database",
          "Object storage with user uploads",
          "Git repositories",
          "Configuration and secrets, stored in a proper secrets manager"
        ]
      },
      {
        heading: "A simple starting schedule",
        body: [
          "A daily backup of the production database, kept for a few weeks, is a reasonable starting point for many early products. Add a backup before every migration or major deployment.",
          "Tighten the schedule once customer data volume or business impact grows."
        ]
      },
      {
        heading: "Give it an owner",
        body: [
          "In small teams, everyone assumes someone else is watching backups. Name an owner, route failure alerts to them and to a shared channel, and make restore testing part of their routine.",
          "Write a one-page runbook early, before the person who set things up leaves or forgets."
        ]
      },
      {
        heading: "Avoid common early mistakes",
        body: [
          "Early-stage teams often rely on provider snapshots alone, use admin credentials for backups or never test a restore. Each is easy to fix while the system is small."
        ]
      },
      {
        heading: "Growing with the company",
        body: [
          "As you add databases, teammates and customers, you will need more sources, more storage and stricter access control. Data Safeguard's Free plan covers 3 databases, 10 GB of storage and 3 members at $0, with Pro and Business plans for larger needs."
        ]
      }
    ],
    faqs: [
      { q: "Is it too early to think about backups before launch?", a: "No. Set up basic backups before real users arrive, while it is quick and easy." },
      { q: "How much time does a basic setup take?", a: "With a managed tool, connecting a database and setting a schedule usually takes a short session, plus time for a first restore test." },
      { q: "Do investors ask about backups?", a: "Some due diligence processes ask about data protection. Having a documented approach helps answer those questions." }
    ],
    related: ["/use-cases/backups-for-startups", "/pricing/free-plan", "/learn/taking-backups-before-deployments", "/learn/common-backup-mistakes"]
  },
  {
    slug: "backups-for-agencies-with-many-clients",
    title: "Backups for Agencies with Many Clients",
    seoTitle: "Managing Backups for Many Agency Clients",
    description: "How agencies can organize backups across many client systems: separation per client, consistent policies, scoped access and clear reporting.",
    h1: "Managing backups for an agency with many clients",
    intro: "Agencies often look after dozens of client databases, repositories and storage buckets. Without structure, backup coverage becomes patchy and nobody can say with confidence which clients are protected.",
    sections: [
      {
        heading: "Organize by client",
        body: [
          "Group each client's sources together so schedules, retention and access can be managed as a unit. This makes it easy to answer \"is this client covered?\" and to remove everything cleanly when a contract ends.",
          "In Data Safeguard, projects are the natural unit for this, with cron schedules and retention policies set per project."
        ]
      },
      {
        heading: "Standardize policies",
        body: [
          "Define a few standard policies and apply them consistently, rather than inventing a new schedule for every client."
        ],
        bullets: [
          "Basic: daily backups with shorter retention",
          "Standard: more frequent backups with longer retention",
          "Custom: agreed explicitly and documented for clients with special needs"
        ]
      },
      {
        heading: "Scope access carefully",
        body: [
          "Not every team member needs access to every client's data. Use roles to limit who can download or restore, and review access as staff and contractors change.",
          "Keep client credentials out of shared documents. Write-only credential storage means team members can update a client's connection without being able to read it."
        ]
      },
      {
        heading: "Report to clients",
        body: [
          "Clients value evidence that their data is protected. A regular summary of jobs run, failures resolved and restore tests performed builds trust and supports renewals.",
          "Keep reports factual and avoid promising recovery times you have not measured."
        ]
      },
      {
        heading: "Plan for scale",
        body: [
          "Count databases, storage and members before committing to a plan. Data Safeguard's Pro plan includes 15 databases and 250 GB, and Business includes 30 databases and 500 GB, with Enterprise for unlimited needs."
        ]
      }
    ],
    faqs: [
      { q: "Should each client have separate backup storage?", a: "Separating clients makes access control, reporting and offboarding simpler, and it reduces the risk of mixing data." },
      { q: "Who owns backups, the agency or the client?", a: "Agree on this in the contract, including what happens to backups when the engagement ends." },
      { q: "How do we handle a client leaving?", a: "Hand over or delete backups as agreed, remove credentials and document the outcome." }
    ],
    related: ["/use-cases/backups-for-agencies", "/use-cases/backups-for-managed-service-providers", "/learn/weekly-backup-reports", "/pricing/pro-plan", "/pricing/business-plan"]
  },
  {
    slug: "onboarding-a-team-to-backups",
    title: "Onboarding a Team to Backups",
    seoTitle: "How to Onboard a Team to Backup Practices",
    description: "How to bring new team members into backup responsibilities: access, documentation, a supervised restore and clear ownership from day one.",
    h1: "Onboarding a team to your backup practices",
    intro: "Backup knowledge tends to live in one person's head. Deliberate onboarding spreads it across the team so recovery never depends on a single person being available.",
    sections: [
      {
        heading: "Start with the why",
        body: [
          "New members should understand which systems matter most, what the recovery objectives are and what failures have happened before. Context makes procedures memorable.",
          "A short walkthrough of the disaster recovery plan is a good first step."
        ]
      },
      {
        heading: "Grant the right access",
        body: [
          "Give each person the role they need, not a copy of someone else's access. Many people only need to view job status; fewer need to change schedules or download backups.",
          "Invite members individually rather than sharing accounts, so the audit log shows who did what."
        ]
      },
      {
        heading: "A practical onboarding checklist",
        body: [
          "A checklist keeps onboarding consistent."
        ],
        bullets: [
          "Read the backup policy and DR plan",
          "Tour the backup tool: projects, schedules, history and alerts",
          "Join the alert channel or distribution list",
          "Perform a supervised restore into staging using the runbook",
          "Note any confusing steps and improve the runbook"
        ]
      },
      {
        heading: "Shared ownership",
        body: [
          "After onboarding, include the new member in the rotation for reviewing alerts and running restore tests. Ownership that rotates keeps knowledge fresh.",
          "Data Safeguard supports member invites, per-role permissions and a complete activity log, with sign-in through Google OAuth SSO, which fits this kind of individual, role-based onboarding."
        ]
      }
    ],
    faqs: [
      { q: "Should new engineers restore production data in their first week?", a: "Into a staging environment, under supervision, yes. Never into production as an exercise." },
      { q: "What role should a new member start with?", a: "The least privileged role that lets them do their work, expanded as responsibilities grow." },
      { q: "How do we keep onboarding material current?", a: "Ask each new member to fix any outdated steps they find during onboarding." }
    ],
    related: ["/learn/rbac-for-backup-platforms", "/learn/offboarding-members-securely", "/glossary/member-invite", "/features/roles-rbac-and-audit"]
  },
  {
    slug: "sso-for-internal-tools",
    title: "SSO for Internal Tools",
    seoTitle: "Why Use SSO for Internal Tools and Backups",
    description: "Single sign-on for internal tools such as backup platforms: the security and offboarding benefits, OAuth vs SAML, and what to plan for.",
    h1: "Single sign-on for internal tools like backup platforms",
    intro: "Every separate login is another password to manage and another account to forget when someone leaves. Single sign-on (SSO) ties access to internal tools to the identity system your organization already controls.",
    sections: [
      {
        heading: "Why SSO matters for sensitive tools",
        body: [
          "Backup platforms hold copies of your most important data. Access should follow the same rules as your other critical systems: strong authentication, central control and fast removal.",
          "SSO lets identity policies such as multi-factor authentication apply automatically, without configuring them tool by tool."
        ]
      },
      {
        heading: "The offboarding benefit",
        body: [
          "When someone leaves, disabling their account in the identity provider blocks access to every tool connected through SSO. Without it, each tool's account must be found and removed individually, and some are always missed."
        ]
      },
      {
        heading: "OAuth sign-in and SAML",
        body: [
          "Many tools offer sign-in with an existing provider account using OAuth-based flows, such as signing in with Google. This is simple and widely available.",
          "SAML is common in larger organizations with dedicated identity providers and offers more central control over which users can access which applications."
        ],
        bullets: [
          "OAuth sign-in: quick to adopt, uses existing accounts",
          "SAML: centralised policy, typical in enterprise identity setups"
        ]
      },
      {
        heading: "What to plan for",
        body: [
          "SSO handles authentication, not authorization. You still need roles inside each tool. Plan a break-glass method for when the identity provider is unavailable, since that may coincide with an incident.",
          "Data Safeguard supports Google OAuth SSO, and SSO/SAML is part of the Enterprise plan."
        ]
      }
    ],
    faqs: [
      { q: "Does SSO replace role-based access control?", a: "No. SSO confirms who someone is; RBAC decides what they can do." },
      { q: "Is sign-in with Google the same as SAML?", a: "No. Both provide single sign-on, but SAML is a separate standard typically used with enterprise identity providers." },
      { q: "What if the identity provider is down?", a: "Plan and document an emergency access procedure in advance." }
    ],
    related: ["/glossary/single-sign-on-sso", "/glossary/saml", "/glossary/oauth", "/pricing/enterprise-plan", "/learn/offboarding-members-securely"]
  },
  {
    slug: "least-privilege-database-users",
    title: "Least-Privilege Database Users",
    seoTitle: "Least-Privilege Database Users for Backups",
    description: "Why backup jobs should use dedicated, least-privilege database users, what permissions they typically need, and how to set them up safely.",
    h1: "Least-privilege database users for backup jobs",
    intro: "It is tempting to give a backup job the admin credentials because they are already at hand. A dedicated user with only the permissions backups need limits the damage if that credential is ever exposed.",
    sections: [
      {
        heading: "Why a dedicated backup user",
        body: [
          "A dedicated user makes backup activity easy to identify in database logs and lets you rotate or revoke its credentials without affecting the application.",
          "Most importantly, it can be restricted to reading, so a leak cannot be used to change or destroy data."
        ]
      },
      {
        heading: "Typical permissions",
        body: [
          "Exact requirements depend on the engine, version and backup tool, so check the documentation. In general, logical backups need read access plus a few extras."
        ],
        bullets: [
          "MySQL: SELECT, plus privileges such as SHOW VIEW, TRIGGER, EVENT and LOCK TABLES depending on options",
          "PostgreSQL: read access to the schemas and tables being dumped; newer versions offer a built-in read-all-data role",
          "MongoDB: the built-in backup role, or read access to the relevant databases"
        ]
      },
      {
        heading: "Network and host restrictions",
        body: [
          "Limit where the backup user can connect from. Restricting the user to specific hosts or network ranges means a leaked password alone is not enough.",
          "Require encrypted connections where the database supports them."
        ]
      },
      {
        heading: "Keeping it least privilege",
        body: [
          "Permissions tend to grow when something fails and someone grants broad access to fix it quickly. Review the backup user's grants periodically and remove anything not needed.",
          "In Data Safeguard, credentials are encrypted on entry and write-only, which pairs well with a least-privilege user: the secret cannot be read back from the tool, and even if it leaked elsewhere it could only read data."
        ]
      }
    ],
    faqs: [
      { q: "Can the backup user be read-only?", a: "For most logical backups, yes, with a few engine-specific extra privileges." },
      { q: "Should restores use the same user?", a: "No. Restores need write access and should use a separate, controlled account." },
      { q: "How often should we review backup user permissions?", a: "At least during regular access reviews and whenever the backup method changes." }
    ],
    related: ["/glossary/least-privilege", "/learn/why-credentials-should-be-write-only", "/learn/rotating-backup-credentials", "/guides/mysql-backup-credential-security"]
  },
  {
    slug: "rotating-backup-credentials",
    title: "Rotating Backup Credentials",
    seoTitle: "How to Rotate Backup Credentials Safely",
    description: "A safe procedure for rotating the credentials backup jobs use, avoiding missed backups during the change, and deciding how often to rotate.",
    h1: "Rotating backup credentials without missing a backup",
    intro: "Credentials age. People leave, secrets end up in places they should not, and tokens expire. Regular rotation limits how long a leaked credential remains useful, but done carelessly it causes silent backup failures.",
    sections: [
      {
        heading: "When to rotate",
        body: [
          "Rotate on a regular schedule and immediately in response to specific events."
        ],
        bullets: [
          "A person with access to the credential leaves",
          "A credential may have been exposed in logs, tickets or chat",
          "A security incident affects related systems",
          "A provider token is approaching expiry"
        ]
      },
      {
        heading: "A safe rotation procedure",
        body: [
          "Avoid the window where the old credential is revoked but the new one is not yet in place. Create first, switch, verify, then revoke.",
          "For databases, this often means creating a new backup user or a second password, updating the backup tool, running a test backup and only then removing the old one."
        ]
      },
      {
        heading: "Verify after rotating",
        body: [
          "Trigger a backup manually or wait for the next scheduled run and confirm it succeeds. Many rotation mistakes only surface the next night, when nobody is watching.",
          "Make sure failure alerts are active so any problem is noticed quickly."
        ]
      },
      {
        heading: "Record the rotation",
        body: [
          "Note when each credential was last rotated and by whom. In Data Safeguard, credential updates happen through the app with credentials write-only after entry, and actions are captured in the activity log, which helps confirm when changes were made."
        ]
      }
    ],
    faqs: [
      { q: "How often should backup credentials be rotated?", a: "Follow your organization's security policy. Many teams rotate on a fixed schedule and immediately after any suspected exposure." },
      { q: "What about GitHub tokens?", a: "Treat them like other credentials: scope them narrowly, track expiry and rotate before they expire." },
      { q: "Will rotating cause a backup to fail?", a: "Only if the old credential is revoked before the new one is in place. Create, switch, verify, then revoke." }
    ],
    related: ["/learn/why-credentials-should-be-write-only", "/learn/least-privilege-database-users", "/glossary/api-token", "/guides/postgresql-backup-credential-security"]
  },
  {
    slug: "common-backup-mistakes",
    title: "Common Backup Mistakes",
    seoTitle: "Common Backup Mistakes and How to Avoid Them",
    description: "The backup mistakes that most often turn incidents into permanent data loss, from untested restores to shared credentials, and how to avoid each one.",
    h1: "Common backup mistakes and how to avoid them",
    intro: "Most data loss is not caused by exotic failures. It comes from a short list of ordinary mistakes that are easy to make and easy to fix once you know to look for them.",
    sections: [
      {
        heading: "Never testing a restore",
        body: [
          "The most common mistake is assuming backups work because jobs report success. Corrupt files, missing tables and incompatible versions only show up when you restore.",
          "Fix: schedule restore tests and record the results."
        ]
      },
      {
        heading: "Keeping all copies in one place",
        body: [
          "Backups in the same account, provider or server as production share its fate. One compromised credential or account problem can remove everything.",
          "Fix: follow the 3-2-1 rule and keep at least one copy outside the production environment."
        ]
      },
      {
        heading: "Ignoring failures",
        body: [
          "Alerts that go to an unmonitored inbox, or that fire so often they are ignored, are as bad as no alerts."
        ],
        bullets: [
          "Route alerts to an owned, shared channel",
          "Fix recurring failures at the root",
          "Review backup history regularly"
        ]
      },
      {
        heading: "Over-privileged and shared credentials",
        body: [
          "Using admin accounts for backups, sharing logins between team members or pasting credentials into documents increases both the chance and the impact of a leak.",
          "Fix: dedicated least-privilege users, individual accounts with roles, and write-only credential storage."
        ]
      },
      {
        heading: "Forgetting parts of the system",
        body: [
          "Teams back up the main database and forget repositories, object storage, database roles or configuration. A restore then succeeds but the application still cannot run.",
          "Fix: list every data source the application needs and confirm each is covered. Data Safeguard supports MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, which covers many common pieces in one place."
        ]
      }
    ],
    faqs: [
      { q: "What is the single most important fix?", a: "Testing restores. It reveals most other problems at the same time." },
      { q: "Are retention mistakes common?", a: "Yes. Retention that is too short is often discovered only when a late-detected problem cannot be undone." },
      { q: "How do I audit my current backups?", a: "List every data source, check its schedule, retention, storage location and last tested restore, and fix gaps in priority order." }
    ],
    related: ["/learn/testing-your-restores", "/learn/the-3-2-1-backup-rule", "/learn/the-most-common-causes-of-data-loss", "/learn/checklist-for-evaluating-backup-tools"]
  }
];
