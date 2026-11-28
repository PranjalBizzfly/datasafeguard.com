import type { Extra } from "../types";

export const extra: Record<string, Extra> = {
  "mysql-backup-strategy": {
    sections: [
      {
        heading: "A worked example: a 40 GB InnoDB order database",
        body: [
          "Picture a shop running MySQL 8 with one primary and one read replica, roughly 40 GB of InnoDB data, and steady writes during business hours. The team agrees it can lose at most one hour of orders and must be back online within half a day. Those two numbers, an RPO of one hour and an RTO of a few hours, drive every decision that follows, from dump frequency to where the copies live.",
          "A practical layout is a nightly mysqldump run with --single-transaction, --routines, --events and --triggers, taken from the replica so the primary is not slowed. Binary logs from the primary are copied off the server every fifteen minutes, which closes most of the gap between dumps. Each dump is compressed, checksummed and copied to storage outside the database host, with a second copy in a separate account or provider.",
          "The plan is written down in a short runbook: which host produces the dump, which user runs it, where the files land, how long each tier is kept, and who restores them. That runbook is what turns a set of scripts into a strategy that a new team member can follow under pressure."
        ],
        bullets: [
          "Dump from a replica, but monitor replica lag so the copy is not hours stale.",
          "Use --set-gtid-purged deliberately when GTIDs are enabled, so restores into new servers behave as expected.",
          "Keep the my.cnf settings and user grants in version control next to the runbook."
        ]
      },
      {
        heading: "Common MySQL strategy mistakes",
        body: [
          "The most frequent gap is mixed storage engines. --single-transaction only gives a consistent view of InnoDB tables, so a forgotten MyISAM table can be captured mid-write. Audit information_schema.TABLES for the ENGINE column before trusting a dump, and convert legacy tables where you can.",
          "Another is assuming that the replica is a backup. Replication faithfully copies a DROP TABLE or a bad UPDATE within seconds, so it protects against hardware failure but not against human error. A third is storing dumps on the same volume as the data directory, where a disk failure or a full filesystem removes both at once. Finally, many teams never test the restore and discover only during an incident that the dump is missing views, definers point to deleted users, or the import takes far longer than the RTO allows."
        ],
        bullets: [
          "Check engines: SELECT ENGINE, COUNT(*) FROM information_schema.TABLES GROUP BY ENGINE.",
          "Do not treat a replica as a backup.",
          "Keep dumps off the database volume.",
          "Time a full import at least once per quarter."
        ]
      },
      {
        heading: "Questions to ask your team",
        body: [
          "Before choosing tools, agree on the answers to a few questions. How much data, measured in minutes, can the business lose? How long can the application be down? Which schemas matter, and are any of them large but easily rebuilt, such as caches or session tables that could be excluded with --ignore-table? Who is allowed to read backup files that contain customer data?",
          "In Data Safeguard, those answers map onto project-level settings: a cron schedule and a retention policy per project, member roles that decide who can see backups and downloads, and the audit log that records who did what. Recording the answers next to those settings makes later reviews much easier."
        ]
      }
    ],
    faqs: [
      { q: "Should I dump all databases in one file or one file per schema?", a: "One file per schema is usually easier to restore selectively and to verify, while --all-databases is simpler for small servers. Many teams dump per schema and separately export users and grants so that each piece can be restored on its own." },
      { q: "Do I need to back up the mysql system schema?", a: "It holds users, grants and other server metadata. In MySQL 8, exporting accounts with SHOW CREATE USER and SHOW GRANTS is often cleaner than dumping the system tables directly, because it avoids version-specific internals when restoring onto a different server." }
    ]
  },
  "mysql-backup-scheduling-and-retention": {
    sections: [
      {
        heading: "Worked example: translating RPO into a cron schedule",
        body: [
          "Suppose a reporting database is loaded by a batch job that finishes around 01:30 each night and receives few writes during the day. Running a dump at 02:00 captures the fresh batch, and a cron expression of 0 2 * * * is enough. Losing a day of changes is acceptable because the batch can be rerun from its own source.",
          "A customer-facing database with constant writes is different. If the business accepts at most four hours of loss and you do not replay binlogs, a schedule of 0 */4 * * * is the minimum. If a dump takes forty minutes, check that the next run cannot start before the previous one finishes, and that the extra read load at peak hours is acceptable. Where it is not, dump less often and rely on binlog copies for the gap."
        ],
        bullets: [
          "Measure how long a dump takes today and how fast it is growing.",
          "Schedule heavy dumps away from peak traffic and other batch jobs.",
          "Leave headroom so runs never overlap."
        ]
      },
      {
        heading: "A retention checklist for MySQL dumps and binlogs",
        body: [
          "Retention has to cover the longest time it might take someone to notice a problem. A silently corrupted column found three weeks later is only recoverable if a three-week-old dump still exists. A common pattern is daily dumps kept for two weeks, weekly dumps for two or three months, and monthly dumps for a year, adjusted to legal and business needs.",
          "On the server, binlog_expire_logs_seconds controls how long binary logs stay on disk. It should be long enough that the copy job always runs before a file is purged, and the off-server binlog copies should be kept at least as long as the oldest full dump you might replay them on top of. A binlog chain without a matching starting dump is of little use."
        ],
        bullets: [
          "Write down the longest plausible time to detect bad data.",
          "Keep binlogs back to your oldest restorable dump.",
          "Estimate storage: average dump size multiplied by retained copies.",
          "Compare that figure with your plan's storage allowance and quota warnings.",
          "Review retention after major growth or schema changes."
        ]
      },
      {
        heading: "Separate projects for different MySQL tiers",
        body: [
          "Not every MySQL database deserves the same schedule. A production order database, a staging copy refreshed weekly and an internal wiki database have very different change rates and very different costs if lost. Forcing them onto one schedule either wastes storage on the low-value systems or under-protects the important one.",
          "Because Data Safeguard sets cron schedules and retention policies per project, grouping databases into projects by recovery need is a simple way to express this. A production project might run every few hours with long retention, while a staging project runs nightly and keeps only a week. Member roles can also differ per project, so fewer people see production backups.",
          "Revisit the grouping when a database changes role, for example when a staging system starts receiving real customer data during a migration."
        ]
      }
    ],
    faqs: [
      { q: "Should dumps run at the same time every day?", a: "A fixed time makes history easy to read and makes missed runs obvious. Pick a time after nightly batch jobs and before business hours, and note the time zone the cron schedule uses so daylight-saving changes do not surprise you." },
      { q: "How do I estimate storage for a retention policy?", a: "Multiply the typical compressed dump size by the number of copies the policy keeps, then add room for growth. In Data Safeguard, Plan & Usage shows consumption and storage-quota warnings are sent by email, which helps you adjust before space runs out." }
    ]
  },
  "mysql-restore-checklist": {
    sections: [
      {
        heading: "Worked example: recovering from an accidental DELETE",
        body: [
          "At 14:20 a developer runs a DELETE on the orders table without a WHERE clause. The team stops writes to the affected feature, notes the exact time, and finds the statement's position in the binary log with mysqlbinlog --start-datetime and --stop-datetime around 14:20. That position marks the end point for any replay.",
          "They restore the 02:00 dump into a fresh scratch server, not production, then replay binlogs from the dump's recorded position up to just before the bad statement using --stop-position. With orders now correct on the scratch server, they export only the missing rows and load them into production, leaving every other table untouched. The incident note records the dump used, the binlog range, and how long each step took."
        ],
        bullets: [
          "Find the exact binlog position before restoring anything.",
          "Restore into a scratch server first.",
          "Move only the affected data back into production when possible."
        ]
      },
      {
        heading: "Mistakes that slow MySQL restores",
        body: [
          "Large single-threaded imports are often the bottleneck. Importing a big dump with the mysql client applies statements one at a time, so a dump that took twenty minutes to create may take hours to load. Practising the restore tells you the real number, and tools that load in parallel may be worth considering for large schemas.",
          "Other slowdowns are avoidable. Definers that reference users who do not exist on the target cause views and routines to fail. A mismatched character set or collation can corrupt text silently. A target with too little disk fails halfway through, and leaving binary logging on during the import can double disk usage. Check each of these during a rehearsal rather than during an outage."
        ],
        bullets: [
          "Create required users before importing routines and views.",
          "Match character set and collation, such as utf8mb4.",
          "Confirm free disk space of at least twice the dump size.",
          "Consider SET sql_log_bin=0 for the import session when replicas should not receive it."
        ]
      },
      {
        heading: "Post-restore validation queries",
        body: [
          "Once the import finishes, compare the restored data with what you expect. Row counts per table from information_schema give a rough check, though they are estimates for InnoDB, so run SELECT COUNT(*) on critical tables. CHECKSUM TABLE on both a known-good copy and the restored copy can confirm that small reference tables match exactly.",
          "Then test from the application side: log in, load recent records, and run one read and one write in a safe area. Confirm that AUTO_INCREMENT values continue above the highest restored id so new rows do not collide.",
          "Decide in advance who leads the restore, who communicates with stakeholders, and who approves the switch back to production. In Data Safeguard, the Restore Guide, Backup History and Downloads areas help the person leading the restore find the right copy, and role permissions decide who can reach those areas. The audit log then records the activity for the post-incident review."
        ]
      }
    ],
    faqs: [
      { q: "How do I restore one table from a full mysqldump file?", a: "A common approach is to load the whole dump into a scratch server and then export the single table with mysqldump. Extracting the table's section from the text file with tools like sed also works, but it is easier to make mistakes with foreign keys and triggers." },
      { q: "Should I disable foreign key checks during import?", a: "mysqldump output normally sets FOREIGN_KEY_CHECKS=0 at the top of the file so tables can load in any order. Leave that behaviour in place, and run consistency checks on key relationships after the import completes." }
    ]
  },
  "mysql-backup-credential-security": {
    sections: [
      {
        heading: "Step by step: creating and testing a backup account",
        body: [
          "Start by creating an account bound to the backup host's address, for example a user at a specific IP rather than at the '%' wildcard, with a long random password generated by a password manager. Require TLS with REQUIRE SSL so the password and data are not sent in clear text over the network.",
          "Grant only what a logical dump needs. In general that is SELECT, SHOW VIEW, TRIGGER, LOCK TABLES and EVENT, plus PROCESS where your version needs it for tablespace information. Then test from the backup host: run a dump of a small schema, confirm it succeeds, and confirm that an INSERT with the same account is refused. That last check proves the account cannot change data even if the secret leaks."
        ],
        bullets: [
          "Bind the user to a host or subnet, not '%'.",
          "Require TLS for the connection.",
          "Grant read-oriented privileges only.",
          "Verify that writes are refused."
        ]
      },
      {
        heading: "Rotation and offboarding checklist",
        body: [
          "Rotate the backup password on a schedule and whenever someone with access leaves. MySQL 8 supports dual passwords with ALTER USER ... RETAIN CURRENT PASSWORD, which lets you set the new password, update the backup configuration, confirm a successful run, and then remove the old password with DISCARD OLD PASSWORD. This avoids a window where scheduled jobs fail.",
          "In Data Safeguard, saved credentials are write-only, so updating means entering the new value rather than viewing the old one. Role-based permissions limit who can change a database connection, and the audit log records changes, which is useful evidence when you review who touched credentials during a rotation."
        ],
        bullets: [
          "Generate the new password and add it with RETAIN CURRENT PASSWORD.",
          "Update the stored credential in the backup configuration.",
          "Run or wait for a job and confirm success.",
          "Discard the old password.",
          "Check the audit log for the change."
        ]
      },
      {
        heading: "Protecting the dump files themselves",
        body: [
          "Securing the account is only half the job, because a mysqldump file contains every row the account could read, often including password hashes, emails and payment references. Anyone who obtains the file has effectively obtained the database. Treat backup files with the same care as the production server.",
          "In general practice that means encrypting dumps at rest, limiting who can download them, and keeping a record of each access. Data Safeguard encrypts backups at rest with AES-256-GCM, controls access to Backups and Downloads through role permissions, and records activity in the audit log. Review the Members and Access Control areas periodically so that former contractors or people who changed teams no longer have download rights.",
          "If you also keep local copies on a backup host, restrict the directory to the backup account, avoid leaving dumps in home folders or /tmp, and remove stray copies after testing restores."
        ]
      }
    ],
    faqs: [
      { q: "Should the backup user be shared with monitoring tools?", a: "It is better not to. Separate accounts make it clear which system did what, allow different privileges, and let you rotate or revoke one without breaking the other." },
      { q: "Is it safe to put the password in a .my.cnf file on a backup host?", a: "It is a common pattern for scripts, as long as the file is readable only by the backup account and the host is well protected. mysql_config_editor and its obfuscated login path is another option, though it is not strong encryption." }
    ]
  },
  "monitoring-mysql-backups": {
    sections: [
      {
        heading: "Worked example: tracing a failing nightly dump",
        body: [
          "A failure email arrives at 02:15 saying the nightly MySQL job did not complete. The on-call engineer opens Backup History and sees the previous six runs succeeded but took longer each night. The error mentions a lost connection during a large table.",
          "On the server, the engineer checks max_allowed_packet, net_read_timeout and net_write_timeout, and finds that a table with large BLOB rows has grown past what the current settings handle. Raising the timeouts and the packet size on both client and server fixes the run. The engineer adds a note to the runbook and watches the next scheduled job. The steady rise in duration was the early signal; the failure was only the final symptom."
        ],
        bullets: [
          "Look at the trend in run duration as well as the last result.",
          "Read the full error before rerunning.",
          "Record the cause and fix in the runbook."
        ]
      },
      {
        heading: "A weekly review checklist for MySQL backups",
        body: [
          "Failure alerts catch the loud problems, so a short weekly review catches the quiet ones. The weekly digest is a natural prompt for it. Compare dump sizes week over week: a sudden drop can mean a schema was dropped or a filter changed, and a sudden jump may point to a runaway table.",
          "On the database side, check that the binlog copy job is keeping up, that replica lag is small if you dump from a replica, and that disk usage on the server is not approaching full because of retained binlogs. Confirm that every production schema is covered by a job, since new databases are easy to forget."
        ],
        bullets: [
          "Any failures, and were they resolved?",
          "Dump size and duration trends.",
          "New schemas without backup coverage.",
          "Replica lag and binlog disk usage.",
          "Storage-quota warnings and Plan & Usage figures."
        ]
      },
      {
        heading: "Designing an escalation path",
        body: [
          "An alert is only useful if the next step is clear. For a MySQL backup, a reasonable path is: the first failure is investigated by the on-call engineer the next working morning; two consecutive failures on a production project are treated as urgent because the recovery point is now twice as old; and any failure during a planned migration is escalated immediately.",
          "Write this path into the runbook with the people or rotation names, and test it by reading a real failure email together. Agree on what counts as resolved: a successful rerun. A changed setting alone does not count. Scheduled reports from Data Safeguard can then give team leads a regular summary of results without everyone receiving every email.",
          "Finally, decide how you will notice if alerts stop arriving altogether, for example by checking the weekly digest on a fixed day.",
          "Review the path after each real incident, adjusting thresholds and owners if the response was slower than it should have been."
        ]
      }
    ],
    faqs: [
      { q: "Which mysqldump errors are most common?", a: "Typical ones are access denied after a password change, missing privileges for views or triggers, lost connections on large rows, and lock wait timeouts when non-InnoDB tables are involved. Each points to a different fix, so read the full message before retrying." },
      { q: "Who should receive backup failure emails?", a: "Send them to a person or rotation that can act on them during the hours the jobs run. Sending them to a large list tends to mean nobody owns the response." }
    ]
  },
  "postgresql-backup-strategy": {
    sections: [
      {
        heading: "Worked example: a SaaS database with three schemas",
        body: [
          "Consider a PostgreSQL 16 cluster holding an application database of about 60 GB with three schemas: app, billing and audit_events. The audit_events schema is large and append-only, billing is small but critical, and app changes constantly. The team's targets are an RPO of fifteen minutes for billing and app, and a looser target for audit_events, which can be partly rebuilt from application logs.",
          "One workable design is a nightly pg_dump in custom format (-Fc) of the whole database, a separate more frequent pg_dump of the billing schema with -n billing, and pg_dumpall --globals-only for roles and tablespaces. For the fifteen-minute target on the whole cluster, the team adds physical base backups with pg_basebackup and continuous WAL archiving through archive_command or a dedicated tool, because logical dumps alone cannot reach that recovery point.",
          "Each component has a clear job: dumps give portable, selective restores; base backups with WAL give fast full recovery to a chosen moment; and the globals file makes sure roles exist on any new server."
        ],
        bullets: [
          "Use -Fc or -Fd so pg_restore can select objects and run in parallel.",
          "Use -Fd with -j to speed up dumps of large databases.",
          "Always pair database dumps with pg_dumpall --globals-only."
        ]
      },
      {
        heading: "Extensions, large objects and other easy misses",
        body: [
          "PostgreSQL databases often rely on more than tables. Extensions such as PostGIS or pgcrypto must be installable on the restore target at a compatible version, or the restore will fail on CREATE EXTENSION. Record the extension list from pg_extension alongside each backup and make sure your restore environment can install the same packages.",
          "Large objects stored with lo_import are included in pg_dump output by default for full-database dumps, but they can be skipped when you dump a single schema or table with -n or -t, unless you add --blobs (named --large-objects in newer versions). Sequences are dumped with their current values, but if you restore only some tables, check sequence values so new rows do not collide. Finally, settings in postgresql.conf and pg_hba.conf are not part of any dump, so keep them in version control."
        ],
        bullets: [
          "List extensions: SELECT extname, extversion FROM pg_extension.",
          "Check large objects when dumping partial schemas.",
          "Store server configuration files separately."
        ]
      },
      {
        heading: "Questions to settle before choosing tools",
        body: [
          "Ask how often you would want to restore a single table versus the whole cluster. Ask whether you would ever restore onto a newer major version, which favours logical dumps. Ask who owns the WAL archive and how long it is kept. In Data Safeguard, the scheduled, encrypted and audited part of this plan lives in a project with its own cron schedule and retention policy, while WAL archiving and replicas remain decisions you document in your own runbooks."
        ]
      }
    ],
    faqs: [
      { q: "Is the plain SQL format ever the right choice?", a: "Plain format (-Fp) is readable and can be loaded with psql, which is handy for small databases or for reviewing contents. It cannot be restored selectively or in parallel with pg_restore, so custom or directory format is usually preferred for production." },
      { q: "Can I take pg_dump from a standby server?", a: "Yes, pg_dump works on a hot standby, which keeps load off the primary. Long dumps can conflict with replay on the standby, so settings like max_standby_streaming_delay or hot_standby_feedback may need tuning." }
    ]
  },
  "postgresql-backup-scheduling-and-retention": {
    sections: [
      {
        heading: "Worked example: a two-tier PostgreSQL schedule",
        body: [
          "Take an e-commerce database that grows by roughly a gigabyte a week and where a nightly pg_dump takes about twenty-five minutes. The team runs the full custom-format dump at 03:00 with the cron expression 0 3 * * *, after the nightly analytics export finishes and before the European morning peak.",
          "Because a day of lost orders is too much, they also run a schema-only dump plus a dump of the orders and payments tables every two hours during the day, using 0 8-22/2 * * *. These smaller dumps finish in a few minutes. Together the two schedules keep the worst-case loss for the critical tables near two hours without running a full dump repeatedly.",
          "They write down the expected duration of each job. When the nightly dump starts approaching an hour, that is the cue to move to directory format with parallel jobs or to add physical backups."
        ],
        bullets: [
          "Run full dumps once per day at a quiet time.",
          "Add smaller, targeted dumps for the most critical tables.",
          "Track dump duration as the database grows."
        ]
      },
      {
        heading: "Retention checklist for dumps, base backups and WAL",
        body: [
          "Logical dumps are independent of each other, so pruning old dumps is safe as long as you keep enough to cover the time it might take to notice a problem. Physical backups are different. WAL segments are only useful together with a base backup taken before them, so deleting a base backup without deleting the matching WAL, or the reverse, leaves you with files that cannot be used.",
          "A simple rule is to choose the number of base backups you want, then retain WAL from the start of the oldest one forward. Check that wal_keep_size and replication slots are not holding WAL on the primary longer than intended, because an abandoned slot can fill the disk."
        ],
        bullets: [
          "Define how many daily, weekly and monthly dumps to keep.",
          "Retain WAL back to the oldest kept base backup.",
          "Drop unused replication slots, checked in pg_replication_slots.",
          "Note retention decisions per project in your runbook.",
          "Recheck storage needs after large data imports."
        ]
      },
      {
        heading: "Separating schedules by project",
        body: [
          "Data Safeguard applies cron and retention per project, which suits PostgreSQL estates with mixed needs. Analytics replicas, internal tools and production clusters can each sit in their own project with schedules that reflect their value. Plan & Usage and storage-quota warnings then show whether the combined retention still fits your plan's storage, which is worth checking whenever a new database is added.",
          "When you set up a new project, start with a conservative schedule and short retention, watch a few weeks of Backup History to learn the real dump sizes and durations, and then extend retention to the level your recovery needs require. This avoids guessing and keeps early storage use predictable.",
          "Write the reason for each project's schedule into the runbook, for example 'billing tables every two hours because finance can tolerate two hours of re-entry'. When someone later proposes changing the schedule, that sentence makes the trade-off clear."
        ]
      }
    ],
    faqs: [
      { q: "Should dumps overlap with autovacuum activity?", a: "They can run together, but a long pg_dump holds a snapshot that stops vacuum from removing dead rows created after it started. On busy tables, scheduling dumps when write traffic is low reduces bloat." },
      { q: "Does a dump of a standby count toward retention the same way?", a: "Yes. A logical dump is a self-contained file regardless of where it was taken. Record which server produced it, because a lagging standby means the dump reflects an earlier moment." }
    ]
  },
  "postgresql-restore-checklist": {
    sections: [
      {
        heading: "Worked example: restoring one schema with pg_restore",
        body: [
          "A migration script drops columns from the billing schema in production. The team wants billing back as it was at last night's dump without touching the rest of the database. They first create a scratch database on a separate server, restore globals from the pg_dumpall --globals-only file so roles exist, and then run pg_restore -d scratch -n billing -j 4 against the custom-format dump.",
          "To check what will be restored, they run pg_restore -l to print the table of contents, comment out anything they do not want, and pass the edited list with -L. After verifying billing on the scratch server, they copy the needed data back into production with COPY or a targeted pg_dump of the restored tables, under a change ticket."
        ],
        bullets: [
          "Restore globals first so ownership and grants apply.",
          "Use pg_restore -l and -L for precise selection.",
          "Use -j for parallel restore of custom or directory formats."
        ]
      },
      {
        heading: "Restore options that change the outcome",
        body: [
          "pg_restore has options that matter a great deal during an incident. --clean with --if-exists drops objects before recreating them, which is useful on a scratch target and dangerous on production. --no-owner and --no-privileges skip ownership and grants, which helps when restoring into an environment with different roles but leaves you to reapply permissions afterwards.",
          "--single-transaction makes the restore all-or-nothing, so a failure halfway leaves the target untouched, but it cannot be combined with parallel jobs. --exit-on-error stops at the first problem instead of continuing and reporting errors at the end. Choose these deliberately and write the exact command into the runbook, so the person restoring at night does not have to decide under pressure."
        ],
        bullets: [
          "--clean --if-exists: only on targets you are willing to overwrite.",
          "--no-owner: when roles differ on the target.",
          "--single-transaction: all-or-nothing, no -j.",
          "--exit-on-error: fail fast and investigate."
        ]
      },
      {
        heading: "Timing and roles during recovery",
        body: [
          "Record timestamps at each step: incident declared, backup selected, restore started, restore finished, verification passed, traffic switched. These times show whether your actual recovery meets the RTO and where the time went. Index builds and foreign key validation often take the longest, so plan for them.",
          "In Data Safeguard, the Restore Guide, Backup History and Downloads help the responsible person locate the right backup, and role permissions control who can access them. The audit log keeps a record of activity during the incident, which is useful for the review afterwards.",
          "After the restore, run ANALYZE on the restored database so the planner has fresh statistics, and check that sequences are ahead of the highest restored ids with a query comparing last_value to MAX(id) on key tables. Confirm that extensions loaded at the expected versions and that scheduled jobs inside the database, such as those created by pg_cron, are either running or deliberately paused.",
          "Finally, hold a short review within a few days. Compare the timeline with the RTO, note any step that needed improvisation, and update the exact pg_restore commands in the runbook so the next restore is faster."
        ]
      }
    ],
    faqs: [
      { q: "Why do I see errors about existing objects like the public schema?", a: "Restoring into a database that already contains default objects can produce harmless errors for items such as the public schema or extensions. Creating the target from template0 or reviewing the error list after restore helps separate noise from real failures." },
      { q: "Can I restore a newer pg_dump file with an older pg_restore?", a: "Generally no. pg_restore must be at least as new as the pg_dump that wrote the archive. Keeping a client of the right version in your restore environment avoids surprises." }
    ]
  },
  "postgresql-backup-credential-security": {
    sections: [
      {
        heading: "Step by step: a backup role in PostgreSQL 14 and later",
        body: [
          "Create a login role dedicated to backups, for example CREATE ROLE backup_reader LOGIN PASSWORD with a long random value, and grant it membership in pg_read_all_data. That predefined role gives SELECT on all tables, views and sequences without granting write access, which is exactly what pg_dump needs for data. Set the role to use SCRAM-SHA-256 by ensuring password_encryption is scram-sha-256 before setting the password.",
          "Next, limit where it can connect. In pg_hba.conf, add a hostssl line for the backup role, the target database and the backup host's address with the scram-sha-256 method, placed above broader rules. Reload the configuration and test: a pg_dump from the backup host should work, a connection from elsewhere should be refused, and an INSERT should fail with a permission error."
        ],
        bullets: [
          "Grant pg_read_all_data, not superuser.",
          "Use SCRAM-SHA-256 rather than md5.",
          "Use hostssl entries tied to specific addresses.",
          "Test both allowed and refused cases."
        ]
      },
      {
        heading: "Older versions and special objects",
        body: [
          "Before PostgreSQL 14, there is no pg_read_all_data role, so teams grant USAGE on each schema and SELECT on all tables and sequences, plus ALTER DEFAULT PRIVILEGES so that new tables are readable by the backup role automatically. Forgetting default privileges is a common reason for a dump that starts failing weeks after setup, when a new table appears.",
          "Row-level security can also surprise backup roles. If a table uses RLS, pg_dump by default refuses to dump it unless the role bypasses RLS or you pass --enable-row-security, which dumps only visible rows. Decide which behaviour you want, because a dump silently missing rows is worse than a failed one."
        ],
        bullets: [
          "Set ALTER DEFAULT PRIVILEGES on older versions.",
          "Check tables with row-level security.",
          "Review the role's grants after major upgrades."
        ]
      },
      {
        heading: "Rotation without failed jobs",
        body: [
          "PostgreSQL roles have one password at a time, so rotation needs a short plan. One approach is to create a second backup role with the same grants, update the stored credential in your backup configuration to use it, confirm a successful run, and then drop or disable the old role with ALTER ROLE ... NOLOGIN. In Data Safeguard, credentials are write-only, so you enter the new value rather than editing the old one, and the audit log records the change.",
          "Also review who can read the stored credential's source. If the password was generated by a person and pasted into a ticket or chat, treat that copy as exposed and rotate. The safest flow is to generate the password, enter it directly into the role definition and the backup configuration, and store it nowhere else except a team password manager.",
          "Schedule a periodic review of every role with pg_read_all_data or superuser membership using \\du in psql or a query on pg_auth_members. Backup roles tend to accumulate over time as tools change, and stale roles with read access to all data are an easy target."
        ]
      }
    ],
    faqs: [
      { q: "Should I use a .pgpass file for scripted backups?", a: "A .pgpass file with permissions set to 0600 is the standard way to supply passwords to libpq tools without putting them on the command line or in environment variables visible to other users." },
      { q: "Can I set an expiry on the backup role's password?", a: "Yes, with VALID UNTIL on the role. It enforces rotation, but make sure someone is reminded before the date, or scheduled backups will start failing with authentication errors." }
    ]
  },
  "monitoring-postgresql-backups": {
    sections: [
      {
        heading: "Worked example: a dump that blocks a migration",
        body: [
          "A team notices that a deployment hangs every night at 03:10. Their migration needs an ACCESS EXCLUSIVE lock on a table, while the nightly pg_dump holds an ACCESS SHARE lock on every table it dumps until it finishes. The migration waits, and every query queued behind it waits too, so the application slows down.",
          "Querying pg_stat_activity and pg_locks during the window shows the pg_dump session and the blocked ALTER TABLE. The fix is scheduling: move migrations out of the backup window, or set a lock_timeout on migrations so they fail fast instead of queuing. The team also adds an alert on long-running sessions so that a dump running far longer than usual is noticed."
        ],
        bullets: [
          "Watch for lock waits during backup windows.",
          "Set lock_timeout on schema changes.",
          "Alert on unusually long backup sessions."
        ]
      },
      {
        heading: "Weekly PostgreSQL backup health checklist",
        body: [
          "Use the weekly digest as a trigger for a short review. Compare dump sizes and durations against previous weeks. Check pg_stat_archiver for archived_count rising steadily and last_failed_time staying old if you archive WAL. Check pg_replication_slots for inactive slots retaining WAL, and confirm disk headroom on the primary.",
          "Then check coverage: any new databases created with CREATE DATABASE since last week need their own backup job. Finally, look at the audit log for changes to backup configuration or credentials you did not expect.",
          "Track a few numbers from week to week in a simple table: dump duration, dump size, number of failures and time to resolve each one. Patterns are much easier to see in a table than in individual emails, and the table gives you something concrete to bring to planning discussions about capacity or schedule changes."
        ],
        bullets: [
          "Dump size and duration trends.",
          "WAL archiver failures.",
          "Inactive replication slots.",
          "New databases without coverage.",
          "Unexpected configuration changes in the audit log."
        ]
      },
      {
        heading: "Reading common pg_dump errors",
        body: [
          "Many failures have recognisable messages. 'permission denied for table' means the backup role lacks SELECT, often on a newly created table. 'canceling statement due to conflict with recovery' points to a dump on a standby colliding with WAL replay. 'server version mismatch' means the pg_dump client is older than the server. 'could not connect' after a password change points to the stored credential. Mapping these to fixes in the runbook shortens each incident.",
          "Keep the list short and practical: the message, what it usually means, and the first command to run. For example, for permission errors, the first step is checking grants with \\dp on the affected table; for version mismatch, checking pg_dump --version on the backup host against SELECT version() on the server.",
          "When a new error appears that is not in the list, add it after the incident. Over time this becomes one of the most useful parts of the runbook, because it turns a confusing night-time failure into a short, familiar procedure."
        ]
      }
    ],
    faqs: [
      { q: "Should I alert on dump size changes?", a: "A large unexplained drop or jump is worth a look, because it can indicate missing tables, a failed filter or runaway growth. Reviewing size trends in Backup History or reports on a regular schedule is a lighter alternative to automated thresholds." },
      { q: "How do I spot a lagging standby used for dumps?", a: "Compare pg_last_xact_replay_timestamp() on the standby with the current time, or check replay lag in pg_stat_replication on the primary. A dump from a standby that is far behind captures older data than you might expect." }
    ]
  },
  "mongodb-backup-strategy": {
    sections: [
      {
        heading: "Worked example: a three-member replica set",
        body: [
          "Imagine a MongoDB 7 replica set with a primary and two secondaries, about 80 GB of data across a dozen collections, and an application that writes user events constantly. The team wants to lose no more than an hour of data and to restore within a working day.",
          "A sensible starting design is a nightly mongodump with --oplog run against a secondary, using --readPreference=secondary in the connection string. The --oplog option records operations that happen during the dump so that mongorestore --oplogReplay can bring the restored data to a consistent point at the end of the dump. The output is written with --gzip and --archive into a single compressed file, which is easier to move and verify.",
          "For the one-hour target between nightly dumps, the team either runs additional dumps of the most important collections or keeps a hidden, delayed secondary that lags behind by an hour, giving a window to recover from mistakes before they replicate. Both choices are written into the runbook with the reasons."
        ],
        bullets: [
          "Dump from a secondary to protect the primary's performance.",
          "Use --oplog for a consistent point-in-time view of the dump itself.",
          "Use --archive and --gzip for single-file, compressed output."
        ]
      },
      {
        heading: "What mongodump does and does not capture",
        body: [
          "mongodump exports documents and index definitions, not the built indexes themselves, so indexes are rebuilt during restore. That keeps dumps compact but makes restores of heavily indexed collections slower. It also captures users and roles only when you dump the admin database or use options that include them, so check that your restore plan can recreate accounts.",
          "Sharded clusters need extra care. Running mongodump through mongos does not give a cluster-wide consistent snapshot, and --oplog is not supported there. Teams with sharded clusters usually stop the balancer during backups and back up each shard and the config servers, or use tools designed for sharded backups. Time series collections, views and capped collections also deserve a test restore to confirm they behave as expected."
        ],
        bullets: [
          "Expect index rebuilds during restore.",
          "Include admin database users and roles where needed.",
          "Treat sharded clusters as a separate design problem."
        ]
      },
      {
        heading: "Mapping the plan to projects",
        body: [
          "Group MongoDB deployments by how much loss they can tolerate. In Data Safeguard, each project has its own cron schedule and retention policy, backups are encrypted at rest with AES-256-GCM, and failure emails tell you when a job does not complete. Keep oplog sizing, delayed members and sharding decisions in your own documentation, since those are properties of your cluster rather than of the backup schedule.",
          "It also helps to agree on a restore target in advance. A small standby environment, or a documented way to start a fresh replica set at the right version, means a restore can begin immediately rather than waiting for infrastructure to be provisioned during the incident.",
          "Review the plan whenever the deployment changes shape: moving from a replica set to a sharded cluster, upgrading major versions, or adding time series or encrypted collections. Each of those can change which backup method is appropriate."
        ]
      }
    ],
    faqs: [
      { q: "Can I use --oplog on a standalone server?", a: "No. The --oplog option needs a replica set member because standalone servers do not keep an oplog. Running even a single-member replica set enables it, which is why some teams use that setup in small environments." },
      { q: "Is mongoexport a substitute for mongodump?", a: "Not for backups. mongoexport writes JSON or CSV, which can lose BSON type information such as dates and decimals. mongodump preserves BSON exactly and is the tool intended for backup and restore." }
    ]
  },
  "mongodb-backup-scheduling-and-retention": {
    sections: [
      {
        heading: "Worked example: checking the oplog window before setting a schedule",
        body: [
          "Before choosing a schedule, a team runs rs.printReplicationInfo() on the primary. It reports the configured oplog size and the time between the first and last entries, which is the current oplog window. Suppose it shows about 30 hours during normal weeks but only 9 hours during a monthly bulk import.",
          "Their nightly mongodump with --oplog takes 70 minutes. During that run, the oplog must keep every operation from the start of the dump, so even the 9-hour worst case is comfortable. But the team also uses the oplog for a delayed secondary set to a 12-hour delay, which would fall off the end of the oplog during the bulk import. They resize the oplog with replSetResizeOplog so the worst-case window stays above the delay, and schedule the dump with 0 1 * * *, before the import usually begins."
        ],
        bullets: [
          "Measure the oplog window at peak write times, not average.",
          "Keep the window well above dump duration and any member delay.",
          "Schedule dumps away from bulk loads."
        ]
      },
      {
        heading: "Retention checklist for MongoDB dumps",
        body: [
          "Each mongodump archive is self-contained, so retention is mainly a question of how far back you may need to go. Problems in document databases are often found late: a bug that writes wrong field values can run for days before anyone notices. Keep daily archives long enough to cover that detection window and weekly or monthly archives for longer-term needs.",
          "Collections that are rebuilt from other systems, such as caches or search projections, can often be excluded with --excludeCollection to save space and time. Document the exclusions, because someone restoring later needs to know those collections were left out on purpose."
        ],
        bullets: [
          "Estimate how long data bugs typically go unnoticed.",
          "Keep daily, weekly and monthly tiers that cover it.",
          "Exclude rebuildable collections deliberately and document it.",
          "Check total storage against your plan and quota warnings.",
          "Review retention when collections grow quickly."
        ]
      },
      {
        heading: "Per-project schedules for mixed workloads",
        body: [
          "A single organization often runs MongoDB for very different purposes: product data, event logs, internal tools. Data Safeguard lets each project carry its own cron schedule and retention policy, so a high-value product database can run several times a day with longer retention while an event log runs nightly with short retention. Plan & Usage helps you see how those choices add up against your storage allowance.",
          "Role permissions can also differ between projects, so a team that owns the event log does not automatically see backups of product data. That keeps access aligned with the purpose of each deployment.",
          "When a deployment moves between tiers, for example when an internal tool starts holding customer data, move it to the project with the stricter schedule and retention, and note the date of the change. Storage-quota warnings will tell you if the combined effect pushes usage close to your limit."
        ]
      }
    ],
    faqs: [
      { q: "Does compression affect how many archives I can keep?", a: "Yes. Using --gzip typically reduces archive size considerably for text-heavy documents, which lets the same storage hold more copies. The exact ratio depends on your data, so measure it on real dumps." },
      { q: "Should dump time be in UTC?", a: "Using UTC for cron schedules avoids confusion around daylight-saving changes and makes it easier to correlate backup times with oplog timestamps, which are also stored in UTC." }
    ]
  },
  "mongodb-restore-checklist": {
    sections: [
      {
        heading: "Worked example: restoring a single collection to a new name",
        body: [
          "A background job corrupts the profile field in the users collection of the app database. The team wants to compare the corrupted data with last night's copy and repair only the affected documents. They restore just that collection from the archive into a new namespace with mongorestore --archive=dump.gz --gzip --nsInclude='app.users' --nsFrom='app.users' --nsTo='recovery.users_lastnight'.",
          "With the old copy loaded beside the live data in a separate database, they write an aggregation or script that finds affected documents by _id and updates only the profile field in production. The live collection is never dropped, and the recovery database is removed after the fix is verified. This approach is often faster and safer than a full restore when the damage is limited to specific fields."
        ],
        bullets: [
          "Use --nsInclude to pick collections and --nsFrom/--nsTo to rename.",
          "Restore beside production, not over it.",
          "Repair only affected documents, then remove the recovery copy."
        ]
      },
      {
        heading: "Full restore runbook steps",
        body: [
          "For a full restore, start a new replica set at a compatible version, ideally the same major version as the source. Create the admin user, then run mongorestore with --oplogReplay if the dump was taken with --oplog, so the data reaches a consistent point. Use --numParallelCollections and --numInsertionWorkersPerCollection to speed up large restores, watching memory and disk on the target.",
          "If indexes take too long, you can restore with --noIndexRestore to make data available quickly and build indexes afterwards, but only if the application can tolerate slow queries for a while. After the restore, run db.collection.countDocuments() on key collections, validate() on critical ones, and confirm users and roles exist before pointing the application at the new deployment.",
          "Before cutover, run a quick application smoke test against the restored deployment: sign in, read recent records and perform a safe write. Check that TTL indexes were rebuilt, because without them expired documents will not be removed as expected, and confirm that any change streams or triggers the application depends on are working again."
        ],
        bullets: [
          "Match the source major version where possible.",
          "Use --oplogReplay with dumps taken with --oplog.",
          "Tune parallelism to the target's resources.",
          "Verify counts, run validate(), and check users before cutover."
        ]
      },
      {
        heading: "Tracking the restore",
        body: [
          "Keep a simple log with times for each step, the archive used and its date, and who approved the cutover. In Data Safeguard, the Restore Guide, Backup History and Downloads help the team locate the right backup, role permissions decide who can access it, and the audit log records the activity for the review that follows.",
          "A useful habit is to record the exact mongorestore command used, including namespace options, in the incident notes. Restores of document databases often involve renaming or filtering, and a precise record lets someone else repeat or audit the work.",
          "Once the incident is closed, run a short review. Did the archive contain everything needed? Were users and roles in place? How long did index builds take? Feed the answers back into the runbook and into the next scheduled restore drill."
        ]
      }
    ],
    faqs: [
      { q: "What does --oplogLimit do?", a: "Used with --oplogReplay, it stops replay at a given timestamp. That lets you restore to a moment just before a bad operation, provided the operation falls within the oplog captured during the dump." },
      { q: "Can I restore a replica set dump into a standalone server?", a: "Yes, the documents and indexes restore normally. Oplog replay needs a replica set member as the target in some cases, so test the exact command for your version." }
    ]
  },
  "mongodb-backup-credential-security": {
    sections: [
      {
        heading: "Step by step: a backup user and connection string",
        body: [
          "In the admin database, create a user dedicated to backups with db.createUser, giving it the built-in backup role for dumps and keeping restore rights on a separate account that is used only during recovery. Use SCRAM-SHA-256 as the authentication mechanism. Generate a long random password and avoid characters that require awkward escaping, or percent-encode them correctly in the URI.",
          "Build the connection string with authSource=admin, tls=true, and readPreference=secondary so dumps do not load the primary. Then test: a mongodump of a small database should succeed, and an insert with the same user should be refused. If the deployment uses IP access lists, as hosted services often do, add only the backup host's address."
        ],
        bullets: [
          "Separate backup and restore accounts.",
          "Use SCRAM-SHA-256 and TLS.",
          "Set authSource=admin explicitly.",
          "Restrict network access to the backup host."
        ]
      },
      {
        heading: "Common credential mistakes with MongoDB",
        body: [
          "A frequent error is using the application's own user for backups. It usually has write access, its password is spread across application configuration, and rotating it means redeploying the app. Another is pasting connection strings into chat, tickets or shell history, where they are copied in full, including the password. Treat any connection string as a secret.",
          "Some teams also grant the root role to a backup user to make an error go away. That gives full administrative control to a process that only needs read access. If a dump fails on permissions, look at the specific action reported and grant the narrowest role that covers it.",
          "Watch for connection strings embedded in other places as well, such as environment files on developer laptops, CI variables or old monitoring configuration. A search of repositories for mongodb:// or mongodb+srv:// is a simple way to find copies that should be removed or rotated."
        ],
        bullets: [
          "Never reuse the application's user for backups.",
          "Do not share full connection strings in chat or tickets.",
          "Avoid root for backup accounts.",
          "Clear shell history after testing with inline passwords."
        ]
      },
      {
        heading: "Handling credentials in Data Safeguard",
        body: [
          "Data Safeguard treats saved credentials as write-only, so a connection string cannot be read back from the app once stored. Changing it means entering a new value, which fits a rotation process where you create a new user, update the stored credential, confirm a successful job, and then drop the old user with db.dropUser. Role permissions decide which members can change connections, and the audit log records the update.",
          "Keep the separate restore account disabled or with its password stored only in a team vault until it is needed. Restore rights allow writing to every database, so that account should not sit ready in scripts or configuration files day to day.",
          "Review MongoDB users periodically with db.getUsers() in the admin database. Look for backup users that are no longer used, users with roles broader than their purpose, and accounts tied to people who have left. Removing them reduces the number of credentials that could be misused."
        ]
      }
    ],
    faqs: [
      { q: "Is x.509 authentication an option for backup users?", a: "Yes. MongoDB supports x.509 certificate authentication, which avoids passwords entirely. It requires managing certificates and their expiry, so weigh that work against the benefit for your environment." },
      { q: "Should the backup user be able to read the admin database?", a: "If you need to back up users and roles, it needs read access to the relevant system collections, which the backup role provides. Confirm the role covers what your restore plan expects." }
    ]
  },
  "monitoring-mongodb-backups": {
    sections: [
      {
        heading: "Worked example: a dump that fails when a secondary falls behind",
        body: [
          "A team's nightly dump starts failing with cursor timeouts on two nights a week. Looking at rs.status() and the replication lag on the secondary used for dumps, they see it falls more than an hour behind during a heavy nightly job, and long-running reads on that member slow further as replication catches up.",
          "They move the dump to a different time and point it at a secondary with more resources. They also add a check on replication lag before the dump starts, so that a lagging member is noticed rather than silently producing an older dump. The failure emails were the first signal; the replication metrics explained the cause."
        ],
        bullets: [
          "Check replication lag on the dump source.",
          "Correlate failures with other nightly jobs.",
          "Prefer secondaries with spare capacity for backups."
        ]
      },
      {
        heading: "Weekly MongoDB review checklist",
        body: [
          "Once a week, perhaps after the weekly digest arrives, review archive sizes and durations for each deployment. A smaller archive than usual may mean a collection was dropped or an --excludeCollection filter grew. A sharp increase may point to runaway logging into the database.",
          "On the cluster, check the oplog window with rs.printReplicationInfo(), disk usage on every member, and whether new databases or collections appeared that need backup coverage. Look at the audit log in Data Safeguard for unexpected changes to schedules or credentials.",
          "Keep the results of each review in a short shared note with the date, any issues found and who is following up. Over a few months the notes show whether problems are recurring, such as a collection that keeps growing faster than expected or a secondary that regularly lags during the same nightly job. Quiet weeks matter too, because that is when coverage gaps, such as a new database with no backup job, are most likely to go unnoticed."
        ],
        bullets: [
          "Archive size and duration trends.",
          "Oplog window at peak.",
          "Disk usage on all members.",
          "New databases needing coverage.",
          "Unexpected configuration changes."
        ]
      },
      {
        heading: "Interpreting common mongodump messages",
        body: [
          "Authentication failed usually means a rotated password or the wrong authSource. 'not primary and secondaryOk=false' indicates the read preference was not applied. 'oplog overflow' or a similar message about the oplog rolling over during the dump means the oplog window was too short for the dump duration, which is a sizing problem, not a transient error. Documenting these with their fixes saves time during the next incident.",
          "Add a short entry for each new message you meet, including the command you used to diagnose it, such as rs.status() for read preference problems or db.getUser() for authentication issues. Over time this list becomes a fast reference for whoever is on call.",
          "Pair the list with the weekly review: if the same error appears more than once in a month, treat it as a design problem to fix, not a transient issue to rerun."
        ]
      }
    ],
    faqs: [
      { q: "Should I alert on oplog window size?", a: "It is a useful signal. If the window shrinks below a comfortable margin over your dump duration and any delayed members, backups and recovery options are at risk. Many teams check it weekly and after big data loads." },
      { q: "Do scheduled reports replace looking at the cluster?", a: "No. Reports summarise backup job results, while cluster health such as lag and disk usage comes from MongoDB itself. Use both together." }
    ]
  },
  "github-backup-strategy": {
    sections: [
      {
        heading: "Worked example: an organization with 120 repositories",
        body: [
          "Picture a GitHub organization with about 120 repositories: a dozen active services, a monorepo that uses Git LFS for design assets, many archived experiments and a few public open-source projects. The team wants to recover any repository to the state of the previous day, including branches and tags, and to restore LFS files for the monorepo.",
          "A practical design is a nightly git clone --mirror for new repositories and git remote update --prune for existing mirrors, so every ref is captured. For the monorepo, git lfs fetch --all pulls every LFS object referenced across all refs, and not only the current branch. Each mirror is also packaged with git bundle create repo.bundle --all, producing a single file that is easy to store, checksum and move.",
          "Archived repositories change rarely, so they are captured weekly. Public forks of upstream projects might be skipped if the upstream holds the history, but that decision is written down rather than assumed."
        ],
        bullets: [
          "Use --mirror to capture all refs, including notes and tags.",
          "Fetch LFS objects with git lfs fetch --all.",
          "Bundle mirrors into single files for storage and verification.",
          "Run git fsck on mirrors to catch corruption."
        ]
      },
      {
        heading: "Repository metadata to plan for",
        body: [
          "Code is only part of what a team keeps in GitHub. Issues, pull request reviews, wiki pages, release assets, Actions workflows' secrets and variables, branch protection rules, webhooks and team permissions all live outside the git object store. Wikis are separate git repositories at the .wiki.git address and can be mirrored the same way. Release assets can be downloaded through the API. Settings such as branch protection are easiest to keep as code, for example with infrastructure-as-code tooling, so they can be reapplied.",
          "Secrets in GitHub Actions cannot be read back once saved, so a backup cannot recover them. Keep their source of truth in a secrets manager and record which repositories use which secrets. That way a restored repository can be reconnected without guessing."
        ],
        bullets: [
          "Mirror wiki repositories separately.",
          "Download release assets you depend on.",
          "Manage branch protection and settings as code.",
          "Keep Actions secrets in a separate secrets manager."
        ]
      },
      {
        heading: "Questions to ask your engineering leads",
        body: [
          "Which repositories would stop the business if they disappeared? Would you need issues and pull request discussions back, or just code? How quickly would you need to push a restored repository to a new organization or a different host? In Data Safeguard, GitHub is a listed source and the Repositories area holds the configuration, with schedules and retention set per project. Contact sales to confirm exactly which repository data a specific setup captures.",
          "It also helps to decide how quickly you could push restored code somewhere else. If GitHub itself were unavailable or the organization were locked, could the team push a bundle to another git host and keep shipping? A short written procedure for that scenario is worth having even if it is never used.",
          "Revisit the plan when repositories adopt LFS, when the organization adds new teams, or when important work moves into wikis or Discussions, since each of those changes what a complete backup needs to include."
        ]
      }
    ],
    faqs: [
      { q: "Is a git bundle better than a mirror directory?", a: "A bundle is a single file containing refs and objects, which is easy to checksum, encrypt and store. A mirror directory is easier to update incrementally. Many teams keep a mirror for updates and create bundles from it for storage." },
      { q: "Do I need to back up forks?", a: "Forks that contain your own unique branches should be backed up. Forks that only track an upstream project usually do not need separate copies, but confirm that no work lives only in the fork." }
    ]
  },
  "github-backup-scheduling-and-retention": {
    sections: [
      {
        heading: "Worked example: tiering repositories by activity",
        body: [
          "A team lists its repositories with their last push date and sorts them into three groups. Active service repositories, pushed to daily, are backed up nightly with the cron expression 0 1 * * *. Libraries and tooling repositories with occasional pushes are backed up weekly with 0 2 * * 0. Archived repositories, which GitHub marks read-only, are captured once after archiving and then monthly as a precaution.",
          "This keeps API usage and storage modest while giving active work the most frequent protection. Each group becomes its own project, so the schedule and retention follow the group. When a repository becomes active again, moving it to the nightly group is a quick change rather than a redesign."
        ],
        bullets: [
          "Sort repositories by last push date.",
          "Back up active repositories nightly or more often.",
          "Capture archived repositories rarely but not never."
        ]
      },
      {
        heading: "Retention checklist for repository backups",
        body: [
          "Git history makes it tempting to keep only the latest backup, but history can be rewritten. A force-push that rewrites main, a deleted branch, or a filter-repo run to remove a large file all change what the next backup sees. If you keep only one copy, the next run faithfully captures the damage.",
          "Keep several generations, with enough age to cover the time it takes someone to notice a missing branch. For many teams that is a few weeks of daily copies plus monthly copies for a year. Repositories where history was intentionally rewritten, such as to remove leaked secrets, need a decision about whether old backups containing that history should be pruned early.",
          "Remember that git objects are shared across generations, so storing each nightly copy as a full bundle uses more space than an incrementally updated mirror. Weigh that cost against the simplicity of independent files."
        ],
        bullets: [
          "Keep multiple generations as well as the latest.",
          "Cover the time to notice a deleted branch or force-push.",
          "Decide how to handle backups containing removed secrets.",
          "Include LFS storage in size estimates.",
          "Check totals against Plan & Usage."
        ]
      },
      {
        heading: "Avoiding schedule collisions",
        body: [
          "Large organizations can hit API rate limits if every repository is fetched at the same minute, and nightly CI jobs may compete for the same tokens. Spreading backups across a window, such as staggering groups by fifteen minutes, reduces bursts. Data Safeguard sets cron schedules per project, which makes staggering by project straightforward.",
          "Large monorepos deserve their own slot. A fresh mirror of a repository with years of history and many LFS objects can take much longer than a typical repository, and placing it at the end of a busy window risks overlap with the next morning's work.",
          "Record the expected duration of each group in the runbook. If a group starts taking much longer than usual, that is an early sign of repository growth, rate-limit pressure or network problems, and it is easier to investigate before failures begin."
        ]
      }
    ],
    faqs: [
      { q: "Should I back up on every push instead of on a schedule?", a: "Push-triggered backups give the freshest copies but add moving parts such as webhooks and queues. For most teams, a scheduled nightly backup plus protected branches on GitHub is a reasonable balance." },
      { q: "How large can LFS make my backups?", a: "LFS objects can be far larger than the git history itself, especially for media or binaries. Fetching all LFS objects across refs can multiply storage needs, so measure it per repository." }
    ]
  },
  "github-repository-restore-checklist": {
    sections: [
      {
        heading: "Worked example: recovering after a force-push to main",
        body: [
          "Someone force-pushes an old local branch to main, wiping two days of merged work. The team first protects the evidence: they ask everyone with an up-to-date local clone not to pull, since those clones may still contain the lost commits. They also check the GitHub audit log or the push event for the previous head of main.",
          "From last night's mirror, they find the commit that main pointed to with git rev-parse refs/heads/main. They push that commit to a new branch, recovery/main, and open a pull request comparing it with the current main. After review, they reset main to the recovered commit and push with --force-with-lease, then re-enable branch protection rules that would have blocked the force-push in the first place."
        ],
        bullets: [
          "Ask teammates to hold their local clones.",
          "Restore to a new branch before changing main.",
          "Use --force-with-lease, not --force.",
          "Turn on branch protection afterwards."
        ]
      },
      {
        heading: "Restoring a deleted repository into a new organization",
        body: [
          "If a whole repository is gone, create an empty repository at the target, without a README or license so it has no initial commit. From the backup, run git clone --mirror from the bundle or mirror directory, then git push --mirror to the new remote. For LFS, run git lfs push --all origin from the restored clone to upload the objects.",
          "Next, reapply settings: default branch, branch protection, team access, webhooks and Actions secrets from your secrets manager. Update any CI or deployment systems that reference the old URL. Finally, confirm the commit count and tags match the backup with git rev-list --count and git tag.",
          "Also check pull requests that were open against the old repository. Their branches can be pushed back from the mirror, but the pull requests themselves, with their reviews and comments, will need to be recreated or referenced from any exported metadata. Let the affected developers know which branches were restored so they can reopen their work."
        ],
        bullets: [
          "Create an empty target repository.",
          "Push with --mirror and upload LFS objects.",
          "Reapply settings, secrets and webhooks.",
          "Verify commits and tags."
        ]
      },
      {
        heading: "Coordinating the restore",
        body: [
          "Agree who leads, who communicates with developers, and who approves changes to main. In Data Safeguard, the Restore Guide, Backup History and Downloads help locate the right copy, role permissions control who can access it, and the audit log records activity for the post-incident review.",
          "Practise both restore types on a schedule: recovering a single branch into an existing repository, and rebuilding a deleted repository in a test organization. The second exercise usually reveals missing pieces such as webhooks, deploy keys or Actions secrets that nobody remembered.",
          "After each real or practice restore, record how long each step took and update the runbook. Note which settings had to be recreated by hand, and consider moving them into code so the next restore is faster."
        ]
      }
    ],
    faqs: [
      { q: "What if git fsck reports problems in the backup?", a: "Try an older backup generation, which is one reason to keep several. If only dangling objects are reported, they are usually harmless leftovers rather than corruption." },
      { q: "Do restored commits keep their original hashes?", a: "Yes. Pushing from a mirror or bundle preserves every commit hash, so links in issues and tickets that reference commit IDs still resolve once the repository is restored." }
    ]
  },
  "github-backup-credential-security": {
    sections: [
      {
        heading: "Step by step: a fine-grained token for backups",
        body: [
          "Create a fine-grained personal access token owned by a dedicated machine account or an account set aside for automation, not a person's daily account. Set the resource owner to your organization, and select either all repositories or a specific list. Under repository permissions, grant Contents read-only and Metadata read-only, which is what cloning needs. Add other read-only permissions, such as Issues, only if you intend to back up that data.",
          "Set an expiry date that matches your rotation policy and put a reminder in the team calendar ahead of it. If the organization requires approval for fine-grained tokens, an owner will need to approve the request. Test by cloning a private repository with the token and confirming that a push is refused."
        ],
        bullets: [
          "Use a machine account, not a personal account.",
          "Grant Contents and Metadata read-only.",
          "Set an expiry and a reminder.",
          "Confirm that pushes are refused."
        ]
      },
      {
        heading: "GitHub App versus token",
        body: [
          "A GitHub App is another common option. It is installed on the organization with selected permissions and uses short-lived installation tokens generated from a private key, so there is no long-lived token to leak. Its activity is clearly attributed to the app rather than to a person. The trade-off is more setup and the need to protect the private key.",
          "Whichever you choose, apply the same principles: read-only access, limited to the repositories that need backing up, owned by the organization rather than an individual who might leave, and reviewed regularly in the organization's settings.",
          "For GitHub Apps, protect the private key like any other secret: store it in a secrets manager, limit who can generate new keys in the app settings, and delete old keys after rotating. Review the app's installation to confirm it is still limited to the repositories that need backing up."
        ],
        bullets: [
          "Apps: short-lived tokens, more setup.",
          "Fine-grained tokens: simpler, need expiry management.",
          "Avoid classic tokens with broad repo scope when possible."
        ]
      },
      {
        heading: "Responding to a leaked token",
        body: [
          "If a backup token appears somewhere it should not, revoke it immediately in GitHub settings, then review the organization audit log for activity by that token. Create a replacement with the same narrow permissions. In Data Safeguard, credentials are write-only, so you update the stored value by entering the new token, and the change is recorded in the app's audit log. Confirm that the next scheduled backup succeeds.",
          "After rotation, check GitHub's organization settings for personal access tokens to confirm the old token no longer appears as active, and review the list for other tokens with access to the organization that nobody recognises.",
          "It also helps to keep a small register of every credential used by backups: type, owner account, scope, expiry date and where it is stored. When an alert reports an authentication failure, the register tells the on-call engineer exactly which credential to check."
        ]
      }
    ],
    faqs: [
      { q: "Can I use a deploy key for backups?", a: "Deploy keys are SSH keys tied to a single repository, so they work for one repository but become hard to manage across many. Tokens or GitHub Apps scale better for organization-wide backups." },
      { q: "What happens when a token expires?", a: "Clones and fetches start failing with authentication errors. Setting a reminder before expiry and watching for failure alerts keeps the gap short." }
    ]
  },
  "monitoring-github-backups": {
    sections: [
      {
        heading: "Worked example: a backup that stops capturing new repositories",
        body: [
          "A team's backups have reported success every night for months. During a quarterly review they compare the list of repositories in the organization with those present in the backup and find eleven missing, all created in the last two months. The token was scoped to a selected list of repositories at creation, so new repositories were never included.",
          "They switch the token to cover all repositories in the organization, or add a monthly coverage check to the runbook, and run a fresh backup. The lesson is that success alerts only describe the repositories a job knows about. A coverage comparison is the only way to catch what was never in scope.",
          "The same check applies to transferred repositories: moving a repository into or out of the organization changes which token can reach it."
        ],
        bullets: [
          "Compare organization repository lists with backup contents.",
          "Check token repository scope after creating repositories.",
          "Add a monthly coverage check to the runbook."
        ]
      },
      {
        heading: "Weekly GitHub backup review checklist",
        body: [
          "Use the weekly digest as a prompt. Look for failures and confirm they were resolved. Compare backup sizes: a repository that shrank sharply may have had history rewritten or LFS objects removed, which may be intended or may be a mistake worth checking.",
          "Check token expiry dates for the coming month, and review GitHub's organization audit log for changes to the backup account's access. In Data Safeguard, the audit log shows changes made in the app, such as schedule or credential updates.",
          "Track each repository's backup size in a simple table over time. Steady growth is normal; sudden changes deserve a short conversation with the repository owner to confirm whether a history rewrite or LFS cleanup was intentional. Watch organization-level changes too, such as new SAML enforcement or IP allow lists, which can block a backup token that previously worked."
        ],
        bullets: [
          "Failures resolved?",
          "Sudden size changes per repository.",
          "Tokens expiring soon.",
          "New repositories covered.",
          "Unexpected access or configuration changes."
        ]
      },
      {
        heading: "Reading common git and API errors",
        body: [
          "'Repository not found' with a valid URL often means the token lacks access to that repository rather than that it was deleted. HTTP 401 points to an expired or revoked token. HTTP 403 with a rate-limit message means requests were too bursty. 'error: RPC failed' or early EOF during a clone can indicate very large repositories or network problems. Documenting these in the runbook speeds up the next response.",
          "Large repositories deserve a specific note. Clones that time out may need more time, a shallow first fetch followed by a full fetch, or a better network path between the backup host and GitHub. Fixing these early prevents a repository from quietly falling out of the backup set.",
          "When a new error appears, add it to the list with the first diagnostic step, such as checking the token's repository access in organization settings. The list becomes a quick reference for whoever is on call."
        ]
      }
    ],
    faqs: [
      { q: "Should I alert when a repository has no new commits?", a: "Usually not, because many repositories are quiet. It is more useful to alert on failures and review coverage and size trends on a schedule." },
      { q: "Can reports help with audits of repository backups?", a: "Scheduled reports give a regular record of backup results that you can share with leads or reviewers. Pair them with your own coverage checks for a full picture." }
    ]
  },
  "digitalocean-backup-strategy": {
    sections: [
      {
        heading: "Worked example: a small SaaS on DigitalOcean",
        body: [
          "Picture a product running on three Droplets behind a load balancer, a DigitalOcean Managed PostgreSQL cluster, a Spaces bucket holding user uploads, and a Volume attached to one Droplet for a search index. Each of these needs a different protection approach, and treating them all the same is where gaps appear.",
          "The application Droplets are built from code and configuration, so the strategy is to make them reproducible: keep provisioning scripts or images in a repository, and enable weekly Droplet backups or take snapshots before risky changes for quick rollback. The managed database has its own daily backups provided by the service, but the team also takes independent logical dumps on a schedule so they hold a copy outside the managed service's retention window and outside the account.",
          "The Spaces bucket holds data users cannot recreate, so it gets an independent copy in another location. The Volume's search index can be rebuilt from the database, so a snapshot before upgrades is enough. Writing this map down is the core of the strategy."
        ],
        bullets: [
          "Droplets: reproducible builds plus snapshots before changes.",
          "Managed databases: provider backups plus independent dumps.",
          "Spaces: an independent copy of irreplaceable objects.",
          "Volumes: snapshot or rebuild, depending on the data."
        ]
      },
      {
        heading: "Account-level risk and why copies should leave it",
        body: [
          "Droplet backups, snapshots and managed database backups all live inside the same DigitalOcean account as the resources they protect. That is convenient for quick rollbacks, but it means a compromised account, a billing problem that suspends resources, or an accidental deletion of a project can affect both the resource and its backups at once.",
          "General practice is to keep at least one copy outside the account, ideally with separate credentials that the production team does not use day to day. The 3-2-1 rule expresses the same idea: several copies, more than one kind of storage, one offsite. For DigitalOcean users, offsite often means a different provider or at least a separate account with its own access controls.",
          "Also consider regions. Snapshots can be transferred to other regions, which helps with a regional outage, but they remain in the same account."
        ],
        bullets: [
          "Keep one copy outside the production account.",
          "Use separate credentials for the backup location.",
          "Consider region transfers for snapshots of critical Droplets."
        ]
      },
      {
        heading: "Fitting Data Safeguard into the map",
        body: [
          "Data Safeguard lists DigitalOcean as a source and shows DigitalOcean as a storage target in the app. Scheduled backups run with cron and retention per project, are encrypted at rest with AES-256-GCM, and failures trigger email alerts. Contact sales to confirm exactly which DigitalOcean resources a specific setup covers.",
          "A practical way to use it is to mark each item on your map with its protection method: provider feature, Data Safeguard project, or rebuild from code. Anything without a method is a gap to close.",
          "Review the map whenever the architecture changes, for example when a service moves to App Platform or a new managed database is added."
        ]
      }
    ],
    faqs: [
      { q: "What is the difference between Droplet backups and snapshots?", a: "Droplet backups are automatic, taken on a schedule set by the service and kept for a limited number of copies. Snapshots are taken on demand, kept until you delete them, and can be used to create new Droplets. Both are whole-disk images." },
      { q: "Do managed database backups cover accidental table drops?", a: "Managed database backups let you restore the cluster to a new cluster from a backup point within the service's retention window. Independent logical dumps add a copy you control, which is helpful for selective restores and longer retention." }
    ]
  },
  "digitalocean-backup-scheduling-and-retention": {
    sections: [
      {
        heading: "Worked example: combining provider and independent schedules",
        body: [
          "A team runs a Managed MySQL cluster and two application Droplets. Weekly Droplet backups are enabled for both Droplets, and the managed cluster keeps its daily provider backups. On top of that, they schedule an independent database dump every six hours with 0 */6 * * *, and a nightly copy of the Spaces uploads bucket at 0 3 * * *.",
          "They write down how each layer covers different failures. Provider Droplet backups give a quick whole-machine rollback but are taken only weekly, so they are not used for data. The managed cluster's backups cover cluster failure within its retention window. The six-hourly independent dumps set the real recovery point for the data and are kept for longer than the provider retention. The nightly bucket copy covers user uploads."
        ],
        bullets: [
          "List each layer with its frequency and retention.",
          "Know which layer actually sets your RPO.",
          "Avoid assuming provider defaults match your needs."
        ]
      },
      {
        heading: "Retention checklist for DigitalOcean resources",
        body: [
          "Snapshots are kept until deleted and are billed for the space they use, so they tend to accumulate. Set a naming convention that includes the resource and date, for example web-01-2026-11-28-pre-upgrade, and review the snapshot list monthly to remove ones no longer needed. Tags on resources can help group snapshots by service.",
          "For independent backups, choose retention from the time it might take to notice a problem and from any business requirements, then check that the total fits your storage. For Spaces, if the bucket has versioning or lifecycle rules, remember that those operate inside the bucket and do not replace a separate retained copy."
        ],
        bullets: [
          "Name snapshots with resource, date and reason.",
          "Review and prune snapshots monthly.",
          "Keep independent copies longer than provider retention when needed.",
          "Check total storage against Plan & Usage and quota warnings.",
          "Record retention choices per project."
        ]
      },
      {
        heading: "Schedules that respect maintenance windows",
        body: [
          "Managed database clusters have maintenance windows during which the provider may apply updates. Avoid scheduling heavy dumps in the same window, so a failover during maintenance does not interrupt a long dump. Similarly, avoid taking snapshots of busy Droplets during peak traffic, since disk activity can slow the machine.",
          "In Data Safeguard, cron schedules are set per project, so you can place each workload's schedule around its own window. Use UTC consistently and note the window times in the runbook.",
          "Also coordinate with your deployment schedule. A snapshot or dump taken just before planned releases gives a clean rollback point, so some teams add a pre-release job alongside their regular schedule rather than relying on whatever ran the night before.",
          "Write the expected duration of each job into the runbook. If a dump that usually takes twenty minutes starts taking an hour, investigate before it begins to overlap with the next run or with a maintenance window."
        ]
      }
    ],
    faqs: [
      { q: "Should I power off a Droplet before taking a snapshot?", a: "Taking a snapshot of a powered-off Droplet gives the most consistent disk image, especially for databases running on the Droplet. Live snapshots are possible but may capture files mid-write, so pair them with application-level dumps for databases." },
      { q: "How many snapshots should I keep?", a: "Keep the ones that give you meaningful rollback points, such as before upgrades, and remove the rest regularly. Long-term retention is better handled by independent backups with a defined policy." }
    ]
  },
  "digitalocean-restore-checklist": {
    sections: [
      {
        heading: "Worked example: rolling back a failed Droplet upgrade",
        body: [
          "A team upgrades the operating system on a web Droplet, and the application fails to start afterwards. Because they took a snapshot named web-02-pre-upgrade immediately before the upgrade, they create a new Droplet from that snapshot in the same region and VPC, rather than restoring over the broken one.",
          "They attach the new Droplet to the load balancer, confirm health checks pass, and only then remove the broken Droplet from rotation. If a Reserved IP is used, they reassign it to the new Droplet. The broken Droplet is kept powered off for a day for investigation before deletion. Data on the Droplet is not a concern because application data lives in the managed database."
        ],
        bullets: [
          "Snapshot before every risky change.",
          "Create a new Droplet from the snapshot rather than overwriting.",
          "Move Reserved IPs or load balancer membership after checks pass.",
          "Keep the broken machine briefly for investigation."
        ]
      },
      {
        heading: "Restoring a managed database and repointing applications",
        body: [
          "When a managed database needs restoring, the provider restores into a new cluster from a chosen backup. That means a new hostname and possibly new connection credentials. Before you start, list every place that holds the old connection string: application environment variables, App Platform settings, workers, cron jobs and reporting tools.",
          "After the new cluster is ready, add trusted sources so applications can connect, recreate any connection pools, and check users and databases. If you also hold an independent dump, compare record counts or recent records between the restored cluster and the dump to decide which is more current. Update connection strings in a planned order and watch error rates as each service switches.",
          "Keep the old cluster available, read-only if possible, until the new one has run cleanly for a while. It may hold records written after the backup, which you might still need to copy across."
        ],
        bullets: [
          "List all consumers of the connection string.",
          "Add trusted sources on the new cluster.",
          "Recreate connection pools.",
          "Switch services one by one and watch errors."
        ]
      },
      {
        heading: "Recording the recovery",
        body: [
          "Write down the resource restored, the backup or snapshot used, timestamps for each step and who approved the cutover. Compare the total time with your RTO. In Data Safeguard, the Restore Guide, Backup History and Downloads help find the right independent backup, role permissions decide who can access it, and the audit log keeps a record of activity during the incident.",
          "Practise this before you need it. A drill that restores a managed database backup to a new cluster, points a staging app at it and measures the time involved will reveal missing trusted sources, forgotten connection strings and slow steps.",
          "After each drill or real recovery, update the runbook with the exact order of steps and the people involved. Delete temporary resources such as test clusters and Droplets afterwards, so they do not keep running and adding cost."
        ]
      }
    ],
    faqs: [
      { q: "Can I restore a Spaces object that was deleted?", a: "Only if you have a copy, such as an earlier version where versioning is enabled or an independent backup. Without one, a deleted object cannot be recovered, which is why irreplaceable files need a separate copy." },
      { q: "Will a Droplet created from a snapshot keep the same IP?", a: "No, a new Droplet gets a new IP address. Using a Reserved IP lets you move a stable address to the new Droplet." }
    ]
  },
  "digitalocean-credential-security-for-backups": {
    sections: [
      {
        heading: "Step by step: scoping access for backup jobs",
        body: [
          "Start by listing what the backup job must reach: perhaps a managed database connection, a Spaces bucket and the API for snapshots. Each has its own credential type. For the database, create a dedicated database user with read-only privileges and add the backup host to the cluster's trusted sources. For Spaces, create an access key limited to the specific bucket and to read access where possible. For API operations, create a personal access token with only the scopes the job needs, using DigitalOcean's custom scopes rather than full read and write access.",
          "Give every credential a name that says what it is for and when it was created, such as backup-spaces-read-2026-11. Store the secret in one place, and record the name and owner in your runbook so anyone can find and rotate it later."
        ],
        bullets: [
          "Separate database, Spaces and API credentials.",
          "Use custom scopes for API tokens.",
          "Limit Spaces keys to specific buckets where possible.",
          "Name credentials by purpose and date."
        ]
      },
      {
        heading: "Team accounts and ownership",
        body: [
          "Credentials created under a person's account can disappear with them. Create backup credentials within the team account and assign ownership to a role rather than an individual. When someone leaves, review the tokens and keys they created and rotate any that a backup depends on.",
          "Enable two-factor authentication for all team members, since anyone with console access can create new tokens, delete snapshots or remove resources. Limit the number of people with owner rights, and review team membership periodically.",
          "Watch for credentials stored in places they should not be, such as Droplet user data scripts, environment files committed to repositories, or CI variables shared across many projects. Searching your repositories for strings that look like DigitalOcean tokens is a simple way to find copies to remove or rotate. Where tokens must live on a Droplet, restrict file permissions to the account that uses them."
        ],
        bullets: [
          "Create credentials in the team account.",
          "Require two-factor authentication.",
          "Limit owner rights.",
          "Review tokens when people leave."
        ]
      },
      {
        heading: "Storing DigitalOcean credentials in Data Safeguard",
        body: [
          "Credentials saved in Data Safeguard are write-only, so they are not displayed after saving. To rotate, generate a new token or key in DigitalOcean, enter it in Data Safeguard, confirm a scheduled or manual job succeeds, and then delete the old credential in DigitalOcean. Role permissions control which members can change these settings, and the audit log records the change, which helps when reviewing rotation history.",
          "Keep a short register of every credential a backup depends on: name, type, scope, owner, creation date and where it is stored. When a job fails with an authentication error, the register shows which credential to check first.",
          "Review the register each quarter against the tokens and keys listed in the DigitalOcean control panel. Anything that is unused or unrecognised should be removed, since forgotten credentials with broad scopes are a common way into an account."
        ]
      }
    ],
    faqs: [
      { q: "Do Spaces keys expire?", a: "Spaces access keys do not expire on their own, so set a rotation schedule yourself and track key age in your runbook." },
      { q: "What should I do if a DigitalOcean token is exposed?", a: "Delete it in the control panel immediately, review recent account activity, create a replacement with narrow scopes, and update any systems that used it, including stored backup credentials." }
    ]
  },
  "monitoring-digitalocean-backups": {
    sections: [
      {
        heading: "Worked example: a backup that fails after a trusted sources change",
        body: [
          "A team tightens security on a Managed PostgreSQL cluster by removing broad trusted sources and adding only their application Droplets. The next morning, a failure email reports that the scheduled database backup could not connect. The backup host was not on the new list.",
          "They add the backup host as a trusted source, rerun the job and confirm success. Then they add a step to their change checklist: any change to trusted sources, firewalls or VPC rules must include a check of backup connectivity. The alert caught the problem within one run, which kept the gap in protection small.",
          "The same pattern applies to cloud firewalls on Droplets and to VPC changes. Any rule that controls who can reach a database or bucket can also block the backup process, so the backup host belongs on every list of systems to test after a network change."
        ],
        bullets: [
          "Include backups in network change checklists.",
          "Rerun and confirm after fixing.",
          "Record the cause in the runbook."
        ]
      },
      {
        heading: "Weekly DigitalOcean review checklist",
        body: [
          "Use the weekly digest as a reminder to look across the account. Are provider backups still enabled on the Droplets that need them? Did someone create new Droplets, databases or Spaces buckets that have no backup plan? Are snapshots piling up without a review?",
          "Check independent backup results, sizes and durations for trends. Look at storage usage, both in DigitalOcean and in Data Safeguard's Plan & Usage, and act on any storage-quota warnings before they become failures. Review the audit log for unexpected changes to schedules or credentials.",
          "Record each review briefly: the date, what was checked, anything found and who is following up. A few months of notes shows whether the same problems keep returning, such as a Droplet whose disk regularly fills up, or a database whose dumps grow faster than planned. Use those notes in quarterly planning to decide whether schedules, retention or plan size need to change."
        ],
        bullets: [
          "Provider backups still enabled where expected.",
          "New resources without a backup plan.",
          "Snapshot list reviewed.",
          "Backup size and duration trends.",
          "Storage-quota warnings addressed."
        ]
      },
      {
        heading: "Pairing provider monitoring with backup alerts",
        body: [
          "DigitalOcean's own monitoring can alert on Droplet CPU, memory and disk usage, and managed databases report their own metrics. These signals help explain backup problems: a Droplet with a full disk cannot write local dumps, and a database under heavy load may make dumps slow. Configure resource alerts for the systems that run or are targeted by backups.",
          "Backup alerts and resource alerts answer different questions. Data Safeguard's failure emails and reports say whether backups succeeded; provider metrics say why a system may be struggling. Reviewing them together shortens investigations.",
          "Agree which alerts should wake someone up and which can wait for working hours. A single failed nightly backup on a staging project may wait; repeated failures on a production database project should not. Write this into the runbook so responses are consistent."
        ]
      }
    ],
    faqs: [
      { q: "How will I know if Droplet backups were turned off?", a: "The control panel shows backup status per Droplet. Add it to your weekly review, since provider backup settings are easy to change and do not always generate an alert." },
      { q: "Should alerts go to email or chat?", a: "Data Safeguard sends alerts by email. Many teams route those emails to a shared inbox or a rotation so that someone is always responsible for acting on them." }
    ]
  },
  "amazon-s3-backup-strategy": {
    sections: [
      {
        heading: "Worked example: protecting a customer uploads bucket",
        body: [
          "Consider a bucket named app-uploads-prod holding several million customer files, with new uploads every minute and occasional deletions when users remove content. The team wants to recover from three kinds of event: an application bug that overwrites files, a person or script deleting a prefix, and a compromised AWS account.",
          "For overwrites and accidental deletes, they enable S3 Versioning so earlier versions and delete markers are kept, plus a lifecycle rule that expires noncurrent versions after 30 days to control cost. For protection against deliberate deletion, they consider S3 Object Lock in governance or compliance mode on a separate backup bucket, which prevents objects from being deleted or overwritten for a retention period. For account compromise, they keep an independent copy outside the production account, using separate credentials.",
          "Each layer is recorded in a short table: event, layer that handles it, and how long the protection lasts. That table makes gaps obvious."
        ],
        bullets: [
          "Versioning for overwrites and deletes inside the bucket.",
          "Lifecycle rules to expire old versions and control cost.",
          "Object Lock for objects that must not be deleted.",
          "An independent copy outside the account."
        ]
      },
      {
        heading: "Replication versus backup",
        body: [
          "S3 Replication, same-region or cross-region, copies new objects to another bucket automatically. It is valuable for availability and for keeping data in a second region, but by default it does not replicate delete markers, and with delete marker replication enabled it mirrors deletes too. It also copies whatever the application writes, including corrupted or encrypted-by-ransomware objects.",
          "A backup is different because it keeps earlier states you can return to. Replication to a destination bucket with versioning and Object Lock gets closer to a backup, especially in a separate account. Many teams combine replication for fast failover with point-in-time copies retained under a defined policy."
        ],
        bullets: [
          "Replication improves availability, not history.",
          "Check delete marker replication settings.",
          "Use a separate account for the destination where possible."
        ]
      },
      {
        heading: "Questions to settle with your team",
        body: [
          "Which buckets hold data that cannot be recreated? How long might it take to notice that objects were changed or removed? Who can change bucket policies, versioning or lifecycle rules, and are those changes logged with CloudTrail? Amazon S3 is a listed source in Data Safeguard, with schedules and retention set per project and backups encrypted at rest with AES-256-GCM. Contact sales to confirm how a specific bucket setup is handled.",
          "It is also worth deciding which storage classes your backups will use and how quickly you would need to read them. Archive classes are inexpensive to store but take time to retrieve, which affects your RTO.",
          "Review the plan whenever a new bucket is created for important data, or when bucket settings such as versioning, encryption or replication are changed. Those changes alter which events are covered, and it is easy for a new bucket to start life without any protection at all."
        ]
      }
    ],
    faqs: [
      { q: "Does suspending versioning delete old versions?", a: "No. Suspending versioning stops creating new versions, but existing versions remain until deleted or expired by a lifecycle rule. Once enabled, versioning cannot be fully turned off, only suspended." },
      { q: "What is the difference between Object Lock governance and compliance mode?", a: "In governance mode, users with a specific permission can override the lock. In compliance mode, no one, including the root user, can delete the object version until the retention period ends. Compliance mode should be used carefully because it cannot be undone." }
    ]
  },
  "amazon-s3-backup-scheduling-and-retention": {
    sections: [
      {
        heading: "Worked example: a lifecycle policy for a backup bucket",
        body: [
          "A team stores nightly database dumps under the prefix db-dumps/ in a dedicated backup bucket with versioning enabled. They write a lifecycle configuration with three rules. Current objects transition to S3 Standard-Infrequent Access after 30 days and to a Glacier storage class after 90 days. Objects expire after 400 days. Noncurrent versions expire 7 days after becoming noncurrent, and incomplete multipart uploads are aborted after 3 days.",
          "This keeps recent dumps fast to retrieve, moves older ones to cheaper storage, and cleans up leftovers from failed uploads, which otherwise accumulate silently. They check minimum storage durations for each class before choosing transition days, because moving objects too early can cost more than leaving them in Standard."
        ],
        bullets: [
          "Transition by age to cheaper classes.",
          "Expire objects at the end of retention.",
          "Expire noncurrent versions.",
          "Abort incomplete multipart uploads."
        ]
      },
      {
        heading: "Retention checklist for S3 data and its backups",
        body: [
          "Separate two questions: how long the source bucket keeps old versions, and how long independent backups are kept. The source bucket's lifecycle rules protect against recent mistakes inside the bucket. Independent backups, kept under their own retention policy, protect against problems in the bucket or account. If both are set to 30 days, a problem found on day 35 is unrecoverable everywhere.",
          "Also consider retrieval times. Objects in archive storage classes need to be restored before they can be read, which can take hours. If a backup may be needed quickly, keep recent copies in a class that allows immediate access.",
          "Use lifecycle rule filters by prefix or tag to give different data different treatment within one bucket, rather than a single rule for everything."
        ],
        bullets: [
          "Set source version retention and backup retention independently.",
          "Cover the longest likely detection time.",
          "Check retrieval times for archive classes.",
          "Account for minimum storage durations.",
          "Review against Plan & Usage in Data Safeguard."
        ]
      },
      {
        heading: "Scheduling around bucket activity",
        body: [
          "Large buckets with heavy write activity are best copied when uploads are quieter, so the backup does not race with constant changes. Listing millions of objects also takes time, and S3 Inventory reports can provide a daily or weekly list of objects as an alternative to repeated listing.",
          "In Data Safeguard, cron schedules and retention are set per project, so buckets with different change rates and value can follow different schedules. Group them accordingly and note the reasoning in your runbook.",
          "For very large buckets, consider whether the whole bucket needs the same schedule. Prefixes holding user uploads may need daily copies, while prefixes holding generated thumbnails could be rebuilt and might be backed up less often or excluded. Writing those decisions down prevents someone from assuming everything is covered equally.",
          "Track how long each run takes as the bucket grows. When duration approaches the gap between runs, it is time to split the work by prefix or adjust the schedule."
        ]
      }
    ],
    faqs: [
      { q: "Do lifecycle rules apply to existing objects?", a: "Yes. Once a rule is added, S3 evaluates existing objects against it, usually within a day or two, so a new expiration rule can delete older objects soon after you add it. Review rules carefully before saving." },
      { q: "Can Object Lock and lifecycle expiration work together?", a: "Lifecycle rules cannot delete object versions that are still under an Object Lock retention period. Expiration takes effect only after the lock period ends." }
    ]
  },
  "amazon-s3-restore-checklist": {
    sections: [
      {
        heading: "Worked example: undoing a mass delete with versioning",
        body: [
          "A cleanup script runs with the wrong prefix and deletes about 40,000 objects under customers/ in a versioned bucket. Because versioning is enabled, the objects are not gone. Each delete created a delete marker that hides the previous version. The team first stops the script and revokes its credentials, then lists object versions with aws s3api list-object-versions --prefix customers/ to find the delete markers created in the incident window.",
          "Removing those delete markers makes the previous versions current again. For this many objects, they generate a list of keys and version IDs for the delete markers and remove them in batches, or use S3 Batch Operations with a manifest. Afterwards they compare object counts with the latest S3 Inventory report taken before the incident."
        ],
        bullets: [
          "Stop the cause and revoke its credentials.",
          "Find delete markers within the incident window.",
          "Remove delete markers to restore previous versions.",
          "Verify counts against an inventory taken before the incident."
        ]
      },
      {
        heading: "Restoring from archive storage classes",
        body: [
          "If the copy you need is in S3 Glacier Flexible Retrieval or Deep Archive, it must be restored before it can be read. You choose a retrieval tier, and the object becomes temporarily available for a number of days you specify. Plan for this delay in your RTO, and test it, because many teams only discover the retrieval time during an incident.",
          "For large restores, prepare the list of objects in advance, start retrievals in bulk, and track progress. Make sure the restore target bucket has the right permissions, encryption settings and capacity before data starts arriving.",
          "Keep the incident window narrow when choosing what to undo in a versioned bucket. Removing every delete marker in a prefix may also undo deletions that were intended."
        ],
        bullets: [
          "Know which storage class each backup tier uses.",
          "Include retrieval time in your RTO.",
          "Prepare object lists for bulk restores.",
          "Prepare the target bucket in advance."
        ]
      },
      {
        heading: "Verification and communication",
        body: [
          "After restoring, compare object counts and total size by prefix, and spot-check checksums or ETags for a sample of files. Ask the application owner to confirm the data works, and not only that it exists. In Data Safeguard, the Restore Guide, Backup History and Downloads help locate the right independent copy, role permissions decide who can reach it, and the audit log records activity for the review afterwards.",
          "Practise a restore drill at least once a year for each important bucket: delete a test prefix in a staging copy, recover it from versions, and recover it again from an independent backup. Time both paths, because the difference often surprises teams.",
          "Afterwards, update the runbook with the exact CLI commands used, the IAM permissions that were needed, and any steps that had to be improvised. That record turns the next incident into a familiar procedure."
        ]
      }
    ],
    faqs: [
      { q: "Are ETags reliable checksums?", a: "For objects uploaded in a single part without certain encryption types, the ETag is usually the MD5 of the content. Multipart uploads produce a different format, so use S3's additional checksum features or your own checksums for reliable comparisons." },
      { q: "Can I restore a whole bucket to a specific time?", a: "S3 does not have a single built-in button for this. With versioning, you can reconstruct a past state by selecting the version of each object current at that time, which is usually done with scripts or tools." }
    ]
  },
  "amazon-s3-credential-security-for-backups": {
    sections: [
      {
        heading: "Step by step: an IAM policy for reading one bucket",
        body: [
          "Create a dedicated IAM user or, better, a role that the backup process can assume. Attach a policy that allows s3:ListBucket on the bucket ARN and s3:GetObject on the bucket's objects, written as arn:aws:s3:::app-uploads-prod and arn:aws:s3:::app-uploads-prod/*. If you need old versions, add s3:ListBucketVersions and s3:GetObjectVersion. If the bucket uses SSE-KMS encryption, also allow kms:Decrypt on the specific key.",
          "Leave out s3:PutObject, s3:DeleteObject and any bucket configuration actions. Test with the AWS CLI using the new credentials: listing and downloading should work, while uploading or deleting should return access denied. Use IAM Access Analyzer or the policy simulator to confirm nothing broader is allowed."
        ],
        bullets: [
          "Allow ListBucket on the bucket ARN, GetObject on object ARNs.",
          "Add version permissions only if needed.",
          "Include kms:Decrypt for SSE-KMS buckets.",
          "Test that writes and deletes are denied."
        ]
      },
      {
        heading: "Bucket policies, conditions and access keys",
        body: [
          "Bucket policies can add another layer, such as requiring TLS with the aws:SecureTransport condition or limiting access to requests from a specific VPC endpoint or IP range. Combine identity policies with bucket policies thoughtfully so you do not lock out legitimate access.",
          "Long-lived access keys are a common risk. If a backup tool needs static keys, rotate them on a schedule, use IAM's last-used information to spot stale keys, and never put them in source code. Where possible, prefer roles with temporary credentials. Enable CloudTrail so you can see which identity performed each action on the bucket.",
          "For cross-account setups, the role in the source account should trust only the specific backup principal, and an external ID condition can add protection against confused-deputy problems when a third party assumes the role."
        ],
        bullets: [
          "Require TLS with aws:SecureTransport.",
          "Rotate static keys and watch their last-used dates.",
          "Prefer roles and temporary credentials.",
          "Turn on CloudTrail for audit."
        ]
      },
      {
        heading: "Rotating keys stored in Data Safeguard",
        body: [
          "IAM allows two access keys per user, which makes rotation smooth. Create a second key, enter it in Data Safeguard where credentials are write-only and not shown after saving, confirm a job succeeds, then deactivate the old key and delete it after a short waiting period. Role permissions in Data Safeguard limit who can change credentials, and the audit log records the change.",
          "Review IAM credential reports regularly to find access keys that are old or have not been used recently. A backup key that has not been used for weeks may indicate a broken job; one that is years old is overdue for rotation.",
          "Keep a short register of each backup identity: the AWS account, the IAM user or role, attached policies, key age and where the secret is stored. The register makes audits and incident response faster, because nobody has to search across accounts to find which credential a job depends on."
        ]
      }
    ],
    faqs: [
      { q: "Should the backup identity be in the same AWS account as the bucket?", a: "It can be, but cross-account access through a role adds separation. The destination for backups should ideally be in a different account, so that compromise of the production account does not reach backups." },
      { q: "What is S3 Block Public Access and does it affect backups?", a: "It is a set of settings that prevents public access to buckets and objects. Keeping it on for backup and source buckets is general good practice and does not affect access granted to specific IAM identities." }
    ]
  },
  "monitoring-amazon-s3-backups": {
    sections: [
      {
        heading: "Worked example: a backup failing after a KMS key change",
        body: [
          "A security team rotates the bucket's default encryption to a new customer-managed KMS key. New uploads are encrypted with the new key, but the backup identity's policy only allows kms:Decrypt on the old key. The next scheduled backup fails with access denied on some objects, and a failure email arrives.",
          "The engineer reads the error, checks the object's encryption details with aws s3api head-object, and sees the new key ID. They add the new key to the backup policy, or grant access in the key policy, rerun the job and confirm success. The runbook gains a note: changes to bucket encryption must include a check of backup access.",
          "Similar failures follow changes to bucket policies, S3 Block Public Access exceptions, VPC endpoint policies and Service Control Policies in AWS Organizations, so each belongs on the same checklist."
        ],
        bullets: [
          "Check object encryption when access denied appears.",
          "Update both IAM and key policies as needed.",
          "Add encryption changes to the change checklist."
        ]
      },
      {
        heading: "Weekly S3 backup review checklist",
        body: [
          "Once a week, perhaps prompted by the weekly digest, review backup results and trends. A sharp drop in backup size can mean objects were deleted at the source or a prefix filter changed. A sharp rise may reflect a new feature writing large files. Compare with S3 Storage Lens or CloudWatch bucket metrics such as BucketSizeBytes and NumberOfObjects.",
          "Check that versioning, lifecycle rules and Object Lock settings on important buckets are as expected, since a quiet configuration change can remove protection. Review CloudTrail for changes to bucket policies, and Data Safeguard's audit log for changes to schedules or credentials.",
          "Keep a short note of each weekly review: the date, buckets checked, anything unusual and who is following up. Over time those notes reveal patterns, such as a bucket whose size grows unexpectedly each month or a team that changes lifecycle rules without telling anyone. Bring the notes to quarterly planning so storage, schedules and retention can be adjusted before they cause failures."
        ],
        bullets: [
          "Backup size versus bucket metrics.",
          "Versioning and lifecycle settings unchanged.",
          "Bucket policy changes in CloudTrail.",
          "Storage-quota warnings and Plan & Usage.",
          "New buckets without backup coverage."
        ]
      },
      {
        heading: "Using AWS-side signals alongside backup alerts",
        body: [
          "AWS can notify you about events inside the bucket, such as object deletions through S3 Event Notifications or configuration changes through EventBridge rules on CloudTrail events. Alerts on unexpected PutBucketVersioning or PutBucketLifecycleConfiguration calls are especially useful, because those changes affect how much history the bucket keeps.",
          "Data Safeguard's failure emails, storage-quota warnings and scheduled reports describe backup outcomes. Combine them with these AWS signals so you know both whether backups ran and whether the source bucket's own protections are intact.",
          "Decide in advance who receives each type of signal. Backup failure emails might go to the platform team, while alerts about bucket policy changes go to security. Writing down the owner of each alert type prevents duplicate work and missed responses."
        ]
      }
    ],
    faqs: [
      { q: "Should I alert on every object deletion?", a: "For most buckets that would be too noisy. Alerting on unusual volumes of deletions, or on deletions in buckets that should rarely change, is more practical." },
      { q: "How do I know a new bucket needs a backup?", a: "Compare the list of buckets in your accounts with your backup configuration on a schedule. Tagging buckets with a data classification makes the comparison easier." }
    ]
  },
  "google-drive-backup-strategy-using-drive-as-a-storage-target": {
    sections: [
      {
        heading: "Worked example: Drive as the offsite copy for a small team",
        body: [
          "A five-person company runs a MySQL database and a GitHub organization. Their backups are kept in one primary location, and they want a second copy somewhere independent of their hosting provider. They already use Google Workspace, so a shared drive is a natural offsite target.",
          "They create a shared drive named Backups Production, owned by the organization rather than by any one person. Inside it they create folders by source and environment, such as mysql/prod and github/org. Only two people are managers of the shared drive; everyone else has no access by default. Backup files arrive in those folders on a schedule, and the team checks the folder size each month against the Workspace storage pool.",
          "In this design, Drive is the storage target, not something being backed up. The sources remain MySQL and GitHub; Drive simply holds encrypted copies in a place that is separate from the hosting account."
        ],
        bullets: [
          "Use a shared drive owned by the organization.",
          "Organize folders by source and environment.",
          "Grant manager access to as few people as possible.",
          "Track storage against the Workspace pool."
        ]
      },
      {
        heading: "Limits and behaviours to plan around",
        body: [
          "Google Drive has practical limits that affect backup design. Individual users can upload a limited amount per day, and very large files have maximum sizes, so a single huge archive may need splitting. Shared drives also have a cap on the number of items they can hold, which matters if a backup process writes many small files rather than a few archives.",
          "Drive keeps revisions of files for a period and moves deleted files to trash, where they still count against storage until emptied or automatically removed. Account storage is pooled across a Workspace organization or tied to an individual's quota for personal accounts, so a growing backup folder can affect email and documents too. Check current limits in Google's documentation, since they change over time."
        ],
        bullets: [
          "Prefer fewer, larger archives over many small files.",
          "Know the daily upload and file size limits.",
          "Remember that trash counts toward storage.",
          "Watch the shared storage pool."
        ]
      },
      {
        heading: "How Drive fits with Data Safeguard",
        body: [
          "In Data Safeguard, Google Drive appears as a storage target in the app, not as a source. Backups of your listed sources, such as MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, are scheduled with cron and retention per project and encrypted at rest with AES-256-GCM. Storage-quota warnings and failure emails help you notice when a target is filling up or a job did not complete. Contact sales to confirm how a specific Drive setup is configured.",
          "Also decide who in the organization owns the backup shared drive, and write it into the runbook along with the second manager. Ownership questions tend to come up only during an incident, which is the worst time to answer them."
        ]
      }
    ],
    faqs: [
      { q: "Can I back up the contents of Google Drive itself with Data Safeguard?", a: "Google Drive is verified as a storage target in the app, not as a source. If you need to protect Drive files themselves, that requires a separate approach. Contact sales to confirm current capabilities." },
      { q: "Is a personal Gmail account suitable for business backups?", a: "As general practice, no. Files in a personal account belong to that person, and access is lost if they leave or the account is suspended. An organization-owned shared drive is a more durable choice." }
    ]
  },
  "scheduling-and-retention-for-backups-stored-in-google-drive": {
    sections: [
      {
        heading: "Worked example: fitting retention into a 2 TB storage pool",
        body: [
          "A team's Google Workspace pool has 2 TB, of which about 1.2 TB is used by email and documents. They want to send nightly PostgreSQL backups of about 8 GB each and weekly GitHub bundles of about 20 GB to a shared drive. That leaves around 800 GB, and they want to keep a margin of at least 200 GB for normal growth.",
          "With 600 GB to spend, they calculate: 30 nightly database backups use roughly 240 GB, and 12 weekly GitHub bundles use roughly 240 GB, a total of about 480 GB. That leaves room for growth over the next year. They set retention accordingly, schedule the database job at 0 2 * * * and the repository job at 0 3 * * 0, and plan to recalculate every quarter as sizes change."
        ],
        bullets: [
          "Start from the free space in the pool, not the total.",
          "Multiply average backup size by retained copies.",
          "Keep a margin for growth and other users.",
          "Recalculate quarterly."
        ]
      },
      {
        heading: "Retention checklist for Drive targets",
        body: [
          "When old backups are removed from Drive, they move to trash. In shared drives, items in trash are removed automatically after a period, and managers can empty it sooner. Until then, they still use storage. Factor that delay into your calculations, or the pool may stay fuller than expected right after a retention cleanup.",
          "Also consider file revisions. If a process overwrites a file with the same name instead of creating a new one, Drive may keep earlier revisions, which use storage in ways that are easy to miss. Using unique file names with dates avoids this and makes history easier to read."
        ],
        bullets: [
          "Account for files sitting in trash.",
          "Use unique, dated file names.",
          "Avoid overwriting files in place.",
          "Monitor storage-quota warnings.",
          "Review retention after big size changes."
        ]
      },
      {
        heading: "Scheduling uploads around Drive limits",
        body: [
          "Because Drive limits how much a single account can upload per day, several large backups scheduled at the same time can run into that ceiling. Spread large jobs across the night or across days of the week, and keep the total daily volume comfortably below the limit.",
          "Data Safeguard sets cron schedules and retention per project, so different sources sending to the same Drive target can be staggered by project. Note the schedule of each project that writes to the target in one place, so the combined daily volume is visible.",
          "If several projects write to the same shared drive, consider giving each its own folder so that file counts and sizes can be reviewed separately. That makes it easier to see which project's retention is driving growth when the storage pool starts filling up.",
          "Revisit the schedule whenever a source grows significantly. A database that doubles in size doubles the daily upload volume too, which can push a previously comfortable schedule against Drive's limits."
        ]
      }
    ],
    faqs: [
      { q: "Do Drive revisions count as backups?", a: "Revisions are useful for undoing edits to documents, but they are kept for limited periods and live with the file. They are not a replacement for retaining distinct backup copies under a defined policy." },
      { q: "What happens if the storage pool fills up?", a: "Uploads fail once storage is full, and other services that share the pool may be affected. Data Safeguard sends storage-quota warnings to help you act before that point." }
    ]
  },
  "restore-checklist-for-backups-stored-in-google-drive": {
    sections: [
      {
        heading: "Worked example: restoring a database from a Drive-held copy",
        body: [
          "The primary backup location for a team's PostgreSQL database is unavailable during an outage, and they need last night's backup. Their second copy is in a shared drive. The person leading the restore is a member of the shared drive and confirms the expected file is in the postgresql/prod folder with yesterday's date.",
          "They download it to a restore host with enough disk for both the file and the restored database, verify the checksum recorded at backup time, and follow the database's own restore steps into a staging server. After checks pass, they plan the cutover. The incident note records that the Drive copy was used and how long the download took, which helps them decide whether that time fits the RTO."
        ],
        bullets: [
          "Confirm the restorer has access to the shared drive in advance.",
          "Check the file date and checksum.",
          "Restore to staging first.",
          "Record download time against the RTO."
        ]
      },
      {
        heading: "Access problems that block restores",
        body: [
          "Many Drive-related restore delays have nothing to do with the data. The person on call may not be a member of the shared drive. The only manager may be on leave. A Workspace admin may have changed sharing settings, or the account used for the backup target may have been suspended during an offboarding process.",
          "Avoid these by keeping at least two managers on the backup shared drive, documenting the drive name and folder structure in the runbook, and including the backup target in offboarding checklists. Test downloads from the target as part of regular restore drills, using the same people who would do it during an incident.",
          "Also confirm that the restorer's own account has the storage and permissions needed to download, and that any download restrictions set by Workspace admins for the shared drive do not block them."
        ],
        bullets: [
          "At least two managers on the shared drive.",
          "Document drive name and folder layout.",
          "Include the target in offboarding checklists.",
          "Test downloads during drills."
        ]
      },
      {
        heading: "Downloading large backups efficiently",
        body: [
          "Large backup files can take a long time to download through a browser, and interruptions mean starting again. Tools that use the Drive API support resumable downloads and are often more reliable for multi-gigabyte files. Download to a host in the same network as the restore target when possible, to avoid moving data twice.",
          "Inside Data Safeguard, the Restore Guide, Backup History and Downloads help the team find the right backup, role permissions decide who can access it, and the audit log records activity during the restore.",
          "During drills, time the download separately from the restore itself. If retrieving a file from Drive takes a large share of the RTO, it may be worth keeping a more recent copy in a location closer to the restore environment, with Drive serving as the independent offsite copy rather than the first one you reach for."
        ]
      }
    ],
    faqs: [
      { q: "Can I restore directly from Drive into a database?", a: "Usually you download the backup file first and then use the database's own restore tools. Streaming directly is possible with some tools, but a local copy is easier to verify." },
      { q: "What if a backup file in Drive was deleted?", a: "Check the shared drive's trash, where deleted files remain for a period before permanent removal. A Workspace admin may be able to recover recently removed items for a limited time." }
    ]
  },
  "securing-google-drive-credentials-for-backup-storage": {
    sections: [
      {
        heading: "Step by step: a service account for a backup shared drive",
        body: [
          "One common pattern is to create a dedicated Google Cloud project for backup access and a service account inside it, such as backup-writer. Enable the Drive API in that project. Then add the service account's email address as a member of the backup shared drive, with the Content manager role if it needs to add and remove files, or Contributor if it should only add files.",
          "Grant the service account no other Drive access, and avoid domain-wide delegation unless there is a clear need, because delegation lets it act as users across the domain. If a key file is used, store it securely, restrict who can create new keys in the project, and record the key ID and creation date."
        ],
        bullets: [
          "Use a dedicated Cloud project and service account.",
          "Add it only to the backup shared drive.",
          "Choose the narrowest shared drive role.",
          "Avoid domain-wide delegation unless required."
        ]
      },
      {
        heading: "OAuth scopes and admin controls",
        body: [
          "When an app connects to Drive with OAuth, it requests scopes. The drive.file scope limits access to files the app created or was given, while the full drive scope covers every file the user can reach. Narrower scopes reduce the impact if the connection is misused.",
          "Workspace administrators can review which third-party apps have access in the admin console, restrict which apps users can authorize, and revoke tokens. Include the backup connection in that review, and make sure it is connected through an account that the organization controls, not a personal account that might leave.",
          "Avoid giving the backup identity access to anything beyond the backup shared drive, such as personal folders or other team drives. If it is ever misused, the damage stays inside one location."
        ],
        bullets: [
          "Prefer narrow scopes such as drive.file where possible.",
          "Review app access in the Workspace admin console.",
          "Connect through organization-controlled accounts."
        ]
      },
      {
        heading: "Keeping the target connection healthy",
        body: [
          "OAuth tokens can be revoked by password changes, admin actions or policy changes, and service account keys can be disabled by organization policies. Each of these stops uploads. Data Safeguard sends failure emails when jobs fail, and saved credentials are write-only, so reconnecting means entering new credentials rather than viewing old ones. The audit log records the change, and role permissions limit which members can modify the target. Contact sales to confirm the exact connection method used for Drive in your setup.",
          "Review the connection whenever Workspace policies change. Admins sometimes tighten third-party app access or service account key creation for good reasons, and a backup connection can be affected without anyone on the backup team being told.",
          "Keep a short note in the runbook of which account or service account the Drive target uses, which shared drive it writes to, and its role there. That note turns a confusing authentication failure into a quick check."
        ]
      }
    ],
    faqs: [
      { q: "Should backups land in a person's My Drive?", a: "It is better not to. Files in My Drive belong to that user, and access can be lost when the account is suspended or deleted. A shared drive owned by the organization avoids that dependency." },
      { q: "How often should service account keys be rotated?", a: "Set a schedule that fits your security policy, and rotate immediately if a key may have been exposed. Organization policies can also restrict or disable key creation in favour of other methods." }
    ]
  },
  "monitoring-and-alerts-for-backups-stored-in-google-drive": {
    sections: [
      {
        heading: "Worked example: uploads fail after an offboarding",
        body: [
          "A team's backups to Drive have run smoothly for a year. After an engineer leaves, the next night's jobs fail and a failure email arrives. The investigation shows the Drive connection was authorized through that engineer's account, which was suspended during offboarding, so the token stopped working.",
          "They reconnect the target using an organization-controlled account, confirm uploads work and that the files appear in the shared drive, and add a line to the offboarding checklist: check whether the person authorized any backup connections. The alert limited the gap to one night.",
          "A related case is a shared drive member removed during a cleanup of drive permissions. If the backup identity loses its role on the shared drive, uploads fail in the same way, so membership changes on the backup drive deserve the same care as account changes."
        ],
        bullets: [
          "Check who authorized each target connection.",
          "Reconnect through an organization-controlled account.",
          "Update offboarding checklists."
        ]
      },
      {
        heading: "Weekly Drive target review checklist",
        body: [
          "Once a week, perhaps when the weekly digest arrives, check that files are arriving in each expected folder with today's or yesterday's date. A folder with no new files is a sign of a problem even if no failure email was noticed. Compare file sizes with previous weeks.",
          "Look at the Workspace storage pool and the shared drive's size, along with Data Safeguard's storage-quota warnings and Plan & Usage. Check the shared drive's membership for unexpected additions, and look at the Workspace audit logs for sharing changes to the backup folders.",
          "Keep a brief record of each weekly review, with the date, folders checked and any follow-ups. The record shows trends over time, such as a folder that grows faster than expected or a storage pool that is slowly filling with other data. Use it to decide when to adjust retention, move to a larger storage plan, or add another storage target."
        ],
        bullets: [
          "New files in each expected folder.",
          "File sizes consistent with past weeks.",
          "Storage pool and quota warnings.",
          "Shared drive membership unchanged.",
          "No unexpected sharing changes."
        ]
      },
      {
        heading: "Signals from Google Workspace",
        body: [
          "Workspace administrators have access to Drive audit logs, which record events such as file creation, deletion, and sharing changes. Alert rules in the admin console can notify admins about certain activity. For a backup shared drive, events worth watching include external sharing, membership changes and bulk deletions.",
          "These signals complement Data Safeguard's failure emails, storage-quota warnings and scheduled reports. Backup alerts tell you whether jobs succeeded; Workspace logs tell you what happened to the files after they arrived.",
          "Agree who reviews Workspace alerts for the backup drive, since they are often seen first by IT administrators rather than by the team that runs backups. A short handoff, such as forwarding relevant alerts to the backup owner, keeps both sides informed.",
          "Revisit the checklist when new sources start writing to Drive or when Workspace storage plans change. Each change can shift what a healthy week looks like."
        ]
      }
    ],
    faqs: [
      { q: "What does a daily upload limit error look like?", a: "Uploads begin failing with errors that mention a quota or rate limit after a large volume has been sent that day. Spreading large jobs across days or hours usually resolves it." },
      { q: "Can I get alerts when someone shares a backup file?", a: "Workspace administrators can set up alerts and review audit logs for sharing changes. That is configured in Google Workspace, alongside your backup alerts." }
    ]
  },
};
