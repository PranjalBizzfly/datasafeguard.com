import type { Extra, Section, FAQ } from "../types";
const base: Record<string, Extra> = {
  "consistent-backup": {
    sections: [
      {
        heading: "A worked example: orders and line items",
        body: [
          "Picture a shop database with an orders table and an order_items table. A customer checks out, and the application writes one order row and three item rows inside a single transaction. If a backup copies the orders table at 02:00:00 and the order_items table at 02:00:05, the copy may hold the order without its items, or the items without their order. Restored, the shop shows an empty order or orphaned rows that break reports.",
          "A consistent backup avoids that by capturing every table as of one moment. Logical dump tools usually do this by opening a single transaction with a snapshot view, so every table is read as it stood when the dump began. Writes that happen during the dump still succeed in production; they simply are not part of this copy and will be picked up by the next run.",
        ],
        bullets: [
          "Related rows across tables either all appear or all are absent.",
          "Foreign keys and totals line up after a restore.",
          "Changes made during the backup are left for the next run, not half-captured.",
        ],
      },
      {
        heading: "Common misconceptions about consistency",
        body: [
          "A frequent assumption is that a backup that finished without errors must be consistent. Completion only means the tool read what it was asked to read. A file-level copy of a live database's data directory can finish cleanly and still be unusable, because the files were changing underneath the copy. Another misconception is that consistency guarantees correctness. A consistent backup faithfully captures whatever the database held, including bad data written by a bug an hour earlier.",
          "For a backup policy, the practical step is to write down how each source achieves consistency: a transactional dump, a storage snapshot taken with the database's cooperation, or a brief pause in writes. Data Safeguard runs scheduled jobs that verify automatically, which tells you a job succeeded. A periodic restore test is still the best way to confirm the restored data makes sense to the application.",
        ],
        bullets: [
          "Clean completion is not proof of consistency.",
          "Consistent does not mean free of bad data.",
          "Document the consistency method for each source.",
        ],
      },
    ],
    faqs: [
      { q: "Is a crash-consistent backup good enough for a database?", a: "Often it can be restored, because databases are designed to recover from a sudden power loss by replaying their logs. However, recovery depends on every file being captured at the same instant, and any in-flight transactions are rolled back. Application-consistent or transactional backups are the safer default for databases you care about." },
      { q: "Does a consistent backup slow the production database?", a: "Reading every table adds load, and a long-running snapshot transaction can hold old row versions for its duration. Most teams schedule backups in quieter hours and keep an eye on run time. The cost is usually modest compared with the risk of restoring an inconsistent copy." },
    ],
  },
  "point-in-time-recovery-pitr": {
    sections: [
      {
        heading: "How a PITR restore plays out",
        body: [
          "Suppose a developer runs a DELETE without a WHERE clause at 14:32 on a Tuesday. The last full backup was taken at 02:00. With point-in-time recovery, an operator restores the 02:00 base backup to a separate server, then replays the database's change log forward and tells it to stop at 14:31:59. The result is a copy of the database as it stood one second before the mistake, which can be compared with production and used to recover the lost rows.",
          "Without PITR, the same team can only return to 02:00 and must reconstruct twelve and a half hours of changes from other sources, or accept the loss. That gap is exactly the recovery point objective of a nightly schedule, and it is why PITR is discussed whenever RPO targets get tight.",
        ],
        bullets: [
          "Restore a base backup taken before the incident.",
          "Replay logged changes up to a chosen timestamp or transaction.",
          "Restore to a separate server first, then decide how to repair production.",
        ],
      },
      {
        heading: "PITR compared with frequent snapshots",
        body: [
          "PITR and frequent scheduled backups both shrink data loss, but they work differently. PITR depends on a continuous log, such as the PostgreSQL write-ahead log or the MySQL binary log, being archived without gaps. Frequent backups simply take more complete copies, for example every hour, and accept that anything since the last copy is at risk. PITR offers finer precision; frequent backups are simpler to reason about and to restore.",
          "Data Safeguard does not list point-in-time recovery among its features. It provides scheduled backups using cron expressions with retention set per project, so a team can choose a tighter schedule where RPO matters. If a database needs second-level recovery, many teams rely on the PITR feature of their managed database provider alongside independent scheduled copies. Contact sales to confirm anything beyond the listed features.",
        ],
        bullets: [
          "PITR: precise, but needs an unbroken log archive.",
          "Frequent backups: coarser, but each copy stands alone.",
          "Many teams combine provider PITR with independent scheduled backups.",
        ],
      },
    ],
    faqs: [
      { q: "What breaks point-in-time recovery?", a: "A missing log segment. If even one piece of the change log between the base backup and the target time is lost or corrupted, replay stops there and later points become unreachable. Monitoring log archiving is as important as monitoring the base backups." },
      { q: "How far back can PITR reach?", a: "Only as far as the oldest base backup that still has a complete log chain after it. Retention for base backups and for archived logs must be planned together, or the window will be shorter than expected." },
    ],
  },
  "write-ahead-log-wal": {
    sections: [
      {
        heading: "Following one write through the log",
        body: [
          "When an application updates a row in PostgreSQL, the database first appends a record describing the change to the write-ahead log and makes sure that record reaches durable storage. Only then does it report the commit as successful. The actual data pages may be updated in memory and written to disk later, during a checkpoint. If the server crashes before that, the database replays the log on startup and the committed change is restored.",
          "This ordering is what makes the log useful beyond crash recovery. Because every committed change is recorded in sequence, the log can be shipped to a replica to keep it in sync, or archived so that changes can be replayed onto an older base backup. The same principle appears in other systems under different names.",
        ],
        bullets: [
          "Log record is written and flushed before the commit returns.",
          "Data pages are written later, at checkpoints.",
          "Replaying the log rebuilds committed changes after a crash.",
        ],
      },
      {
        heading: "WAL, binary log and oplog side by side",
        body: [
          "The PostgreSQL WAL, the MySQL binary log and the MongoDB oplog all record changes in order, but they sit at different layers. The WAL is physical and low-level, describing changes to data pages. The MySQL binary log records changes at the statement or row level and exists mainly for replication and recovery, while InnoDB keeps its own separate redo log for crash safety. The MongoDB oplog is a capped collection of operations used by replica set members.",
          "For a backup policy, the key question is whether you rely on any of these logs for recovery. If you do, their archiving and retention become part of the backup system and need monitoring. If you rely only on scheduled dumps, such as those Data Safeguard runs on a cron schedule, the log still protects against crashes but is not part of your restore plan.",
        ],
        bullets: [
          "WAL: physical page changes in PostgreSQL.",
          "Binary log: logical row or statement changes in MySQL.",
          "Oplog: operation records in a MongoDB replica set.",
        ],
      },
    ],
    faqs: [
      { q: "Why does the WAL directory sometimes fill the disk?", a: "WAL segments are kept until they are no longer needed for crash recovery, replication or archiving. A stalled archive command or an inactive replication slot can prevent old segments from being removed, so disk usage grows until the cause is fixed." },
      { q: "Can I delete WAL files to free space?", a: "Deleting them by hand is risky and can make the database unable to start or break replicas and archives. The safe approach is to fix whatever is holding them, such as a failing archive or an unused replication slot, and let the database recycle them." },
    ],
  },
  "binary-log-mysql-binlog": {
    sections: [
      {
        heading: "Using binlogs after a bad change: an example",
        body: [
          "A team takes a nightly logical dump of a MySQL database at 01:00. At 11:15 a faulty deployment overwrites prices in a products table. To recover, an operator restores the 01:00 dump to a separate server, then uses the binary log files covering 01:00 to 11:14 to replay every change up to just before the bad deployment. The restored copy now holds all legitimate orders from the morning with the correct prices.",
          "This only works if the dump recorded its starting binlog position, the binlog files for the whole period still exist, and nobody purged them in the meantime. Each of those is an operational detail that is easy to miss until the day it matters.",
        ],
        bullets: [
          "Record the binlog file and position at the start of each dump.",
          "Keep binlogs at least as long as the gap between dumps, plus a margin.",
          "Practice replaying to a stop position on a test server.",
        ],
      },
      {
        heading: "Binlog formats and what they mean for recovery",
        body: [
          "MySQL can write the binary log in statement, row or mixed format. Statement format records the SQL that ran, which is compact but can replay differently if a statement depends on time or randomness. Row format records the actual before and after values of changed rows, which is larger but replays precisely. Many modern setups use row format because it is predictable for both replication and recovery.",
          "In a policy, treat binlogs as a separate stream with its own retention. Scheduled dumps, such as those Data Safeguard runs with per-project retention, provide self-contained restore points. Binlogs fill the gaps between them only if you archive and keep them yourself. Data Safeguard does not list binlog archiving or point-in-time recovery as features, so plan that layer separately if you need it.",
        ],
        bullets: [
          "Statement: small, but replay can differ.",
          "Row: larger, precise replay.",
          "Mixed: MySQL chooses per statement.",
        ],
      },
    ],
    faqs: [
      { q: "Can binlogs undo a change?", a: "Not directly. Binlogs move a database forward from a known point. To undo a change, you restore an earlier backup and replay forward only up to the moment before the change. Some third-party tools can generate reverse statements from row-format logs, but that is a separate technique." },
      { q: "Do managed MySQL services expose binlogs?", a: "Many do, often to support their own point-in-time restore features, but access and retention vary by provider. Check your provider's documentation before designing a recovery plan around them." },
    ],
  },
  oplog: {
    sections: [
      {
        heading: "Reading the oplog in a real incident",
        body: [
          "Imagine a MongoDB replica set where a script accidentally drops a collection at 16:05. The nightly dump ran at 03:00. Because every write is recorded in the oplog, an operator can restore the 03:00 dump to a test environment and then replay oplog entries from 03:00 until 16:04, stopping before the drop. The result is a copy of the collection as it stood moments before the mistake.",
          "That plan only works if the oplog still contains entries back to 03:00. On a busy cluster with a small oplog, older entries may already have been overwritten, which is why the oplog window, measured in hours of history, matters for recovery planning as well as for replication.",
        ],
        bullets: [
          "Restore the last dump to a separate environment.",
          "Replay oplog entries forward to just before the incident.",
          "Confirm the oplog window covers the gap between dumps.",
        ],
      },
      {
        heading: "Oplog, dumps and the rest of your plan",
        body: [
          "The oplog is not a backup on its own. It lives on the same replica set it describes, so losing the cluster loses the oplog too, and a destructive operation is faithfully replicated through it to every member. It complements periodic dumps rather than replacing them. Some dump tools can also capture oplog entries written during the dump to produce a consistent snapshot of a running replica set.",
          "Data Safeguard lists MongoDB as a supported source and runs scheduled backups with retention set per project, with jobs verified automatically and email alerts on failures. Oplog replay is not among its listed features. If your team relies on oplog replay for recovery, document that procedure separately and test it alongside the Restore Guide steps.",
        ],
        bullets: [
          "The oplog shares the fate of the cluster.",
          "Destructive operations replicate through it.",
          "Use it with dumps, not instead of them.",
        ],
      },
    ],
    faqs: [
      { q: "What happens when the oplog fills up?", a: "It is a capped collection, so the oldest entries are overwritten. Nothing fails immediately, but a secondary that falls further behind than the window can no longer catch up and needs a full resync, and recovery by replay cannot reach past the oldest entry." },
      { q: "Can I read the oplog directly?", a: "Yes, it is stored in the local database as a collection and can be queried like one, though tools and change streams are usually a safer way to consume changes than reading it directly." },
    ],
  },
  "replica-set": {
    sections: [
      {
        heading: "A failure that replication cannot fix",
        body: [
          "Consider a three-member MongoDB replica set. A migration script has a bug and removes a field from every document in a customers collection. The primary applies the change, and within moments both secondaries apply it too. The cluster is healthy, fully replicated and missing data on every member. Failover would only hand the same broken data to a different server.",
          "Contrast that with a hardware failure on the primary. Here replication shines: a secondary is elected, the application reconnects, and users barely notice. Replica sets protect availability against machine loss; backups protect history against mistakes. A sound plan needs both, and treating one as the other leaves a gap.",
        ],
        bullets: [
          "Hardware loss: replica set handles it.",
          "Bad write or deletion: replicated everywhere, needs a backup.",
          "Ransomware or compromised credentials: can affect every member.",
        ],
      },
      {
        heading: "Replica sets in a backup policy",
        body: [
          "When a database runs as a replica set, the policy should state which member backups read from and what happens when that member is unavailable. Reading from a secondary reduces load on the primary, but a lagging secondary produces a backup that is slightly behind. Some teams keep a hidden or delayed member for backups and as a short safety buffer against mistakes.",
          "Data Safeguard supports MongoDB, MySQL and PostgreSQL as sources and runs scheduled backups with per-project retention. Which member to connect to is decided by the connection details you provide. Store those credentials once, since credentials in Data Safeguard are write-only, and use alerts on failures to learn quickly if the chosen member stops responding.",
        ],
        bullets: [
          "Decide which member backups read from.",
          "Watch replication lag on that member.",
          "Consider a delayed member as an extra buffer, not a backup.",
        ],
      },
    ],
    faqs: [
      { q: "Is a delayed replica a backup?", a: "It gives a short window to catch mistakes before they replicate to it, which is useful. But it holds only one moment in time, lives in the same environment, and is lost if the cluster is lost. It complements backups rather than replacing them." },
      { q: "Does a replica set make backups faster?", a: "Not by itself. It allows backups to read from a secondary so the primary is spared the extra load, which can make it acceptable to run backups more often." },
    ],
  },
  "database-dump": {
    sections: [
      {
        heading: "Anatomy of a dump file",
        body: [
          "Open a plain-text SQL dump and you will usually find a predictable structure. At the top are settings that control how the file is replayed, such as character set and whether foreign key checks are temporarily disabled. Next come statements that create tables, followed by the data itself as insert statements or bulk-load blocks. Indexes, constraints and triggers are often created after the data so that loading is faster.",
          "Knowing this layout helps when a restore goes wrong. An error halfway through usually points to a specific table or object, and it is often possible to extract just that table from the file. Custom or binary dump formats hide this structure but allow selective restores through the matching restore tool.",
        ],
        bullets: [
          "Header settings for the session.",
          "Schema definitions: tables, types, sequences.",
          "Data, then indexes, constraints and triggers.",
        ],
      },
      {
        heading: "Dumps compared with other backup types",
        body: [
          "A dump is a logical backup: it describes the data rather than copying the files the database stores it in. That makes it portable between versions and machines, and easy to inspect, but slower to restore for large databases because every index must be rebuilt. A physical backup copies data files directly and restores faster, but is tied to the same database version and layout.",
          "In a backup policy, dumps are a strong default for small and medium databases and for any case where portability matters. Data Safeguard supports MySQL, PostgreSQL and MongoDB as sources, schedules backups with cron, verifies jobs automatically and offers a Downloads area and a Restore Guide. Whatever format your dumps take, keep a note of which tool and version is needed to restore them.",
        ],
        bullets: [
          "Logical dump: portable, readable, slower to restore at scale.",
          "Physical backup: fast, version-bound.",
          "Record the restore tool and version alongside each policy.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my dump much smaller than the database on disk?", a: "A dump stores data and definitions but not indexes, free space, or old row versions, all of which take room in the live database. Compression makes the difference larger still. A small dump is normal and not a sign that data is missing." },
      { q: "Can I restore a dump into a newer database version?", a: "Usually yes, since logical dumps are designed to be portable, though deprecated features or syntax may need attention. Restoring into an older version is less reliable. Test the restore before relying on it for an upgrade." },
    ],
  },
  "git-mirror": {
    sections: [
      {
        heading: "What a mirror looks like on disk",
        body: [
          "A mirror clone is a bare repository: there is no working directory with checked-out files, only the internal Git database of objects and references. Inside it, every branch, every tag and other refs such as those used by the hosting service are copied exactly as they appear on the remote. Running a fetch against it later updates all of those references, including removing ones that were deleted upstream.",
          "To use the mirror, you clone from it like any other remote, or push it to a new host. For example, if a repository is lost on its hosting service, a team can create an empty repository elsewhere and push the mirror into it, restoring every branch and tag in one step.",
        ],
        bullets: [
          "Bare repository with no working files.",
          "All refs copied, including branches.",
          "Can be pushed to a new remote to rebuild a repository.",
        ],
      },
      {
        heading: "Mirrors in a backup policy: the deletion trap",
        body: [
          "Because a mirror reflects the remote exactly, a branch force-pushed to rewrite history or deleted on the remote will be rewritten or deleted in the mirror at the next update. A single, continuously refreshed mirror is therefore a sync, not a backup. If someone deletes a branch on Monday and the mirror updates on Tuesday, the branch is gone in both places.",
          "The fix is the same as for any data: keep several dated copies under a retention policy. Data Safeguard lists GitHub as a supported source and applies scheduled backups with retention set per project, so earlier copies remain available after a bad change upstream. Pair that with your hosting service's branch protection to reduce the chance of destructive pushes in the first place.",
        ],
        bullets: [
          "A single mirror follows deletions and rewrites.",
          "Keep dated copies under retention.",
          "Protect important branches on the host.",
        ],
      },
    ],
    faqs: [
      { q: "How is a mirror different from a bundle?", a: "A bundle is a single file containing Git objects and refs, convenient for storing or transferring as an archive. A mirror is a full bare repository that can be updated in place. Both capture history; bundles are often easier to keep as dated snapshots." },
      { q: "Does a mirror include pull request discussions?", a: "No. Pull request comments, reviews and issues live in the hosting service's database, not in Git. The mirror may contain refs that point at pull request commits, but not the conversation around them." },
    ],
  },
  "repository-backup": {
    sections: [
      {
        heading: "Scenarios where a repository backup is needed",
        body: [
          "Repository loss rarely looks dramatic. A former employee with admin rights deletes a repository on the way out. A script meant to clean up stale branches removes the release branches too. A force-push rewrites months of history on main, and the only developer with a recent clone is on holiday. An account is suspended or compromised and access is lost for days.",
          "In each case, the team needs a copy that sits outside the hosting service and outside any single laptop, with a known date. Developer clones help, but they may be stale, incomplete, or missing branches the developer never fetched. A scheduled backup answers the question: what did this repository look like yesterday, last week or last month?",
        ],
        bullets: [
          "Deleted repositories and branches.",
          "History rewritten by force-pushes.",
          "Lost account or organization access.",
        ],
      },
      {
        heading: "Deciding scope and frequency for code",
        body: [
          "Start by listing repositories by importance. Production services, infrastructure-as-code and shared libraries usually need daily or more frequent copies. Archived or experimental repositories may need only weekly copies or a one-off archive. Then decide on retention: keeping several weeks of daily copies covers most accidents that are noticed late.",
          "Data Safeguard has a Repositories area and lists GitHub as a source, with cron schedules and retention set per project. Grouping critical repositories into one project and lower-priority ones into another lets each group carry its own schedule. Credentials such as tokens are write-only once saved, and email alerts on failures tell you when a scheduled copy did not complete.",
        ],
        bullets: [
          "Tier repositories by business importance.",
          "Match schedules and retention to each tier.",
          "Review the list when repositories are added or archived.",
        ],
      },
    ],
    faqs: [
      { q: "Should private and public repositories be treated differently?", a: "Public repositories may have forks elsewhere, but forks are not under your control and may be out of date. Back up any repository you depend on, public or private, and pay particular attention to credentials if private repositories are included." },
      { q: "What about secrets accidentally committed to a repository?", a: "A backup copies history, including any secrets in it. Rotate exposed secrets promptly and remember that removing them from the live repository does not remove them from earlier backups until those age out under retention." },
    ],
  },
  "offsite-backup": {
    sections: [
      {
        heading: "Testing whether a copy is really offsite",
        body: [
          "A useful test is to imagine one bad event and ask whether the backup survives it. If the building floods, is the copy elsewhere? If the cloud account is compromised or suspended, can the attacker or the suspension reach the copy? If the primary provider has a widespread outage, can you still download the backup? A copy that fails any of these questions is offsite in one sense but not in another.",
          "For example, a database on a DigitalOcean Droplet backed up to storage in the same DigitalOcean account is separated from the server but shares account credentials and provider. Sending another copy to Amazon S3 or Google Drive under different credentials adds a separation of administration as well as location.",
        ],
        bullets: [
          "Survives loss of the site or data center?",
          "Survives compromise of the main account?",
          "Reachable during a provider outage?",
        ],
      },
      {
        heading: "How offsite relates to the 3-2-1 rule",
        body: [
          "The 3-2-1 rule asks for three copies of data, on two kinds of media, with one copy offsite. Offsite is the part that protects against events affecting a whole location. It is distinct from air-gapped, which means disconnected from networks, and from immutable, which means unchangeable for a period. A copy can be offsite and still be deletable by a compromised admin account.",
          "In Data Safeguard, Amazon S3, Google Drive and DigitalOcean appear in the app, so a policy can involve a different provider from the one hosting the source. Combined with write-only credentials, role-based permissions and an audit log of activity, that helps keep the offsite copy separate in practice, and not only on paper. Contact sales to confirm the exact storage options for your plan.",
        ],
        bullets: [
          "Offsite: different location.",
          "Air-gapped: no network path.",
          "Immutable: cannot be changed for a period.",
        ],
      },
    ],
    faqs: [
      { q: "Does offsite backup make restores slower?", a: "It can, because data must travel over the internet rather than a local network. For large datasets, plan for download time in your recovery time objective, and consider keeping a recent local copy for fast restores alongside the offsite one." },
      { q: "Is a laptop copy taken home an offsite backup?", a: "Technically it is in another location, but it is usually unencrypted, unscheduled and unmonitored. A scheduled, encrypted copy with a cloud storage provider is far more dependable." },
    ],
  },
  "air-gapped-backup": {
    sections: [
      {
        heading: "Degrees of separation, from strict to logical",
        body: [
          "A strict air gap means the backup medium has no network connection at all once written: a tape in a vault, or a drive disconnected and locked away. Nothing online can reach it. Many organizations cannot run that way for every backup, so they use logical separation instead: a separate account with different credentials, access allowed only during short windows, or storage that refuses deletion for a set period.",
          "These logical approaches are sometimes marketed as air-gapped, but they are not the same thing. They reduce the attack surface considerably, yet a sufficiently privileged attacker or a mistake in configuration can still reach them. Be precise about which level your policy actually provides.",
        ],
        bullets: [
          "Physical air gap: offline media, no network path.",
          "Logical isolation: separate accounts and credentials.",
          "Time-based access: connected only during backup windows.",
        ],
      },
      {
        heading: "Fitting an air gap into a practical policy",
        body: [
          "Most teams do not air-gap every backup. A common pattern is to keep frequent online backups for quick restores and, less often, move a copy to an isolated location. For instance, daily backups stay in cloud storage under normal retention, while a monthly copy is exported to an account or medium that production credentials cannot reach.",
          "Data Safeguard does not list air-gapped storage as a feature. It offers a Downloads area and write-only credentials, and Amazon S3, Google Drive and DigitalOcean appear in the app. A team could download selected backups and store them offline under its own procedures. Document who does that, how often, and how the isolated copies are tested.",
        ],
        bullets: [
          "Keep online backups for speed.",
          "Isolate a periodic copy for resilience.",
          "Assign an owner and test the isolated copies.",
        ],
      },
    ],
    faqs: [
      { q: "How often should an air-gapped copy be refreshed?", a: "It depends on how much data loss you could accept in a worst-case event where every online copy is lost. Weekly or monthly is common, but the right answer comes from your recovery point objective for that scenario." },
      { q: "Do air-gapped backups need encryption?", a: "Yes. Offline media can be lost or stolen in transit or storage. Encrypting the data before it leaves the system, and keeping the keys separately, protects it if the medium goes missing." },
    ],
  },
  "immutable-backup": {
    sections: [
      {
        heading: "How write-once storage enforces immutability",
        body: [
          "Immutability is usually enforced by the storage layer rather than the backup software. Object storage services can apply a retention lock to an object so that, until a set date, it cannot be overwritten or deleted. In stricter modes even the account administrator cannot remove the lock early. Once the date passes, the object behaves normally and can be pruned.",
          "For example, a team might lock each nightly backup for 30 days. If an attacker gains access on day 10 and tries to delete everything, the storage service refuses. The team can still restore any backup made in the last 30 days. The trade-off is that storage costs cannot be reduced early, even for backups taken by mistake.",
        ],
        bullets: [
          "Lock applied per object with an expiry date.",
          "Overwrite and delete refused until expiry.",
          "Strict modes block even administrators.",
        ],
      },
      {
        heading: "Mistakes to avoid with immutable backups",
        body: [
          "One common mistake is locking backups that are already bad. Immutability protects a copy from change; it does not check that the copy was good when written. Another is setting lock periods longer than retention, which leaves the pruning process failing against objects it cannot delete. A third is assuming the lock covers the account itself. If an attacker can close or suspend the account, a lock on its objects may not help.",
          "Data Safeguard does not list immutability as a feature. Its verified controls include automatic job verification, AES-256-GCM encryption at rest, write-only credentials, per-role permissions and an audit log. If your policy requires immutable copies, configure object lock on storage you control where the provider supports it, and contact sales to confirm how that would interact with retention.",
        ],
        bullets: [
          "Verify backups before relying on the lock.",
          "Align lock periods with retention.",
          "Protect the storage account as well as its objects.",
        ],
      },
    ],
    faqs: [
      { q: "Does immutability protect against data theft?", a: "No. An immutable object can still be read by anyone with access. Immutability stops deletion and tampering; encryption and access control are what limit who can read the data." },
      { q: "What is the difference between governance and compliance lock modes?", a: "On services that offer both, governance mode lets specially permitted users override the lock, while compliance mode does not allow anyone to shorten or remove it. The exact behaviour depends on the provider, so check their documentation." },
    ],
  },
  ransomware: {
    sections: [
      {
        heading: "How an attack unfolds against backups",
        body: [
          "A typical ransomware incident does not start with encryption. Attackers first gain a foothold, often through stolen credentials or an unpatched service, then spend time exploring. They look for backup consoles, storage accounts and administrator passwords. Only when they believe they can disable recovery do they encrypt production systems, and frequently they delete or encrypt reachable backups first.",
          "Many attacks now also copy data out before encrypting it, then threaten to publish it. That second threat is unaffected by backups. Recovering from backups solves the availability problem; it does not undo the theft. This is why backup defenses focus both on keeping copies out of reach and on limiting who can read them.",
        ],
        bullets: [
          "Initial access, often via credentials.",
          "Discovery of backups and admin accounts.",
          "Data exfiltration, deletion of backups, then encryption.",
        ],
      },
      {
        heading: "A ransomware-ready backup checklist",
        body: [
          "Start with access. Backup administration should use separate accounts from day-to-day production work, with the fewest people holding delete rights. Next, keep at least one copy where production credentials cannot reach it, such as a different provider or an isolated account. Then make sure you would notice: alerts on job failures and unusual activity, and a record of who changed what.",
          "Data Safeguard supports several of these controls with verified features: per-role permissions, member invites, a complete audit log, write-only credentials that cannot be read back, AES-256-GCM encryption at rest and email alerts on failures. Encryption at rest limits what a stolen backup reveals. Recovery speed still depends on practice, so rehearse restores using the Restore Guide before an incident forces you to.",
        ],
        bullets: [
          "Separate backup admin accounts and limit delete rights.",
          "Keep one copy outside the reach of production credentials.",
          "Alert on failures and review the audit log.",
          "Rehearse restores on a schedule.",
        ],
      },
    ],
    faqs: [
      { q: "How far back should we restore after ransomware?", a: "To a point before the attackers gained access, and not only before encryption, since earlier backups may contain their tools or backdoors. That is one reason longer retention helps: it gives more clean restore points to choose from." },
      { q: "Should we pay the ransom if backups exist?", a: "That is a legal and business decision for your leadership and advisers. Reliable, tested backups give an organization the option of recovering without depending on attackers, which is the strongest position to be in." },
    ],
  },
  "data-loss": {
    sections: [
      {
        heading: "Measuring the impact of a loss",
        body: [
          "When data goes missing, the first questions are how much, since when, and who is affected. How much is often measured in time: if the last good backup is from midnight and the loss happened at 15:00, up to fifteen hours of changes are at risk. Since when matters because some losses go unnoticed for days. Who is affected determines whether customers, finance or regulators need to be told.",
          "Working through these questions quickly depends on preparation. Backup history that shows what was captured and when, and a documented recovery point objective, turn a stressful guessing game into a clear statement: we can restore to 23:00 yesterday, and these records will need to be recreated.",
        ],
        bullets: [
          "Scope: which systems and records.",
          "Window: time between the last good copy and the loss.",
          "Audience: who must be informed.",
        ],
      },
      {
        heading: "Data loss versus related incidents",
        body: [
          "Data loss is often confused with neighbouring terms. Data corruption means the data still exists but is wrong or unreadable. A data breach means data was exposed to someone who should not have it, even though nothing may be missing. An outage means data is temporarily unreachable but intact. Each has a different response: backups address loss and corruption, while breaches call for access investigation and outages for failover.",
          "For backup planning, map each source against these scenarios. Data Safeguard schedules backups per project, verifies jobs automatically, records runs in Backup History and sends email alerts on failures and a weekly digest. Those features help prevent silent gaps that turn a recoverable loss into a permanent one.",
        ],
        bullets: [
          "Loss: data gone.",
          "Corruption: data present but wrong.",
          "Breach: data exposed.",
          "Outage: data temporarily unreachable.",
        ],
      },
    ],
    faqs: [
      { q: "Can a failed backup cause data loss?", a: "Not directly, but it widens the window. If nightly backups have failed silently for a week, an incident today means restoring from a week ago. Failure alerts exist to close that gap quickly." },
      { q: "Is deleting data on purpose ever a problem for backups?", a: "Yes, when a deletion request must be honoured but copies remain in backups. Retention policies determine how long deleted records persist in older backups, so align them with your data handling obligations and consult your compliance team." },
    ],
  },
  "data-corruption": {
    sections: [
      {
        heading: "Logical versus physical corruption",
        body: [
          "Physical corruption happens below the database: a failing disk, a faulty controller or a memory error damages the bytes in a file. The database often detects this when it reads a page and finds a checksum mismatch. Logical corruption happens above it: the bytes are stored perfectly, but they are wrong because of a software bug, a bad migration or a mistaken bulk update.",
          "The distinction matters for recovery. Physical corruption may be fixable by restoring the affected files or failing over to a healthy replica. Logical corruption is replicated to every replica and captured faithfully by every backup taken after it, so the only fix is to find a copy from before the problem began.",
        ],
        bullets: [
          "Physical: damaged bytes, often detected by checksums.",
          "Logical: valid bytes holding wrong values.",
          "Logical corruption spreads through replication and backups.",
        ],
      },
      {
        heading: "Retention as a defence against slow corruption",
        body: [
          "Consider a bug that rounds prices incorrectly for a small set of products. It goes unnoticed for three weeks. If retention only keeps seven daily backups, every available copy contains the bad values. If retention keeps daily copies for two weeks and weekly copies for three months, a clean weekly copy is still there to compare against.",
          "Data Safeguard lets you set retention per project, so critical databases can keep a deeper history than less important ones. Jobs verify automatically, which helps confirm each backup completed successfully, but verification cannot know whether the business data was right. Pair deep retention with application-level checks such as row counts or totals.",
        ],
        bullets: [
          "Keep some older copies as well as recent ones.",
          "Set deeper retention for critical sources.",
          "Add data sanity checks the business understands.",
        ],
      },
    ],
    faqs: [
      { q: "How do I find when corruption started?", a: "Restore a few backups from different dates into a test environment and check the affected records in each. Narrowing down by halving the date range finds the last good copy quickly." },
      { q: "Does encryption protect against corruption?", a: "No. Encryption protects confidentiality. Authenticated encryption such as AES-256-GCM can detect that an encrypted file was altered, but it cannot prevent bad data from being written in the first place." },
    ],
  },
  "backup-rotation": {
    sections: [
      {
        heading: "A simple rotation, step by step",
        body: [
          "Take the classic weekday rotation with removable media. A team labels five disks Monday to Friday. Each night the backup is written to that day's disk, overwriting what was there a week earlier. At any time, the team holds five days of history. If a problem is noticed on Thursday that began on Monday, they can still reach Sunday night's state on the Monday disk, as long as nobody has overwritten it yet.",
          "The weakness is plain: anything noticed more than a week late is unrecoverable. Adding a set of weekly disks that rotate monthly, and monthly disks that rotate yearly, extends history without needing a new disk for every day. That extension is the idea behind grandfather-father-son schemes.",
        ],
        bullets: [
          "Fixed set of media or slots.",
          "Oldest copy is overwritten by the newest.",
          "Depth of history equals the number of slots times the interval.",
        ],
      },
      {
        heading: "Turning rotation into a retention rule",
        body: [
          "With cloud storage, there are no physical disks to reuse, but the same logic applies as a retention rule: keep a certain number of recent copies and remove older ones. Writing the rule down explicitly avoids two common mistakes, keeping everything forever and paying for it, or keeping too little and losing history.",
          "In Data Safeguard, retention policies are set per project alongside the cron schedule, which is how a rotation is expressed in practice. When choosing the numbers, ask how late a problem is typically noticed, how much storage the plan includes, and whether different projects need different depths. Storage-quota warnings help you notice when a rule is keeping more than the plan allows.",
        ],
        bullets: [
          "How late are problems usually discovered?",
          "What does the plan's storage allow?",
          "Do some projects need deeper history?",
        ],
      },
    ],
    faqs: [
      { q: "What is the Tower of Hanoi rotation?", a: "A scheme where different media sets are used at doubling intervals, so recent history is dense and older history sparse, with few sets in total. It is clever but harder to reason about than daily, weekly and monthly tiers, which is why many teams prefer GFS." },
      { q: "Does rotation reduce restore options?", a: "Yes, by design. Every rotation scheme trades some history for less storage. The aim is to keep the restore points you are most likely to need." },
    ],
  },
  "gfs-rotation": {
    sections: [
      {
        heading: "A GFS calendar example",
        body: [
          "Suppose a team keeps seven daily backups, four weekly backups taken on Sundays and twelve monthly backups taken on the first of each month. On 20 March, they can restore any day from 14 to 20 March, the four most recent Sundays, and the first of each month back to the previous April. That is 23 restore points covering roughly a year.",
          "If the same year were covered with daily backups alone, it would need around 365 copies. GFS keeps fine detail where mistakes are most often noticed, in the recent past, and coarser detail further back, where you mainly need a reference point for audits or slow-burning problems.",
        ],
        bullets: [
          "Sons: 7 daily copies.",
          "Fathers: 4 weekly copies.",
          "Grandfathers: 12 monthly copies.",
        ],
      },
      {
        heading: "Common mistakes when setting up GFS",
        body: [
          "One mistake is promoting a backup that failed. If the Sunday job fails and the scheme silently skips that week, the weekly tier has a hole. Another is choosing tiers that overlap so heavily they add little, such as fourteen daily copies alongside two weekly ones. A third is forgetting that monthly copies of a large database add up, so the storage plan needs to account for the oldest tier.",
          "Data Safeguard sets retention per project and runs schedules from cron expressions, and failed jobs trigger email alerts. If you want to approximate GFS, one approach is separate schedules for daily, weekly and monthly runs with retention matched to each. Contact sales to confirm how tiered retention is configured for your plan before relying on it.",
        ],
        bullets: [
          "Watch for failed runs on promotion days.",
          "Avoid tiers that duplicate each other.",
          "Budget storage for the oldest tier.",
        ],
      },
    ],
    faqs: [
      { q: "Which day should weekly backups use?", a: "Any day works as long as it is consistent and the job reliably runs. Many teams choose a quiet day such as Sunday so the backup captures the end of the business week." },
      { q: "Is GFS useful for small databases?", a: "Yes, and it is cheap for them. The structure is about history depth, not size, and small databases benefit from having old reference points just as much." },
    ],
  },
  pruning: {
    sections: [
      {
        heading: "How a pruning run decides what to delete",
        body: [
          "A pruning process looks at the list of existing backups, compares each against the retention rule, and marks those that fall outside it. For a rule of keep the last 14 daily backups, it sorts backups by date and marks everything older than the fourteenth. For tiered rules, it first identifies which backups count as weekly or monthly keepers, then removes the rest.",
          "The order of operations matters. A safe process creates and confirms the new backup first, then prunes. If it prunes first and the new backup fails, the team ends up with one fewer restore point than intended. Small details like this separate a pruning process that quietly erodes history from one that maintains it.",
        ],
        bullets: [
          "List backups and sort by date.",
          "Mark those outside the retention rule.",
          "Delete only after the newest backup is confirmed.",
        ],
      },
      {
        heading: "Pruning, retention and storage limits together",
        body: [
          "Retention is the rule; pruning is the act of enforcing it. Storage limits are the outside pressure that makes both matter. If backups grow larger over time, a rule that once fit comfortably within storage may start to exceed it. At that point a team must choose between shorter retention, a larger plan, or making backups smaller.",
          "Data Safeguard sets retention per project and sends storage-quota warnings, which give early notice before limits are reached. Plan & Usage shows where a team stands. For example, the Pro plan includes 250 GB and the Business plan 500 GB. Review retention whenever a warning arrives rather than letting a full quota decide for you.",
        ],
        bullets: [
          "Retention defines what to keep.",
          "Pruning removes what falls outside it.",
          "Quota warnings signal when the rule needs revisiting.",
        ],
      },
    ],
    faqs: [
      { q: "Should I ever prune manually?", a: "Sometimes, for example to remove a backup taken by mistake. Manual deletions should be rare, limited to people with the right role, and visible in the audit log so the team knows why a restore point is missing." },
      { q: "What if retention changes to a shorter period?", a: "The next pruning run will typically remove backups that now fall outside the shorter rule. Before shortening retention, check whether any older backups need to be kept for an investigation or audit." },
    ],
  },
  compression: {
    sections: [
      {
        heading: "What compresses well and what does not",
        body: [
          "Compression works by finding repetition. A SQL dump full of insert statements repeats table names, column lists and similar values thousands of times, so it often shrinks dramatically. JSON exports and logs behave similarly. Images, video, archives and encrypted data look almost random to a compressor and barely shrink at all; compressing them again just spends CPU time.",
          "This explains why the same backup tool can produce very different ratios across sources. A text-heavy database might compress to a small fraction of its size, while a repository full of binary assets may hardly change. Measure your own data rather than relying on a typical figure.",
        ],
        bullets: [
          "Good candidates: SQL dumps, JSON, CSV, logs.",
          "Poor candidates: media, archives, encrypted files.",
          "Measure ratios on your own backups.",
        ],
      },
      {
        heading: "Choosing a compression level",
        body: [
          "Most compressors offer levels from fast to maximum. Faster levels shrink data somewhat with little CPU cost; higher levels squeeze out more but take longer and can slow the backup window. Decompression is usually fast at any level, so restore time is affected mostly by the amount of data transferred, which compression reduces.",
          "For a backup policy, a moderate level is a sensible default. If backups are taking too long, lower it; if storage is tight, raise it and watch run times. Data Safeguard plans include set storage amounts, from 10 GB on Free to 500 GB on Business, and storage-quota warnings help you notice when growth needs attention. Contact sales to confirm how compression applies to stored backups.",
        ],
        bullets: [
          "Low levels: faster backups, larger files.",
          "High levels: smaller files, more CPU time.",
          "Decompression speed changes little between levels.",
        ],
      },
    ],
    faqs: [
      { q: "Is compression lossless for backups?", a: "Yes. Backup compression uses lossless algorithms, so decompressing returns exactly the original bytes. Lossy compression, used for photos and video, is never appropriate for backups." },
      { q: "Does compression reduce network transfer time?", a: "Yes, when data is compressed before it is sent. Fewer bytes travel over the network, which helps both backups and restores over slower links." },
    ],
  },
  deduplication: {
    sections: [
      {
        heading: "A worked example of block-level deduplication",
        body: [
          "Suppose a 10 GB file is backed up on Monday and split into chunks. Each chunk is fingerprinted with a hash and stored. On Tuesday, only a few records in the file have changed. When the new version is chunked, most fingerprints match ones already stored, so only the handful of changed chunks are saved. Tuesday's backup looks like a full copy but uses a fraction of the space.",
          "The catalog records, for each backup, the list of chunk fingerprints that make up each file. Restoring Tuesday means reading those chunks back in order, some written on Monday and some on Tuesday. That shared storage is the source of both the savings and the risk.",
        ],
        bullets: [
          "Split data into chunks and hash each one.",
          "Store only chunks not seen before.",
          "Rebuild files from the chunk list at restore time.",
        ],
      },
      {
        heading: "Deduplication versus incremental backups",
        body: [
          "Incremental backups and deduplication both avoid storing unchanged data, but at different levels. An incremental backup records what changed since the previous backup and needs the chain of earlier backups to restore. Deduplication stores unique chunks once and lets every backup reference them, so each backup can be restored on its own as long as the shared chunks are intact.",
          "When planning, consider how your data changes. Frequently dumped databases with small daily changes may benefit, while already compressed or encrypted data may not deduplicate well. Data Safeguard does not list deduplication among its verified features; contact sales to confirm how storage is handled before factoring it into capacity plans.",
        ],
        bullets: [
          "Incremental: chain of changes.",
          "Deduplication: shared pool of unique chunks.",
          "Encryption and compression can reduce deduplication gains.",
        ],
      },
    ],
    faqs: [
      { q: "Why does encryption interfere with deduplication?", a: "Good encryption makes identical inputs produce different-looking outputs, so chunks that would have matched no longer do. Systems that deduplicate usually do so before encrypting." },
      { q: "Is source-side or target-side deduplication better?", a: "Source-side deduplication finds duplicates before sending, saving bandwidth but using CPU on the source. Target-side does the work at the storage end. The right choice depends on where bandwidth or compute is scarcer." },
    ],
  },
  "backup-catalog": {
    sections: [
      {
        heading: "What a catalog entry typically records",
        body: [
          "A catalog is an index of backups, and each entry answers the questions you will ask under pressure. Which source was this? When did it start and finish? Did it succeed? How large is it, where is it stored and which retention rule governs it? Some systems also record the database or tool version used, so you know what is needed to restore it.",
          "Picture an engineer at 03:00 trying to recover a database. Without a catalog, they browse storage folders, guess from file names and hope the newest file is complete. With one, they filter by source, see the last successful run and its size, and start the restore in minutes.",
        ],
        bullets: [
          "Source, project and backup type.",
          "Start time, end time and status.",
          "Size, location and retention rule.",
        ],
      },
      {
        heading: "Catalogs, logs and backup history",
        body: [
          "A catalog is easy to confuse with other records. An audit log records who did what, such as who changed a schedule or deleted a backup. A job log records what happened inside a single run, with its messages and errors. The catalog records the backups that exist. Each serves a different question, and a mature setup keeps all three.",
          "In Data Safeguard, the Backups and Backup History areas show runs and their outcomes, the Audit Log records user activity, and the Downloads area gives access to backup files. When writing a recovery runbook, point to each of these explicitly so the person on call knows where to look first.",
        ],
        bullets: [
          "Catalog: which backups exist.",
          "Job log: what happened during a run.",
          "Audit log: who changed what.",
        ],
      },
    ],
    faqs: [
      { q: "Should the catalog be backed up too?", a: "If it is stored separately from the backups, yes, or at least it should be possible to rebuild it by scanning storage. Losing the index makes restores slower and more error-prone even when the backup files survive." },
      { q: "How long should catalog entries be kept?", a: "At least as long as the backups they describe. Many teams keep entries for removed backups a little longer, since knowing when a backup was pruned helps during investigations." },
    ],
  },
  "backup-job": {
    sections: [
      {
        heading: "Anatomy of a job run",
        body: [
          "A single backup job run usually moves through a predictable sequence. It is triggered, either by a schedule or by hand. It connects to the source using stored credentials. It reads the data, often compressing and encrypting it along the way. It writes the result to storage, then checks that what was written is complete. Finally it records the outcome and, if something went wrong, raises an alert.",
          "Each step is a point where a run can fail: a changed password breaks the connection, a full disk stops the write, a network blip interrupts the transfer. Thinking in steps makes failure messages easier to interpret, because each error usually points at one stage.",
        ],
        bullets: [
          "Trigger and connect.",
          "Read, compress and encrypt.",
          "Write, verify and record.",
        ],
      },
      {
        heading: "Triaging a failed job",
        body: [
          "When a job fails, first read the error and identify the stage. Connection errors usually mean credentials, network rules or a source that is down. Errors while reading may point to permissions on specific tables or collections. Errors while writing usually mean storage problems, including quota limits. Then check whether the failure is new or recurring: a single failure overnight is different from five in a row.",
          "Data Safeguard runs scheduled jobs that verify automatically and sends email alerts on failures, with run outcomes visible in Backup History. Because credentials are write-only, fixing a credential problem means entering the new value rather than reading the old one. After a fix, trigger or wait for the next run and confirm it succeeds before closing the issue.",
        ],
        bullets: [
          "Identify the failing stage from the error.",
          "Check whether the failure is isolated or repeated.",
          "Confirm the next run succeeds after a fix.",
        ],
      },
    ],
    faqs: [
      { q: "Should failed jobs be retried automatically?", a: "A single retry can absorb brief network problems. Repeated retries can hide a real issue or add load at the wrong time, so failures should still be visible even when a retry later succeeds." },
      { q: "What if a job runs much longer than usual?", a: "Growing data, slower storage or contention on the source are common causes. A long run can overlap the next scheduled one, so investigate before it becomes a pattern." },
    ],
  },
  "backup-schedule": {
    sections: [
      {
        heading: "Reading a schedule written in cron",
        body: [
          "A cron expression has five fields: minute, hour, day of month, month and day of week. The expression 30 2 * * * means 02:30 every day. The expression 0 */6 * * * means on the hour every six hours. The expression 0 3 * * 0 means 03:00 every Sunday. A star means every value, a slash sets a step and commas list several values.",
          "Writing schedules this way is compact, but a single misplaced field can change a nightly job into one that runs every minute for an hour. Before saving, read the expression back in plain words and, if your tool shows upcoming run times, check them.",
        ],
        bullets: [
          "30 2 * * *: daily at 02:30.",
          "0 */6 * * *: every six hours.",
          "0 3 * * 0: Sundays at 03:00.",
        ],
      },
      {
        heading: "Staggering schedules across many sources",
        body: [
          "When a team protects many databases, scheduling them all at 00:00 is a common mistake. Jobs compete for network, storage and sometimes the same database server, and runs slow down or fail. Spreading start times across the window, for example every ten minutes from 01:00, keeps load even and makes it easier to tell which job caused a spike.",
          "Data Safeguard schedules backups with cron and sets retention per project, so each project can carry its own schedule. A practical layout is to place the most critical sources first in the window, so they finish early, and to leave a buffer before business hours in case a run needs repeating. The weekly digest helps you spot drifting run times.",
        ],
        bullets: [
          "Avoid starting every job at the same minute.",
          "Run critical sources early in the window.",
          "Leave a buffer before peak hours.",
        ],
      },
    ],
    faqs: [
      { q: "Can a schedule run on the last day of each month?", a: "Standard cron has no direct last-day field. A common workaround is to run daily near midnight on days 28 to 31 and have the job check whether tomorrow is the first, or simply schedule on the first of the following month." },
      { q: "How do daylight saving changes affect schedules?", a: "If schedules follow a local time zone, a job at 02:30 may be skipped or run twice on transition days. Choosing a time outside the transition hour, or using UTC, avoids the problem." },
    ],
  },
  "restore-testing": {
    sections: [
      {
        heading: "A sample restore drill, start to finish",
        body: [
          "Pick one production database and announce a drill window. A team member who did not set up the backups follows the written procedure to download the most recent backup, restore it into a fresh test environment, and point a copy of the application at it. A second person times each step and notes anything unclear in the instructions.",
          "Afterwards, check the result. Do row counts match production at the backup time? Can a user log in and see recent records? How long did the full process take compared with your recovery time objective? The drill is a success if the restore worked and the team learned something, including if it found a gap.",
        ],
        bullets: [
          "Use someone other than the original setup owner.",
          "Restore to an isolated environment.",
          "Time each step and record gaps in the procedure.",
        ],
      },
      {
        heading: "Verification versus restore testing",
        body: [
          "Automated verification and restore testing answer different questions. Verification checks that a backup was written completely and can be read, which catches many problems early. A restore test checks that the backup can be turned back into a working system by people following the procedure, under realistic time pressure. Both are needed.",
          "Data Safeguard jobs run and verify automatically, and its Restore Guide walks a team through recovery. Use the guide as the basis for your drill, add your own environment-specific steps, and record results somewhere the team can find them. Scheduled reports can supply backup history for the drill write-up.",
        ],
        bullets: [
          "Verification: the file is complete and readable.",
          "Restore test: the system can be rebuilt by people.",
          "Use the Restore Guide as the drill starting point.",
        ],
      },
    ],
    faqs: [
      { q: "Which backups should be included in restore tests?", a: "Rotate through sources over the year, and include at least one older backup from a deeper retention tier. Older backups can reveal problems such as missing tool versions that recent ones would not." },
      { q: "Should restore tests use production data?", a: "Realistic data gives the best test, but restored production data must be protected like production. Restrict access to the test environment and remove it when the drill is complete." },
    ],
  },
  "mean-time-to-recovery-mttr": {
    sections: [
      {
        heading: "Calculating MTTR from incident records",
        body: [
          "MTTR is an average across incidents. Suppose a team had four recovery events last year that took 40 minutes, 2 hours, 90 minutes and 50 minutes from detection to restored service. Adding them gives 300 minutes; dividing by four gives an MTTR of 75 minutes. That figure describes past performance, not a promise.",
          "The definition of start and end matters. Some teams start the clock when the problem began, others when it was detected or acknowledged. Some stop it when service is restored, others when the root cause is fixed. Pick one definition, write it down and apply it consistently, or comparisons over time become meaningless.",
        ],
        bullets: [
          "Agree when the clock starts.",
          "Agree when the clock stops.",
          "Average across a meaningful number of incidents.",
        ],
      },
      {
        heading: "Breaking recovery time into stages",
        body: [
          "A single MTTR number hides where time goes. Breaking each incident into detection, decision, restore and validation usually shows that the restore itself is only part of the story. Detection may take hours if alerts are missing. Deciding which backup to use may stall without clear history. Validation may drag if no one knows what correct looks like.",
          "Several Data Safeguard features map onto these stages: email alerts on failures shorten detection for backup problems, Backup History helps choose a restore point, and the Restore Guide supports the restore step. Measure each stage in your drills, then improve the slowest one first.",
        ],
        bullets: [
          "Detection: how long until someone knows.",
          "Decision: choosing the restore point.",
          "Restore and validation: doing it and confirming it.",
        ],
      },
    ],
    faqs: [
      { q: "Is MTTR the same as mean time to repair?", a: "The abbreviation is used for both, along with mean time to respond and to resolve. They measure different spans, so always state which one a report uses." },
      { q: "Should drills count toward MTTR?", a: "Most teams keep drill timings separate from real incidents, since drills are planned. Drill results are still valuable for predicting how a real recovery would go." },
    ],
  },
  sla: {
    sections: [
      {
        heading: "SLA, SLO and SLI in a backup context",
        body: [
          "These three terms stack together. A service level indicator is a measurement, such as the percentage of scheduled backups that completed successfully in a month. A service level objective is an internal target for that measurement, for example 99 percent of scheduled backups succeed. A service level agreement is a contract with a customer that may include such targets and states what happens if they are missed.",
          "For backups, teams often set internal objectives without any external agreement: backups for production databases succeed every night, and restores are tested quarterly. Writing these down makes expectations clear even if no contract is involved.",
        ],
        bullets: [
          "SLI: what you measure.",
          "SLO: the target for the measurement.",
          "SLA: the contractual promise and its remedies.",
        ],
      },
      {
        heading: "Questions to ask before signing a vendor SLA",
        body: [
          "When a backup or hosting vendor offers an SLA, read what is measured and what is excluded. Does it cover availability of the console, completion of backups, or time to restore? Are scheduled maintenance and customer-caused issues excluded? Is the remedy a service credit, and is it capped? Credits rarely cover the business cost of lost data.",
          "Data Safeguard's Enterprise plan is listed with custom pricing, SSO/SAML, an SLA and onboarding. Specific SLA terms are not published, so contact sales to confirm what an Enterprise SLA covers. Whatever the contract says, your own backup objectives and restore tests remain your best assurance.",
        ],
        bullets: [
          "What exactly is measured?",
          "What is excluded?",
          "What is the remedy, and is it capped?",
        ],
      },
    ],
    faqs: [
      { q: "Do internal teams need SLAs?", a: "Formal agreements are less common internally, but objectives are useful. Agreeing on backup frequency and recovery time with the teams that depend on a database prevents surprises during an incident." },
      { q: "How are SLA percentages turned into time?", a: "Multiply the allowed failure fraction by the period. For example, 99.9 percent monthly availability allows roughly 43 minutes of downtime in a 30-day month. The exact figure depends on how the agreement defines the period." },
    ],
  },
  "data-sovereignty": {
    sections: [
      {
        heading: "Mapping where backup copies actually travel",
        body: [
          "A sovereignty review starts with a simple diagram. Where is the source database hosted? Through which systems does backup data pass when it is read, processed and written? Where is each copy stored, including secondary and offsite copies? Who can access those locations, and from where? Backups often travel further than production data, because offsite copies are deliberately sent elsewhere.",
          "For example, a database hosted in one country might be backed up to storage in another region of a different provider for resilience. That design is sound for disaster recovery, but it may conflict with rules requiring data to stay within a jurisdiction. The review makes that trade-off visible before it becomes a problem.",
        ],
        bullets: [
          "Source location.",
          "Processing path for backup data.",
          "Storage location of every copy.",
          "Who can access each location.",
        ],
      },
      {
        heading: "Questions to bring to your compliance team",
        body: [
          "Sovereignty rules vary by country, sector and contract, so the right answer for your organization should come from your legal or compliance team. Useful questions include which data categories are covered, whether encrypted backups are treated differently, whether short-term processing outside the jurisdiction is allowed, and how deletion obligations apply to older backups.",
          "Data Safeguard gives each organization a dedicated, isolated database and encrypts data at rest with AES-256-GCM. It does not publish region choices, so contact sales to confirm where data is processed and stored. Storage targets in the app include Amazon S3, Google Drive and DigitalOcean, whose own location settings may also be relevant.",
        ],
        bullets: [
          "Which data categories are covered?",
          "Does encryption change the analysis?",
          "How do deletion rules apply to backups?",
        ],
      },
    ],
    faqs: [
      { q: "Does encrypting backups solve sovereignty concerns?", a: "Not necessarily. Some rules focus on where data is stored or who could be compelled to access it, regardless of encryption. Consult your compliance team rather than assuming encryption is sufficient." },
      { q: "Should sovereignty requirements be in the backup policy?", a: "Yes. Recording which sources have location requirements and where their backups may go prevents a well-meaning change, such as adding an offsite copy, from creating a violation." },
    ],
  },
  droplet: {
    sections: [
      {
        heading: "Layers of protection for a Droplet workload",
        body: [
          "Think of a Droplet as three layers. The server layer is the operating system and installed software. The application layer is code and configuration. The data layer is databases and uploaded files. Disk images and snapshots capture the server layer well, and some of the others with it, but they are coarse and tied to the provider.",
          "A layered plan protects each in the way that suits it. Server configuration is best kept as scripts or infrastructure-as-code in a repository. Application code belongs in version control and its backups. Databases need consistent, application-aware backups on their own schedule. Treating everything as one disk image misses those differences.",
        ],
        bullets: [
          "Server layer: images and configuration scripts.",
          "Application layer: repositories.",
          "Data layer: database backups on their own schedule.",
        ],
      },
      {
        heading: "Rebuilding a Droplet after a failure: an example",
        body: [
          "Suppose a Droplet hosting a web application and a PostgreSQL database is accidentally destroyed. The team creates a new Droplet, runs its provisioning scripts to install software, deploys the application from its repository, and then restores the database from the most recent backup. Finally, they update DNS or a reserved IP to point at the new server.",
          "Data Safeguard lists DigitalOcean as a source, and DigitalOcean also appears as a storage target in the app. It supports PostgreSQL, MySQL and MongoDB and GitHub repositories, with scheduled backups and retention per project. Keeping backups of the database and repository separate from the Droplet itself means losing the server does not mean losing the data.",
        ],
        bullets: [
          "Provision a new Droplet.",
          "Deploy code from the repository.",
          "Restore the database and repoint traffic.",
        ],
      },
    ],
    faqs: [
      { q: "Should Droplet backups and database backups run at the same time?", a: "Not necessarily. Database backups often need more frequent schedules than disk images. If both run, stagger them to avoid competing for disk and network on the same server." },
      { q: "What happens to snapshots if the DigitalOcean account is lost?", a: "Snapshots stored in the account are lost with it. Independent copies held under different credentials protect against that scenario." },
    ],
  },
  "managed-database": {
    sections: [
      {
        heading: "What the provider's backups cover, and what they miss",
        body: [
          "Most managed database services take automatic backups and many offer restores to an earlier time. Those features handle common failures well. But they sit inside the same provider account, use the provider's retention limits, and are often deleted when the database cluster itself is deleted. A mistaken deletion of the cluster, a billing problem that suspends the account or a compromised admin login can remove both the database and its built-in backups.",
          "Independent backups address those cases. They live under different credentials, sometimes with a different provider, and follow retention you choose. They also give you a portable copy if you ever want to move to another service.",
        ],
        bullets: [
          "Provider backups: convenient and fast to restore.",
          "Often limited retention and tied to the cluster.",
          "Independent copies survive account-level problems.",
        ],
      },
      {
        heading: "Setting up independent backups for a managed database",
        body: [
          "Start by creating a dedicated database user with read-only access to the data you need to back up. Allow the backup service to connect, which on many managed services means adding its addresses to a trusted sources list. Then choose a schedule that complements the provider's own backups, for example a nightly independent copy with longer retention.",
          "Data Safeguard supports MySQL, PostgreSQL and MongoDB as sources and has a Databases area for adding them. Credentials are write-only once saved and encrypted at rest with AES-256-GCM. Set the cron schedule and retention per project, and rely on email alerts if a scheduled copy fails, for example after a password rotation on the managed service.",
        ],
        bullets: [
          "Create a dedicated read-only backup user.",
          "Allow the backup service through network rules.",
          "Choose a schedule and retention that complement the provider's.",
        ],
      },
    ],
    faqs: [
      { q: "Will independent backups affect managed database performance?", a: "Reading the data adds some load, as with any backup. Scheduling during quieter hours, or reading from a replica where the service provides one, limits the impact." },
      { q: "Do I still need restore tests if the provider handles backups?", a: "Yes. Test both the provider's restore and your independent copy, since each might be needed in a different scenario." },
    ],
  },
  "connection-string": {
    sections: [
      {
        heading: "Breaking down a connection string",
        body: [
          "Take a typical URI-style string: postgresql://backup_user:secret@db.example.internal:5432/shop?sslmode=require. The scheme names the database type. Next come the username and password, then the host and port. After the slash is the database name, and after the question mark are options, here requiring an encrypted connection. MongoDB and MySQL use similar formats with their own options.",
          "Reading strings this way helps when troubleshooting. A failure to resolve the host points to DNS or a typo. A refused connection suggests the port or firewall. An authentication error points to the user or password. A TLS error points to the options.",
        ],
        bullets: [
          "Scheme: database type.",
          "Credentials, host and port.",
          "Database name and options such as TLS.",
        ],
      },
      {
        heading: "Common mistakes with connection strings",
        body: [
          "The most common mistake is pasting a string with an administrator account because it was the one at hand. Backups need read access only, and an admin credential in a backup tool widens the impact of any leak. Another is leaving out TLS options, so data travels unencrypted. A third is storing the string in a shared document or chat message where it is copied and forgotten.",
          "In Data Safeguard, credentials are write-only: once saved, they cannot be read back from the app, and data at rest is encrypted with AES-256-GCM. That means the connection string should be entered directly from a secure source and, when it changes, replaced rather than edited. Keep the original in your team's secrets manager.",
        ],
        bullets: [
          "Use a dedicated least-privilege user.",
          "Require encrypted connections where supported.",
          "Never share strings in chat or documents.",
        ],
      },
    ],
    faqs: [
      { q: "Can a connection string point at a replica instead of the primary?", a: "Yes. Using a replica's host, or options that prefer secondaries, directs backup reads away from the primary. Check that the replica is not lagging significantly before relying on it." },
      { q: "What should happen to a connection string when someone leaves the team?", a: "If they had access to the credential, rotate the password and update the stored string. Write-only storage in the backup tool helps, but people may have seen the value elsewhere." },
    ],
  },
  "service-account": {
    sections: [
      {
        heading: "Creating a service account for backups: an example",
        body: [
          "A team wants to back up an Amazon S3 bucket. Rather than using an engineer's access keys, they create an identity named backup-reader with a policy that only allows listing and reading the bucket. They generate a key for it, store the key in their secrets manager, and enter it into the backup tool. The account has no console login and no permission to delete or write.",
          "Six months later the engineer who set it up leaves the company. Nothing breaks, because the backup never depended on their personal account. The team rotates the key as part of offboarding, updates it in the backup tool, and records the change.",
        ],
        bullets: [
          "Name the account for its purpose.",
          "Grant read-only access to specific resources.",
          "Store keys in a secrets manager.",
        ],
      },
      {
        heading: "Service accounts versus other identities",
        body: [
          "A service account is an identity for software. A user account is for a person and is usually protected with interactive sign-in and multi-factor authentication. An API token is a credential, which may belong to either. A shared login is a user account used by several people, which defeats auditing and should be avoided.",
          "Data Safeguard keeps human access separate through member invites, per-role permissions and Google OAuth SSO, with every action recorded in the audit log. Source credentials, such as a service account key for Amazon S3 or a database user, are stored write-only and encrypted at rest. Keeping these two kinds of identity separate makes reviews and offboarding simpler.",
        ],
        bullets: [
          "Service account: software identity.",
          "User account: personal identity.",
          "Token: a credential either can hold.",
        ],
      },
    ],
    faqs: [
      { q: "How often should service account keys be rotated?", a: "Follow your organization's policy, and rotate immediately if a key may have been exposed or someone with access leaves. Rotation is easiest when only one system uses each key." },
      { q: "Can one service account serve several backup sources?", a: "It can, but separate accounts per source limit the damage if one key leaks and make access reviews clearer." },
    ],
  },
  "api-token": {
    sections: [
      {
        heading: "Scoping a token for a backup integration",
        body: [
          "Consider backing up GitHub repositories. A token with full account access would work, but it could also delete repositories, change settings and read unrelated data. A better token is limited to reading the repositories that need protecting, has an expiry date, and belongs to an identity created for the purpose rather than to an individual.",
          "The narrower the scope, the less a leak can do. Many platforms now offer fine-grained tokens that can be restricted to specific resources and permissions. Choosing those over broad classic tokens is one of the simplest security improvements available for backup integrations.",
        ],
        bullets: [
          "Read-only permissions where possible.",
          "Limited to the resources being backed up.",
          "An expiry date and a named owner.",
        ],
      },
      {
        heading: "Planning for token expiry and rotation",
        body: [
          "Tokens with expiry dates are safer, but they introduce a predictable failure: the day the token expires, scheduled backups stop. Teams handle this by tracking expiry dates in a calendar or ticket system and rotating a week or two before. They also make sure failure alerts reach someone who can act.",
          "In Data Safeguard, tokens and other credentials are write-only once saved, so rotation means generating a new token and entering it in place of the old one. Email alerts on failures will flag a run that fails after expiry, and the audit log records who updated the credential, which helps when reviewing access later.",
        ],
        bullets: [
          "Track expiry dates.",
          "Rotate ahead of expiry.",
          "Confirm the next run succeeds after rotation.",
        ],
      },
    ],
    faqs: [
      { q: "Should API tokens be stored in environment variables?", a: "Environment variables are common for applications, but they can leak through logs or debugging tools. A secrets manager is safer for storage, and backup tools should hold tokens in encrypted, write-only fields." },
      { q: "How do I know which tokens are still in use?", a: "Many platforms show a token's last-used date. Reviewing that periodically and revoking unused tokens reduces the number of credentials an attacker could find." },
    ],
  },
  "weekly-digest": {
    sections: [
      {
        heading: "Reading a digest in five minutes",
        body: [
          "A digest is most useful when someone reads it with a few specific questions. Did every source run as scheduled this week? Were there failures, and were they resolved? Is storage use growing faster than expected? Did anything unusual happen, such as a new source added or a schedule changed? Answering those takes minutes and catches problems that slip between individual alerts.",
          "For example, a digest might show that one database's backups have grown steadily for four weeks. No single run failed, so no alert fired, but at that rate the storage quota will be reached next month. The digest turns a future outage into a planning task.",
        ],
        bullets: [
          "All sources ran as scheduled?",
          "Failures resolved?",
          "Storage growth on track?",
          "Unexpected changes?",
        ],
      },
      {
        heading: "Digests, reports and alerts compared",
        body: [
          "Alerts are immediate and narrow: they say something failed right now. Digests are periodic and broad: they summarize a week so trends become visible. Reports are on-demand or scheduled documents, often used for audits, reviews or management updates. Each has a different audience and cadence, and a healthy setup uses all three.",
          "Data Safeguard sends email alerts on failures and storage-quota warnings, a weekly digest, and supports reports and scheduled reports. A practical approach is to send failure alerts to the on-call engineer, the weekly digest to the team lead, and a scheduled report to anyone who needs a periodic record for audit preparation.",
        ],
        bullets: [
          "Alerts: on-call engineer.",
          "Weekly digest: team lead or owner.",
          "Scheduled reports: reviewers and auditors.",
        ],
      },
    ],
    faqs: [
      { q: "What if nobody reads the digest?", a: "Then it provides little value. Assign a named owner, add a short weekly review to an existing meeting, or adjust recipients until the digest reaches someone who will act on it." },
      { q: "Should a digest show successful runs as well as failures?", a: "Yes. Seeing successes confirms that every source is still covered. A source that silently stops being scheduled may not produce failures at all." },
    ],
  },
  alerting: {
    sections: [
      {
        heading: "Designing an alert that people act on",
        body: [
          "A good alert answers three questions in its first line: what broke, how serious it is, and what to do first. Compare a vague message such as job error with a clear one: nightly backup of the orders database failed at 02:14 because authentication was rejected; check the stored credentials. The second saves minutes of investigation at the worst possible time.",
          "Routing matters as much as wording. Alerts should reach someone who can fix the problem, during the hours when they can fix it. A failure alert sent to a shared inbox nobody watches is effectively no alert at all.",
        ],
        bullets: [
          "State what failed and when.",
          "Include the likely cause where known.",
          "Send it to someone who can act.",
        ],
      },
      {
        heading: "Mapping alerts to backup risks",
        body: [
          "Each alert should exist because of a specific risk. Job failures risk a widening recovery point gap. Approaching storage limits risk future jobs failing. Missed runs, where a job never started, risk silent gaps that a failure alert would never catch. Listing risks first and then choosing alerts keeps the set focused and avoids noise.",
          "Data Safeguard provides email alerts on failures, storage-quota warnings and a weekly digest. Those cover failures and capacity directly. The digest helps catch quieter issues, such as a source no longer running. For an escalation path beyond email, document who is responsible when an alert is not acknowledged.",
        ],
        bullets: [
          "Failure alerts: recovery point gaps.",
          "Quota warnings: capacity problems.",
          "Digest review: silent or missing runs.",
        ],
      },
    ],
    faqs: [
      { q: "Should warnings and failures go to the same people?", a: "Often not. Failures may need prompt action from whoever is on call, while capacity warnings can go to the owner who plans storage and plans. Splitting them reduces noise for both." },
      { q: "How do I test that alerts work?", a: "Trigger a controlled failure, such as pointing a test job at a wrong password, and confirm the alert arrives where expected and is understood by the recipient." },
    ],
  },
  organization: {
    sections: [
      {
        heading: "Deciding how many organizations you need",
        body: [
          "Most companies need one organization for their own backups. Separate organizations make sense when the data, people and billing should be fully separated, for example a group of companies that operate independently, or an agency managing backups on behalf of distinct clients. If the separation needed is only between teams or environments, projects within one organization are usually simpler.",
          "A useful test is to ask: should anyone ever see both sets of data in the same view? If the answer is no, and billing is separate too, separate organizations fit. If the answer is yes for administrators, projects with role-based permissions are the better match.",
        ],
        bullets: [
          "Separate billing and data: separate organizations.",
          "Separate teams or environments: projects.",
          "Shared administrators: usually one organization.",
        ],
      },
      {
        heading: "Organization-level settings to review early",
        body: [
          "When an organization is set up, a few decisions shape everything that follows. Who are the owners and administrators? Which sign-in method will members use? Which plan fits the expected number of databases, members and storage? Settling these early avoids awkward migrations later.",
          "In Data Safeguard, each organization has a dedicated, isolated database. Members join by invite, permissions are set per role through Access Control, and Google OAuth SSO is available, with SSO/SAML on the Enterprise plan. Plan & Usage shows limits such as the Free plan's 3 databases, 10 GB and 3 members, or the Pro plan's 15 databases, 250 GB and 15 members.",
        ],
        bullets: [
          "Owners and administrators.",
          "Sign-in method.",
          "Plan limits for databases, storage and members.",
        ],
      },
    ],
    faqs: [
      { q: "Can data be moved between organizations?", a: "Because each organization is isolated, moving data is not a simple setting. Contact sales to confirm options before planning a structure that might need it." },
      { q: "Who should own the organization?", a: "Ideally more than one trusted person, so access is not lost if someone leaves. Use named personal accounts rather than a shared login so the audit log stays meaningful." },
    ],
  },
  "project-workspace": {
    sections: [
      {
        heading: "Three ways to structure projects",
        body: [
          "There is no single correct layout, but three patterns cover most teams. By environment: production, staging and development each get a project, so production can have stricter schedules and longer retention. By product or service: each application gets a project containing its databases and repositories. By client: agencies give each customer a project, keeping schedules and access separate.",
          "Teams often combine patterns, such as one project per service for production and a single shared project for all non-production sources. Choose the structure that matches how you will want to answer the question: which backups belong to this?",
        ],
        bullets: [
          "By environment.",
          "By product or service.",
          "By client, for agencies.",
        ],
      },
      {
        heading: "Projects as the unit of backup policy",
        body: [
          "Because schedules and retention are set per project in Data Safeguard, a project is effectively a backup policy with a name. That makes it worth grouping sources with similar needs together. Putting a critical payments database and a throwaway test database in the same project forces them to share a policy that suits neither.",
          "A simple exercise is to list every source with its required backup frequency and history depth, then group those with matching values. Each group becomes a project. Review the grouping when new sources are added, and use the audit log to see who changed a project's schedule or retention.",
        ],
        bullets: [
          "List sources with frequency and history needs.",
          "Group matching needs into projects.",
          "Review when sources are added.",
        ],
      },
    ],
    faqs: [
      { q: "How many projects is too many?", a: "When nobody can say which project a source belongs to without searching, there are probably too many. Fewer, well-named projects are easier to review than many near-identical ones." },
      { q: "Should project names include the environment?", a: "Yes, if you separate by environment. Names such as payments-production make it obvious which backups matter most during an incident." },
    ],
  },
  "member-invite": {
    sections: [
      {
        heading: "An onboarding flow for a new team member",
        body: [
          "A new engineer joins and needs to check backup history and run through restore drills. The administrator invites them by email with a role that allows viewing backups and history but not changing schedules or deleting data. The engineer accepts, signs in, and can see what they need from day one. A month later, after shadowing on-call duty, their role is raised to one that can manage schedules.",
          "Starting with the least access needed and widening it deliberately is easier than trimming access later. Each change is a conscious decision with a reason, rather than a default that nobody remembers granting.",
        ],
        bullets: [
          "Invite with the minimum role needed.",
          "Widen access as responsibilities grow.",
          "Record why each change was made.",
        ],
      },
      {
        heading: "Offboarding and periodic access reviews",
        body: [
          "Invites get attention; removals often do not. When someone leaves or changes teams, their access to backups should be removed or reduced promptly. Backup systems hold copies of sensitive data, so a forgotten account is a real risk. A quarterly review of every member and role catches anything missed.",
          "Data Safeguard supports member invites, per-role permissions managed in Access Control and a Members area, with all activity recorded in the audit log. Plans include member limits, such as 3 on Free, 15 on Pro and 50 on Business, which also makes removing inactive members worthwhile. During a review, also rotate any shared source credentials the departing person may have seen.",
        ],
        bullets: [
          "Remove access on the person's last day.",
          "Review members and roles quarterly.",
          "Rotate source credentials they may have handled.",
        ],
      },
    ],
    faqs: [
      { q: "What if an invite goes to the wrong email address?", a: "Revoke or remove it as soon as you notice, before it is accepted if possible, and check the audit log to confirm no access was used." },
      { q: "Should contractors receive invites?", a: "They can, with roles limited to what their work needs and access removed when the engagement ends. Their activity is recorded in the audit log like any other member." },
    ],
  },
};

type More = { section: Section; faq: FAQ };
const more: Record<string, More> = {
  "consistent-backup": {
    section: {
      heading: "Consistency checks to add to your policy",
      body: [
        "A policy can turn consistency from an assumption into something checked. After a restore test, compare a few relationships the application depends on: orders without customers, invoices without line items, or child documents pointing at missing parents. Queries like these take minutes to write and run, and they catch the kind of half-captured state that a successful job status would never reveal.",
        "Record which checks apply to each source and who runs them. For systems spread across several databases, also note whether they are backed up at the same moment or at different times, because cross-database consistency usually needs coordinated schedules or application support.",
      ],
      bullets: ["Orphan-row queries after restores.", "Totals that should balance.", "Notes on cross-database timing."],
    },
    faq: { q: "Can a backup be consistent if the application caches data elsewhere?", a: "The database copy can be consistent while a cache or queue holds changes not yet written. On restore, those in-flight changes are lost. Design the application so the database is the source of truth, and treat caches as rebuildable." },
  },
  "point-in-time-recovery": {
    section: {
      heading: "Common misconceptions about PITR",
      body: [
        "One misconception is that PITR removes the need for regular base backups. In practice, replay time grows with the distance from the base backup, so a week-old base with a week of logs can take a long time to restore. Regular base backups keep recovery time reasonable. Another is that PITR protects against losing the whole provider account, when both bases and logs often live in that same account.",
        "A third misconception is that choosing the target time is easy. Under pressure, teams often do not know the exact second a mistake happened. Application logs and audit trails help pinpoint it, so keep them with the same care as the backups.",
      ],
      bullets: ["Base backups still matter for restore speed.", "Logs and bases may share one account.", "Finding the exact target time needs good logs."],
    },
    faq: { q: "Is PITR useful if mistakes are usually noticed days later?", a: "It can be, provided the log archive and base backups reach back that far. If they do not, longer retention of daily backups may be a simpler way to cover late discoveries." },
  },
  "write-ahead-log": {
    section: {
      heading: "Misconceptions about the WAL",
      body: [
        "A common belief is that because every change is in the WAL, data can always be recovered from it. In reality, segments are recycled once they are no longer needed, unless archiving is configured. Another is that WAL archiving alone is a backup. Without a base backup to replay onto, the archived log has nothing to apply to.",
        "Teams also sometimes assume that faster disks remove WAL concerns. Write-heavy workloads still generate large volumes of log, and archive storage, network transfer and retention all need planning. Treat WAL as part of capacity planning. It is more than a database internal.",
      ],
      bullets: ["Segments are recycled without archiving.", "An archive needs a base backup.", "WAL volume belongs in capacity plans."],
    },
    faq: { q: "Does a logical dump include the WAL?", a: "No. A logical dump reads the current data and writes it out as statements or a custom format. It does not include log files, which is why dumps restore to the moment they were taken." },
  },
  "binary-log": {
    section: {
      heading: "Binlog settings to review in a backup policy",
      body: [
        "Several MySQL settings affect whether binlogs are useful for recovery. Whether binary logging is enabled at all is the first. The format, retention period and maximum file size come next. Some setups also require a unique server identifier and settings for transaction identifiers that make replication and replay easier to manage.",
        "Write the current values into your backup documentation and review them after upgrades, since defaults change between versions. If your recovery plan depends on binlogs, an unnoticed change to retention could quietly shorten the window you think you have.",
      ],
      bullets: ["Logging enabled and format chosen.", "Retention and file size.", "Values documented and reviewed after upgrades."],
    },
    faq: { q: "Do binlogs contain sensitive data?", a: "Yes. Row-format logs contain the actual values written, so they should be protected like the database itself, with access control and encryption wherever they are stored or archived." },
  },
  oplog: {
    section: {
      heading: "Applying the oplog window to your schedule",
      body: [
        "If your plan includes oplog replay, the backup schedule and the oplog window must fit together. A simple rule is that the window should comfortably exceed the interval between backups, with margin for busy periods such as bulk imports or migrations that generate many entries quickly.",
        "Check the window regularly rather than once. As write volume grows, the same oplog size covers fewer hours. When the window shrinks toward the backup interval, either increase the oplog size or run backups more often. Note the decision and the date in your documentation.",
      ],
      bullets: ["Window larger than the backup interval.", "Margin for heavy write periods.", "Re-check as traffic grows."],
    },
    faq: { q: "Is the oplog included in a normal dump?", a: "Not by default. Some dump tools can capture oplog entries written during the dump to make a consistent snapshot, but that is a short slice, not the full history." },
  },
  "replica-set": {
    section: {
      heading: "Restoring into a replica set",
      body: [
        "Restores are more involved with replication. Restoring a backup onto the primary while secondaries are running will replicate the restored data, which is usually what you want, but large restores can generate heavy replication traffic. Some teams instead restore to a single standalone server, validate it, and then rebuild the replica set from that server.",
        "Whichever approach you choose, write it into the restore procedure and practice it. Replica sets add steps such as reconfiguring members and checking that every member has caught up, and these are easy to forget under pressure.",
      ],
      bullets: ["Decide: restore in place or rebuild from one server.", "Watch replication traffic during large restores.", "Confirm all members have caught up."],
    },
    faq: { q: "Do all members of a replica set need to be backed up?", a: "No. Members hold the same data, so backing up one healthy member is normally enough. Back up a different member if the usual one is unavailable." },
  },
  "database-dump": {
    section: {
      heading: "Common dump mistakes to avoid",
      body: [
        "Several mistakes recur. Running a dump without a consistent snapshot option on a busy database captures tables at different times. Dumping only the data and forgetting stored procedures, functions or triggers leaves an incomplete restore. Writing the dump to the same disk as the database means one disk failure loses both.",
        "Another mistake is never opening a dump file. Glancing at the size and first lines of a recent dump, and occasionally restoring it, catches problems such as truncated files or empty tables long before an incident does.",
      ],
      bullets: ["Use a consistent snapshot option.", "Include routines and triggers when needed.", "Store dumps away from the source disk."],
    },
    faq: { q: "Should dumps include the schema and the data together?", a: "Usually yes, so a single file can rebuild the database. Some teams also keep schema-only dumps for quick comparison and review of structure changes." },
  },
  "git-mirror": {
    section: {
      heading: "Updating and checking a mirror",
      body: [
        "If you keep a mirror, update it on a schedule and check that updates succeed. A mirror that silently stopped updating months ago gives a false sense of safety. A simple check is to compare the latest commit on the main branch in the mirror with the remote after each update.",
        "It is also worth running Git's integrity check against a mirror occasionally. It walks the object database and reports missing or damaged objects, catching storage problems before the mirror is needed.",
      ],
      bullets: ["Schedule mirror updates.", "Compare the latest commit with the remote.", "Run integrity checks occasionally."],
    },
    faq: { q: "Can a mirror be used to move a repository to another host?", a: "Yes. Pushing a mirror to a new empty repository copies all branches and tags, which is a common way to migrate between hosting services." },
  },
  "repository-backup": {
    section: {
      heading: "What lives outside the Git history",
      body: [
        "A repository on a hosting service is more than its commits. Issues, pull request discussions, wikis, release notes, project boards and settings such as branch protection and webhooks are stored by the host, not in Git. Large files may be held by a separate storage service and referenced only by pointers in the history.",
        "When planning repository backups, list which of these your team relies on. For some, the host's export features help. For others, a documented record of settings is enough. Contact sales to confirm what a Data Safeguard repository backup includes beyond the Git data itself.",
      ],
      bullets: ["Issues and pull request discussions.", "Wikis and releases.", "Settings, webhooks and large-file storage."],
    },
    faq: { q: "Do repository backups need encryption?", a: "Yes. Source code often contains business logic, configuration and sometimes secrets. Data Safeguard encrypts data at rest with AES-256-GCM." },
  },
  "offsite-backup": {
    section: {
      heading: "Adding an offsite copy to an existing setup",
      body: [
        "Many teams start with backups next to production and add offsite later. Begin with the most important sources. Choose a destination under a different account, ideally with a different provider. Use separate credentials with only the rights the backup needs, and set retention that fits the purpose of the offsite copy, often longer than local copies.",
        "Then test it. Download a backup from the offsite location and restore it somewhere neutral, timing how long the transfer takes. That number belongs in your recovery plan.",
      ],
      bullets: ["Start with critical sources.", "Use separate credentials and accounts.", "Time an offsite restore."],
    },
    faq: { q: "Does an offsite copy need the same retention as the local one?", a: "Not necessarily. Many teams keep fewer recent copies locally for speed and longer history offsite for resilience. Choose based on what each copy is meant to protect against." },
  },
  "air-gapped-backup": {
    section: {
      heading: "Restoring from an air-gapped copy",
      body: [
        "Restoring from isolated media is slower by design. Someone must retrieve the medium, connect it to a clean system, check it and copy data back. Time each of those steps in a drill, because they usually take longer than an online restore and may involve people outside the engineering team.",
        "Make sure the restore environment itself is trustworthy. After a ransomware incident, connecting an isolated copy to a compromised network can undo the protection the air gap provided. Plan a clean system for the restore in advance.",
      ],
      bullets: ["Retrieve and check the medium.", "Restore onto a known-clean system.", "Time the whole process in drills."],
    },
    faq: { q: "Is an air-gapped copy worth it for small teams?", a: "A simple version often is: a periodic encrypted download kept offline by a named person. It costs little and covers the worst case where online copies are lost." },
  },
  "immutable-backup": {
    section: {
      heading: "Immutable versus offsite and air-gapped",
      body: [
        "These three terms describe different protections. Immutable means a copy cannot be changed or deleted for a set time. Offsite means it is stored in a different location. Air-gapped means it has no network path from production. A copy can have any combination: an immutable copy in the same account is protected from deletion but not from account loss.",
        "Strong policies often layer them. For example, recent backups are immutable for a short period, a periodic copy goes offsite under separate credentials, and an occasional copy is kept offline.",
      ],
      bullets: ["Immutable: cannot be altered.", "Offsite: different location.", "Air-gapped: unreachable from the network."],
    },
    faq: { q: "Does immutability increase storage costs?", a: "It can, because locked backups cannot be removed early. Size lock periods carefully and include them in storage planning." },
  },
  ransomware: {
    section: {
      heading: "Recovering cleanly after an attack",
      body: [
        "Restoring data is only part of recovery. Before bringing systems back, teams usually rebuild servers from known-good images, rotate every credential that may have been exposed, and confirm the attackers' access has been removed. Restoring data onto a still-compromised system invites a second attack.",
        "Restored data should be checked too. Choose a backup from before the suspected intrusion, scan it where practical, and validate key records with the business. Data Safeguard's audit log can help reconstruct who did what in the backup system during the incident window.",
      ],
      bullets: ["Rebuild systems before restoring data.", "Rotate exposed credentials.", "Validate restored data with the business."],
    },
    faq: { q: "Can attackers use backup credentials?", a: "If they find them, yes. Write-only credential storage, as in Data Safeguard, means saved credentials cannot be read back from the app, which reduces one route to exposure." },
  },
  "data-loss": {
    section: {
      heading: "A data loss response checklist",
      body: [
        "When loss is suspected, stop further damage first: pause the script, disable the integration or block the user causing it. Next, preserve evidence such as logs before they rotate. Then identify the most recent good backup and restore it to a separate environment, rather than overwriting production immediately.",
        "Finally, decide how to merge recovered data with production and who needs to be informed. Afterwards, hold a short review: how was the loss detected, how long did recovery take, and what would shorten it next time.",
      ],
      bullets: ["Stop the cause.", "Preserve logs.", "Restore to a separate environment first.", "Review and improve."],
    },
    faq: { q: "Should we restore over production straight away?", a: "Usually not. Restoring to a separate environment first lets you confirm the backup is the right one and recover only what was lost, without discarding valid changes made since." },
  },
  "data-corruption": {
    section: {
      heading: "Corruption versus loss and breaches",
      body: [
        "Corruption differs from data loss because the records still exist, which makes it harder to notice. It differs from a breach because nothing was exposed. Its response is also different: rather than restoring everything, teams often repair only the affected records by comparing them with a clean backup.",
        "That comparison works best when backups are easy to restore into a separate environment and when the team knows which records were affected. Keeping application logs alongside backups makes the investigation faster.",
      ],
      bullets: ["Records exist but are wrong.", "Often repaired selectively.", "Clean backups provide the reference."],
    },
    faq: { q: "Can automated verification detect corruption?", a: "It can detect a damaged or incomplete backup file. It cannot tell whether the data inside was correct at the time, which needs application-level checks." },
  },
  "backup-rotation": {
    section: {
      heading: "Common rotation mistakes",
      body: [
        "A frequent mistake is a rotation that is too short for how problems are actually discovered. If issues are often noticed after a fortnight, a seven-day rotation leaves nothing clean. Another is rotating without monitoring, so failed runs leave gaps that the rotation then pushes further back.",
        "A third is applying the same rotation to every source. A critical database and a test system rarely need the same history, and treating them alike wastes storage on one and shortchanges the other.",
      ],
      bullets: ["Match depth to discovery time.", "Monitor for failed runs.", "Vary rotation by source importance."],
    },
    faq: { q: "How do I choose the rotation length?", a: "Look at past incidents and how long they took to notice, then add margin. Combine that with storage limits and business needs for older reference copies." },
  },
  "gfs-rotation": {
    section: {
      heading: "GFS versus simple daily retention",
      body: [
        "Simple daily retention keeps every day for a set number of days. It is easy to understand and gives complete recent history, but reaching far back requires many copies. GFS gives up some detail in older periods in exchange for a much longer reach with the same storage.",
        "For a team that mostly needs last week's data, simple retention may be enough. For one that sometimes needs last quarter's state, GFS is usually more economical. Some teams start simple and adopt GFS when storage starts to matter.",
      ],
      bullets: ["Daily retention: dense, short reach.", "GFS: sparse older copies, long reach.", "Pick based on how far back you need to go."],
    },
    faq: { q: "Does GFS change how restores work?", a: "No. Each kept backup is still a complete copy that restores in the usual way. GFS only decides which copies are kept." },
  },
  pruning: {
    section: {
      heading: "Common pruning misconceptions",
      body: [
        "One misconception is that pruning is just housekeeping and safe to ignore. When pruning fails, storage fills and new backups eventually fail too. Another is that pruning only removes old backups. A bug or misconfigured rule can remove recent ones, which is why changes to retention deserve review.",
        "It is also sometimes assumed that pruned data is gone everywhere. Copies may persist in downloads, other storage or older offsite copies, which matters for data deletion obligations.",
      ],
      bullets: ["Pruning failures cause backup failures.", "Rule changes deserve review.", "Pruned data may exist elsewhere."],
    },
    faq: { q: "How can I see what pruning removed?", a: "Check the backup history and any activity records. In Data Safeguard, the audit log records user activity, which helps when reviewing manual deletions and settings changes." },
  },
  compression: {
    section: {
      heading: "Compression, encryption and deduplication together",
      body: [
        "Order matters when these are combined. Compression should come before encryption, because encrypted data looks random and will not compress. Deduplication also works best before encryption, for the same reason. A typical pipeline therefore reads data, deduplicates or compresses it, then encrypts it before storage.",
        "If you add your own processing before handing files to a backup system, avoid encrypting first and expecting further savings later. Keep the pipeline simple enough that a restore can reverse each step reliably.",
      ],
      bullets: ["Compress before encrypting.", "Deduplicate before encrypting.", "Keep each step reversible."],
    },
    faq: { q: "Can compression hide data corruption?", a: "A damaged compressed file usually fails to decompress, which makes corruption obvious rather than hidden. Checksums help detect damage before a restore is attempted." },
  },
  deduplication: {
    section: {
      heading: "Common misconceptions about deduplication",
      body: [
        "One misconception is that deduplicated backups are fragile by nature. They concentrate risk in shared chunks, so good systems protect those chunks with checksums and regular integrity checks. Another is that savings are predictable. Ratios depend heavily on how data changes and how it is formatted, and can drop sharply when data is encrypted or compressed before deduplication.",
        "Finally, deduplication does not replace retention planning. It makes each extra copy cheaper, but it does not decide how long copies should be kept.",
      ],
      bullets: ["Shared chunks need integrity checks.", "Savings vary with data type.", "Retention decisions still matter."],
    },
    faq: { q: "Does deduplication slow down restores?", a: "It can, because a file may be rebuilt from chunks stored in different places. The effect depends on the system and storage, so time restores in drills." },
  },
  "backup-catalog": {
    section: {
      heading: "Using the catalog during an incident",
      body: [
        "In an incident, the catalog answers the first decision quickly: which backup should we restore? Filter to the affected source, look at the last successful runs before the problem began, and note their sizes. A backup much smaller than its neighbours may be incomplete and is worth checking before restoring.",
        "Record the chosen backup's details in the incident notes. If the restore fails or the data turns out wrong, the team can move to the previous entry without repeating the search.",
      ],
      bullets: ["Filter by source and time.", "Compare sizes with neighbouring runs.", "Record the chosen backup."],
    },
    faq: { q: "Can a catalog show backups that no longer exist?", a: "It can if storage was changed outside the backup system, such as by manual deletion. Periodic reconciliation between catalog and storage catches such mismatches." },
  },
  "backup-job": {
    section: {
      heading: "Jobs versus schedules and policies",
      body: [
        "Three related terms are easy to blur. A policy is the rule: back up this database nightly and keep thirty days. A schedule is the timing part of that rule, often a cron expression. A job is one actual run, with a start time, an outcome and an output.",
        "Keeping them distinct helps when troubleshooting. If one run fails, investigate the job. If runs happen at the wrong time, check the schedule. If you are keeping too much or too little history, revisit the policy.",
      ],
      bullets: ["Policy: what and how long.", "Schedule: when.", "Job: a single run."],
    },
    faq: { q: "Can I run a job outside its schedule?", a: "Many tools allow an on-demand run, useful before risky changes such as migrations. Check what your tool and plan offer, and contact sales to confirm for Data Safeguard." },
  },
  "backup-schedule": {
    section: {
      heading: "Common schedule mistakes",
      body: [
        "Typical mistakes include scheduling into business hours by forgetting the time zone, choosing a frequency that does not meet the agreed recovery point objective, and never revisiting a schedule as data grows. Another is setting a schedule but not alerting on failures, so missed runs go unnoticed.",
        "A short review checklist helps: does the schedule match the RPO, does it fit the backup window, are runs staggered, and are failures alerted? Repeat it whenever a source is added or changes significantly.",
      ],
      bullets: ["Check time zone assumptions.", "Match frequency to RPO.", "Revisit as data grows."],
    },
    faq: { q: "How often should schedules be reviewed?", a: "At least when sources change significantly, and periodically, for example each quarter. The weekly digest can prompt a review when run times drift." },
  },
  "restore-testing": {
    section: {
      heading: "Common reasons restore tests fail",
      body: [
        "When drills fail, the cause is often mundane. The restore tool version does not match the backup. A required extension or user is missing in the target environment. The person running the drill lacks access to the backup files. The procedure refers to a server that no longer exists.",
        "Each of these is cheap to fix once found and expensive to discover during a real incident. Record every failure, fix it, and update the procedure so the next drill starts from a better place.",
      ],
      bullets: ["Tool version mismatches.", "Missing users or extensions.", "Missing access or outdated procedures."],
    },
    faq: { q: "Who should own restore testing?", a: "Assign a named owner who schedules drills and tracks fixes, but rotate who performs them so knowledge spreads across the team." },
  },
  "mean-time-to-recovery": {
    section: {
      heading: "Using MTTR in a backup policy",
      body: [
        "MTTR is most useful alongside a target. If the recovery time objective for a database is two hours and drills average three, the policy needs work. Options include smaller restore units, faster storage access, clearer procedures or more frequent practice.",
        "Report MTTR with context: how many incidents, which systems and which definition. A trend across several quarters tells you more than any single figure.",
      ],
      bullets: ["Compare against the RTO.", "Address the slowest stage.", "Report trends with context."],
    },
    faq: { q: "Can MTTR be misleading?", a: "Yes. A few long incidents can dominate the average, and small numbers of incidents give unstable figures. Look at individual incidents as well as the mean." },
  },
  sla: {
    section: {
      heading: "Common misconceptions about SLAs",
      body: [
        "A common misconception is that an SLA transfers risk to the vendor. In most agreements, the remedy is a service credit, which is small compared with the cost of an outage or lost data. Another is that a high availability percentage means backups are safe; availability of a service and recoverability of your data are different properties.",
        "Treat an SLA as one input. Your own schedules, retention, alerts and restore tests are what determine whether you can recover.",
      ],
      bullets: ["Credits rarely cover real costs.", "Availability is not recoverability.", "Internal objectives still matter."],
    },
    faq: { q: "Should backup SLAs include restore times?", a: "Ideally, if restores are part of the service. Many agreements cover only availability, so ask specifically and contact sales to confirm what an Enterprise agreement includes." },
  },
  "data-sovereignty": {
    section: {
      heading: "Sovereignty versus residency and localization",
      body: [
        "Related terms are often mixed up. Data residency describes where data is physically stored. Data localization usually refers to rules requiring data to stay within a country. Data sovereignty is broader: which laws apply to data and who could be legally compelled to provide access to it.",
        "For backups, all three can matter. A copy might be resident in one country yet held by a provider subject to another country's laws. Your compliance team can tell you which concept your obligations actually rely on.",
      ],
      bullets: ["Residency: where it is stored.", "Localization: rules to keep it in-country.", "Sovereignty: which laws govern access."],
    },
    faq: { q: "Do downloaded backups affect sovereignty?", a: "They can. A backup downloaded to a laptop abroad has moved. Include downloads in your data handling procedures." },
  },
  droplet: {
    section: {
      heading: "Common misconceptions about Droplet protection",
      body: [
        "Some teams assume provider backups of a Droplet are enough for everything on it. They are useful for rebuilding the server but may capture a database in an inconsistent state and are tied to the same account. Others assume a Droplet is disposable and forget that it holds uploaded files or data not stored anywhere else.",
        "List what is unique to each Droplet. Anything that cannot be recreated from code or configuration needs its own backup.",
      ],
      bullets: ["Disk images are not database backups.", "Account loss affects provider snapshots.", "Identify data unique to each Droplet."],
    },
    faq: { q: "Can a database on a Droplet be backed up without stopping it?", a: "Yes, with logical dump tools that read a consistent snapshot while the database runs. Schedule them during quieter hours to reduce load." },
  },
  "managed-database": {
    section: {
      heading: "Misconceptions about managed databases",
      body: [
        "Managed services handle patching, failover and routine backups, which leads some teams to assume the provider is responsible for all recovery. Most providers describe a shared responsibility model: they keep the service running, while customers remain responsible for their data, including mistakes made by their own users and applications.",
        "Another misconception is that high availability means recoverability. Failover protects against hardware faults; it does nothing for a dropped table.",
      ],
      bullets: ["Shared responsibility for data.", "Failover is not recovery from mistakes.", "Check provider retention limits."],
    },
    faq: { q: "What should I check in a provider's backup settings?", a: "Retention length, whether backups survive deletion of the cluster, how restores are performed and how long they take. Document the answers in your backup policy." },
  },
  "connection-string": {
    section: {
      heading: "Connection strings in a backup policy",
      body: [
        "A policy should state which user each source's backups connect as, which host they target, and whether encryption in transit is required. It should also say where the original credential is kept and who may change it.",
        "When infrastructure changes, such as a database moving to a new host, the stored string must be updated. Make that a step in change procedures so backups do not quietly start failing after a migration.",
      ],
      bullets: ["Named backup user per source.", "Target host and TLS requirement.", "Update strings as part of migrations."],
    },
    faq: { q: "Why might a string work locally but fail in a backup tool?", a: "Network rules may block the tool's address, the host name may resolve only inside a private network, or TLS requirements may differ. Check each in turn." },
  },
  "service-account": {
    section: {
      heading: "Common service account mistakes",
      body: [
        "Typical mistakes include granting broad administrator rights for convenience, sharing one account across many unrelated systems, never rotating keys, and losing track of who created an account and why. Each widens the impact of a leaked key.",
        "Keep a simple register: account name, purpose, owner, permissions and last rotation date. Review it with other access reviews.",
      ],
      bullets: ["Avoid admin rights for backup accounts.", "One account per purpose.", "Keep a register with owners."],
    },
    faq: { q: "Should service accounts have console access?", a: "Usually not. Backup service accounts need programmatic access only, and removing console sign-in reduces what a stolen credential can do." },
  },
  "api-token": {
    section: {
      heading: "Tokens versus passwords and keys",
      body: [
        "A password usually opens an account for interactive use. An API token is issued for programmatic access and can often be scoped, given an expiry date and revoked without changing the account password. Access keys for cloud services work similarly, often as an ID and secret pair.",
        "For backup integrations, tokens and keys are generally preferable to passwords because they can be limited and replaced independently.",
      ],
      bullets: ["Passwords: interactive access.", "Tokens: scoped programmatic access.", "Keys: ID and secret pairs for cloud services."],
    },
    faq: { q: "Should each backup source have its own token?", a: "Yes, where practical. Separate tokens make revoking one integration possible without breaking others." },
  },
  "weekly-digest": {
    section: {
      heading: "Using the digest in a backup policy",
      body: [
        "A policy can name the digest as a control: the backup owner reviews it each week and records any follow-up. That small routine provides evidence that backups are monitored, which is useful during internal reviews.",
        "Over time, digests also show trends in run times and storage that support planning conversations about plan limits and retention.",
      ],
      bullets: ["Name a weekly reviewer.", "Record follow-up actions.", "Use trends for planning."],
    },
    faq: { q: "Is a weekly cadence too slow?", a: "For trends, weekly is usually right. Urgent problems should arrive through failure alerts instead, which is why the two work together." },
  },
  alerting: {
    section: {
      heading: "Common alerting mistakes",
      body: [
        "Typical mistakes include alerting on every success, which buries real failures; sending alerts to individuals who have left; and having no plan for alerts during holidays. Another is never testing alerts until an incident shows they were misrouted.",
        "Review alert recipients whenever team membership changes, and keep a short note of who covers alerts during absences.",
      ],
      bullets: ["Do not alert on every success.", "Update recipients when people change roles.", "Plan holiday coverage."],
    },
    faq: { q: "Should backup alerts go to a team address?", a: "A monitored team address avoids depending on one person, but someone must still be responsible for acting. Combine shared delivery with clear ownership." },
  },
  organization: {
    section: {
      heading: "Organizations versus projects and members",
      body: [
        "Three levels are worth keeping apart. An organization is the top boundary for data, billing and membership. Projects group sources within it and carry schedules and retention. Members are people who belong to the organization, with roles that control what they can do.",
        "Mixing these up leads to awkward designs, such as creating organizations for each environment when projects would do.",
      ],
      bullets: ["Organization: top-level boundary.", "Project: policy grouping.", "Member: person with a role."],
    },
    faq: { q: "Does each organization have its own plan?", a: "Plans and usage are shown per organization in Plan & Usage. Contact sales to confirm billing arrangements for several organizations." },
  },
  "project-workspace": {
    section: {
      heading: "Common project setup mistakes",
      body: [
        "Typical mistakes include one giant project holding every source, which forces a single schedule on all of them; vague names that do not say what a project contains; and leaving old projects in place after systems are retired.",
        "A tidy setup is easier to audit and faster to navigate during an incident. Review project structure alongside access reviews.",
      ],
      bullets: ["Avoid one project for everything.", "Use descriptive names.", "Retire projects with their systems."],
    },
    faq: { q: "Can a source move between projects?", a: "Contact sales to confirm. If not, adding the source to the new project and retiring the old entry once history is no longer needed achieves the same result." },
  },
  "member-invite": {
    section: {
      heading: "Common invite mistakes",
      body: [
        "Common mistakes include inviting everyone as an administrator for convenience, inviting personal email addresses instead of work ones, and leaving pending invites open indefinitely. Each makes access harder to control.",
        "Where Google OAuth SSO is used, inviting work addresses keeps sign-in tied to the company identity, which simplifies offboarding.",
      ],
      bullets: ["Avoid default admin roles.", "Use work email addresses.", "Clean up pending invites."],
    },
    faq: { q: "Are pending invites a risk?", a: "They can be if sent to the wrong address or left open long after they are needed. Review and remove stale invites during access reviews." },
  },
};

// Extra closing paragraphs appended to the supplementary section above.
const closing: Record<string, string> = {
  "data-corruption": "A useful habit is to keep a short list of business invariants for each critical database: balances that must reconcile, counts that should only grow, or statuses that must follow a set order. Running those checks against production on a schedule, and against restored copies during drills, turns vague worries about corruption into concrete signals. When a check fails, the date it first failed narrows the search for a clean backup considerably.",
  compression: "When reviewing a backup policy, record the observed compressed size for each source alongside its raw size. Watching that ratio over time is informative. A sudden drop in compression can signal that a table now stores binary blobs or already compressed content, which changes storage forecasts. A sudden jump might mean a table has emptied unexpectedly, which is worth checking before the next backup is pruned away.",
  deduplication: "If you are evaluating a system that deduplicates, ask how it verifies shared chunks, what happens when a chunk is found to be damaged, and how quickly a full restore runs compared with a non-deduplicated copy. Those answers tell you more about real-world safety than headline savings figures. Testing with a sample of your own data gives the most reliable picture of what to expect.",
  "backup-catalog": "For teams writing runbooks, include a short section on reading backup history: where to find it, how to filter by source, and what a healthy pattern of runs looks like. A newcomer who has never seen the history view before an incident will lose valuable minutes learning it under pressure. A screenshot or a brief walkthrough during onboarding removes that delay.",
  "restore-testing": "Keep a simple drill log with the date, source, backup used, time taken for each step, result and follow-up actions. Over a year, that log shows whether recovery is getting faster and whether the same problems keep returning. It also provides useful evidence for internal reviews and for conversations with stakeholders who want to know that backups have actually been proven to work.",
  "mean-time-to-recovery": "It also helps to set expectations with stakeholders. Explaining that recovery of a large database involves downloading, restoring, validating and switching traffic, and sharing realistic drill timings, avoids the assumption that any restore takes a few minutes. When leadership understands where time goes, it becomes easier to justify improvements such as more frequent drills, clearer runbooks or splitting very large databases into smaller, independently recoverable units.",
  sla: "Internally, a lightweight approach works well. Agree a small number of backup objectives with the teams that own each critical system, measure them through backup history and the weekly digest, and review results each quarter. Where objectives are missed, record the reason and the fix. This keeps expectations realistic and gives the organization a clear picture of how dependable its recovery capability really is.",
  "data-sovereignty": "In practice, document for each source whether it carries location requirements, which storage destinations are approved for its backups, and who signed off on that decision. When someone proposes a new storage target or offsite copy, the record makes it easy to check whether the change is allowed. Revisit the record when contracts, regulations or hosting arrangements change, with input from your compliance team.",
  droplet: "A short inventory per Droplet makes this practical: what runs on it, which data is unique, how each piece is backed up, and how to rebuild it. Store the inventory with your runbooks rather than on the Droplet itself. When a server is retired, update the inventory and make sure any unique data has been backed up and retained according to your policy before it is destroyed.",
  "managed-database": "A practical policy entry for a managed database lists the provider's backup settings, the independent backup schedule and retention, the user that independent backups connect as, and the steps to restore from each kind of copy. It also notes which copy to prefer in which scenario: the provider's restore for quick recovery from recent mistakes, and the independent copy when the account or cluster itself is affected.",
  "connection-string": "Testing a connection string before saving it in a backup tool saves time. Connect with the same user, host and options from a machine on a similar network, run a simple read query, and confirm encryption is negotiated if required. Then save it once. Because Data Safeguard stores credentials write-only, a careful test beforehand avoids repeated re-entry while debugging a typo in the host name or options.",
  "service-account": "When onboarding a new backup source, make creating its service account a standard step with a checklist: name it for its purpose, grant only read access to the resources involved, disable interactive sign-in, record an owner, store the secret in the team's secrets manager and enter it once into the backup tool. Following the same steps each time keeps the register accurate and makes audits much simpler.",
  "api-token": "Treat each token as an asset with an owner, purpose, scope and expiry date. When a backup starts failing with an authentication error, the first check is usually whether the token expired or was revoked. A brief note in the policy describing how to generate a replacement, which scopes to select and where to enter it shortens that recovery considerably for whoever is on call. Record the rotation in your ticket system so the next expiry date is visible well in advance.",
  "weekly-digest": "It helps to agree what action follows each kind of finding. A failed run that has not been resolved becomes a ticket. Storage growth above expectations triggers a review of retention or the plan. A source missing from the digest prompts a check of its schedule. Writing these responses down turns the digest from an informational email into a dependable part of the team's routine. Review the agreed responses once or twice a year as the number of sources grows.",
  alerting: "Finally, review alert history periodically. Which alerts fired, how quickly were they acknowledged, and did any lead to no action at all? Alerts that never require action are candidates for removal or for moving into the weekly digest. Alerts that arrived too late suggest a check is missing. Small, regular adjustments keep the alerting set trusted, which is what makes people respond quickly.",
  organization: "Before inviting the wider team, write down a short description of the organization structure: what the organization contains, how projects are divided and which roles exist. Share it with members as they join. Clear structure from the start reduces requests for broad access, makes the audit log easier to interpret and helps new administrators understand why the setup looks the way it does. Revisit the description whenever the plan, teams or sign-in method change.",
  "project-workspace": "When setting up a new organization, sketch the project structure before adding any sources. A short list of planned projects, each with its intended schedule, retention and owner, takes minutes to write and prevents ad hoc growth. Share it with the team and update it when the structure changes. That document doubles as a quick orientation guide for new members and a reference during audits. Keep it short enough that people actually read it, ideally one page with a table of projects, schedules and owners.",
  "member-invite": "It also helps to define standard roles before inviting anyone: for example, viewer for people who only need to see backup history, operator for those who manage schedules and restores, and administrator for a small number of owners. Mapping each new member to one of these roles at invite time keeps permissions consistent and makes quarterly access reviews faster and easier to justify.",
};

export const extra: Record<string, Extra> = Object.fromEntries(
  Object.entries(base).map(([k, v]) => {
    const m = more[k];
    if (!m) return [k, v];
    const c = closing[k];
    const section: Section = c ? { ...m.section, body: [...m.section.body, c] } : m.section;
    return [k, { sections: [...v.sections, section], faqs: [...(v.faqs ?? []), m.faq] }];
  }),
);
