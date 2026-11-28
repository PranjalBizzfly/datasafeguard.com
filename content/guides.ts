import type { Guide } from "./types";

export const guides: Guide[] = [
{
    slug: "mysql-backup-strategy",
    source: "mysql",
    topic: "backup-strategy",
    title: "MySQL Backup Strategy",
    seoTitle: "MySQL Backup Strategy: Dumps, Binlogs and Layers",
    description: "Plan a MySQL backup strategy around logical dumps, binary logs and offsite copies, and see where scheduling, retention and encryption fit in.",
    h1: "Building a MySQL backup strategy",
    intro: "A good MySQL backup strategy starts with a clear view of how much data you can afford to lose and how quickly you need it back. This guide covers the common building blocks and how a managed backup workflow fits around them.",
    sections: [
      {
        heading: "Logical versus physical backups in MySQL",
        body: [
          "The most familiar MySQL backup is a logical dump produced by mysqldump. It writes SQL statements that recreate schemas and rows, which makes it portable across versions and easy to inspect. For InnoDB tables, the --single-transaction option takes a consistent snapshot without locking tables for the whole run, which is why it is the usual default for production dumps.",
          "Physical backups copy the data files themselves. They are generally faster to restore for large datasets but are tied more closely to the server version and storage engine. Many teams combine both: frequent logical dumps for portability and occasional physical copies for fast full recovery."
        ]
      },
      {
        heading: "Where the binary log fits",
        body: [
          "The binary log (binlog) records every change that modifies data. In general practice, teams keep binlogs alongside full dumps so they can replay changes with mysqlbinlog up to a chosen moment. This narrows the gap between your last full backup and the point of failure, which directly improves your recovery point objective.",
          "Binlogs need their own retention planning. If they are purged on the server before they are copied elsewhere, the replay chain breaks. Treat binlog expiry settings as part of the backup plan. It is more than a disk-space setting."
        ]
      },
      {
        heading: "Layering copies with the 3-2-1 idea",
        body: [
          "The widely used 3-2-1 rule suggests three copies of data, on two kinds of media, with one copy offsite. For MySQL, that often means the live database, a local dump for quick restores, and an encrypted copy held somewhere independent of the database host."
        ],
        bullets: [
          "Keep at least one copy off the database server and outside its cloud account if possible.",
          "Record the MySQL version and character set with each dump.",
          "Include stored routines and events (mysqldump --routines --events) if you rely on them."
        ]
      },
      {
        heading: "How Data Safeguard fits",
        body: [
          "Data Safeguard lists MySQL as a supported source. You set cron schedules and retention policies per project, and jobs run and verify automatically. Backups are encrypted at rest with AES-256-GCM, and the credentials you enter are write-only, so they are not shown back after saving. Failure emails, storage-quota warnings and the audit log help you confirm the plan is actually running.",
          "Data Safeguard does not replace your own decisions about binlog handling or replica design. Use it as the scheduled, encrypted, audited layer of the strategy, and document the rest in your runbooks."
        ]
      }
    ],
    faqs: [
      { q: "Is mysqldump enough on its own?", a: "For small databases with relaxed recovery targets it can be. Larger or busier databases usually add binary logs or physical backups to reduce data loss and restore time." },
      { q: "Why use --single-transaction?", a: "For InnoDB tables it gives a consistent snapshot without holding table locks for the entire dump. It does not provide the same guarantee for non-transactional engines such as MyISAM." },
      { q: "Does Data Safeguard back up MySQL?", a: "Yes, MySQL is one of the listed sources. Contact sales to confirm details of how a specific setup is handled." }
    ],
    related: ["/integrations/mysql", "/guides/mysql-backup-scheduling-and-retention", "/glossary/binary-log-mysql-binlog", "/glossary/logical-backup", "/features/scheduled-hands-free-backups"]
  },
  {
    slug: "mysql-backup-scheduling-and-retention",
    source: "mysql",
    topic: "scheduling-and-retention",
    title: "MySQL Backup Scheduling and Retention",
    seoTitle: "MySQL Backup Scheduling and Retention Policies",
    description: "Choose a MySQL backup cadence that matches write volume and RPO, align binlog expiry with retention, and keep dump storage under control.",
    h1: "Scheduling and retention for MySQL backups",
    intro: "How often you back up MySQL and how long you keep each copy are two separate decisions. Getting both right keeps recovery options open without letting storage grow unchecked.",
    sections: [
      {
        heading: "Pick a cadence from your write pattern",
        body: [
          "Start with your recovery point objective: the amount of recent data you could lose without serious harm. A reporting database that is reloaded nightly may only need a daily dump. An order database that takes writes all day may need dumps every few hours, plus binary logs to cover the gaps.",
          "Large mysqldump runs add read load and can lengthen replication lag on busy replicas. Schedule full dumps for low-traffic windows and, where possible, run them against a replica rather than the primary."
        ]
      },
      {
        heading: "Align binlog expiry with your schedule",
        body: [
          "MySQL purges binary logs according to its expiry setting (binlog_expire_logs_seconds in MySQL 8, expire_logs_days in older versions). If that window is shorter than the gap between full backups, you cannot replay changes back to the last dump. A common rule is to keep binlogs for at least two full backup intervals.",
          "Copy binlogs off the server if you rely on them for recovery. A binlog that only lives on the failed host does not help."
        ]
      },
      {
        heading: "Retention tiers that stay manageable",
        body: [
          "Many teams use a grandfather-father-son pattern: keep daily dumps for a week or two, weekly dumps for a month or two, and monthly dumps for longer. This keeps recent restore points dense while limiting total storage."
        ],
        bullets: [
          "Daily: short window for fast recovery from recent mistakes.",
          "Weekly: catches problems noticed days later, such as silent data corruption.",
          "Monthly: supports audits and long-tail investigations.",
          "Compress dumps; SQL text compresses well."
        ]
      },
      {
        heading: "Setting this up in Data Safeguard",
        body: [
          "In Data Safeguard you set cron and retention policies per project. Old snapshots prune automatically according to the retention you define, which keeps storage lean. Storage-quota warnings tell you when usage approaches your plan limit (for example 10 GB on Free or 250 GB on Pro), so you can adjust retention before backups are affected.",
          "Binlog expiry is configured on your MySQL server, not in Data Safeguard, so review both together whenever you change a schedule."
        ]
      }
    ],
    faqs: [
      { q: "How often should I dump a production MySQL database?", a: "It depends on your RPO and write volume. Daily is a common floor; busy transactional systems often go every few hours and add binary logs." },
      { q: "Will longer retention hurt performance?", a: "Retention affects storage, not database load. The cost is storage usage and quota, which is why automatic pruning matters." }
    ],
    related: ["/cron/cron-every-4-hours-for-backups", "/glossary/gfs-rotation", "/features/retention-control", "/guides/mysql-backup-strategy"]
  },
  {
    slug: "mysql-restore-checklist",
    source: "mysql",
    topic: "restore-checklist",
    title: "MySQL Restore Checklist",
    seoTitle: "MySQL Restore Checklist: From Dump to Verified Data",
    description: "A step-by-step MySQL restore checklist covering target prep, importing dumps, replaying binlogs with mysqlbinlog and verifying the result.",
    h1: "A practical MySQL restore checklist",
    intro: "Restores usually happen under pressure. A written checklist keeps the steps in order and avoids common mistakes such as restoring over the wrong database.",
    sections: [
      {
        heading: "Before you import anything",
        body: [
          "Decide the target first. Restoring into a fresh instance or a new schema is safer than overwriting the live database, because it lets you compare data before switching traffic. Confirm the target MySQL version is the same or newer than the source and that character sets and collations match."
        ],
        bullets: [
          "Identify the exact backup file and its timestamp.",
          "Stop or redirect application writes if restoring in place.",
          "Check free disk space; an imported dump plus indexes can be several times the file size.",
          "Have the credentials for a user with CREATE and INSERT privileges ready."
        ]
      },
      {
        heading: "Importing a mysqldump file",
        body: [
          "A logical dump is restored by feeding it to the mysql client, for example mysql -u admin -p target_db < dump.sql. For large files, disabling foreign key checks and unique checks during the import (and re-enabling them afterward) can speed things up; many dumps already include these statements.",
          "If you need only one table, extract it from the dump or restore the whole dump into a scratch schema and copy the table across. This avoids touching unrelated data."
        ]
      },
      {
        heading: "Replaying binary logs",
        body: [
          "If you keep binary logs, you can roll forward from the dump's position. mysqlbinlog reads the binlog files and outputs statements you pipe into mysql. Use --start-position or --start-datetime from the dump's recorded coordinates, and --stop-datetime to stop just before a bad change such as an accidental DROP TABLE."
        ]
      },
      {
        heading: "Verify, then switch over",
        body: [
          "Check row counts on key tables, run a few application queries, and compare checksums if you have them. Only then point the application at the restored data. Note what happened and how long it took; that is your real recovery time.",
          "In Data Safeguard, the Restore Guide area and Downloads give you a place to start from a retained backup, and the audit log records who accessed it. Practising this checklist on a schedule is the best way to find gaps before an incident does."
        ]
      }
    ],
    faqs: [
      { q: "Can I restore a dump into a newer MySQL version?", a: "Usually yes, since logical dumps are SQL. Test first, as defaults and reserved words can change between major versions." },
      { q: "How do I undo a single bad statement?", a: "A common approach is to restore the last dump, then replay binlogs with mysqlbinlog up to just before the bad statement." },
      { q: "How often should I test restores?", a: "Regularly, at least after major schema or version changes. Many teams pick a monthly or quarterly cadence." }
    ],
    related: ["/glossary/restore-testing", "/glossary/binary-log-mysql-binlog", "/guides/monitoring-mysql-backups", "/integrations/mysql"]
  },
  {
    slug: "mysql-backup-credential-security",
    source: "mysql",
    topic: "credential-security",
    title: "MySQL Backup Credential Security",
    seoTitle: "Securing MySQL Backup Credentials and Users",
    description: "Create a least-privilege MySQL backup user, limit network access, and handle passwords safely so backup tooling never holds more power than needed.",
    h1: "Securing credentials for MySQL backups",
    intro: "Any tool that backs up MySQL needs a login. The safest login is one created only for that job, with the smallest set of privileges that still produces a complete backup.",
    sections: [
      {
        heading: "Create a dedicated backup user",
        body: [
          "Avoid using root or an application account for backups. A separate user makes access easy to audit and easy to revoke. For mysqldump, a typical read-oriented grant includes SELECT, SHOW VIEW, TRIGGER, LOCK TABLES and EVENT, plus PROCESS on newer versions if tablespace information is dumped. Exact needs vary with version and options, so check the MySQL documentation for your release.",
          "Do not grant write privileges such as INSERT, UPDATE, DELETE or DROP to the backup user. A backup credential that leaks should not be able to damage data."
        ]
      },
      {
        heading: "Restrict where the user can connect from",
        body: [
          "MySQL accounts are defined as user@host. Instead of 'backup'@'%', limit the host part to the addresses that actually run backups. Combine this with firewall rules and require TLS for the connection (REQUIRE SSL or similar) so credentials and data are not sent in clear text."
        ],
        bullets: [
          "Use a long, random password and rotate it on a schedule.",
          "Do not store passwords in shell history or plain-text cron files.",
          "Prefer option files with tight file permissions over passwords on the command line."
        ]
      },
      {
        heading: "How Data Safeguard handles what you give it",
        body: [
          "Data Safeguard states that credentials are encrypted on entry and are write-only: once saved, they are not displayed back. Data is encrypted at rest with AES-256-GCM, and each organization has its own isolated database. Per-role permissions let you decide which members can add or change database connections, and the audit log records those changes.",
          "Write-only storage protects the stored secret, but the privileges of the MySQL user still define the blast radius. Pair it with the least-privilege user described above."
        ]
      }
    ],
    faqs: [
      { q: "Does the backup user need SUPER?", a: "Generally no. Standard logical dumps work with read-oriented privileges. Avoid SUPER unless a specific documented option requires it." },
      { q: "What does write-only mean for credentials?", a: "After you save a credential, Data Safeguard does not show it back in the interface. To change it, you enter a new value." }
    ],
    related: ["/glossary/write-only-credentials", "/glossary/least-privilege", "/security", "/features/encrypted-vaults"]
  },
  {
    slug: "monitoring-mysql-backups",
    source: "mysql",
    topic: "monitoring-and-alerts",
    title: "Monitoring MySQL Backups",
    seoTitle: "Monitoring MySQL Backups and Setting Up Alerts",
    description: "What to watch in MySQL backup jobs: failed dumps, shrinking file sizes, binlog gaps and lock waits, plus how failure emails and digests help.",
    h1: "Monitoring and alerting for MySQL backups",
    intro: "A backup that silently stopped working is worse than none, because it creates false confidence. Monitoring closes that gap by telling you when something changes.",
    sections: [
      {
        heading: "Signals worth watching",
        body: [
          "The obvious signal is a failed job. Less obvious signals matter just as much: a dump that finishes but is far smaller than yesterday's, a run that takes much longer than usual, or a dump missing tables because the backup user lost a privilege."
        ],
        bullets: [
          "Job status: success, failure, or never started.",
          "Output size compared with recent runs.",
          "Duration trends, which often grow with data volume.",
          "Errors such as 'Access denied' or 'Lost connection to MySQL server during query'."
        ]
      },
      {
        heading: "MySQL-side causes of failure",
        body: [
          "Common causes include changed passwords, max_allowed_packet limits on very large rows, network timeouts on long dumps, and metadata locks when a DDL statement collides with a running dump. On replicas, a stopped replication thread can mean you are dumping stale data without any error at all, so check replica lag separately.",
          "If you depend on binary logs, also watch for gaps: a binlog purged before it was copied breaks point-in-time replay."
        ]
      },
      {
        heading: "Alerts that people act on",
        body: [
          "Route failure alerts to a shared inbox or on-call address rather than one person. Keep alerts specific so they are not ignored. A weekly summary is useful for spotting slow trends that never trigger a single failure."
        ]
      },
      {
        heading: "Using Data Safeguard alerts and logs",
        body: [
          "Data Safeguard sends email on failures, warns when storage approaches your quota, and sends a weekly digest. Backup History shows past runs, Reports and Scheduled Reports give periodic summaries, and the audit log records changes to configuration. Together these cover the job-level view; keep database-side checks such as replica lag in your existing monitoring."
        ]
      }
    ],
    faqs: [
      { q: "Why would a successful dump still be a problem?", a: "It may be incomplete, taken from a lagging replica, or much smaller than expected. Compare size and contents, and test restores." },
      { q: "Which alerts does Data Safeguard send?", a: "Email on failures, storage-quota warnings and a weekly digest, according to its published feature list." }
    ],
    related: ["/features/alerts-and-reports", "/glossary/alerting", "/glossary/weekly-digest", "/guides/mysql-restore-checklist"]
  },
  {
    slug: "postgresql-backup-strategy",
    source: "postgresql",
    topic: "backup-strategy",
    title: "PostgreSQL Backup Strategy",
    seoTitle: "PostgreSQL Backup Strategy: pg_dump, WAL, Base Backups",
    description: "Compare pg_dump, pg_dumpall, pg_basebackup and WAL archiving, then combine them into a PostgreSQL strategy with offsite, encrypted copies.",
    h1: "Designing a PostgreSQL backup strategy",
    intro: "PostgreSQL ships with several backup tools that solve different problems. A sound strategy picks the right mix for your recovery targets instead of relying on a single method.",
    sections: [
      {
        heading: "Logical dumps with pg_dump and pg_dumpall",
        body: [
          "pg_dump exports one database at a consistent snapshot without blocking normal reads and writes. Its custom format (-Fc) and directory format (-Fd) are compressed and work with pg_restore, which can restore selected tables or run in parallel. Plain SQL format is readable but less flexible.",
          "pg_dump does not include cluster-wide objects such as roles and tablespaces. pg_dumpall --globals-only captures those, and is easy to forget until a restore fails on missing roles."
        ]
      },
      {
        heading: "Physical backups and WAL",
        body: [
          "pg_basebackup copies the whole cluster's data directory while the server runs. Combined with continuous archiving of write-ahead log (WAL) segments, it lets you recover to a specific moment by replaying WAL on top of the base backup. This is the standard route to fine-grained recovery points in PostgreSQL.",
          "Physical backups must be restored to the same major version. Logical dumps are the usual tool for moving between major versions."
        ]
      },
      {
        heading: "Choosing a mix",
        body: [
          "Small and medium databases often do well with scheduled pg_dump in custom format plus a globals dump. Larger or write-heavy systems typically add base backups and WAL archiving for tighter recovery points."
        ],
        bullets: [
          "Keep at least one copy outside the database host and its account.",
          "Record the PostgreSQL major version with each backup.",
          "Include extensions and roles in your restore tests."
        ]
      },
      {
        heading: "How Data Safeguard fits",
        body: [
          "PostgreSQL is a listed Data Safeguard source. You set cron and retention per project, jobs run and verify automatically, and stored backups are encrypted at rest with AES-256-GCM. Credentials are write-only, and alerts plus the audit log show what ran and what changed.",
          "Data Safeguard does not publish details of which PostgreSQL tools it uses internally, so keep WAL archiving decisions in your own plan and contact sales if you need specifics."
        ]
      }
    ],
    faqs: [
      { q: "Should I use pg_dump custom format?", a: "It is a common choice: compressed, and pg_restore can restore single objects or use parallel jobs." },
      { q: "Do I still need pg_dumpall?", a: "Yes, at least with --globals-only, because pg_dump does not include roles or tablespaces." },
      { q: "Does Data Safeguard offer point-in-time recovery?", a: "It is not among the published features. Contact sales to confirm." }
    ],
    related: ["/integrations/postgresql", "/glossary/write-ahead-log-wal", "/glossary/database-dump", "/guides/postgresql-restore-checklist", "/features/encrypted-vaults"]
  },
  {
    slug: "postgresql-backup-scheduling-and-retention",
    source: "postgresql",
    topic: "scheduling-and-retention",
    title: "PostgreSQL Backup Scheduling and Retention",
    seoTitle: "PostgreSQL Backup Schedules and Retention Windows",
    description: "Set PostgreSQL dump and base backup frequency by RPO, keep WAL for the full retention window, and prune old copies without breaking restore chains.",
    h1: "Scheduling and retention for PostgreSQL backups",
    intro: "PostgreSQL backups have dependencies between them, especially when WAL is involved. Schedules and retention need to respect those links.",
    sections: [
      {
        heading: "Setting the cadence",
        body: [
          "For pg_dump-only setups, frequency equals your recovery point: a nightly dump means up to a day of possible loss. If that is too much, increase frequency or add WAL archiving. Large dumps hold a snapshot open for their whole duration, which can delay vacuum cleanup on busy tables, so long dumps are best run at quiet times or from a standby.",
          "With base backups and WAL, base backups are usually less frequent, such as daily or weekly, because WAL fills the gaps between them."
        ]
      },
      {
        heading: "Retention that keeps chains intact",
        body: [
          "A WAL segment is only useful if the base backup it builds on still exists. When pruning, remove WAL older than the oldest base backup you keep, never the reverse. For logical dumps, each file stands alone, so simple age-based pruning is safe."
        ],
        bullets: [
          "Keep recent dailies for quick recovery.",
          "Keep weeklies and monthlies for late-discovered problems.",
          "Keep a globals dump with every retained database dump."
        ]
      },
      {
        heading: "Watch storage growth",
        body: [
          "Custom-format dumps are compressed, but databases grow, and so does each copy. Review sizes every few months and revisit retention when growth changes. Large tables that never change may be candidates for a separate, less frequent schedule."
        ]
      },
      {
        heading: "In Data Safeguard",
        body: [
          "Data Safeguard lets you set cron and retention policies per project. Old snapshots prune automatically under the retention you define, and storage-quota warnings tell you before you hit your plan's limit. Use separate projects if different PostgreSQL databases need different cadences.",
          "WAL archive settings such as archive_command or archive_library live in your PostgreSQL configuration and are managed there."
        ]
      }
    ],
    faqs: [
      { q: "Does a long pg_dump affect the database?", a: "It holds a snapshot open, which can delay vacuum and add read load. Schedule it at quiet times or run it on a standby." },
      { q: "Can I prune WAL independently?", a: "Only WAL older than your oldest retained base backup. Removing newer segments breaks replay." }
    ],
    related: ["/cron/daily-backup-at-2-am-cron", "/features/retention-control", "/glossary/retention-policy", "/guides/postgresql-backup-strategy"]
  },
  {
    slug: "postgresql-restore-checklist",
    source: "postgresql",
    topic: "restore-checklist",
    title: "PostgreSQL Restore Checklist",
    seoTitle: "PostgreSQL Restore Checklist with pg_restore",
    description: "Restore PostgreSQL safely: recreate roles, run pg_restore with the right flags, handle extensions and ownership, then verify before cutting over.",
    h1: "A PostgreSQL restore checklist",
    intro: "PostgreSQL restores fail most often on small details: missing roles, missing extensions or the wrong target database. This checklist puts them in order.",
    sections: [
      {
        heading: "Prepare the target",
        body: [
          "Restore into a new database or a separate server first, not over production. Make sure the target runs the same or a newer major version for logical dumps, or exactly the same major version for physical backups."
        ],
        bullets: [
          "Apply the globals dump (roles, tablespaces) before restoring databases.",
          "Install any extensions the database uses, such as PostGIS, on the target server.",
          "Check disk space for data plus rebuilt indexes."
        ]
      },
      {
        heading: "Run pg_restore",
        body: [
          "For custom or directory format dumps, pg_restore -d target_db dumpfile restores the contents. Use -j to run parallel jobs on multi-core servers. --no-owner and --role are helpful when the original owners do not exist on the target. To restore one table, list contents with pg_restore -l, edit the list, and pass it back with -L, or use -t for a single table.",
          "Plain SQL dumps are restored with psql -f. Setting ON_ERROR_STOP makes psql halt on the first error instead of continuing silently."
        ]
      },
      {
        heading: "Recovering from base backups and WAL",
        body: [
          "For physical recovery, restore the base backup into an empty data directory, configure restore_command to fetch archived WAL, set a recovery target time if needed, and start the server. PostgreSQL replays WAL and then opens for connections."
        ]
      },
      {
        heading: "Verify and cut over",
        body: [
          "Run ANALYZE so the planner has fresh statistics, compare row counts on key tables, and run application smoke tests. Then switch connections and record total recovery time.",
          "Data Safeguard provides a Restore Guide area and Downloads for retained backups, with access recorded in the audit log. Use them as the starting point and keep this checklist next to them."
        ]
      }
    ],
    faqs: [
      { q: "Why does my restore fail on missing roles?", a: "pg_dump does not include roles. Restore a pg_dumpall --globals-only file first, or use --no-owner." },
      { q: "Can pg_restore restore a single table?", a: "Yes, with -t or by editing a table of contents list from pg_restore -l and passing it with -L." },
      { q: "Should I run ANALYZE after restoring?", a: "Yes. Restored tables lack planner statistics until ANALYZE runs, which can make early queries slow." }
    ],
    related: ["/glossary/restore", "/glossary/restore-testing", "/integrations/postgresql", "/guides/monitoring-postgresql-backups"]
  },
  {
    slug: "postgresql-backup-credential-security",
    source: "postgresql",
    topic: "credential-security",
    title: "PostgreSQL Backup Credential Security",
    seoTitle: "PostgreSQL Backup Roles and Credential Security",
    description: "Set up a least-privilege PostgreSQL backup role with pg_read_all_data, lock down pg_hba.conf, require TLS, and store the password safely.",
    h1: "Securing credentials for PostgreSQL backups",
    intro: "A PostgreSQL backup role can read everything it dumps. Limiting what else it can do, and where it can connect from, is the core of credential security.",
    sections: [
      {
        heading: "A read-only backup role",
        body: [
          "Create a dedicated LOGIN role for backups instead of reusing the postgres superuser. On PostgreSQL 14 and later, granting the predefined role pg_read_all_data gives read access to all tables without write rights. On older versions, grant CONNECT, USAGE on schemas and SELECT on tables and sequences, and set default privileges so new tables are covered.",
          "pg_dumpall --globals-only needs to read role information; check your version's documentation, as some setups need extra privileges for this step."
        ]
      },
      {
        heading: "Control connections with pg_hba.conf",
        body: [
          "pg_hba.conf decides which roles can connect from which addresses with which method. Add a specific line for the backup role limited to the backup host's address, using scram-sha-256 authentication, and prefer hostssl entries so the connection is encrypted."
        ],
        bullets: [
          "Use a long random password and rotate it.",
          "Avoid putting passwords in connection strings stored in plain text.",
          "If using a .pgpass file, set file permissions to 0600."
        ]
      },
      {
        heading: "What Data Safeguard adds",
        body: [
          "Data Safeguard encrypts credentials on entry and keeps them write-only, so they are not shown again after saving. Backups are encrypted at rest with AES-256-GCM, each organization gets an isolated database, and per-role permissions control which members can manage connections. The audit log records who changed what.",
          "These protections cover the stored secret. The database role's privileges still define what a leaked password could do, so keep the role read-only."
        ]
      }
    ],
    faqs: [
      { q: "What is pg_read_all_data?", a: "A predefined role in PostgreSQL 14+ that grants read access to all tables, views and sequences without write privileges." },
      { q: "Can I see a saved password in Data Safeguard?", a: "No. Credentials are write-only; you replace them rather than view them." }
    ],
    related: ["/glossary/least-privilege", "/glossary/connection-string", "/features/encrypted-vaults", "/security"]
  },
  {
    slug: "monitoring-postgresql-backups",
    source: "postgresql",
    topic: "monitoring-and-alerts",
    title: "Monitoring PostgreSQL Backups",
    seoTitle: "Monitoring PostgreSQL Backups and WAL Archiving",
    description: "Catch PostgreSQL backup problems early by watching pg_dump errors, dump size trends, failed WAL archiving and standby lag, with alerts and digests.",
    h1: "Monitoring and alerting for PostgreSQL backups",
    intro: "PostgreSQL backups can fail loudly or quietly. Good monitoring watches both the job result and the database conditions that make a backup trustworthy.",
    sections: [
      {
        heading: "Job-level signals",
        body: [
          "Track whether each run succeeded, how long it took and how large the output was. A pg_dump that suddenly shrinks may have hit a permission error on a schema, while one that grows sharply may point to table bloat or unexpected data."
        ],
        bullets: [
          "Errors like 'permission denied for table' after schema changes.",
          "Connection failures after password rotation or pg_hba.conf edits.",
          "Lock timeouts when DDL runs during a dump."
        ]
      },
      {
        heading: "Database-side signals",
        body: [
          "If you archive WAL, the pg_stat_archiver view shows failed_count and last_failed_wal. A failing archive_command also makes WAL pile up in pg_wal and can eventually fill the disk. If you back up from a standby, watch replication lag so dumps are not unexpectedly stale.",
          "Long-running dumps appear in pg_stat_activity; a dump that never finishes may be blocked."
        ]
      },
      {
        heading: "Making alerts useful",
        body: [
          "Send failures to a shared destination, keep messages specific, and review a weekly summary for slow trends. An alert that fires daily for a known issue trains people to ignore it, so fix or silence noise quickly."
        ]
      },
      {
        heading: "Data Safeguard monitoring features",
        body: [
          "Data Safeguard emails on failures, warns about storage quota, and sends a weekly digest. Backup History lists past runs, Reports and Scheduled Reports summarize activity, and the audit log tracks configuration changes. Keep pg_stat_archiver and replication lag in your database monitoring, since those live inside PostgreSQL."
        ]
      }
    ],
    faqs: [
      { q: "How do I know WAL archiving is failing?", a: "Check pg_stat_archiver for a rising failed_count and watch the pg_wal directory for growth." },
      { q: "Does a weekly digest replace failure alerts?", a: "No. Failure emails cover immediate problems; the digest helps spot trends." },
      { q: "What should I do after an alert?", a: "Check the error, fix the cause, run the job again, and confirm the next scheduled run succeeds." }
    ],
    related: ["/features/alerts-and-reports", "/glossary/backup-verification", "/glossary/alerting", "/guides/postgresql-backup-scheduling-and-retention"]
  },
{
    slug: "mongodb-backup-strategy",
    source: "mongodb",
    topic: "backup-strategy",
    title: "MongoDB Backup Strategy",
    seoTitle: "MongoDB Backup Strategy: Dumps, Oplog and Replica Sets",
    description: "Plan a MongoDB backup strategy around mongodump, the oplog and replica sets, and see where scheduling, retention and encryption fit in.",
    h1: "Building a MongoDB backup strategy",
    intro: "MongoDB stores documents as BSON and replicates changes through the oplog, so a sound backup plan has to respect both. This guide covers common practice and how a managed backup platform fits around it.",
    sections: [
      {
        heading: "Logical dumps with mongodump",
        body: [
          "The most widely used MongoDB backup tool is mongodump, which reads collections and writes BSON files plus metadata such as index definitions. Its counterpart, mongorestore, loads those files back. Because the output is logical, a dump can be restored to a different server version or topology, which makes it a flexible format for long-term retention.",
          "Logical dumps are not free. On large collections mongodump reads every document, which adds load and can evict useful data from the cache. Many teams point dump jobs at a secondary member of a replica set to keep that load off the primary."
        ],
        bullets: [
          "Use --gzip or --archive to produce compact, single-file output.",
          "Dump from a secondary where possible.",
          "Record the server version alongside each dump."
        ]
      },
      {
        heading: "Consistency and the oplog",
        body: [
          "A plain mongodump captures collections one after another, so writes that land during the run can leave the dump slightly inconsistent across collections. On a replica set, the --oplog flag captures oplog entries written during the dump, and mongorestore --oplogReplay applies them so the restored data reflects a single moment.",
          "Sharded clusters are harder: each shard and the config servers must be captured in a coordinated way. If you run sharding, read the documentation for your MongoDB version carefully before relying on dumps alone."
        ]
      },
      {
        heading: "Layering the strategy",
        body: [
          "A typical plan combines frequent logical dumps with a retention schedule that keeps recent copies close and older copies sparse. It also follows the 3-2-1 idea: more than one copy, on more than one medium, with at least one copy offsite.",
          "Data Safeguard lists MongoDB as a supported source. Within the platform you set cron and retention policies per project, jobs run and verify automatically, and backups are encrypted at rest with AES-256-GCM. This guide does not describe how each MongoDB job is captured internally, so confirm specifics with the team before designing around them."
        ]
      },
      {
        heading: "Test the whole loop",
        body: [
          "A strategy is only proven when a restore succeeds. Schedule regular test restores into a scratch instance, check document counts and indexes, and run a few application queries. The Restore Guide area in the app is a natural place for your team to keep that procedure visible."
        ]
      }
    ],
    faqs: [
      { q: "Is mongodump enough for a production replica set?", a: "For many small and mid-size deployments, mongodump with --oplog run against a secondary is a reasonable baseline. Very large or sharded clusters often need additional approaches, so evaluate size and restore time first." },
      { q: "Can I restore a dump to a newer MongoDB version?", a: "Logical BSON dumps are generally portable across versions, but check the compatibility notes for the versions involved and test the restore before you depend on it." },
      { q: "Does Data Safeguard support MongoDB?", a: "Yes, MongoDB is one of the listed sources. Scheduling and retention are set per project, and backups are encrypted at rest." }
    ],
    related: ["/integrations/mongodb", "/glossary/oplog", "/glossary/replica-set", "/glossary/logical-backup", "/features/scheduled-hands-free-backups"]
  },
  {
    slug: "mongodb-backup-scheduling-and-retention",
    source: "mongodb",
    topic: "scheduling-and-retention",
    title: "MongoDB Backup Scheduling and Retention",
    seoTitle: "MongoDB Backup Scheduling and Retention Policies",
    description: "Choose a MongoDB backup cadence that respects the oplog window, replica lag and storage growth, then pair it with retention that prunes cleanly.",
    h1: "Scheduling and retention for MongoDB backups",
    intro: "How often you back up MongoDB depends on how much data you can afford to lose and how much load a dump puts on your cluster. Retention then decides how long each copy stays.",
    sections: [
      {
        heading: "Start from recovery point objectives",
        body: [
          "Your recovery point objective (RPO) is the amount of recent data you could lose without serious harm. If losing a day of writes is acceptable, a nightly dump may do. If an hour is the limit, you need hourly jobs or a complementary approach.",
          "With MongoDB, frequency is also limited by dump duration. If a full mongodump takes 40 minutes, an every-15-minutes schedule will overlap itself. Measure a real run first."
        ]
      },
      {
        heading: "The oplog window matters",
        body: [
          "The oplog is a capped collection, so it only holds a limited window of history. When you take dumps with --oplog, the dump must finish before the entries it needs roll off. On a busy cluster with a small oplog, long dumps can fail or lose consistency. Check the replication window with rs.printReplicationInfo() and size the oplog to comfortably exceed your longest dump."
        ],
        bullets: [
          "Schedule dumps during low write activity.",
          "Avoid running dumps during index builds or bulk imports.",
          "Watch replica lag on the secondary you dump from."
        ]
      },
      {
        heading: "Designing retention",
        body: [
          "A common pattern is grandfather-father-son rotation: keep dailies for a week or two, weeklies for a month or two, and monthlies for a year. BSON dumps compress well, but document stores with large embedded arrays grow quickly, so project storage growth before committing to long retention.",
          "In Data Safeguard you set cron and retention policies per project, and old snapshots prune automatically to keep storage lean. Storage-quota warnings by email help you notice when retention and data growth start pressing against your plan limits."
        ]
      },
      {
        heading: "Time zones and change windows",
        body: [
          "Cron schedules are evaluated in a specific time zone, and daylight saving changes can shift or skip a run. Write down which zone your schedule uses and avoid placing critical MongoDB jobs right on DST transition hours."
        ]
      }
    ],
    faqs: [
      { q: "How often should I back up MongoDB?", a: "Set the cadence from your RPO and the time a dump takes. Daily is a common baseline; busier systems often run every few hours." },
      { q: "How big should the oplog be?", a: "Large enough that its window comfortably exceeds your longest dump plus a safety margin. Size depends on write volume, so measure it on your cluster." },
      { q: "Does retention delete old backups automatically?", a: "In Data Safeguard, retention policies are set per project and old snapshots prune automatically." }
    ],
    related: ["/cron/cron-every-6-hours-for-backups", "/glossary/retention-policy", "/glossary/gfs-rotation", "/features/retention-control", "/integrations/mongodb"]
  },
  {
    slug: "mongodb-restore-checklist",
    source: "mongodb",
    topic: "restore-checklist",
    title: "MongoDB Restore Checklist",
    seoTitle: "MongoDB Restore Checklist: mongorestore Step by Step",
    description: "A practical MongoDB restore checklist covering mongorestore flags, oplog replay, index rebuilds and validation before you send traffic back.",
    h1: "A MongoDB restore checklist",
    intro: "A restore under pressure is where mistakes happen. Work through this checklist in advance so the steps are familiar when you need them.",
    sections: [
      {
        heading: "Before you restore",
        body: [
          "Decide what you are restoring and where. Restoring a single collection into a scratch database is very different from rebuilding a whole replica set. Never restore straight over production without a fresh copy of the current state, even if that state is damaged."
        ],
        bullets: [
          "Identify the right backup by time and source.",
          "Confirm the target MongoDB version is compatible.",
          "Check free disk space on the target; indexes need room too.",
          "Stop or pause writers that would conflict with the restore."
        ]
      },
      {
        heading: "Running mongorestore",
        body: [
          "mongorestore reads the BSON files and metadata a dump produced. Use --nsInclude to limit the restore to specific namespaces, and --nsFrom with --nsTo to rename them, which is useful for restoring alongside live data. If the dump was taken with --oplog, add --oplogReplay so the restored data reaches a consistent point.",
          "The --drop flag removes each collection before restoring it. It is convenient but destructive, so double-check the target connection string before using it."
        ]
      },
      {
        heading: "After the data is loaded",
        body: [
          "mongorestore rebuilds indexes from the dump metadata, which can take a long time on large collections. Then validate: compare document counts against expected numbers, spot-check recent documents, and run the application queries that matter most. If you use a replica set, wait for secondaries to sync before declaring the restore complete."
        ]
      },
      {
        heading: "Where the platform helps",
        body: [
          "Data Safeguard includes a Restore Guide and a Downloads area alongside Backup History, so your team can find the right backup and its context in one place. The audit log records actions taken in the platform, which helps when you write up what happened afterwards. Keep your own runbook for the MongoDB-side commands and rehearse it with regular restore tests."
        ]
      }
    ],
    faqs: [
      { q: "Can I restore a single collection?", a: "Yes. mongorestore supports --nsInclude to select specific namespaces from a dump." },
      { q: "Why is my restore slow at the end?", a: "Index builds usually run after documents are loaded and can take a significant share of the total time on large collections." },
      { q: "Should I use --drop?", a: "Only when you are certain of the target. It deletes existing collections before restoring, so a wrong connection string can cause real damage." }
    ],
    related: ["/glossary/restore", "/glossary/restore-testing", "/glossary/recovery-time-objective-rto", "/integrations/mongodb", "/guides/mongodb-backup-strategy"]
  },
  {
    slug: "mongodb-backup-credential-security",
    source: "mongodb",
    topic: "credential-security",
    title: "MongoDB Backup Credential Security",
    seoTitle: "Securing MongoDB Backup Credentials and Roles",
    description: "Lock down the MongoDB user your backups run as: the built-in backup role, connection string hygiene, TLS and why write-only credentials help.",
    h1: "Credential security for MongoDB backups",
    intro: "A backup job needs read access to every collection you care about, which makes its credentials valuable to an attacker. Treat them with the same care as an admin password.",
    sections: [
      {
        heading: "Use a dedicated, least-privilege user",
        body: [
          "MongoDB ships built-in roles for this purpose. The backup role grants what mongodump needs, and the restore role grants what mongorestore needs. Create a dedicated user with only the backup role for scheduled jobs, and keep restore privileges with a separate account that is used deliberately.",
          "Avoid reusing the application user or a root account. If the backup credential leaks, the damage is then limited to reading data rather than changing or dropping it."
        ]
      },
      {
        heading: "Connection string hygiene",
        body: [
          "MongoDB connection strings often embed the username and password directly in the URI. That makes them easy to paste into the wrong place: shell history, logs, tickets or chat."
        ],
        bullets: [
          "Require TLS for connections that cross networks.",
          "Set authSource explicitly so the right database authenticates the user.",
          "Restrict network access to known addresses where your setup allows.",
          "Rotate the password on a schedule and after staff changes."
        ]
      },
      {
        heading: "How write-only credentials help",
        body: [
          "In Data Safeguard, credentials are encrypted on entry and are write-only: once saved, they are not shown again. That reduces the number of places a MongoDB password can be copied from. Data is encrypted at rest with AES-256-GCM, and each organization has its own isolated database.",
          "Per-role permissions control who in your team can add or change sources, and the activity log records those changes."
        ]
      },
      {
        heading: "Rotation without breakage",
        body: [
          "When you rotate, create the new password, update the stored credential, wait for the next scheduled run, and confirm it succeeds before retiring the old secret. Failure alerts by email will tell you quickly if the rotation broke a job."
        ]
      }
    ],
    faqs: [
      { q: "Which MongoDB role should a backup user have?", a: "The built-in backup role is designed for mongodump. Keep the restore role on a separate account." },
      { q: "Can I view a saved credential later?", a: "No. In Data Safeguard credentials are write-only. To change one, enter a new value." }
    ],
    related: ["/glossary/write-only-credentials", "/glossary/least-privilege", "/glossary/connection-string", "/security", "/features/encrypted-vaults"]
  },
  {
    slug: "monitoring-mongodb-backups",
    source: "mongodb",
    topic: "monitoring-and-alerts",
    title: "Monitoring MongoDB Backups",
    seoTitle: "Monitoring MongoDB Backups and Alerting on Failures",
    description: "What to watch in MongoDB backup jobs, from oplog window and replica lag to dump size trends, and how failure alerts and digests keep you informed.",
    h1: "Monitoring and alerts for MongoDB backups",
    intro: "A backup that silently stopped working is worse than none, because it creates false confidence. Monitoring closes that gap.",
    sections: [
      {
        heading: "Signals worth watching",
        body: [
          "Job success or failure is the obvious signal, but MongoDB backups degrade in quieter ways too. A dump that suddenly shrinks may mean a collection was dropped or the backup user lost access to a database. A dump that grows sharply may point to runaway data or an unbounded log collection."
        ],
        bullets: [
          "Dump duration compared with the oplog window.",
          "Replica lag on the member you dump from.",
          "Backup size trend over weeks.",
          "Authentication errors after password changes."
        ]
      },
      {
        heading: "MongoDB-side health checks",
        body: [
          "Commands such as rs.status() and rs.printReplicationInfo() show member state and the replication window. If a secondary falls far behind, dumps taken from it are stale. Pair backup monitoring with your normal database monitoring rather than treating them separately."
        ]
      },
      {
        heading: "Platform alerts and reports",
        body: [
          "Data Safeguard sends email on failures, storage-quota warnings and a weekly digest. Reports and scheduled reports give a longer view of job history, and Backup History shows each run. Jobs run and verify automatically, so a problem shows up as a failure rather than going unnoticed.",
          "Route failure emails to a shared inbox or on-call list rather than one person, so alerts are not missed during holidays."
        ]
      },
      {
        heading: "Respond, then review",
        body: [
          "When an alert fires, check whether the issue is the database, the network or credentials. Afterwards, review the audit log to see whether a configuration change preceded the failure. Regular reviews of the weekly digest catch slow trends before they become incidents."
        ]
      }
    ],
    faqs: [
      { q: "What alerts does Data Safeguard send?", a: "Email on failures, storage-quota warnings and a weekly digest. Reports and scheduled reports are also available." },
      { q: "Why would a MongoDB dump suddenly get smaller?", a: "Common causes are a dropped collection, a permissions change for the backup user or a changed target database. Investigate before assuming it is fine." }
    ],
    related: ["/features/alerts-and-reports", "/glossary/alerting", "/glossary/weekly-digest", "/integrations/mongodb", "/glossary/backup-verification"]
  },
  {
    slug: "github-backup-strategy",
    source: "github",
    topic: "backup-strategy",
    title: "GitHub Backup Strategy",
    seoTitle: "GitHub Backup Strategy: Mirrors, Bundles and Metadata",
    description: "Plan GitHub repository backups with git clone --mirror and bundles, and account for LFS, issues and wikis that a plain clone does not capture.",
    h1: "Building a GitHub backup strategy",
    intro: "Git is distributed, so it is tempting to treat every laptop clone as a backup. It is not a plan. This guide covers what a real GitHub backup strategy should include.",
    sections: [
      {
        heading: "Why clones on laptops are not enough",
        body: [
          "Developer clones usually hold only the branches that person works on, may be out of date, and disappear when a laptop is replaced. A force-push, a deleted repository or a compromised account can remove history that nobody has locally. A deliberate backup captures every ref on a schedule and stores it somewhere independent of GitHub."
        ]
      },
      {
        heading: "Mirrors and bundles",
        body: [
          "git clone --mirror copies all refs, including branches, tags and notes, into a bare repository. Running git remote update on that mirror later fetches new changes. git bundle create can then package the mirror into a single file, which is easy to store, encrypt and check with git bundle verify."
        ],
        bullets: [
          "Mirror every repository, including archived and rarely touched ones.",
          "Include forks and private repositories in your inventory.",
          "Track newly created repositories so they are not missed."
        ]
      },
      {
        heading: "What git does not contain",
        body: [
          "Many important things on GitHub are not in the git data. Issues, pull request discussions, releases and their assets, project boards and repository settings live in GitHub itself. Wikis are separate git repositories. Git LFS objects are stored outside normal history and need a separate fetch such as git lfs fetch --all.",
          "Decide which of these matter to you and how you will capture them. Do not assume any tool covers them without checking."
        ]
      },
      {
        heading: "How Data Safeguard fits",
        body: [
          "GitHub is a listed source in Data Safeguard, and the app has a Repositories area. You set cron and retention policies per project, jobs run and verify automatically, and backups are encrypted at rest with AES-256-GCM. Exactly which GitHub objects a job includes is something to confirm with the team for your use case.",
          "Whatever tool you use, the strategy is complete only when you have restored a repository from backup and pushed it to a fresh remote."
        ]
      }
    ],
    faqs: [
      { q: "Does git clone --mirror include issues?", a: "No. Issues, pull request comments and most repository settings are stored by GitHub outside the git data." },
      { q: "What about Git LFS files?", a: "LFS objects are stored separately. A mirror holds pointer files unless you also fetch the LFS content." },
      { q: "Does Data Safeguard back up GitHub?", a: "GitHub is a listed source. Confirm with the team which repository data your jobs will include." }
    ],
    related: ["/integrations/github", "/glossary/git-mirror", "/glossary/repository-backup", "/use-cases/backups-for-open-source-maintainers", "/glossary/offsite-backup"]
  },
  {
    slug: "github-backup-scheduling-and-retention",
    source: "github",
    topic: "scheduling-and-retention",
    title: "GitHub Backup Scheduling and Retention",
    seoTitle: "GitHub Repository Backup Scheduling and Retention",
    description: "Pick a schedule for GitHub repository backups that respects rate limits and team activity, and choose retention that survives force-pushes.",
    h1: "Scheduling and retention for GitHub backups",
    intro: "Repositories change in bursts during working hours and sit idle at night. Your backup schedule and retention can take advantage of that pattern.",
    sections: [
      {
        heading: "Matching cadence to activity",
        body: [
          "For most teams a nightly backup of every repository is a sensible baseline, because a day of commits usually still exists on developer machines. Very active monorepos, or repositories edited directly in the browser without local copies, may justify several runs per day.",
          "Mirror updates are incremental at the git level, since a fetch only transfers new objects, so frequent runs are usually lighter than they first appear."
        ]
      },
      {
        heading: "Rate limits and scale",
        body: [
          "Organizations with hundreds of repositories can run into GitHub rate limits if every repository is fetched at the same minute. Staggering jobs across a window, or spreading them over several projects with offset schedules, keeps load predictable."
        ],
        bullets: [
          "Stagger large organizations across a backup window.",
          "Run heavier metadata exports less often than git fetches.",
          "Avoid scheduling every job at exactly midnight."
        ]
      },
      {
        heading: "Retention that protects against rewrites",
        body: [
          "A mirror that simply follows the remote will also follow a force-push or branch deletion. That is why retention matters for git: keeping dated snapshots, such as daily bundles for a few weeks and monthly ones for longer, means a rewritten history can still be recovered from an older copy.",
          "In Data Safeguard you set cron and retention policies per project, and old snapshots prune automatically. Choose retention long enough that someone will notice a damaging rewrite before the last good copy expires."
        ]
      },
      {
        heading: "Time zone notes",
        body: [
          "Distributed teams may not have a quiet hour. Pick the lowest-activity window by looking at push times, and remember that daylight saving changes can move a cron run by an hour in local time."
        ]
      }
    ],
    faqs: [
      { q: "How often should I back up GitHub repositories?", a: "Nightly is a common baseline. Increase frequency for very active repositories or where local clones are unreliable." },
      { q: "Why keep old snapshots if git has history?", a: "Force-pushes and deletions can remove history from the remote. Older snapshots let you recover it." }
    ],
    related: ["/cron/daily-backup-at-2-am-cron", "/features/retention-control", "/glossary/backup-rotation", "/integrations/github", "/glossary/backup-schedule"]
  },
  {
    slug: "github-repository-restore-checklist",
    source: "github",
    topic: "restore-checklist",
    title: "GitHub Repository Restore Checklist",
    seoTitle: "GitHub Restore Checklist: Recover Repos From Backup",
    description: "Step-by-step checklist for restoring a GitHub repository from a mirror or bundle, re-pushing refs, recovering LFS objects and rebuilding settings.",
    h1: "A GitHub repository restore checklist",
    intro: "Restoring a repository is more than pushing code back. Branch protection, secrets, webhooks and LFS content all need attention.",
    sections: [
      {
        heading: "Pick the right copy",
        body: [
          "If the problem is a force-push or deleted branch, you need a snapshot from before the event. Check Backup History for the timestamp and, if you have bundles, run git bundle verify on the candidate file before going further."
        ]
      },
      {
        heading: "Restore the git data",
        body: [
          "From a bundle, git clone the bundle file to recreate a repository. From a bare mirror, you can push it directly. To restore every ref to a new or emptied remote, git push --mirror sends all branches and tags. Be careful: push --mirror also deletes refs on the remote that are not in your copy."
        ],
        bullets: [
          "Create the target repository first, empty and private.",
          "Push with --mirror only to a remote you intend to overwrite.",
          "Run git lfs push --all if the repository uses LFS.",
          "Restore the wiki repository separately if you use one."
        ]
      },
      {
        heading: "Rebuild what git does not hold",
        body: [
          "Recreate branch protection rules, team access, deploy keys, webhooks, Actions secrets and environment settings. Secrets cannot be read back from GitHub, so they must come from your secret store. Issues and pull request history need whatever export you captured; if you captured none, they may not be recoverable."
        ]
      },
      {
        heading: "Validate and record",
        body: [
          "Compare the latest commit hashes on key branches against what the team expects, run CI, and ask owners to confirm. Data Safeguard includes a Restore Guide and Downloads area, and its audit log records platform actions, which helps when you document the incident afterwards."
        ]
      }
    ],
    faqs: [
      { q: "Can I restore only a deleted branch?", a: "Yes. Fetch the branch from your mirror or bundle into a local clone and push just that branch." },
      { q: "Will a restore bring back issues?", a: "Only if you captured them separately. Issues are not part of the git data." },
      { q: "Is git push --mirror safe?", a: "It is safe on an empty target. On an existing remote it deletes refs not present locally, so use it carefully." }
    ],
    related: ["/glossary/restore", "/glossary/restore-testing", "/integrations/github", "/guides/github-backup-strategy", "/glossary/mean-time-to-recovery-mttr"]
  },
  {
    slug: "github-backup-credential-security",
    source: "github",
    topic: "credential-security",
    title: "GitHub Backup Credential Security",
    seoTitle: "Securing GitHub Backup Tokens and Deploy Keys",
    description: "Choose and protect GitHub credentials for backups: fine-grained personal access tokens, deploy keys, GitHub Apps, scopes, expiry and rotation.",
    h1: "Credential security for GitHub backups",
    intro: "A backup token that can read every private repository is one of the most sensitive secrets in an engineering organization. Scope it tightly and store it carefully.",
    sections: [
      {
        heading: "Choosing a credential type",
        body: [
          "GitHub offers several options. Fine-grained personal access tokens can be limited to specific repositories and to read-only permissions such as contents and metadata. Classic tokens with the repo scope grant far more than a backup needs. Deploy keys are SSH keys bound to a single repository and can be read-only, which suits small setups but scales poorly. GitHub Apps give organization-controlled installation tokens with selectable permissions."
        ],
        bullets: [
          "Prefer read-only permissions.",
          "Limit access to the repositories that need backup.",
          "Set an expiry date and a reminder to rotate.",
          "Tie tokens to a service account, not a person who may leave."
        ]
      },
      {
        heading: "Organization policies",
        body: [
          "Organization owners can require approval for fine-grained tokens and enforce SSO authorization for token use. Check these policies before setting up backups, otherwise a token may work in testing and fail once policies apply."
        ]
      },
      {
        heading: "Storing the token",
        body: [
          "In Data Safeguard, credentials are encrypted on entry and write-only, so a saved token is not displayed again. Encryption at rest uses AES-256-GCM, and each organization's data sits in its own isolated database. Per-role permissions limit who can add or edit sources, and the activity log records those changes."
        ]
      },
      {
        heading: "Rotation and revocation",
        body: [
          "When a token nears expiry, generate a replacement, update the stored credential and confirm the next job succeeds before revoking the old one. If a token may have leaked, revoke it immediately in GitHub and review the organization's audit log for unexpected clones."
        ]
      }
    ],
    faqs: [
      { q: "Should I use a classic or fine-grained token?", a: "Fine-grained tokens are usually better for backups because they can be restricted to read-only access on specific repositories." },
      { q: "Can I see the token after saving it in Data Safeguard?", a: "No. Credentials are write-only. Enter a new value to replace it." }
    ],
    related: ["/glossary/api-token", "/glossary/write-only-credentials", "/glossary/least-privilege", "/security", "/integrations/github"]
  },
  {
    slug: "monitoring-github-backups",
    source: "github",
    topic: "monitoring-and-alerts",
    title: "Monitoring GitHub Backups",
    seoTitle: "Monitoring GitHub Repository Backups and Alerts",
    description: "Catch failing GitHub backups early: expired tokens, missed new repositories, rate-limit errors and size changes, plus email alerts and digests.",
    h1: "Monitoring and alerts for GitHub backups",
    intro: "GitHub backups tend to fail for predictable reasons. Knowing them makes alerts easier to act on.",
    sections: [
      {
        heading: "Common failure modes",
        body: [
          "The most frequent cause is an expired or revoked token. Others include rate limiting on large organizations, repositories renamed or transferred, SSO enforcement on tokens, and LFS bandwidth or storage limits."
        ],
        bullets: [
          "Token expiry dates approaching.",
          "Authentication or not-found errors after a rename.",
          "Rate-limit responses during busy windows.",
          "Backup size dropping unexpectedly."
        ]
      },
      {
        heading: "Coverage drift",
        body: [
          "A quieter risk is a new repository that nobody added to backups. Review your repository inventory regularly against what is being backed up, and make adding backups part of the process for creating a repository."
        ]
      },
      {
        heading: "Alerts, history and reports",
        body: [
          "Data Safeguard emails on failures, sends storage-quota warnings and a weekly digest, and offers reports and scheduled reports. Backup History lists each run, and jobs verify automatically. Send failure emails to a team address so a single absence does not hide a problem."
        ]
      },
      {
        heading: "Reviewing changes",
        body: [
          "When a job starts failing, check the audit log for recent changes to sources or credentials, and check GitHub's own organization audit log for token or permission changes. Together they usually explain the failure quickly."
        ]
      }
    ],
    faqs: [
      { q: "Why did my GitHub backup start failing overnight?", a: "Expired tokens are the most common cause. Also check for renamed repositories and new SSO requirements." },
      { q: "How do I make sure new repositories are backed up?", a: "Compare your repository list with your backup configuration regularly, and add a backup step to your repository creation process." }
    ],
    related: ["/features/alerts-and-reports", "/glossary/alerting", "/glossary/audit-log", "/integrations/github", "/features/roles-rbac-and-audit"]
  },
{
    slug: "digitalocean-backup-strategy",
    source: "digitalocean",
    topic: "backup-strategy",
    title: "DigitalOcean Backup Strategy",
    seoTitle: "DigitalOcean Backup Strategy: Droplets, Spaces, Databases",
    description: "Plan DigitalOcean backups across Droplets, Volumes, Managed Databases and Spaces, and see where scheduled, encrypted, off-platform copies fit in.",
    h1: "Building a backup strategy for DigitalOcean",
    intro: "A DigitalOcean account usually holds several kinds of data at once: Droplet disks, attached Volumes, Managed Databases and objects in Spaces. A sound strategy treats each one on its own terms instead of relying on a single checkbox.",
    sections: [
      {
        heading: "Map what you actually run",
        body: [
          "Start with an inventory. Droplets are virtual machines whose root disk holds the operating system, application code and often local data. Block storage Volumes are separate disks attached to a Droplet. Managed Databases are hosted MySQL, PostgreSQL and other engines with their own backup behavior. Spaces is S3-compatible object storage for files, uploads and static assets.",
          "Each layer fails differently. A bad deploy can corrupt a Droplet, a mistaken command can wipe a Volume, a faulty migration can damage a database, and a script with the wrong prefix can delete thousands of objects in a Space."
        ]
      },
      {
        heading: "Native options and their limits",
        body: [
          "DigitalOcean offers Droplet backups (automated, platform-scheduled images) and snapshots (on-demand images you trigger yourself). Volumes support snapshots too, and Managed Databases keep their own provider-side backups. These are useful, but they live inside the same provider and often the same account as the data they protect.",
          "General practice, summed up by the 3-2-1 rule, is to keep at least one copy outside the primary platform and account. If an API token leaks or an account is locked, in-account snapshots may be unreachable at exactly the wrong moment."
        ],
        bullets: [
          "Use image-level snapshots for fast whole-machine rollback.",
          "Use logical database dumps for portable, engine-level restores.",
          "Copy critical Spaces objects to a second location."
        ]
      },
      {
        heading: "Where Data Safeguard fits",
        body: [
          "Data Safeguard lists DigitalOcean as a supported source and also as a storage target. In practice that means it can sit alongside native snapshots as an independent layer: you set cron schedules and retention policies per project, jobs run and verify automatically, and backups are encrypted at rest with AES-256-GCM.",
          "Confirm with the team which DigitalOcean resources and data types your setup covers before you retire any native backup. Treat the platform as one layer in a layered plan, not a replacement for understanding your own architecture."
        ]
      },
      {
        heading: "Set targets before tools",
        body: [
          "Decide on a recovery point objective (how much data you can lose) and a recovery time objective (how long you can be down) for each workload. A marketing site on one Droplet may tolerate a day of loss; a production database rarely can. Those numbers drive cadence and retention far more than any tool choice."
        ]
      }
    ],
    faqs: [
      { q: "Are DigitalOcean Droplet backups enough on their own?", a: "They help with quick rollback, but they live in the same provider and account. Most teams add an independent copy elsewhere to follow the 3-2-1 rule." },
      { q: "Can Data Safeguard store backups on DigitalOcean?", a: "DigitalOcean appears in the app as both a source and a storage target. Contact sales to confirm the exact resources supported for your use case." },
      { q: "Should I snapshot or dump my database?", a: "Both have a place. Snapshots restore a whole machine quickly; logical dumps are portable across servers and versions." }
    ],
    related: ["/integrations/digitalocean", "/glossary/droplet", "/glossary/snapshot", "/features/scheduled-hands-free-backups", "/guides/digitalocean-backup-scheduling-and-retention"]
  },
  {
    slug: "digitalocean-backup-scheduling-and-retention",
    source: "digitalocean",
    topic: "scheduling-and-retention",
    title: "DigitalOcean Backup Scheduling and Retention",
    seoTitle: "Scheduling and Retention for DigitalOcean Backups",
    description: "Choose cadences and retention windows for Droplets, Volumes, Managed Databases and Spaces, balancing recovery points against storage cost.",
    h1: "Scheduling and retention for DigitalOcean workloads",
    intro: "Native DigitalOcean backups run on the provider's schedule with a fixed history. When you need different cadences per workload, you plan schedules and retention yourself.",
    sections: [
      {
        heading: "Match cadence to change rate",
        body: [
          "A Droplet serving a static site changes only on deploys, so a daily or even weekly image may be plenty. A Droplet running a self-hosted database changes every second, and an image alone is a coarse recovery point. Managed Databases and busy Spaces buckets sit somewhere in between, depending on write volume.",
          "Write down how often each resource changes and how much loss the business can accept. That pair of numbers, change rate and RPO, sets the minimum cadence."
        ],
        bullets: [
          "Static Droplets: daily or on each release.",
          "Self-hosted databases on Droplets: hourly logical dumps plus nightly images.",
          "Spaces with user uploads: daily or more frequent copies of new objects."
        ]
      },
      {
        heading: "Retention that reflects real risk",
        body: [
          "Short retention catches mistakes noticed quickly. Longer retention catches slow problems such as silent corruption or a compromise discovered weeks later. A grandfather-father-son pattern, keeping dailies for a week, weeklies for a month and monthlies for a year, is a common general-practice compromise.",
          "Remember that DigitalOcean snapshots are billed by stored size, so unlimited snapshots quietly raise your bill. Pruning is a cost control as much as a hygiene task."
        ]
      },
      {
        heading: "Applying this with Data Safeguard",
        body: [
          "Data Safeguard lets you set cron and retention policies per project, and old snapshots prune automatically to keep storage lean. Grouping DigitalOcean resources into projects by criticality, for example production versus staging, lets each group carry its own cadence and retention without one-size-fits-all settings.",
          "Plan & Usage shows how stored backups count against your plan's storage, and storage-quota warnings by email help you adjust retention before you run out."
        ]
      },
      {
        heading: "Timing pitfalls",
        body: [
          "Avoid stacking every job at midnight. Spread schedules so database dumps, image snapshots and object copies do not compete for the same disk and network at once. Check which time zone your schedules use, and be aware that daylight saving changes can skip or double a job near the switch hour."
        ]
      }
    ],
    faqs: [
      { q: "How long should I keep DigitalOcean backups?", a: "It depends on how late you might discover a problem. Many teams keep a week of dailies plus monthly copies for several months; check any legal requirements with your compliance team." },
      { q: "Do retention policies delete old backups automatically?", a: "In Data Safeguard, retention control prunes old snapshots automatically according to the policy you set per project." }
    ],
    related: ["/features/retention-control", "/glossary/gfs-rotation", "/cron/off-peak-nightly-backup-cron", "/integrations/digitalocean", "/guides/digitalocean-backup-strategy"]
  },
  {
    slug: "digitalocean-restore-checklist",
    source: "digitalocean",
    topic: "restore-checklist",
    title: "DigitalOcean Restore Checklist",
    seoTitle: "DigitalOcean Restore Checklist for Droplets and Data",
    description: "A step-by-step checklist for restoring DigitalOcean Droplets, Volumes, databases and Spaces objects without making an incident worse.",
    h1: "A restore checklist for DigitalOcean",
    intro: "Restores go wrong when they are improvised under pressure. This checklist covers the general steps for bringing DigitalOcean resources back safely.",
    sections: [
      {
        heading: "Before you touch anything",
        body: [
          "Stop the damage first. If a compromise is suspected, rotate DigitalOcean API tokens and Spaces access keys before restoring, or an attacker may simply repeat the deletion. Identify the last known-good point and write it down so everyone works from the same target."
        ],
        bullets: [
          "Confirm scope: which Droplets, Volumes, databases or Spaces prefixes are affected.",
          "Rotate exposed tokens and keys.",
          "Pick the restore point and record why."
        ]
      },
      {
        heading: "Restore to a new resource, not over the old one",
        body: [
          "General practice is to restore into a fresh Droplet, Volume or database cluster and verify it before switching traffic. Creating a new Droplet from a snapshot leaves the damaged one intact for investigation. For Spaces, restore objects into a separate bucket or prefix and compare before copying back.",
          "Check networking details that images do not always carry over cleanly: reserved IPs, firewall rules, VPC membership, DNS records and load balancer targets."
        ]
      },
      {
        heading: "Verify before cutover",
        body: [
          "Boot the restored Droplet and check services, logs and disk usage. For databases, run row counts and application smoke tests. For objects, compare counts and checksums against the expected set. Only then move traffic over."
        ]
      },
      {
        heading: "Using Data Safeguard during a restore",
        body: [
          "Backup History shows which jobs succeeded and when, which helps you pick a restore point quickly. The Restore Guide area and Downloads give your team a documented starting place, and the audit log records who accessed what during the incident. Rehearse a restore on a schedule so the steps are familiar before you need them."
        ]
      }
    ],
    faqs: [
      { q: "Should I restore a Droplet snapshot over the existing Droplet?", a: "Usually not. Restoring to a new Droplet keeps the damaged one available for investigation and gives you a fallback if the restore is flawed." },
      { q: "How often should I test DigitalOcean restores?", a: "Regularly, at least after major changes. An untested backup is an assumption, not a recovery plan." }
    ],
    related: ["/glossary/restore-testing", "/glossary/recovery-time-objective-rto", "/integrations/digitalocean", "/faq/restores-faq", "/guides/monitoring-digitalocean-backups"]
  },
  {
    slug: "digitalocean-credential-security-for-backups",
    source: "digitalocean",
    topic: "credential-security",
    title: "DigitalOcean Credential Security for Backups",
    seoTitle: "Securing DigitalOcean API Tokens and Spaces Keys",
    description: "How to scope DigitalOcean API tokens and Spaces access keys for backup jobs, rotate them safely, and keep them out of reach once stored.",
    h1: "Credential security for DigitalOcean backups",
    intro: "A DigitalOcean token that can create snapshots can often delete them too. Treating backup credentials carefully is one of the cheapest ways to protect your recovery path.",
    sections: [
      {
        heading: "Know your credential types",
        body: [
          "DigitalOcean uses personal access tokens for its API and separate access key pairs for Spaces. Tokens can be scoped, for example read-only versus read and write, and newer custom scopes narrow access to specific resource types. Spaces keys can be limited to particular buckets.",
          "A full-access token in a backup script is a single point of failure: anyone holding it can destroy both production resources and their snapshots."
        ]
      },
      {
        heading: "Apply least privilege",
        body: [
          "Create a dedicated token or key for backups rather than reusing a personal or deployment credential. Grant only what the job needs. A backup that reads data from a Space needs read access to that bucket, not to every bucket in the account. Set expiry dates where available and record who owns each credential."
        ],
        bullets: [
          "One credential per purpose, named clearly.",
          "Narrowest scope that still works.",
          "Expiry and a rotation date on the calendar.",
          "Separate teams in separate DigitalOcean projects or accounts where practical."
        ]
      },
      {
        heading: "How Data Safeguard handles stored credentials",
        body: [
          "In Data Safeguard, credentials are encrypted on entry and are write-only: once saved they are never exposed back in the interface. Backups are encrypted at rest with AES-256-GCM, and each organization has its own isolated database. Per-role permissions control which members can add or change connections, and the audit log records those changes."
        ]
      },
      {
        heading: "Rotation without downtime",
        body: [
          "Rotate by creating the new token, updating the backup connection, confirming the next job succeeds, and only then revoking the old one. Rotate immediately if a token appears in a repository, log or chat message."
        ]
      }
    ],
    faqs: [
      { q: "Can I see a DigitalOcean token after saving it in Data Safeguard?", a: "No. Credentials are write-only, so you replace them rather than reading them back." },
      { q: "Should backups use a read-only token?", a: "Use the narrowest scope that lets the job run. Confirm required permissions with the team before narrowing scopes on production." }
    ],
    related: ["/glossary/write-only-credentials", "/glossary/api-token", "/glossary/least-privilege", "/features/encrypted-vaults", "/security"]
  },
  {
    slug: "monitoring-digitalocean-backups",
    source: "digitalocean",
    topic: "monitoring-and-alerts",
    title: "Monitoring DigitalOcean Backups",
    seoTitle: "Monitoring and Alerts for DigitalOcean Backups",
    description: "What to watch for in DigitalOcean backup jobs, from failed snapshots to growing storage costs, and how failure emails and digests help.",
    h1: "Monitoring and alerting for DigitalOcean backups",
    intro: "Backups fail quietly. A revoked token, a full disk or a renamed Space can stop jobs for weeks unless someone is watching.",
    sections: [
      {
        heading: "Common silent failures",
        body: [
          "On DigitalOcean, typical causes include an expired or revoked API token, a Droplet that was resized or destroyed, a Space renamed or moved, a database that rejected connections after a firewall change, and storage that grew past expectations. None of these announce themselves unless a job reports its outcome."
        ],
        bullets: [
          "Authentication errors after token rotation.",
          "Missing resources after infrastructure changes.",
          "Jobs that succeed but produce suspiciously small outputs."
        ]
      },
      {
        heading: "Signals worth tracking",
        body: [
          "Track whether each job ran, whether it succeeded, how long it took and how large the result was. Sudden drops in size can mean an empty database or a mis-scoped path. Steady growth means retention and cost need review. DigitalOcean's own monitoring covers Droplet health, which complements but does not replace backup-specific signals."
        ]
      },
      {
        heading: "How Data Safeguard alerts fit",
        body: [
          "Data Safeguard sends email on failures, storage-quota warnings and a weekly digest. Jobs run and verify automatically, Backup History shows the record of each run, and reports or scheduled reports give a periodic summary you can share. The audit log shows configuration changes, which helps explain why a job started failing."
        ]
      },
      {
        heading: "Make alerts actionable",
        body: [
          "Route failure emails to a shared address or on-call rotation, not one person's inbox. Agree who responds and how fast. Review the weekly digest in a standing meeting so slow trends, such as rising storage use, get attention before they become incidents."
        ]
      }
    ],
    faqs: [
      { q: "What should I do when a DigitalOcean backup fails?", a: "Check the error, confirm the token and resource still exist, rerun the job, and verify the next scheduled run succeeds." },
      { q: "Does Data Safeguard warn me before storage runs out?", a: "Yes. Storage-quota warnings are sent by email." }
    ],
    related: ["/features/alerts-and-reports", "/glossary/alerting", "/glossary/weekly-digest", "/integrations/digitalocean", "/faq/alerts-and-reports-faq"]
  },
  {
    slug: "amazon-s3-backup-strategy",
    source: "amazon-s3",
    topic: "backup-strategy",
    title: "Amazon S3 Backup Strategy",
    seoTitle: "Amazon S3 Backup Strategy: Beyond Durability",
    description: "Why durable S3 storage still needs backups, how versioning, Object Lock and replication help, and where an independent encrypted copy fits.",
    h1: "A backup strategy for Amazon S3",
    intro: "S3 is designed for very high durability, but durability protects against hardware loss, not against deletes, overwrites, bad code or compromised credentials.",
    sections: [
      {
        heading: "Durability is not a backup",
        body: [
          "S3 stores objects redundantly, so a failed disk will not lose your data. It will, however, faithfully execute a DeleteObject call from a buggy script, a lifecycle rule with the wrong prefix or an attacker holding valid keys. A backup strategy addresses those logical failures."
        ]
      },
      {
        heading: "Native building blocks",
        body: [
          "S3 versioning keeps prior versions of overwritten or deleted objects, turning many mistakes into recoverable events. Object Lock can make versions immutable for a retention period. Cross-region or cross-account replication copies objects elsewhere. Lifecycle rules move older versions to cheaper storage classes or expire them."
        ],
        bullets: [
          "Enable versioning on buckets holding important data.",
          "Consider Object Lock for copies that must not be altered.",
          "Replicate to a separate account to limit blast radius.",
          "Use lifecycle rules so old versions do not grow without bound."
        ]
      },
      {
        heading: "Why an independent copy still matters",
        body: [
          "Versioning and replication typically live under the same AWS organization and often the same administrators. If root credentials are compromised or the account is suspended, in-account protections may not help. General practice is to keep at least one copy under separate control."
        ]
      },
      {
        heading: "Where Data Safeguard fits",
        body: [
          "Amazon S3 is a supported Data Safeguard source. You can schedule jobs with cron and retention per project, jobs run and verify automatically, and backups are encrypted at rest with AES-256-GCM in an organization-isolated platform. Confirm with the team which buckets and object volumes suit your plan's storage limits before you rely on it as your independent layer."
        ]
      }
    ],
    faqs: [
      { q: "Is S3 versioning a backup?", a: "It is a strong safety net for overwrites and deletes, but it shares the bucket's account and permissions. Pair it with an independent copy." },
      { q: "Does Data Safeguard back up Amazon S3?", a: "Amazon S3 is listed as a supported source. Contact sales to confirm details for large buckets." }
    ],
    related: ["/integrations/amazon-s3", "/glossary/s3-bucket", "/glossary/immutable-backup", "/glossary/data-durability", "/guides/amazon-s3-backup-scheduling-and-retention"]
  },
  {
    slug: "amazon-s3-backup-scheduling-and-retention",
    source: "amazon-s3",
    topic: "scheduling-and-retention",
    title: "Amazon S3 Backup Scheduling and Retention",
    seoTitle: "Scheduling and Retention for Amazon S3 Backups",
    description: "How to pick backup cadence for S3 buckets, combine lifecycle rules and storage classes with retention, and avoid runaway version costs.",
    h1: "Scheduling and retention for Amazon S3",
    intro: "S3 buckets range from rarely touched archives to hot upload stores. Cadence and retention should follow how each bucket actually changes.",
    sections: [
      {
        heading: "Classify buckets by write pattern",
        body: [
          "Archive and log buckets are mostly append-only, so a daily copy of new objects is often enough. Buckets holding user uploads or generated assets change constantly and may justify several runs a day. Buckets used as data lake inputs may be rewritten in bulk, which makes large overwrite events the main risk."
        ]
      },
      {
        heading: "Lifecycle rules and storage classes",
        body: [
          "Within S3, lifecycle rules can transition noncurrent versions to cheaper classes such as Standard-IA or Glacier tiers and expire them after a set number of days. Be aware of minimum storage durations and retrieval fees on colder classes; a restore from deep archive can take hours and cost more than expected."
        ],
        bullets: [
          "Expire noncurrent versions after a defined window.",
          "Clean up incomplete multipart uploads.",
          "Check retrieval times before choosing archive tiers for restore copies."
        ]
      },
      {
        heading: "Applying retention with Data Safeguard",
        body: [
          "Data Safeguard lets you set cron and retention policies per project, with old snapshots pruned automatically. A common pattern is to keep frequent copies for a short window and fewer, longer-lived copies for slow-to-discover issues. Plan & Usage and storage-quota warnings help you keep that within your plan's storage."
        ]
      },
      {
        heading: "Scheduling pitfalls",
        body: [
          "Large buckets take time to enumerate, so a frequent schedule can overlap with itself. Leave a gap longer than the typical run time, and schedule heavy jobs outside peak upload hours. Note the time zone of each schedule and how daylight saving affects jobs near the changeover."
        ]
      }
    ],
    faqs: [
      { q: "How often should I back up an S3 bucket?", a: "Base it on how much new or changed data you can afford to lose. Upload-heavy buckets need more frequent runs than archives." },
      { q: "Do S3 lifecycle rules replace backup retention?", a: "No. They manage versions inside the bucket. Backup retention governs your independent copies." }
    ],
    related: ["/features/retention-control", "/glossary/retention-policy", "/glossary/backup-rotation", "/cron/cron-every-6-hours-for-backups", "/integrations/amazon-s3"]
  },
  {
    slug: "amazon-s3-restore-checklist",
    source: "amazon-s3",
    topic: "restore-checklist",
    title: "Amazon S3 Restore Checklist",
    seoTitle: "Amazon S3 Restore Checklist for Deleted or Bad Objects",
    description: "Steps for recovering S3 objects after deletes, overwrites or a compromise, from versioned rollbacks to restoring an independent backup.",
    h1: "A restore checklist for Amazon S3",
    intro: "S3 restores range from undeleting one object to rebuilding a whole bucket. Working from a checklist keeps a small mistake from becoming a large one.",
    sections: [
      {
        heading: "Contain first",
        body: [
          "If deletions are still happening, stop them. Disable the offending job, revoke or rotate the IAM keys involved, and pause lifecycle rules that might expire versions you now need. If you have CloudTrail data event logging, use it to find which principal made the calls and when."
        ]
      },
      {
        heading: "Try the cheapest recovery path",
        body: [
          "With versioning enabled, a deleted object usually just has a delete marker on top. Removing the marker or copying a prior version back restores it. For bulk events, script the rollback by listing versions up to a timestamp. Objects in archive classes must be restored to a readable tier first, which takes time."
        ],
        bullets: [
          "Identify the affected prefix and time window.",
          "Check for delete markers and noncurrent versions.",
          "Allow for archive retrieval delays."
        ]
      },
      {
        heading: "Restoring from an independent backup",
        body: [
          "If versions are gone or the account itself is compromised, restore from your independent copy. Restore into a new bucket first, compare object counts and checksums, then copy into place or repoint the application. Recheck bucket policies, encryption settings and public access blocks on the destination."
        ]
      },
      {
        heading: "Using Data Safeguard",
        body: [
          "Backup History helps you choose a known-good run, and the Restore Guide and Downloads areas give a starting point for retrieving data. The audit log records who did what during the incident. Afterwards, schedule a restore test so the next recovery is routine."
        ]
      }
    ],
    faqs: [
      { q: "Can I recover a deleted S3 object without a backup?", a: "Only if versioning was enabled and the prior version has not expired. Otherwise you need an independent copy." },
      { q: "Should I restore directly into the production bucket?", a: "Prefer a separate bucket first so you can verify contents before overwriting anything." }
    ],
    related: ["/glossary/restore", "/glossary/checksum", "/faq/restores-faq", "/integrations/amazon-s3", "/guides/amazon-s3-credential-security-for-backups"]
  },
  {
    slug: "amazon-s3-credential-security-for-backups",
    source: "amazon-s3",
    topic: "credential-security",
    title: "Amazon S3 Credential Security for Backups",
    seoTitle: "IAM Least Privilege for Amazon S3 Backup Access",
    description: "Write tight IAM policies for S3 backup access, separate duties across accounts, rotate keys safely and keep stored credentials write-only.",
    h1: "Credential security for Amazon S3 backups",
    intro: "Most S3 data loss incidents involving attackers start with credentials. Backup access deserves its own narrowly scoped identity.",
    sections: [
      {
        heading: "A dedicated IAM identity",
        body: [
          "Create an IAM user or role used only for backups. Do not reuse application keys or an administrator's access keys. Name it clearly so its purpose is obvious in CloudTrail logs and policy reviews."
        ]
      },
      {
        heading: "Least-privilege policy",
        body: [
          "A backup reader typically needs s3:ListBucket on the bucket and s3:GetObject (and s3:GetObjectVersion if reading versions) on the relevant prefix. It should not need s3:DeleteObject, s3:PutBucketPolicy or broad wildcards. Restrict the Resource element to specific bucket ARNs, and if objects use SSE-KMS, grant kms:Decrypt only on the required key."
        ],
        bullets: [
          "Avoid s3:* and Resource \"*\".",
          "Scope to exact buckets and prefixes.",
          "Add conditions such as source IP where practical.",
          "Review policies when buckets change."
        ]
      },
      {
        heading: "Separate blast radius",
        body: [
          "Keep production writers and backup readers apart, and keep any backup copies under different control from production. If a single key can both delete production objects and delete backups, one leak can erase both."
        ]
      },
      {
        heading: "How Data Safeguard stores credentials",
        body: [
          "In Data Safeguard, credentials are encrypted on entry and write-only, so they cannot be read back from the interface. Backups are encrypted at rest with AES-256-GCM, each organization is isolated in its own database, per-role permissions limit who can change connections, and the audit log records those changes. Rotate AWS keys by adding the new key, confirming a successful run, then deactivating the old one."
        ]
      }
    ],
    faqs: [
      { q: "What permissions does an S3 backup job need?", a: "Generally list and read access on the specific buckets and prefixes. Confirm the exact requirements with the team before tightening production policies." },
      { q: "Can someone retrieve my AWS secret key from Data Safeguard?", a: "Credentials are write-only and never exposed after entry." }
    ],
    related: ["/glossary/least-privilege", "/glossary/write-only-credentials", "/glossary/key-management", "/features/encrypted-vaults", "/integrations/amazon-s3"]
  },
  {
    slug: "monitoring-amazon-s3-backups",
    source: "amazon-s3",
    topic: "monitoring-and-alerts",
    title: "Monitoring Amazon S3 Backups",
    seoTitle: "Monitoring and Alerts for Amazon S3 Backup Jobs",
    description: "Catch failing S3 backups early: watch for access denied errors, object count swings and storage growth, and route alerts to the right people.",
    h1: "Monitoring and alerting for Amazon S3 backups",
    intro: "A bucket policy change or expired key can stop S3 backups silently. Good monitoring tells you within a cycle, not a quarter.",
    sections: [
      {
        heading: "Typical failure causes",
        body: [
          "AccessDenied errors after a bucket policy or IAM change, keys deactivated during rotation, KMS key policies that block decryption, buckets renamed or moved, and objects transitioned to archive classes that cannot be read directly are all common. Each looks like a working schedule until someone checks the output."
        ]
      },
      {
        heading: "What to measure",
        body: [
          "Track run outcome, duration, object count and total size per job. A sharp drop in object count may signal mass deletion upstream, which is worth investigating even if the job technically succeeded. Within AWS, CloudTrail and S3 storage metrics give account-side context that complements job-level monitoring."
        ],
        bullets: [
          "Run succeeded or failed.",
          "Object count and size versus the previous run.",
          "Duration trending toward the schedule interval."
        ]
      },
      {
        heading: "How Data Safeguard alerts fit",
        body: [
          "Data Safeguard emails on failures, sends storage-quota warnings and a weekly digest, and jobs verify automatically. Backup History shows each run, reports and scheduled reports summarize activity, and the audit log shows configuration changes that may explain a new failure."
        ]
      },
      {
        heading: "Turn alerts into action",
        body: [
          "Send failure emails to a shared channel with a named owner. Write a short runbook for the common S3 errors so whoever is on call can fix a permissions issue in minutes. Review the weekly digest for creeping storage growth and adjust retention before quotas bite."
        ]
      }
    ],
    faqs: [
      { q: "Why would an S3 backup start failing suddenly?", a: "Most often a permissions change, a rotated or deactivated key, or a KMS policy update. Check recent audit and IAM changes first." },
      { q: "Will I be notified if a job fails?", a: "Yes. Data Safeguard sends email alerts on failures." }
    ],
    related: ["/features/alerts-and-reports", "/glossary/alerting", "/glossary/backup-verification", "/faq/alerts-and-reports-faq", "/integrations/amazon-s3"]
  },
{
    slug: "google-drive-backup-strategy-using-drive-as-a-storage-target",
    source: "google-drive",
    topic: "backup-strategy",
    title: "Google Drive Backup Strategy: Using Drive as a Storage Target",
    seoTitle: "Google Drive as a Backup Target: Strategy Guide",
    description: "How to plan a backup strategy that uses Google Drive as a storage destination: quotas, shared drives, folder layout and where Drive fits in the 3-2-1 rule.",
    h1: "Planning a backup strategy with Google Drive as the destination",
    intro: "Google Drive is a familiar place to keep copies of data, but treating it as a backup target needs a deliberate plan. This guide covers general practice for Drive as a destination and how Data Safeguard's verified features fit around it.",
    sections: [
      {
        heading: "Where Drive fits in a backup plan",
        body: [
          "The 3-2-1 rule suggests three copies of your data, on two different kinds of media or services, with one copy offsite. A Drive folder can serve as an offsite copy that sits outside the infrastructure your databases and repositories run on. That separation matters: if a cloud account or server is compromised or misconfigured, a copy held with a different provider is less likely to be affected by the same event.",
          "Drive is not a database or a versioned object store in the way S3 is. It is a file service with per-user or per-organization storage limits. Plan for it as one destination among several, not as the only place your backups live."
        ]
      },
      {
        heading: "Choose the right ownership model",
        body: [
          "Files in a personal My Drive belong to the user who created them. If that person leaves and their account is removed, the files can go with it. Shared drives in Google Workspace are owned by the organization instead, which is usually a better fit for backup archives that must outlive any one employee.",
          "Decide early which account or shared drive will hold backups, who manages it, and who can view it. Keep that list short."
        ],
        bullets: [
          "Prefer a dedicated shared drive or dedicated account for backup files",
          "Avoid storing archives in an individual's personal My Drive",
          "Document the owner and the people with manager access"
        ]
      },
      {
        heading: "Size, quota and folder layout",
        body: [
          "Every Drive account or Workspace tenant has a storage quota, and backup archives grow over time. Estimate archive size per run, multiply by the number of copies you intend to keep, and leave headroom. A predictable folder structure, such as one folder per project and source, makes it easier to find the right archive during a restore and to audit what is stored."
        ]
      },
      {
        heading: "How Data Safeguard fits",
        body: [
          "Google Drive appears as a storage target in the Data Safeguard app. Around that, the verified platform features cover the rest of the plan: you set cron schedules and retention policies per project, jobs run and verify automatically, backups are encrypted at rest with AES-256-GCM, and credentials are write-only once entered. Storage-quota warnings and failure emails help you notice when a destination is filling up or a job did not complete.",
          "Contact sales to confirm exact details of how archives are laid out in a Drive destination."
        ]
      }
    ],
    faqs: [
      { q: "Is Google Drive enough as my only backup location?", a: "As general practice, no. The 3-2-1 rule recommends more than one copy across different services, with Drive acting as one of them." },
      { q: "Should backups go in My Drive or a shared drive?", a: "Shared drives are owned by the organization rather than an individual, which usually makes them a safer home for long-lived backup files." },
      { q: "Can Data Safeguard use Google Drive as a source?", a: "Google Drive is verified as a storage target in the app. Contact sales to confirm anything beyond that." }
    ],
    related: ["/integrations/google-drive", "/glossary/offsite-backup", "/features/scheduled-hands-free-backups", "/glossary/storage-quota", "/guides"]
  },
  {
    slug: "scheduling-and-retention-for-backups-stored-in-google-drive",
    source: "google-drive",
    topic: "scheduling-and-retention",
    title: "Scheduling and Retention for Backups Stored in Google Drive",
    seoTitle: "Google Drive Backup Scheduling and Retention",
    description: "Match backup cadence and retention to Google Drive storage quotas, understand Drive trash behavior, and prune old archives without running out of space.",
    h1: "Scheduling and retention when backups land in Google Drive",
    intro: "When Google Drive is your backup destination, your schedule and retention policy decide how fast the quota fills. This guide explains the general trade-offs and how per-project cron and retention settings help.",
    sections: [
      {
        heading: "Pick a cadence from your RPO",
        body: [
          "Recovery point objective (RPO) is the amount of data you can afford to lose, measured in time. If losing a day of changes is acceptable, a nightly job may be enough. If not, you need more frequent runs. Each run adds a new archive to Drive, so a tighter RPO means more files and more storage.",
          "Schedule large jobs at quiet times for the source system. Uploading big archives also uses network bandwidth, so avoid overlapping heavy backups with peak traffic."
        ]
      },
      {
        heading: "Retention and the Drive quota",
        body: [
          "A simple way to size retention: average archive size times number of retained copies, plus growth. Many teams use a tiered approach such as keeping several daily copies, a few weekly copies and some monthly copies. This is often called grandfather-father-son (GFS) rotation.",
          "Remember that Drive storage is shared with anything else in the same account or shared drive. Backups competing with everyday documents for quota is a common source of surprise failures."
        ],
        bullets: [
          "Estimate archive size and growth before choosing retention",
          "Keep backup files in a location with its own quota headroom",
          "Review usage monthly as data grows"
        ]
      },
      {
        heading: "Watch out for trash",
        body: [
          "In Google Drive, deleted files generally move to trash before they are permanently removed, and items in trash can still count against storage. If old archives are deleted but sit in trash, the space may not be freed straight away. Check the current Google documentation for how trash and storage interact for your account type."
        ]
      },
      {
        heading: "How Data Safeguard fits",
        body: [
          "Data Safeguard lets you set cron and retention policies per project. Old snapshots prune automatically to keep storage lean, and storage-quota warnings arrive by email. Together these help you keep a Drive destination within its limits. The weekly digest gives a regular view of job activity so you can adjust cadence or retention as data grows."
        ]
      }
    ],
    faqs: [
      { q: "How often should I back up to Google Drive?", a: "Base it on your RPO and the source system's load. Nightly is a common starting point; more critical data may need more frequent runs." },
      { q: "Why is my Drive still full after old backups were removed?", a: "Deleted files can remain in trash for a period and may still count toward storage. Check Drive's trash for the account or shared drive." },
      { q: "Can I set different retention for different projects?", a: "Yes. Data Safeguard sets cron and retention policies per project." }
    ],
    related: ["/features/retention-control", "/glossary/gfs-rotation", "/glossary/recovery-point-objective-rpo", "/cron/daily-backup-at-2-am-cron", "/integrations/google-drive"]
  },
  {
    slug: "restore-checklist-for-backups-stored-in-google-drive",
    source: "google-drive",
    topic: "restore-checklist",
    title: "Restore Checklist for Backups Stored in Google Drive",
    seoTitle: "Restoring Backups Stored in Google Drive: Checklist",
    description: "A practical checklist for restoring from backup archives kept in Google Drive: locating the right file, access, download time, integrity checks and testing.",
    h1: "A restore checklist for archives kept in Google Drive",
    intro: "A backup is only useful if you can restore it under pressure. Use this checklist to prepare restores from archives stored in Google Drive, and see where Data Safeguard's Restore Guide and Downloads areas fit.",
    sections: [
      {
        heading: "Before an incident",
        body: [
          "Restores fail most often because of things nobody checked in advance: the person with access is away, the archive is larger than expected, or the target server runs a different version. Write down the answers now."
        ],
        bullets: [
          "Who can access the backup folder or shared drive, and is there a second person?",
          "How large is a typical archive, and how long does it take to download?",
          "What software and version is needed to load the archive into the target system?",
          "Where will you restore: in place, or to a separate environment first?"
        ]
      },
      {
        heading: "During a restore",
        body: [
          "Identify the right archive by time and source. Restoring the newest file is not always correct; if corruption happened days ago, you may need an older copy. Download the archive to a secure location, confirm it is complete and intact, then restore into a staging environment when possible before switching traffic.",
          "Keep notes as you go: which file you used, when, and what you changed. These notes help with the post-incident review."
        ]
      },
      {
        heading: "Drive-specific checks",
        body: [
          "Confirm the archive has not been moved to trash or had its sharing changed. If someone with edit access altered a file, Drive's version history may help you identify the original, depending on your account settings. Large downloads over slow links take time, so factor that into your recovery time objective (RTO)."
        ]
      },
      {
        heading: "How Data Safeguard fits",
        body: [
          "The Data Safeguard app includes a Restore Guide, a Downloads area and Backup History, so the team can locate a job's output and follow documented steps. Jobs verify automatically when they run, and the audit log records activity so you can see who did what during an incident. Practise restores regularly rather than waiting for a real outage."
        ]
      }
    ],
    faqs: [
      { q: "How often should I test restores?", a: "As general practice, test on a regular schedule, such as monthly or quarterly, and after major changes to the source system." },
      { q: "Should I restore straight into production?", a: "Where possible, restore into a staging environment first to confirm the data is correct before replacing production." },
      { q: "Where do I start a restore in Data Safeguard?", a: "Use the Restore Guide, Backup History and Downloads areas in the app. Contact sales to confirm workflow details for your setup." }
    ],
    related: ["/glossary/restore-testing", "/glossary/recovery-time-objective-rto", "/how-it-works", "/integrations/google-drive"]
  },
  {
    slug: "securing-google-drive-credentials-for-backup-storage",
    source: "google-drive",
    topic: "credential-security",
    title: "Securing Google Drive Credentials for Backup Storage",
    seoTitle: "Google Drive Backup Credentials: Security Guide",
    description: "Protect the Google account, OAuth grant or service account that writes backups to Drive: least privilege, scoped access, sharing hygiene and key rotation.",
    h1: "Credential security for Google Drive backup destinations",
    intro: "Whatever identity writes backups to Google Drive can usually read or delete them too. This guide covers general practice for locking down that access and how Data Safeguard handles credentials.",
    sections: [
      {
        heading: "Understand the identity you are granting",
        body: [
          "Applications reach Drive either through OAuth, where a user grants an app permission, or through a service account, which is a non-human Google identity. OAuth scopes define what the app may do. Narrow scopes, such as access only to files the app itself created, limit the damage if a token leaks. Broad scopes that cover a user's entire Drive carry much more risk.",
          "Service accounts are convenient for automation but are easy to over-share. Treat their keys like passwords and rotate them on a schedule."
        ]
      },
      {
        heading: "Least privilege for the backup folder",
        body: [
          "Give the backup identity access only to the folder or shared drive it needs. Keep human access separate and minimal. Avoid link sharing such as \"anyone with the link\" for backup folders, since archives may contain sensitive data."
        ],
        bullets: [
          "Use a dedicated account or service account for backups",
          "Prefer the narrowest OAuth scope that works",
          "Review folder and shared drive membership regularly",
          "Turn on two-step verification for any human admin accounts"
        ]
      },
      {
        heading: "Plan for compromise",
        body: [
          "Ransomware and account takeover often target backups first. If the same credential can delete every copy, an attacker can too. Keeping at least one copy in a separate location with different credentials, ideally immutable or offline, reduces that risk."
        ]
      },
      {
        heading: "How Data Safeguard fits",
        body: [
          "In Data Safeguard, credentials are encrypted on entry and are write-only, meaning they are never shown back after you save them. Backups are encrypted at rest with AES-256-GCM, each organization has its own isolated database, and per-role permissions control which members can manage sources and storage. The audit log records changes, so you can review who updated a connection. Google OAuth SSO is available for signing in to the app."
        ]
      }
    ],
    faqs: [
      { q: "Should I use a service account or OAuth for Drive backups?", a: "Both are common. Whichever you use, restrict it to the backup folder or narrowest scope and protect its keys or tokens carefully." },
      { q: "Can I view a saved credential in Data Safeguard?", a: "No. Credentials are write-only and never exposed after entry. To change one, enter a new value." },
      { q: "Is it safe to share the backup folder by link?", a: "As general practice, avoid link sharing for backup folders and grant access to named accounts only." }
    ],
    related: ["/glossary/write-only-credentials", "/glossary/service-account", "/glossary/least-privilege", "/security", "/features/encrypted-vaults"]
  },
  {
    slug: "monitoring-and-alerts-for-backups-stored-in-google-drive",
    source: "google-drive",
    topic: "monitoring-and-alerts",
    title: "Monitoring and Alerts for Backups Stored in Google Drive",
    seoTitle: "Monitoring Google Drive Backup Storage and Alerts",
    description: "What to monitor when Google Drive holds your backups: failed uploads, quota pressure, revoked access and stale archives, plus how email alerts help.",
    h1: "Monitoring backups that are stored in Google Drive",
    intro: "Backups to Google Drive can stop silently when a quota fills or access is revoked. This guide lists the signals worth watching and how Data Safeguard's alerts, digest and audit log support them.",
    sections: [
      {
        heading: "Common failure modes",
        body: ["Drive destinations tend to fail for a small set of reasons. Knowing them helps you decide which alerts matter."],
        bullets: [
          "Storage quota reached, including space still used by trashed files",
          "OAuth access revoked, a password reset, or a removed service account",
          "Folder or shared drive permissions changed by another admin",
          "API rate limits or upload errors on large files",
          "The account owning the folder was suspended or deleted"
        ]
      },
      {
        heading: "What to watch",
        body: [
          "At minimum, track whether each scheduled job succeeded and when the last good backup was written. A job that has not run is as serious as one that failed. Also watch storage trends: steady growth is expected, but a sudden jump may mean a source changed or retention is not pruning as intended.",
          "Route alerts to a shared mailbox or on-call rotation rather than one person, so they are not missed during holidays."
        ]
      },
      {
        heading: "Review on a rhythm",
        body: [
          "Alongside real-time alerts, a weekly review catches slow problems. Look at success rates, archive sizes and any access changes to the backup folder. Pair this with periodic restore tests, since a successful upload does not prove the data is usable.",
          "It also helps to check the Drive side directly from time to time. Open the backup folder or shared drive, confirm that recent archives are present with sensible sizes and timestamps, and look at who has access. Google Workspace admins can review sharing and activity for shared drives, which can show access changes that an application-level alert would not see."
        ]
      },
      {
        heading: "How Data Safeguard fits",
        body: [
          "Data Safeguard sends email alerts on failures and storage-quota warnings, plus a weekly digest. Backup History shows each job, jobs verify automatically when they run, and the audit log records activity across the organization. Reports and scheduled reports let you share status with stakeholders on a regular cadence."
        ]
      }
    ],
    faqs: [
      { q: "What is the most common reason Drive backups stop?", a: "Quota exhaustion and revoked or changed access are frequent causes. Monitor both." },
      { q: "Does Data Safeguard warn me before storage runs out?", a: "It sends storage-quota warnings by email. Contact sales to confirm how thresholds apply to your setup." },
      { q: "Is a successful upload proof that I can restore?", a: "No. Test restores regularly to confirm archives are complete and usable." }
    ],
    related: ["/features/alerts-and-reports", "/glossary/alerting", "/glossary/weekly-digest", "/integrations/google-drive", "/glossary/storage-quota"]
  }
];
