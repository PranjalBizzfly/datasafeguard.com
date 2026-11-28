import type { Article, Section, FAQ } from "./types";

type S = [string, string[], string[]?];
type Q = [string, string];

function g(
  slug: string,
  title: string,
  h1: string,
  seoTitle: string,
  description: string,
  intro: string,
  sections: S[],
  faqs: Q[],
  related: string[]
): Article {
  const secs: Section[] = sections.map(([heading, body, bullets]) =>
    bullets ? { heading, body, bullets } : { heading, body }
  );
  const fq: FAQ[] = faqs.map(([q, a]) => ({ q, a }));
  return { slug, title, seoTitle, description, h1, intro, sections: secs, faqs: fq, related };
}

export const glossary: Article[] = [
  g(
    "backup",
    "Backup",
    "What Is a Backup?",
    "Backup: Definition and How It Works",
    "A backup is a separate copy of data kept so it can be restored after deletion, corruption or failure. Learn what counts as a real backup and why it matters.",
    "A backup is a copy of data stored separately from the original so that the data can be recovered if the original is lost, damaged or changed by mistake.",
    [
      ["Definition", ["A backup captures the state of files, databases or repositories at a point in time and stores that copy somewhere the original system cannot easily destroy. A copy that lives on the same disk, or that changes whenever the source changes, protects against very little."]],
      ["What makes a backup useful", ["A useful backup is recent enough to limit data loss, stored in a separate location, protected from tampering and, above all, restorable. Teams usually decide how often to back up and how long to keep copies based on how much data they can afford to lose."], ["Separate from the source", "Taken on a regular schedule", "Retained for a defined period", "Tested by restoring"]],
      ["Backups in practice", ["Most organizations automate backups instead of running them by hand. Data Safeguard, for example, runs scheduled backups with cron and retention policies set per project, covering sources such as MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3."]]
    ],
    [
      ["Is replication the same as a backup?", "No. Replication copies changes to another system almost immediately, so accidental deletions and corruption are replicated too. A backup keeps older states you can return to."],
      ["How often should I back up?", "It depends on how much data you can afford to lose. Frequently changing production data is often backed up hourly or more, while static data may only need daily or weekly copies."]
    ],
    ["/glossary/restore", "/glossary/retention-policy", "/features/scheduled-hands-free-backups", "/glossary/recovery-point-objective-rpo"]
  ),
  g(
    "full-backup",
    "Full Backup",
    "What Is a Full Backup?",
    "Full Backup: Meaning, Pros and Cons",
    "A full backup copies every selected file or record in one run. See how full backups compare with incremental and differential backups and when to use them.",
    "A full backup is a complete copy of all selected data, taken in a single operation, that can be restored on its own without any other backup.",
    [
      ["Definition", ["Each full backup contains everything in scope at the moment it runs: every table in a database, every file in a folder or every object in a bucket. Restoring requires only that one backup set."]],
      ["Advantages and trade-offs", ["Full backups are the simplest to restore and to reason about. The cost is time and storage: copying everything on every run takes longer and uses more space than copying only what changed."], ["Simple, self-contained restores", "Longer run times on large datasets", "Higher storage use without compression or deduplication"]],
      ["Where full backups fit", ["Many strategies combine a periodic full backup with smaller incremental or differential backups in between. For small and medium databases, a nightly full dump is often the most practical choice because it keeps restores straightforward."]]
    ],
    [
      ["Do I still need full backups if I use incrementals?", "Yes. Incremental and differential backups are built on top of a full backup, so you need at least one full backup as the starting point of each chain."],
      ["Are database dumps full backups?", "A dump of an entire database is a full logical backup, because it contains every object in scope at the time it was taken."]
    ],
    ["/glossary/incremental-backup", "/glossary/differential-backup", "/glossary/database-dump", "/glossary/backup"]
  ),
  g(
    "incremental-backup",
    "Incremental Backup",
    "What Is an Incremental Backup?",
    "Incremental Backup Explained",
    "An incremental backup saves only the data changed since the previous backup of any type. Learn how incremental chains work and what they mean for restores.",
    "An incremental backup copies only the data that changed since the last backup of any kind, whether that was a full or another incremental backup.",
    [
      ["Definition", ["After an initial full backup, each incremental run records only the new and modified data. The result is a chain: full backup, then incremental 1, incremental 2 and so on."]],
      ["Benefits and costs", ["Incrementals are fast and small, which makes frequent backups affordable. Restoring is more involved, because you need the full backup plus every incremental in the chain up to the chosen point. A single missing or damaged link can block a restore past that point."], ["Smallest and fastest backup runs", "Restores depend on an unbroken chain", "Regular full backups keep chains short"]],
      ["Practical advice", ["Keep chains short by taking a fresh full backup on a regular cycle, and verify that every link in the chain is readable. Retention rules should never delete a backup that later incrementals depend on."]]
    ],
    [
      ["How is incremental different from differential?", "An incremental copies changes since the last backup of any type. A differential copies all changes since the last full backup, so it grows each day but restores need only two sets."],
      ["Is an incremental backup slower to restore?", "Usually, yes. The restore must apply the full backup and then each incremental in order, which takes longer than restoring one full backup."]
    ],
    ["/glossary/full-backup", "/glossary/differential-backup", "/glossary/backup-verification", "/glossary/restore"]
  ),
  g(
    "differential-backup",
    "Differential Backup",
    "What Is a Differential Backup?",
    "Differential Backup: Definition and Use",
    "A differential backup copies all changes made since the last full backup. Compare differential, incremental and full backups and their restore trade-offs.",
    "A differential backup copies every change made since the most recent full backup, regardless of any differential backups taken in between.",
    [
      ["Definition", ["On day one after a full backup, a differential contains one day of changes. On day five it contains five days of changes. Each differential is cumulative relative to the full backup."]],
      ["Trade-offs", ["Differentials grow over time, so they use more storage than incrementals. Restores are simpler, though: you need only the last full backup and the latest differential."], ["Two sets needed to restore", "Size grows until the next full backup", "Less fragile than long incremental chains"]],
      ["When to choose it", ["Differential backups suit data that changes moderately and where restore simplicity matters. A common pattern is a weekly full backup with daily differentials."]]
    ],
    [
      ["Why do differential backups get larger?", "Because each one includes every change since the last full backup, and not only changes since the previous differential."],
      ["Do differentials replace full backups?", "No. They depend on a full backup as their base, so full backups must still run on a regular cycle."]
    ],
    ["/glossary/full-backup", "/glossary/incremental-backup", "/glossary/backup-schedule", "/glossary/restore"]
  ),
  g(
    "snapshot",
    "Snapshot",
    "What Is a Snapshot?",
    "Snapshot: Meaning in Storage and Backup",
    "A snapshot records the state of a volume, disk or dataset at a specific moment. Learn how snapshots differ from backups and when to rely on each one.",
    "A snapshot is a point-in-time record of the state of a disk, volume, virtual machine or dataset, usually created quickly by the storage system itself.",
    [
      ["Definition", ["Storage-level snapshots often use copy-on-write or similar techniques, so they are created almost instantly and store only blocks that change afterward. Cloud providers offer snapshots of volumes and virtual machines, such as DigitalOcean Droplet snapshots."]],
      ["Snapshot versus backup", ["A snapshot that lives on the same storage system as the original is vulnerable to the same failures, account compromises or deletions. A snapshot becomes a true backup when it is copied or retained independently of the source."], ["Fast to create and roll back", "Often tied to the source system", "Best paired with offsite copies"]],
      ["Snapshots and retention", ["Snapshots accumulate quickly and cost storage. Retention rules that prune old snapshots automatically keep costs predictable. Data Safeguard lets teams define how long snapshots live, with old ones pruned automatically."]]
    ],
    [
      ["Is a snapshot crash-consistent?", "Typically yes, meaning it looks like the system lost power at that instant. Applications such as databases may need extra steps for an application-consistent snapshot."],
      ["Should I rely only on snapshots?", "It is risky. Keep at least one copy outside the system that produced the snapshot."]
    ],
    ["/glossary/droplet", "/glossary/consistent-backup", "/features/retention-control", "/glossary/offsite-backup"]
  ),
  g(
    "retention-policy",
    "Retention Policy",
    "What Is a Retention Policy?",
    "Retention Policy for Backups Explained",
    "A retention policy defines how long backups are kept and when they are deleted. Learn how to set retention that balances recovery needs and storage cost.",
    "A retention policy is a rule that defines how long each backup is kept before it is deleted, and how many copies exist at any time.",
    [
      ["Definition", ["Retention can be expressed as a count (keep the last 14 backups), a duration (keep backups for 30 days) or a tiered scheme such as daily, weekly and monthly copies. Backups that fall outside the policy are removed."]],
      ["Choosing retention", ["Retention should cover the longest gap between a problem happening and someone noticing it. Silent corruption or a mistaken deletion may go unnoticed for weeks, so very short retention can leave you with only damaged copies. Legal or contractual requirements may also set minimums; consult your compliance team."]],
      ["Retention in Data Safeguard", ["Data Safeguard sets cron schedules and retention policies per project, and old snapshots are pruned automatically to keep storage lean. Storage-quota warnings help teams notice when retention settings outgrow their plan."]]
    ],
    [
      ["Is longer retention always better?", "Not always. Longer retention costs more storage and may conflict with data minimization rules. Match it to real recovery and compliance needs."],
      ["What is tiered retention?", "Keeping frequent recent backups and sparser older ones, such as dailies for a week and monthlies for a year. GFS rotation is a common example."]
    ],
    ["/features/retention-control", "/glossary/gfs-rotation", "/glossary/pruning", "/glossary/storage-quota"]
  ),
  g(
    "recovery-point-objective-rpo",
    "Recovery Point Objective (RPO)",
    "What Is RPO (Recovery Point Objective)?",
    "RPO: Recovery Point Objective Defined",
    "RPO is the maximum amount of data, measured in time, that you can afford to lose. See how recovery point objective shapes backup frequency and schedules.",
    "Recovery point objective (RPO) is the maximum acceptable age of the data you restore after an incident, which equals the most data you are willing to lose.",
    [
      ["Definition", ["If your RPO is one hour, you must be able to recover data that is no more than one hour old. Anything written after the last good backup could be lost, so backup frequency must be at least as frequent as the RPO."]],
      ["Setting an RPO", ["RPO is a business decision. Ask what it costs to re-create or lose an hour, a day or a week of data for each system. Order and payment data often justifies a short RPO, while internal reporting data may tolerate a longer one."]],
      ["RPO and scheduling", ["Backup schedules turn an RPO into practice. A cron expression such as every 15 minutes or hourly sets the worst-case gap. Remember that a failed job widens that gap, which is why failure alerts matter as much as the schedule itself."]]
    ],
    [
      ["How is RPO different from RTO?", "RPO is about how much data you can lose. RTO is about how long recovery may take. They are set independently."],
      ["Can backups alone achieve a near-zero RPO?", "Generally not. Near-zero RPO usually needs replication or continuous log archiving in addition to periodic backups."]
    ],
    ["/glossary/recovery-time-objective-rto", "/glossary/backup-schedule", "/cron/hourly-cron-schedule-for-backups", "/glossary/alerting"]
  ),
  g(
    "recovery-time-objective-rto",
    "Recovery Time Objective (RTO)",
    "What Is RTO (Recovery Time Objective)?",
    "RTO: Recovery Time Objective Defined",
    "RTO is the target time to restore a system after a disruption. Learn what affects recovery time objective and how to test whether you can actually meet it.",
    "Recovery time objective (RTO) is the maximum acceptable time between a disruption and the point where a system is working again.",
    [
      ["Definition", ["An RTO of four hours means the business has decided that the system must be back in service within four hours of an outage. It covers detection, decision-making, restoring data and bringing applications back online."]],
      ["What drives recovery time", ["Restore duration depends on data size, network speed, the backup format and how practiced the team is. Logical dumps of very large databases can take a long time to reload, while documented runbooks and tested procedures shorten the human part of recovery."], ["Size and format of backups", "Where backups are stored", "Clear restore documentation", "Regular restore drills"]],
      ["Proving your RTO", ["The only reliable way to know your recovery time is to measure it during restore tests. Keep a written restore guide; Data Safeguard includes a Restore Guide area alongside Backup History and Downloads to support this process."]]
    ],
    [
      ["Is RTO the same as MTTR?", "No. RTO is a target. Mean time to recovery is the measured average of how long recoveries actually took."],
      ["Who sets the RTO?", "Business owners set it with engineering input, based on the cost of downtime for each system."]
    ],
    ["/glossary/recovery-point-objective-rpo", "/glossary/mean-time-to-recovery-mttr", "/glossary/restore-testing", "/glossary/disaster-recovery"]
  ),
  g(
    "cron-expression",
    "Cron Expression",
    "What Is a Cron Expression?",
    "Cron Expression: Syntax and Examples",
    "A cron expression is a compact string of five fields that defines when a job runs. Learn the field order, special characters and common backup schedules.",
    "A cron expression is a short text pattern, usually five fields, that tells a scheduler exactly when to run a recurring job.",
    [
      ["Field order", ["Standard cron uses five fields separated by spaces: minute, hour, day of month, month and day of week. For example, 0 2 * * * means 02:00 every day, and */15 * * * * means every 15 minutes."], ["* matches any value", ", lists values such as 1,15", "- defines ranges such as 1-5", "/ sets steps such as */6"]],
      ["Common pitfalls", ["Time zones are a frequent source of confusion, because the scheduler may use UTC. When both day of month and day of week are set, many cron implementations run the job if either matches. Cron also has no built-in way to say the last day of the month."]],
      ["Cron for backups", ["Cron is the usual way to express backup schedules. Data Safeguard uses cron and retention policies set per project, so a team can pick a cadence for each set of sources."]]
    ],
    [
      ["What does 0 0 * * 0 mean?", "Midnight every Sunday. The last field is day of week, where 0 (and in many implementations 7) is Sunday."],
      ["Do all systems support six-field cron?", "No. Some schedulers add a seconds or year field, but the classic Unix format has five fields. Check what your scheduler expects."]
    ],
    ["/cron/cron-syntax-reference-for-backups", "/cron/daily-backup-at-2-am-cron", "/glossary/backup-schedule", "/cron"]
  ),
  g(
    "backup-window",
    "Backup Window",
    "What Is a Backup Window?",
    "Backup Window: Meaning and Planning Tips",
    "A backup window is the period when backups are allowed to run with minimal impact on users. Learn how to size it and what to do when backups outgrow it.",
    "A backup window is the time period set aside for backups to run, typically chosen so the extra load does not disrupt users or other workloads.",
    [
      ["Definition", ["Backups read large amounts of data and can compete with production traffic for disk, CPU and network capacity. Teams therefore schedule heavy jobs during quieter hours, such as overnight in the main user time zone."]],
      ["When backups outgrow the window", ["As data grows, a job that once took ten minutes may take hours. Options include backing up from a replica, switching to incremental methods, compressing output, splitting large jobs or moving to hot backup tools that reduce locking."], ["Measure job duration over time", "Stagger jobs instead of starting all at once", "Consider replicas for heavy reads"]],
      ["Global teams", ["For services used around the clock, there may be no truly quiet period. In that case, focus on methods that keep impact low rather than on finding an empty window."]]
    ],
    [
      ["What is a good backup window?", "One where the job reliably finishes before peak traffic begins, with room to spare for data growth."],
      ["Does a shorter RPO affect the window?", "Yes. Frequent backups may need to run during busy hours, so they must be lightweight."]
    ],
    ["/cron/off-peak-nightly-backup-cron", "/glossary/hot-backup", "/glossary/backup-schedule", "/glossary/recovery-point-objective-rpo"]
  ),
  g(
    "backup-verification",
    "Backup Verification",
    "What Is Backup Verification?",
    "Backup Verification: How to Trust Backups",
    "Backup verification confirms that a backup finished, is complete and can be read. Learn the levels of verification, from exit codes to full test restores.",
    "Backup verification is the process of checking that a backup completed correctly and that its contents are intact and usable.",
    [
      ["Levels of verification", ["Verification ranges from simple to thorough. The weakest check confirms the job exited without error. Stronger checks validate file size, checksums and archive integrity. The strongest check restores the backup and confirms the data works."], ["Job status and logs", "Size and checksum checks", "Archive or dump readability", "Full test restore"]],
      ["Why it matters", ["Backups can fail silently: an expired credential, a full disk or a truncated upload can produce a file that looks fine but cannot be restored. Verification catches these problems before an emergency does."]],
      ["Verification in Data Safeguard", ["Data Safeguard runs backup jobs and verifies them automatically, and sends email alerts on failures. Teams should still schedule periodic restore tests, because only a real restore proves a backup is usable for their application."]]
    ],
    [
      ["Is a successful job status enough?", "No. It shows the process ran, not that the output is complete or restorable."],
      ["How often should I test restores?", "Many teams test critical systems at least quarterly, and after any major change to the backup setup."]
    ],
    ["/glossary/restore-testing", "/glossary/checksum", "/glossary/data-integrity", "/features/scheduled-hands-free-backups"]
  ),
  g(
    "restore",
    "Restore",
    "What Does Restore Mean in Backup?",
    "Restore: Recovering Data From a Backup",
    "A restore copies data from a backup back into a working system. Learn the main restore types, common mistakes and how to prepare before you need one.",
    "A restore is the process of copying data from a backup back into a live or replacement system so that it can be used again.",
    [
      ["Definition", ["Restores can be full, bringing back an entire database or repository, or partial, recovering a single table, file or object. They can target the original system or a separate environment for inspection."]],
      ["Common mistakes", ["Restoring over production without first checking the backup, restoring into the wrong environment, and forgetting dependent systems such as configuration or secrets are frequent errors. Restoring into a staging copy first is often safer."], ["Confirm which backup you need", "Restore to an isolated target first", "Validate data before switching traffic"]],
      ["Preparing for restores", ["Document the steps for each source type and practice them. Data Safeguard provides Backup History, Downloads and a Restore Guide in the app so teams can locate the right backup and follow a consistent process."]]
    ],
    [
      ["What is a partial restore?", "Recovering only part of a backup, such as one table or file, instead of the whole dataset."],
      ["Should I restore directly over production?", "Usually not as a first step. Restore to a separate target, verify the data, then promote or copy it."]
    ],
    ["/glossary/restore-testing", "/glossary/recovery-time-objective-rto", "/glossary/backup", "/faq/restores-faq"]
  ),
  g(
    "disaster-recovery",
    "Disaster Recovery",
    "What Is Disaster Recovery?",
    "Disaster Recovery (DR): Definition",
    "Disaster recovery is the set of plans and tools used to restore IT systems after a major outage or data loss event. Learn its core parts and how backups fit.",
    "Disaster recovery (DR) is the set of policies, tools and procedures an organization uses to restore technology systems after a serious disruption.",
    [
      ["Definition", ["A disaster can be a regional cloud outage, ransomware, a deleted production database or a failed migration. DR planning defines which systems matter most, their RPO and RTO targets, and the steps to bring them back."]],
      ["Core components", ["A DR plan usually includes an inventory of critical systems, backup and replication arrangements, offsite copies, named owners, communication steps and a schedule for testing."], ["System inventory and priorities", "RPO and RTO per system", "Offsite and isolated copies", "Tested runbooks"]],
      ["Backups as the foundation", ["Whatever else a DR plan contains, it depends on having recent, intact backups stored away from the failed environment. Automated schedules, retention policies and failure alerts keep that foundation in place between drills."]]
    ],
    [
      ["How is DR different from business continuity?", "DR focuses on restoring IT systems. Business continuity covers keeping the whole business operating, including people and processes."],
      ["How often should a DR plan be tested?", "At least annually for the full plan, with smaller restore tests more often."]
    ],
    ["/glossary/business-continuity", "/glossary/recovery-time-objective-rto", "/glossary/offsite-backup", "/glossary/restore-testing"]
  ),
  g(
    "business-continuity",
    "Business Continuity",
    "What Is Business Continuity?",
    "Business Continuity: Meaning and Scope",
    "Business continuity is an organization's ability to keep critical operations running during and after a disruption. Learn how it relates to data backup.",
    "Business continuity is the ability of an organization to keep delivering its essential services during a disruption and to return to normal afterward.",
    [
      ["Definition", ["Business continuity planning looks beyond technology. It covers staff availability, suppliers, offices, communications and manual workarounds, as well as IT systems and data."]],
      ["Relationship to disaster recovery", ["Disaster recovery is one part of business continuity. It answers how systems and data come back, while the wider continuity plan answers how the business keeps serving customers in the meantime."]],
      ["Where data protection fits", ["No continuity plan works if critical data is gone. Reliable backups, clear ownership of restores and visibility into failures are basic requirements. Audit logs and reports also help show stakeholders that protections are in place and working."]]
    ],
    [
      ["Who owns business continuity?", "Usually leadership or a risk function, with input from every department, including engineering."],
      ["Is business continuity only for large companies?", "No. Small teams also benefit from a short written plan covering critical data, contacts and recovery steps."]
    ],
    ["/glossary/disaster-recovery", "/glossary/recovery-point-objective-rpo", "/glossary/data-loss", "/use-cases/backups-for-engineering-leaders"]
  ),
  g(
    "encryption-at-rest",
    "Encryption at Rest",
    "What Is Encryption at Rest?",
    "Encryption at Rest: Definition",
    "Encryption at rest protects stored data, such as backup files on disk or in object storage, by keeping it unreadable without the correct key. Learn the basics.",
    "Encryption at rest means data is stored in encrypted form, so anyone who obtains the raw files or disks cannot read them without the decryption key.",
    [
      ["Definition", ["Stored data includes databases, file systems, object storage and backup archives. Encryption at rest protects that data if storage media, snapshots or files are stolen, misplaced or accessed outside normal controls."]],
      ["Why backups need it", ["Backups concentrate large amounts of sensitive data in one place and are often kept for months. An unencrypted backup archive can expose an entire database if it leaks."]],
      ["How Data Safeguard applies it", ["Data Safeguard encrypts data at rest with AES-256-GCM, and credentials are write-only. Encryption at rest works alongside access controls, since anyone with legitimate access can still read decrypted data."]]
    ],
    [
      ["Does encryption at rest protect data while it is being transferred?", "No. That requires encryption in transit, such as TLS."],
      ["Is disk encryption enough?", "It protects against stolen hardware, but not against someone with access to the running system. Layer it with access control."]
    ],
    ["/glossary/encryption-in-transit", "/glossary/aes-256-gcm", "/features/encrypted-vaults", "/security"]
  ),
  g(
    "encryption-in-transit",
    "Encryption in Transit",
    "What Is Encryption in Transit?",
    "Encryption in Transit: How It Protects Data",
    "Encryption in transit protects data moving across networks, such as backups traveling to storage. Learn how TLS works and why it complements encryption at rest.",
    "Encryption in transit protects data while it travels between systems, so that anyone intercepting network traffic cannot read or alter it.",
    [
      ["Definition", ["The most common form is TLS, which secures HTTPS and many database connections. It encrypts traffic and lets the client verify the server's identity using certificates."]],
      ["Why it matters for backups", ["Backup jobs move entire databases and repositories across networks. Without encryption in transit, credentials and data could be exposed on untrusted networks. Database clients often support options that require TLS and verify certificates."], ["Require TLS on database connections", "Verify server certificates", "Avoid plaintext protocols"]],
      ["In transit versus at rest", ["The two controls protect different stages. Encryption in transit covers the journey; encryption at rest covers storage. A sound backup design uses both."]]
    ],
    [
      ["Is HTTPS encryption in transit?", "Yes. HTTPS is HTTP over TLS."],
      ["Does encryption in transit stop a compromised server reading data?", "No. Data is decrypted at each endpoint, so endpoint security still matters."]
    ],
    ["/glossary/encryption-at-rest", "/glossary/connection-string", "/security", "/glossary/key-management"]
  ),
  g(
    "aes-256-gcm",
    "AES-256-GCM",
    "What Is AES-256-GCM?",
    "AES-256-GCM Encryption Explained",
    "AES-256-GCM is an authenticated encryption mode that combines the AES cipher with a 256-bit key and Galois/Counter Mode. Learn what each part means.",
    "AES-256-GCM is a widely used encryption scheme that pairs the AES block cipher using a 256-bit key with Galois/Counter Mode, which both encrypts and authenticates data.",
    [
      ["The parts of the name", ["AES is the Advanced Encryption Standard, a symmetric cipher standardized by NIST. 256 refers to the key length in bits. GCM, Galois/Counter Mode, turns the cipher into an authenticated encryption scheme."]],
      ["Why authentication matters", ["Encryption alone hides data but may not detect tampering. GCM produces an authentication tag, so any modification to the ciphertext is detected when decrypting. A key rule is that a nonce must never be reused with the same key."], ["Confidentiality and integrity together", "Fast on modern CPUs with hardware support", "Requires unique nonces per key"]],
      ["Use in Data Safeguard", ["Data Safeguard uses AES-256-GCM for encryption at rest. As with any encryption, overall protection also depends on how keys are managed and who has access."]]
    ],
    [
      ["Is AES-256-GCM symmetric?", "Yes. The same key encrypts and decrypts the data."],
      ["Is AES-256 better than AES-128?", "Both are considered strong. AES-256 offers a larger security margin and is common for long-lived stored data."]
    ],
    ["/glossary/encryption-at-rest", "/glossary/key-management", "/features/encrypted-vaults", "/security"]
  ),
  g(
    "key-management",
    "Key Management",
    "What Is Key Management?",
    "Key Management: Protecting Encryption Keys",
    "Key management covers how encryption keys are created, stored, rotated and retired. Learn why it decides whether encryption actually protects your data.",
    "Key management is the set of practices and systems used to generate, store, distribute, rotate and destroy cryptographic keys.",
    [
      ["Definition", ["Encryption is only as strong as the protection of its keys. If a key is stored next to the data it protects, or is visible to too many people, the encryption adds little."]],
      ["Core practices", ["Good key management limits who and what can use a key, records that use, and plans for rotation and recovery. Many teams use a dedicated key management service or hardware security module for this."], ["Separate keys from encrypted data", "Restrict and log key access", "Rotate keys on a schedule", "Plan for key loss"]],
      ["Keys and backups", ["Backups encrypted with a lost key cannot be restored. Recovery plans should therefore cover the keys themselves as well as the encrypted files."]]
    ],
    [
      ["What is key rotation?", "Replacing a key with a new one at intervals, so a compromised key exposes less data over time."],
      ["What happens if I lose an encryption key?", "Data encrypted with it is effectively unrecoverable, which is why key backup procedures matter."]
    ],
    ["/glossary/aes-256-gcm", "/glossary/encryption-at-rest", "/glossary/write-only-credentials", "/security"]
  ),
  g(
    "write-only-credentials",
    "Write-Only Credentials",
    "What Are Write-Only Credentials?",
    "Write-Only Credentials: Definition",
    "Write-only credentials can be entered or replaced but never displayed again after saving. Learn how this design limits secret exposure in backup tools.",
    "Write-only credentials are secrets, such as database passwords or access tokens, that a system accepts and stores but never shows back to users after they are saved.",
    [
      ["Definition", ["In a write-only design, users can add or replace a credential, but the interface and responses do not reveal the stored value. The application uses the secret internally to connect to sources."]],
      ["Why it helps", ["Backup tools hold credentials for many systems. If those values could be viewed, anyone with dashboard access, or a single compromised account, could copy them. Write-only handling reduces how many people and screens ever see a secret."], ["Fewer places a secret can leak", "Changes happen by replacement, not editing", "Pairs well with least privilege"]],
      ["In Data Safeguard", ["Data Safeguard treats credentials as write-only and encrypts them on entry. Teams should still give backup credentials only the permissions needed to read data."]]
    ],
    [
      ["How do I update a write-only credential?", "Enter a new value to replace the old one. The previous value is not shown."],
      ["Does write-only mean the system cannot read it?", "No. The system uses the credential internally. Write-only refers to what users and interfaces can see."]
    ],
    ["/glossary/least-privilege", "/glossary/service-account", "/features/encrypted-vaults", "/glossary/api-token"]
  ),
  g(
    "multi-tenancy",
    "Multi-Tenancy",
    "What Is Multi-Tenancy?",
    "Multi-Tenancy: Definition and Models",
    "Multi-tenancy lets one software platform serve many customer organizations while keeping their data separate. Learn the main isolation models and trade-offs.",
    "Multi-tenancy is an architecture in which a single software platform serves multiple customers, called tenants, while keeping each tenant's data and settings separate.",
    [
      ["Definition", ["Most SaaS products are multi-tenant. Tenants share application code and infrastructure, but each sees only its own users, data and configuration."]],
      ["Isolation models", ["Tenants can share tables with a tenant ID column, have separate schemas in one database, or receive a dedicated database each. Stronger separation reduces the risk that a bug exposes one tenant's data to another, at some operational cost."], ["Shared tables with tenant IDs", "Schema per tenant", "Database per tenant"]],
      ["Data Safeguard's approach", ["Data Safeguard is a multi-tenant backup platform that gives each organization a dedicated, isolated database."]]
    ],
    [
      ["Is multi-tenancy less secure than single-tenancy?", "Not inherently. Security depends on how well isolation is designed and tested."],
      ["What is a tenant?", "Usually one customer organization with its own users and data."]
    ],
    ["/glossary/tenant-isolation", "/glossary/organization", "/features/tenant-isolation", "/use-cases/backups-for-saas-platforms"]
  ),
  g(
    "tenant-isolation",
    "Tenant Isolation",
    "What Is Tenant Isolation?",
    "Tenant Isolation in SaaS Explained",
    "Tenant isolation keeps each customer's data, users and actions separate on a shared platform. Learn the techniques used and why isolation matters for backups.",
    "Tenant isolation is the set of controls that prevent one tenant on a shared platform from reading, changing or affecting another tenant's data.",
    [
      ["Definition", ["Isolation covers data storage, authentication, authorization and sometimes compute resources. Its goal is that a mistake or attack within one tenant stays within that tenant."]],
      ["Techniques", ["Common techniques include per-tenant databases or schemas, tenant-aware queries enforced in one place, row-level security and separate encryption keys. Testing for cross-tenant access is part of good practice."]],
      ["Isolation in Data Safeguard", ["Data Safeguard gives every organization a dedicated, fully isolated database. Backups hold credentials and copies of production data, which makes strong separation between customers especially important."]]
    ],
    [
      ["What is a cross-tenant leak?", "A flaw that lets one tenant see or modify another tenant's data, often due to a missing tenant filter."],
      ["Does a separate database guarantee isolation?", "It removes a large class of query mistakes, but authentication and access controls must also be correct."]
    ],
    ["/glossary/multi-tenancy", "/features/tenant-isolation", "/glossary/organization", "/security"]
  ),
  g(
    "role-based-access-control-rbac",
    "Role-Based Access Control (RBAC)",
    "What Is RBAC (Role-Based Access Control)?",
    "RBAC: Role-Based Access Control Defined",
    "RBAC grants permissions to roles rather than individual users, then assigns users to roles. Learn how role-based access control works and how to design roles.",
    "Role-based access control (RBAC) is a method of managing permissions in which rights are attached to roles, and users receive those rights by being assigned a role.",
    [
      ["Definition", ["Instead of granting each person individual permissions, an administrator defines roles such as viewer, operator or admin. Changing what a role can do updates every user with that role."]],
      ["Designing roles", ["Roles should reflect real job needs. In a backup tool, the person who views reports does not need to change retention, and few people should be able to delete backups or manage members."], ["Start from least privilege", "Keep the number of roles manageable", "Review assignments periodically"]],
      ["RBAC in Data Safeguard", ["Data Safeguard provides granular per-role permissions, member invites, an Access Control area and a complete activity log, so teams can see who did what."]]
    ],
    [
      ["How is RBAC different from ACLs?", "Access control lists attach permissions to individual resources and users. RBAC groups permissions into roles, which is easier to manage at scale."],
      ["Can a user have more than one role?", "In many systems, yes. Check how your platform combines permissions."]
    ],
    ["/glossary/least-privilege", "/glossary/audit-log", "/features/roles-rbac-and-audit", "/glossary/member-invite"]
  ),
  g(
    "least-privilege",
    "Least Privilege",
    "What Is the Principle of Least Privilege?",
    "Principle of Least Privilege Explained",
    "Least privilege means giving each user, service or credential only the access it needs to do its job. Learn how to apply it to backup credentials and teams.",
    "The principle of least privilege says that every user, process and credential should have only the minimum permissions required for its task.",
    [
      ["Definition", ["Limiting access reduces the damage from mistakes and compromised accounts. If a credential can only read data, it cannot be used to delete it."]],
      ["Applying it to backups", ["Database users created for backups typically need read access and the specific privileges the dump tool requires, not full administrative rights. Cloud tokens should be scoped to the buckets or resources being backed up."], ["Use dedicated backup accounts", "Prefer read-only scopes", "Limit who can delete backups", "Remove access when people leave"]],
      ["Ongoing review", ["Permissions drift over time. Periodic reviews of roles and credentials, supported by an audit log, keep access aligned with current needs."]]
    ],
    [
      ["Does least privilege slow teams down?", "Some friction is expected, but well-designed roles keep everyday work simple while protecting risky actions."],
      ["What is privilege creep?", "The gradual buildup of permissions users no longer need, often after changing roles."]
    ],
    ["/glossary/role-based-access-control-rbac", "/glossary/service-account", "/glossary/write-only-credentials", "/features/roles-rbac-and-audit"]
  ),
  g(
    "audit-log",
    "Audit Log",
    "What Is an Audit Log?",
    "Audit Log: Definition and Best Practices",
    "An audit log is a chronological record of who did what, and when, in a system. Learn what audit logs should capture and how they support security reviews.",
    "An audit log is a chronological, tamper-resistant record of security-relevant actions in a system, showing who did what, to which resource and when.",
    [
      ["Definition", ["Audit logs capture events such as sign-ins, permission changes, configuration updates, credential changes and deletions. Each entry usually records the actor, action, target, time and source."]],
      ["Why they matter", ["Audit logs support incident investigations, internal reviews and access reviews. In a backup system they answer questions such as who changed a retention policy or who downloaded a backup."], ["Actor and timestamp on every entry", "Coverage of sensitive actions", "Restricted ability to edit or delete entries"]],
      ["In Data Safeguard", ["Data Safeguard includes an Audit Log area and a complete activity log, alongside per-role permissions and member management."]]
    ],
    [
      ["Is an audit log the same as an application log?", "No. Application logs help debug software. Audit logs record user and administrative actions for accountability."],
      ["How long should audit logs be kept?", "It depends on internal policy and any applicable regulations. Consult your compliance team."]
    ],
    ["/glossary/activity-log", "/glossary/role-based-access-control-rbac", "/features/roles-rbac-and-audit", "/use-cases/backups-and-audit-preparation"]
  ),
  g(
    "activity-log",
    "Activity Log",
    "What Is an Activity Log?",
    "Activity Log: Tracking Actions in an App",
    "An activity log shows a running feed of events in an application, such as jobs run and settings changed. Learn how it differs from an audit log and its uses.",
    "An activity log is a running record of events in an application, such as jobs started, settings changed and members added, presented so users can follow what happened.",
    [
      ["Definition", ["Activity logs are typically user-facing. They help team members see recent changes and understand the current state of a project without asking around."]],
      ["Activity log versus audit log", ["The terms overlap and are sometimes used for the same feature. Generally, an activity log emphasizes visibility for everyday users, while an audit log emphasizes completeness and integrity for security and review purposes."]],
      ["Using it well", ["In a backup tool, an activity feed helps confirm that schedules ran, spot unexpected configuration changes and trace a failure back to a recent edit. Data Safeguard describes its activity log as complete, alongside its Audit Log area."]]
    ],
    [
      ["Who should be able to see the activity log?", "Usually members who manage or rely on the project. Sensitive entries may be limited by role."],
      ["Can activity logs help with troubleshooting?", "Yes. Correlating a failure with a recent change is one of their most practical uses."]
    ],
    ["/glossary/audit-log", "/glossary/backup-job", "/features/roles-rbac-and-audit", "/glossary/alerting"]
  ),
  g(
    "single-sign-on-sso",
    "Single Sign-On (SSO)",
    "What Is SSO (Single Sign-On)?",
    "SSO: Single Sign-On Explained",
    "Single sign-on lets users access many applications with one identity provider login. Learn how SSO works, its security benefits and the main protocols used.",
    "Single sign-on (SSO) lets a person sign in once with an identity provider and then access multiple applications without separate passwords for each.",
    [
      ["Definition", ["With SSO, applications trust an identity provider such as Google, Okta or Microsoft Entra ID to authenticate users. The application receives a signed assertion or token instead of handling a password."]],
      ["Benefits", ["Centralized sign-in means fewer passwords, consistent multi-factor authentication and faster offboarding: disabling one account removes access everywhere connected."], ["Fewer passwords to manage", "Central MFA policies", "Quick removal of departing users"]],
      ["Protocols and Data Safeguard", ["SAML, OAuth 2.0 and OpenID Connect are the common SSO protocols. Data Safeguard supports Google OAuth sign-in, and its Enterprise plan lists SSO/SAML."]]
    ],
    [
      ["Is SSO the same as SAML?", "No. SSO is the concept. SAML is one protocol used to implement it."],
      ["Does SSO replace MFA?", "No. MFA is usually enforced at the identity provider, so SSO makes it easier to apply consistently."]
    ],
    ["/glossary/saml", "/glossary/oauth", "/pricing/enterprise-plan", "/glossary/role-based-access-control-rbac"]
  ),
  g(
    "saml",
    "SAML",
    "What Is SAML?",
    "SAML: Security Assertion Markup Language",
    "SAML is an XML-based standard that lets an identity provider tell applications who a user is. Learn how SAML single sign-on works and the terms involved.",
    "SAML (Security Assertion Markup Language) is an open, XML-based standard for exchanging authentication and authorization data between an identity provider and a service provider.",
    [
      ["Definition", ["In SAML, the identity provider (IdP) authenticates the user and sends a digitally signed assertion to the service provider (SP), the application. The SP trusts the assertion and signs the user in."]],
      ["Key terms", ["Setup involves exchanging metadata between the IdP and SP, including certificates and endpoint URLs. Attributes in the assertion can carry details such as email or group membership."], ["Identity provider (IdP)", "Service provider (SP)", "Assertion", "Metadata and certificates"]],
      ["SAML and Data Safeguard", ["SAML is common in enterprise environments. Data Safeguard lists SSO/SAML as part of its Enterprise plan; contact sales to confirm configuration details."]]
    ],
    [
      ["Is SAML outdated?", "No. It remains widely used for enterprise SSO, though OpenID Connect is common in newer applications."],
      ["What is SP-initiated login?", "The user starts at the application, which redirects them to the identity provider to authenticate."]
    ],
    ["/glossary/single-sign-on-sso", "/glossary/oauth", "/pricing/enterprise-plan", "/security"]
  ),
  g(
    "oauth",
    "OAuth",
    "What Is OAuth?",
    "OAuth 2.0: Delegated Authorization",
    "OAuth is an authorization framework that lets an app access resources on a user's behalf without their password. Learn how OAuth 2.0 and sign-in relate.",
    "OAuth is an open authorization framework that lets an application obtain limited access to a user's account on another service without seeing the user's password.",
    [
      ["Definition", ["In OAuth 2.0, the user approves a request on the provider's own page, and the application receives an access token with specific scopes. The token can be limited in time and revoked."]],
      ["OAuth and sign-in", ["OAuth itself is about authorization, not identity. OpenID Connect adds an identity layer on top of OAuth 2.0, which is what makes buttons such as Sign in with Google work."], ["Scopes limit what a token can do", "Tokens can expire and be revoked", "OpenID Connect adds identity"]],
      ["In Data Safeguard", ["Data Safeguard supports Google OAuth SSO for signing in. OAuth is also widely used to connect services such as Google Drive."]]
    ],
    [
      ["Is OAuth secure?", "When implemented correctly with current best practices, such as PKCE and minimal scopes, it is widely trusted."],
      ["What is an OAuth scope?", "A named permission that limits what an access token can do."]
    ],
    ["/glossary/single-sign-on-sso", "/glossary/api-token", "/integrations/google-drive", "/glossary/saml"]
  ),
  g(
    "storage-quota",
    "Storage Quota",
    "What Is a Storage Quota?",
    "Storage Quota: Limits on Backup Space",
    "A storage quota is a cap on how much data an account or project can store. Learn how quotas affect backups and how retention keeps usage under control.",
    "A storage quota is a limit on how much data a user, project or organization may store, usually set by a plan or an administrator.",
    [
      ["Definition", ["Quotas keep costs predictable and prevent one workload from consuming shared capacity. When a quota is reached, new writes may fail or be blocked."]],
      ["Quotas and backups", ["Backup storage grows with data size, backup frequency and retention length. A backup that fails because the quota is full is a silent risk unless someone is warned first."], ["Watch usage trends", "Tune retention before limits are hit", "Use compression where possible"]],
      ["In Data Safeguard", ["Data Safeguard sends storage-quota warnings by email and shows usage under Plan & Usage. Plans include 10 GB on Free, 250 GB on Pro and 500 GB on Business, with Enterprise custom."]]
    ],
    [
      ["What happens when a quota is exceeded?", "It depends on the system. Commonly, new data is rejected until space is freed or the limit is raised."],
      ["How can I reduce backup storage use?", "Shorten retention, prune old backups, compress output and avoid backing up data that does not need it."]
    ],
    ["/glossary/retention-policy", "/glossary/pruning", "/pricing", "/features/alerts-and-reports"]
  ),
  g(
    "object-storage",
    "Object Storage",
    "What Is Object Storage?",
    "Object Storage: How It Works",
    "Object storage keeps data as objects with metadata in flat buckets, accessed over HTTP APIs. Learn why it is a common destination for backup files.",
    "Object storage is a storage architecture that manages data as objects, each with its data, metadata and a unique key, kept in flat containers called buckets.",
    [
      ["Definition", ["Unlike file systems with nested folders, object storage uses a flat namespace and HTTP-based APIs. Amazon S3 popularized the model, and many providers, including DigitalOcean Spaces, offer S3-compatible APIs."]],
      ["Why it suits backups", ["Object storage scales to very large amounts of data, is billed by usage and is accessible from anywhere with the right credentials. Many providers offer features such as versioning, lifecycle rules and object locking."], ["Scales without managing disks", "Lifecycle rules for cleanup", "Versioning and object lock options"]],
      ["Considerations", ["Access credentials for object storage are powerful, so scope them tightly. Also consider retrieval costs and egress fees when planning restores."]]
    ],
    [
      ["Is object storage the same as block storage?", "No. Block storage presents raw disks to servers. Object storage is accessed through APIs as whole objects."],
      ["Can I edit part of an object?", "Generally no. Objects are usually replaced as a whole."]
    ],
    ["/glossary/s3-bucket", "/integrations/amazon-s3", "/glossary/immutable-backup", "/glossary/data-durability"]
  ),
  g(
    "s3-bucket",
    "S3 Bucket",
    "What Is an S3 Bucket?",
    "S3 Bucket: Definition and Backup Tips",
    "An S3 bucket is a container for objects in Amazon S3. Learn how buckets, keys and policies work and what to consider when backing up bucket contents.",
    "An S3 bucket is a named container in Amazon Simple Storage Service (S3) that holds objects, each identified by a key.",
    [
      ["Definition", ["Buckets live in a chosen AWS region and have globally unique names. Objects inside them are addressed by keys that can look like folder paths, though the namespace is flat."]],
      ["Access and protection", ["Access is controlled with IAM policies, bucket policies and settings that block public access. Features such as versioning and Object Lock can help protect against accidental deletion or overwriting."], ["Block public access by default", "Scope IAM credentials to specific buckets", "Consider versioning for critical data"]],
      ["Backing up S3", ["S3 is durable, but it does not protect against deletions you make yourself or against a compromised account. Keeping a copy elsewhere addresses these risks. Data Safeguard lists Amazon S3 as a supported source."]]
    ],
    [
      ["Do I need to back up S3 if it is highly durable?", "Durability protects against hardware loss, not user error, bad code or account compromise, so a separate copy is still wise."],
      ["Are S3 folders real?", "No. They are key prefixes shown as folders for convenience."]
    ],
    ["/integrations/amazon-s3", "/glossary/object-storage", "/glossary/data-durability", "/guides/amazon-s3-backup-strategy"]
  ),
  g(
    "data-durability",
    "Data Durability",
    "What Is Data Durability?",
    "Data Durability vs Availability",
    "Data durability is the likelihood that stored data survives without loss or corruption over time. Learn how it differs from availability and from backups.",
    "Data durability describes how likely stored data is to remain intact and not be lost over time, despite hardware failures and other faults.",
    [
      ["Definition", ["Storage systems improve durability by keeping redundant copies or erasure-coded fragments across disks, servers or facilities. Providers often express durability as a number of nines over a year."]],
      ["Durability versus availability", ["Availability is whether you can access data right now. Durability is whether the data still exists. A service can be temporarily unavailable while remaining fully durable."]],
      ["Why durability is not a backup", ["High durability protects against infrastructure failure, but it faithfully preserves whatever you store, including mistaken deletions, corrupted writes and encrypted ransomware output. Independent, versioned backups cover those cases."]]
    ],
    [
      ["Does high durability mean I can skip backups?", "No. Durability does not protect against deletion, corruption or account compromise."],
      ["What is erasure coding?", "A method that splits data into fragments with parity so it can be rebuilt even if some fragments are lost."]
    ],
    ["/glossary/data-integrity", "/glossary/object-storage", "/glossary/data-loss", "/glossary/backup"]
  ),
  g(
    "data-integrity",
    "Data Integrity",
    "What Is Data Integrity?",
    "Data Integrity: Meaning in Backups",
    "Data integrity means data stays accurate, complete and unaltered except through authorized changes. Learn how integrity is checked across backup and restore.",
    "Data integrity is the assurance that data is accurate, complete and consistent, and that it has not been changed except through authorized processes.",
    [
      ["Definition", ["Integrity covers physical integrity, such as protection from disk errors, and logical integrity, such as valid relationships between database records."]],
      ["Integrity in the backup lifecycle", ["Data can be damaged when it is read, transferred, stored or restored. Checksums, authenticated encryption and consistent backup methods help detect or prevent damage at each step."], ["Consistent capture at backup time", "Checksums or authenticated encryption", "Verification and test restores"]],
      ["Practical checks", ["After restoring, run application-level checks: row counts, constraint checks, or a smoke test of key features. A file that decrypts correctly can still contain logically broken data if it was captured inconsistently."]]
    ],
    [
      ["What threatens data integrity?", "Hardware faults, software bugs, interrupted transfers, inconsistent backups and unauthorized changes."],
      ["How does AES-256-GCM help integrity?", "Its authentication tag detects tampering with or corruption of the encrypted data."]
    ],
    ["/glossary/checksum", "/glossary/data-corruption", "/glossary/consistent-backup", "/glossary/backup-verification"]
  ),
  g(
    "checksum",
    "Checksum",
    "What Is a Checksum?",
    "Checksum: Detecting Changed or Corrupt Data",
    "A checksum is a short value computed from data that changes if the data changes. Learn how checksums and hashes are used to verify backup files and transfers.",
    "A checksum is a small value calculated from a block of data, used to detect whether the data has changed or been corrupted.",
    [
      ["Definition", ["The same input always produces the same checksum. If even one bit of the data changes, a good checksum algorithm produces a different value. CRC32, MD5 and SHA-256 are common examples."]],
      ["Uses in backups", ["Checksums are computed when a backup is written and compared later, after transfer or before a restore. Object storage services often use checksums to validate uploads."], ["Validate uploads and downloads", "Detect silent storage corruption", "Compare a restored file with its source"]],
      ["Checksums versus cryptographic hashes", ["Simple checksums detect accidental errors. To detect deliberate tampering, use cryptographic hashes such as SHA-256, or authenticated encryption, and protect the reference values."]]
    ],
    [
      ["Is MD5 still useful?", "For detecting accidental corruption, yes. It should not be relied on for security against deliberate tampering."],
      ["Does a matching checksum prove a backup is restorable?", "No. It proves the file is unchanged, not that its contents were captured correctly."]
    ],
    ["/glossary/data-integrity", "/glossary/backup-verification", "/glossary/data-corruption", "/glossary/aes-256-gcm"]
  ),
  g(
    "logical-backup",
    "Logical Backup",
    "What Is a Logical Backup?",
    "Logical Backup: Database Dumps Explained",
    "A logical backup exports database objects and data as statements or structured files. Learn how it differs from a physical backup and when to choose it.",
    "A logical backup exports a database's structure and contents as SQL statements or structured data, rather than copying the underlying data files.",
    [
      ["Definition", ["Tools such as mysqldump, pg_dump and mongodump produce logical backups. The output describes tables, indexes, documents and data in a portable format."]],
      ["Strengths and limits", ["Logical backups are portable across versions and platforms and allow restoring individual tables or collections. They can be slow to create and restore for very large databases, since every row is read and later re-inserted."], ["Portable and readable", "Selective restores are easy", "Slower for very large datasets"]],
      ["When to use it", ["Logical backups suit small to medium databases, migrations and cases where flexibility matters more than raw speed. Large systems often combine them with physical backups."]]
    ],
    [
      ["Is a logical backup consistent?", "It can be, if the tool uses a transaction snapshot or locking. Check the options for your database."],
      ["Can I restore a logical backup to a newer version?", "Usually yes, which is one of its main advantages."]
    ],
    ["/glossary/physical-backup", "/glossary/database-dump", "/glossary/consistent-backup", "/integrations/postgresql"]
  ),
  g(
    "physical-backup",
    "Physical Backup",
    "What Is a Physical Backup?",
    "Physical Backup: Copying Database Files",
    "A physical backup copies a database's raw data files and logs. Learn how it compares with logical backups for speed, size, portability and recovery options.",
    "A physical backup copies the actual files a database uses on disk, such as data files and transaction logs, instead of exporting data as statements.",
    [
      ["Definition", ["Examples include PostgreSQL base backups made with pg_basebackup, file-system or volume snapshots, and tools such as Percona XtraBackup for MySQL."]],
      ["Strengths and limits", ["Physical backups are usually faster to take and restore for large databases, and they can be combined with transaction logs for point-in-time recovery. They are tied to the database version, platform and configuration."], ["Fast for large datasets", "Supports log-based recovery", "Less portable across versions"]],
      ["Consistency", ["Copying data files from a running database is unsafe unless the database is stopped or a supported hot backup method is used. Otherwise the copy may be unusable."]]
    ],
    [
      ["Can I restore one table from a physical backup?", "Typically not directly. You usually restore the whole instance and extract what you need."],
      ["Is a disk snapshot a physical backup?", "Yes, if it is taken in a way the database can recover from."]
    ],
    ["/glossary/logical-backup", "/glossary/hot-backup", "/glossary/write-ahead-log-wal", "/glossary/point-in-time-recovery-pitr"]
  ),
  g(
    "hot-backup",
    "Hot Backup",
    "What Is a Hot Backup?",
    "Hot Backup: Backing Up a Live System",
    "A hot backup is taken while a database or application keeps running and serving users. Learn how hot backups stay consistent and what load they add.",
    "A hot backup, or online backup, is a backup taken while the system remains running and available to users.",
    [
      ["Definition", ["Hot backups avoid downtime, which is essential for services that run continuously. The challenge is capturing a consistent state while data is still changing."]],
      ["How consistency is achieved", ["Databases provide mechanisms for this: transaction snapshots for logical dumps, write-ahead log or redo log capture during physical copies, and coordinated snapshots. Using these mechanisms is what separates a safe hot backup from a broken file copy."], ["Transaction snapshots", "Log capture during copy", "Brief locks where required"]],
      ["Performance impact", ["Hot backups add read load and sometimes brief locks. Scheduling them in quieter periods or running them against a replica reduces impact on users."]]
    ],
    [
      ["Is a hot backup less reliable than a cold one?", "Not when done with supported tools. It is more complex, so verification matters."],
      ["Can I copy database files while it runs?", "Not safely without a supported hot backup method. The copy may be inconsistent."]
    ],
    ["/glossary/cold-backup", "/glossary/consistent-backup", "/glossary/backup-window", "/glossary/replica-set"]
  ),
  g(
    "cold-backup",
    "Cold Backup",
    "What Is a Cold Backup?",
    "Cold Backup: Offline Backup Explained",
    "A cold backup is taken while the system is shut down, so no data changes during the copy. Learn when cold backups make sense and what downtime they need.",
    "A cold backup, or offline backup, is taken while the database or application is stopped, so the data cannot change during the copy.",
    [
      ["Definition", ["Because nothing is writing, a cold backup produces a simple, consistent copy of data files. It is one of the easiest ways to guarantee consistency."]],
      ["Trade-offs", ["The obvious cost is downtime. For systems that must always be available, cold backups are impractical except during planned maintenance."], ["Simple and consistent", "Requires downtime", "Useful before upgrades or migrations"]],
      ["The other meaning of cold", ["In storage, cold also describes rarely accessed, low-cost tiers. Cold storage backups are cheap to keep but may be slow or costly to retrieve, which affects recovery time."]]
    ],
    [
      ["When is a cold backup a good idea?", "Before major upgrades or migrations, or for systems that can tolerate scheduled downtime."],
      ["Is cold storage the same as a cold backup?", "No. Cold storage is a storage tier; a cold backup is about the source system being offline."]
    ],
    ["/glossary/hot-backup", "/glossary/consistent-backup", "/glossary/recovery-time-objective-rto", "/glossary/physical-backup"]
  ),
  g(
    "consistent-backup",
    "Consistent Backup",
    "What Is a Consistent Backup?",
    "Consistent Backup: Crash vs App Consistency",
    "A consistent backup captures data as it existed at a single moment, with no half-finished changes. Learn how crash and application consistency differ.",
    "A consistent backup captures data as it existed at one instant, so related records agree with each other and no transaction is captured halfway.",
    [
      ["Definition", ["If a backup copies one table at 01:00 and another at 01:05, an order might appear without its line items. Consistency prevents such mismatches."]],
      ["Levels of consistency", ["Crash-consistent backups look like the system lost power at a moment; databases can usually recover from them using their logs. Application-consistent backups are coordinated with the application so that pending writes are flushed and no recovery is needed."], ["Inconsistent: may be unusable", "Crash-consistent: recoverable by the database", "Application-consistent: clean state"]],
      ["Achieving it", ["Use the database's own tools and options, such as single-transaction dumps or supported snapshot procedures. Then verify by restoring and checking the data."]]
    ],
    [
      ["Are file copies of a running database consistent?", "Generally not, unless a supported method coordinates the copy."],
      ["Does consistency matter across multiple databases?", "Yes, if they reference each other. Coordinating them is harder and should be planned."]
    ],
    ["/glossary/hot-backup", "/glossary/data-integrity", "/glossary/logical-backup", "/glossary/snapshot"]
  ),
  g(
    "point-in-time-recovery-pitr",
    "Point-in-Time Recovery (PITR)",
    "What Is Point-in-Time Recovery?",
    "Point-in-Time Recovery (PITR) Explained",
    "Point-in-time recovery restores a database to an exact moment by replaying logs on top of a base backup. Learn the requirements and typical use cases.",
    "Point-in-time recovery (PITR) restores a database to a specific moment, such as just before a bad deployment, by combining a base backup with archived transaction logs.",
    [
      ["Definition", ["The process restores a full physical backup, then replays logged changes up to a chosen timestamp or transaction. PostgreSQL uses write-ahead log archiving, MySQL uses binary logs and MongoDB uses the oplog."]],
      ["Requirements", ["PITR needs continuous, unbroken log archiving from the time of the base backup to the target point. Gaps in the logs limit how far recovery can go."], ["A base physical backup", "Continuous log archiving", "Storage for archived logs"]],
      ["Note on scope", ["PITR is a database-level capability configured on the database or by managed database providers. It is not part of Data Safeguard's verified feature set; Data Safeguard runs scheduled backups whose frequency sets your recovery points."]]
    ],
    [
      ["Can logical dumps provide PITR?", "Not on their own. A dump restores to the moment it was taken."],
      ["Do managed databases offer PITR?", "Many do. Check your provider's documentation for retention limits."]
    ],
    ["/glossary/write-ahead-log-wal", "/glossary/binary-log-mysql-binlog", "/glossary/oplog", "/glossary/recovery-point-objective-rpo"]
  ),
  g(
    "write-ahead-log-wal",
    "Write-Ahead Log (WAL)",
    "What Is a Write-Ahead Log?",
    "Write-Ahead Log (WAL) in Databases",
    "A write-ahead log records changes before they are applied to data files, so a database can recover after a crash. Learn how WAL supports durability and PITR.",
    "A write-ahead log (WAL) is a sequential record of changes that a database writes before applying those changes to its main data files.",
    [
      ["Definition", ["By logging every change first, a database can replay or undo changes after a crash and reach a consistent state. PostgreSQL's WAL is the best-known example, and the same idea appears in many storage engines."]],
      ["WAL and backups", ["Archiving WAL segments continuously, alongside a base backup, enables point-in-time recovery. WAL also feeds streaming replication to standby servers."], ["Crash recovery", "Replication to standbys", "Point-in-time recovery when archived"]],
      ["Operational notes", ["Unarchived or retained WAL can fill disks if archiving fails, so monitoring archive status is important. Retention of archived WAL must match your recovery goals."]]
    ],
    [
      ["Is WAL a backup by itself?", "No. It needs a base backup to replay against."],
      ["Does MySQL have a WAL?", "InnoDB uses a redo log for crash recovery, and MySQL's binary log serves replication and recovery purposes."]
    ],
    ["/glossary/point-in-time-recovery-pitr", "/glossary/binary-log-mysql-binlog", "/glossary/physical-backup", "/integrations/postgresql"]
  ),
  g(
    "binary-log-mysql-binlog",
    "Binary Log (MySQL Binlog)",
    "What Is the MySQL Binary Log?",
    "MySQL Binary Log (Binlog) Explained",
    "The MySQL binary log records changes to data for replication and recovery. Learn binlog formats, how it supports point-in-time recovery and retention tips.",
    "The binary log, or binlog, is a MySQL log that records events that change data, such as inserts, updates and schema changes.",
    [
      ["Definition", ["MySQL uses the binary log to send changes to replicas and to replay changes after restoring a backup. It can record statements, row changes or a mix of both, depending on the configured format."]],
      ["Binlogs and recovery", ["A full backup plus the binlogs written after it allows recovery to a specific point, by replaying events with tools such as mysqlbinlog up to a chosen position or time."], ["Statement, row and mixed formats", "Used for replication", "Supports point-in-time recovery"]],
      ["Retention", ["Binlogs are purged after a configured expiry. If they are removed before being copied elsewhere, recovery past the last full backup is not possible."]]
    ],
    [
      ["Is the binary log enabled by default?", "In MySQL 8.0 and later, yes. Older versions required enabling it."],
      ["Do binlogs replace backups?", "No. They are applied on top of a full backup."]
    ],
    ["/integrations/mysql", "/glossary/point-in-time-recovery-pitr", "/glossary/write-ahead-log-wal", "/guides/mysql-backup-strategy"]
  ),
  g(
    "oplog",
    "Oplog",
    "What Is the MongoDB Oplog?",
    "MongoDB Oplog: Definition and Uses",
    "The MongoDB oplog is a capped collection recording write operations in a replica set. Learn how it drives replication and helps produce consistent backups.",
    "The oplog (operations log) is a special capped collection in MongoDB replica sets that records every operation that modifies data.",
    [
      ["Definition", ["Secondary members of a replica set read the primary's oplog and apply the same operations to stay in sync. Because the collection is capped, the oldest entries are overwritten as new ones arrive."]],
      ["Oplog and backups", ["mongodump offers an --oplog option that captures operations during the dump, producing a consistent point-in-time snapshot of a replica set. Continuous oplog capture is also how some tools provide point-in-time recovery."]],
      ["Oplog window", ["The oplog window is how much time the oplog covers before old entries are overwritten. If a secondary or backup process falls behind further than that window, it cannot catch up from the oplog."]]
    ],
    [
      ["Does a standalone MongoDB server have an oplog?", "No. The oplog exists on replica set members."],
      ["How do I size the oplog?", "Size it to cover your expected maintenance and lag periods, based on write volume."]
    ],
    ["/glossary/replica-set", "/integrations/mongodb", "/glossary/point-in-time-recovery-pitr", "/guides/mongodb-backup-strategy"]
  ),
  g(
    "replica-set",
    "Replica Set",
    "What Is a Replica Set?",
    "Replica Set: Definition in MongoDB",
    "A replica set is a group of database servers holding the same data for redundancy and failover. Learn how replica sets work and why they are not backups.",
    "A replica set is a group of database servers that maintain copies of the same data, with one primary accepting writes and secondaries replicating from it.",
    [
      ["Definition", ["The term is most closely associated with MongoDB, where members elect a new primary automatically if the current one fails. Other databases use similar primary and replica arrangements."]],
      ["Replication is not backup", ["Replicas copy changes almost immediately, including accidental deletes and bad migrations. They improve availability, but they do not give you an older version to return to."], ["Improves availability", "Copies mistakes instantly", "Still needs separate backups"]],
      ["Backing up from secondaries", ["A common practice is to run backups against a secondary to reduce load on the primary, while watching replication lag so the backup is current."]]
    ],
    [
      ["How many members should a replica set have?", "An odd number, commonly three, so elections can reach a majority."],
      ["Can I back up from a secondary?", "Yes, it is a common way to reduce load on the primary."]
    ],
    ["/glossary/oplog", "/integrations/mongodb", "/glossary/hot-backup", "/glossary/backup"]
  ),
  g(
    "database-dump",
    "Database Dump",
    "What Is a Database Dump?",
    "Database Dump: Definition and Tools",
    "A database dump is a file containing a database's schema and data, created by tools like mysqldump, pg_dump or mongodump. Learn how dumps are used.",
    "A database dump is a file, or set of files, that contains the structure and data of a database exported by a dump utility.",
    [
      ["Definition", ["Common dump tools include mysqldump for MySQL, pg_dump for PostgreSQL and mongodump for MongoDB. The output can be plain SQL, a custom compressed archive or BSON files, depending on the tool."]],
      ["Using dumps safely", ["Run dumps with options that produce a consistent snapshot, compress large outputs, encrypt the result and store it away from the source server."], ["Use consistency options", "Compress and encrypt output", "Store dumps off the database host", "Restore one regularly to test it"]],
      ["Restoring a dump", ["Plain SQL dumps are replayed through the database client, while archive formats use companion tools such as pg_restore or mongorestore. Restore time grows with data size and index count."]]
    ],
    [
      ["Does a dump include users and permissions?", "Not always. Many tools dump a single database, and global objects need separate handling."],
      ["Is a dump a full backup?", "A dump of a whole database is a full logical backup."]
    ],
    ["/glossary/logical-backup", "/glossary/full-backup", "/integrations/mysql", "/integrations/postgresql"]
  ),
  g(
    "git-mirror",
    "Git Mirror",
    "What Is a Git Mirror?",
    "Git Mirror: Full Repository Copies",
    "A Git mirror is a complete copy of a repository including all branches, tags and refs. Learn how mirror clones work and how they support repository backup.",
    "A Git mirror is an exact copy of a Git repository that includes every branch, tag and other reference, including the default branch.",
    [
      ["Definition", ["Running git clone --mirror creates a bare repository with all refs. Running git remote update or git fetch later keeps it in sync with the source."]],
      ["Mirror versus normal clone", ["A normal clone checks out a working copy and tracks remote branches, but it does not copy every ref as a local ref. A mirror copies everything, which makes it suitable for backup and migration."], ["All branches and tags", "Bare repository with no working tree", "Easy to push to a new host"]],
      ["What a mirror does not include", ["Issues, pull requests, wikis on some hosts, releases and settings live outside the Git data. Backing these up needs the hosting platform's API or export features."]]
    ],
    [
      ["Does a mirror include Git LFS files?", "Not automatically. LFS objects must be fetched separately."],
      ["Will a mirror copy deletions?", "Yes, syncing a mirror can prune deleted refs, so keep dated copies too."]
    ],
    ["/glossary/repository-backup", "/integrations/github", "/guides/github-backup-strategy", "/glossary/offsite-backup"]
  ),
  g(
    "repository-backup",
    "Repository Backup",
    "What Is a Repository Backup?",
    "Repository Backup: Protecting Source Code",
    "A repository backup keeps an independent copy of source code and its history outside the hosting platform. Learn what to include and why it is worth doing.",
    "A repository backup is an independent copy of a source code repository, and ideally its related metadata, stored outside the platform that hosts it.",
    [
      ["Definition", ["Code hosts are reliable, but accounts can be compromised, repositories deleted or force-pushed, and access lost. A separate copy protects against these events."]],
      ["What to include", ["At minimum, back up all branches and tags, usually with a mirror clone. Consider issues, pull request discussions, wikis and release assets, which are not stored in Git itself."], ["All refs via mirror clone", "Git LFS objects", "Platform metadata if needed"]],
      ["In Data Safeguard", ["Data Safeguard supports GitHub as a source and has a Repositories area, with backups scheduled by cron and kept under per-project retention policies."]]
    ],
    [
      ["Isn't every developer's clone a backup?", "Partially, but local clones are often incomplete, out of date and not managed. A scheduled backup is more reliable."],
      ["How often should repositories be backed up?", "Daily is common; active repositories may justify more frequent runs."]
    ],
    ["/glossary/git-mirror", "/integrations/github", "/use-cases/backups-for-open-source-maintainers", "/glossary/backup-schedule"]
  ),
  g(
    "offsite-backup",
    "Offsite Backup",
    "What Is an Offsite Backup?",
    "Offsite Backup: Why Location Matters",
    "An offsite backup is stored in a different location or provider from the original data. Learn how offsite copies protect against site-wide failures.",
    "An offsite backup is a copy of data kept in a physically or administratively separate location from the primary system.",
    [
      ["Definition", ["Historically, offsite meant tapes taken to another building. Today it usually means a different cloud region, a different provider or a separate account."]],
      ["Why it matters", ["A fire, regional outage, provider account suspension or compromised admin account can affect everything in one place. The 3-2-1 rule, three copies on two media with one offsite, captures this idea."], ["Different region or provider", "Separate credentials and accounts", "Part of the 3-2-1 rule"]],
      ["Trade-offs", ["Offsite copies take longer to restore from and may incur transfer costs. Plan restore paths and test them so the offsite copy is useful when needed."]]
    ],
    [
      ["Is another region in the same cloud account offsite?", "It protects against regional outages, but not against account-level problems. A separate account or provider adds stronger separation."],
      ["How many offsite copies do I need?", "At least one, kept current according to your RPO."]
    ],
    ["/glossary/air-gapped-backup", "/glossary/disaster-recovery", "/integrations/google-drive", "/glossary/immutable-backup"]
  ),
  g(
    "air-gapped-backup",
    "Air-Gapped Backup",
    "What Is an Air-Gapped Backup?",
    "Air-Gapped Backup: Isolation From Attacks",
    "An air-gapped backup is isolated from production networks so attackers cannot reach it. Learn the difference between physical and logical air gaps.",
    "An air-gapped backup is a copy of data that is disconnected or logically isolated from production systems and networks, so it cannot be reached through them.",
    [
      ["Definition", ["A physical air gap means the media is literally disconnected, such as tapes in a vault or drives on a shelf. A logical air gap uses separate accounts, credentials and restricted access paths to achieve similar isolation in the cloud."]],
      ["Why it matters", ["Attackers who gain administrative access often look for backups to delete or encrypt. A copy they cannot reach gives you a clean recovery point."], ["Separate credentials and accounts", "No standing network path from production", "Restricted, logged access"]],
      ["Trade-offs", ["Air gaps add friction and can slow restores. Many teams pair a fast, connected backup tier with an isolated tier for worst-case scenarios."]]
    ],
    [
      ["Is an immutable backup the same as air-gapped?", "No. Immutability prevents changes; an air gap prevents access. They complement each other."],
      ["Can cloud backups be air-gapped?", "Logically, yes, through separate accounts and strict access controls."]
    ],
    ["/glossary/immutable-backup", "/glossary/ransomware", "/glossary/offsite-backup", "/security"]
  ),
  g(
    "immutable-backup",
    "Immutable Backup",
    "What Is an Immutable Backup?",
    "Immutable Backup: Write Once, Read Many",
    "An immutable backup cannot be changed or deleted until its lock period ends. Learn how immutability works in object storage and why it counters ransomware.",
    "An immutable backup is a backup that cannot be modified or deleted for a defined period, even by users with administrative rights.",
    [
      ["Definition", ["Immutability is often implemented with write-once-read-many (WORM) storage. Object storage features such as Amazon S3 Object Lock let you set retention periods during which objects cannot be overwritten or removed."]],
      ["Why it matters", ["Ransomware and malicious insiders frequently target backups. If backups are immutable, attackers cannot destroy your recovery points even with stolen credentials."], ["Protects against deletion and encryption", "Lock periods must match retention", "Storage costs persist until locks expire"]],
      ["Planning considerations", ["Set lock periods carefully: too short offers little protection, too long locks in storage costs. Immutability should be combined with access controls and monitoring."]]
    ],
    [
      ["Can an administrator delete an immutable backup?", "In strict compliance modes, no one can delete it until the lock expires."],
      ["Is immutability a feature of Data Safeguard?", "It is not among Data Safeguard's verified features. It is typically configured on the storage provider."]
    ],
    ["/glossary/air-gapped-backup", "/glossary/ransomware", "/glossary/object-storage", "/glossary/retention-policy"]
  ),
  g(
    "ransomware",
    "Ransomware",
    "What Is Ransomware?",
    "Ransomware: How It Threatens Backups",
    "Ransomware is malware that encrypts or steals data and demands payment. Learn how attacks typically unfold and which backup practices aid recovery.",
    "Ransomware is malicious software that encrypts an organization's data, steals it, or both, and then demands payment to restore access or prevent disclosure.",
    [
      ["Definition", ["Attackers often gain access through phishing, stolen credentials or unpatched systems, then move through the network before triggering encryption. Many attacks also exfiltrate data for extortion."]],
      ["Why backups are targeted", ["Recent, restorable backups let victims recover without paying, so attackers often try to find and delete them first. Backup credentials and consoles are high-value targets."], ["Keep backup credentials separate", "Use isolated or immutable copies", "Monitor for unusual deletions", "Test restores regularly"]],
      ["Relevant controls", ["Encryption at rest, write-only credentials, role-based permissions, audit logs and failure alerts all reduce risk. None replaces a tested recovery plan and copies stored beyond an attacker's reach."]]
    ],
    [
      ["Do backups stop data theft?", "No. Backups help you recover data, but stolen data needs other controls such as access management and encryption."],
      ["Should backups be scanned before restoring?", "Yes. Make sure you restore from a point before the compromise and that the environment is clean."]
    ],
    ["/glossary/immutable-backup", "/glossary/air-gapped-backup", "/glossary/disaster-recovery", "/security"]
  ),
  g(
    "data-loss",
    "Data Loss",
    "What Is Data Loss?",
    "Data Loss: Causes and Prevention",
    "Data loss happens when information is destroyed, deleted or made unreadable. Learn the most common causes and the backup practices that limit its impact.",
    "Data loss is any event in which data is destroyed, deleted, corrupted or made inaccessible, whether by accident, failure or attack.",
    [
      ["Common causes", ["Human error is a frequent cause, such as dropping the wrong table or running a destructive command. Others include hardware failure, software bugs, failed migrations, provider incidents and malicious actions."], ["Accidental deletion", "Hardware or provider failure", "Bad deployments and migrations", "Ransomware and insider threats"]],
      ["Limiting the damage", ["Backups limit data loss to the gap since the last good copy, which is why backup frequency follows your RPO. Retention matters too: if a problem is noticed late, you need copies older than the damage."]],
      ["Detection", ["The longer loss goes unnoticed, the harder recovery becomes. Failure alerts, activity logs and periodic restore checks shorten the time to detection."]]
    ],
    [
      ["Is data loss always permanent?", "Not if a usable backup exists from before the event."],
      ["What is the most common cause of data loss?", "Human error is widely cited as a leading cause, though the mix varies by organization."]
    ],
    ["/glossary/recovery-point-objective-rpo", "/glossary/data-corruption", "/glossary/backup", "/glossary/retention-policy"]
  ),
  g(
    "data-corruption",
    "Data Corruption",
    "What Is Data Corruption?",
    "Data Corruption: Causes and Detection",
    "Data corruption is unintended change that makes data wrong or unreadable. Learn how corruption occurs, why it spreads into backups and how to catch it early.",
    "Data corruption is an unintended change to data that makes it incorrect, inconsistent or unreadable.",
    [
      ["Definition", ["Corruption can be physical, such as damaged disk sectors, or logical, such as a bug that writes wrong values. Logical corruption is often harder to notice because the data still looks valid."]],
      ["Why it spreads", ["Replication and sync tools copy corrupted data quickly. Backups taken after the corruption also contain it, so recovery requires a copy from before the problem began."], ["Replicas copy corruption", "Recent backups may be affected", "Longer retention gives more options"]],
      ["Detection", ["Checksums, database consistency checks, application-level validation and test restores help find corruption. Authenticated encryption such as AES-256-GCM detects changes to encrypted backup files."]]
    ],
    [
      ["Can backups be corrupted?", "Yes. Verification, checksums and test restores help detect it."],
      ["What is silent corruption?", "Corruption that produces no immediate error and is discovered only later."]
    ],
    ["/glossary/data-integrity", "/glossary/checksum", "/glossary/backup-verification", "/glossary/data-loss"]
  ),
  g(
    "backup-rotation",
    "Backup Rotation",
    "What Is Backup Rotation?",
    "Backup Rotation Schemes Explained",
    "Backup rotation is the scheme for reusing or replacing backup copies over time. Learn how rotation balances history, storage cost and recovery options.",
    "Backup rotation is the method used to decide which backups to keep, replace or delete over time, so that storage stays bounded while useful history remains.",
    [
      ["Definition", ["The term comes from rotating physical tapes, but the concept applies to any storage. A rotation scheme defines how many copies exist and how far back they reach."]],
      ["Common schemes", ["Simple first-in, first-out rotation keeps the most recent N backups. Grandfather-father-son keeps daily, weekly and monthly sets. Tower of Hanoi uses an exponential pattern for long history with few copies."], ["FIFO: last N backups", "GFS: daily, weekly, monthly", "Tower of Hanoi: exponential spacing"]],
      ["Rotation in modern tools", ["Most backup tools express rotation as a retention policy and prune expired copies automatically. Data Safeguard applies retention per project and prunes old snapshots."]]
    ],
    [
      ["Is rotation the same as retention?", "Closely related. Retention states how long to keep backups; rotation is the scheme that carries it out."],
      ["Which rotation is best?", "It depends on how far back you need to recover and your storage budget."]
    ],
    ["/glossary/gfs-rotation", "/glossary/retention-policy", "/glossary/pruning", "/features/retention-control"]
  ),
  g(
    "gfs-rotation",
    "GFS Rotation",
    "What Is GFS (Grandfather-Father-Son) Rotation?",
    "GFS Backup Rotation: Grandfather-Father-Son",
    "GFS rotation keeps daily (son), weekly (father) and monthly (grandfather) backups for long history with few copies. Learn how to plan a GFS scheme.",
    "Grandfather-father-son (GFS) rotation is a tiered retention scheme that keeps daily, weekly and monthly backups for different lengths of time.",
    [
      ["How it works", ["Daily backups (sons) are kept for about a week. One backup each week (father) is kept for a month or so. One backup each month (grandfather) is kept for a year or longer. Exact periods vary by need."], ["Sons: daily, short retention", "Fathers: weekly, medium retention", "Grandfathers: monthly, long retention"]],
      ["Why it is popular", ["GFS offers fine-grained recent recovery points and coarse long-term history without storing every daily backup indefinitely. It also helps when problems are discovered weeks after they occur."]],
      ["Implementing it", ["Some tools support GFS directly. Others let you approximate it with separate schedules and retention periods, such as a daily job kept seven days and a weekly job kept five weeks."]]
    ],
    [
      ["How many backups does GFS keep?", "With 7 daily, 4 weekly and 12 monthly copies, about 23 at any time."],
      ["Can I add yearly backups?", "Yes. Some schemes add a yearly tier for long-term records."]
    ],
    ["/glossary/backup-rotation", "/glossary/retention-policy", "/cron/weekly-sunday-backup-cron", "/cron/monthly-first-day-backup-cron"]
  ),
  g(
    "pruning",
    "Pruning",
    "What Is Backup Pruning?",
    "Backup Pruning: Removing Expired Copies",
    "Pruning automatically deletes backups that fall outside the retention policy. Learn how pruning keeps storage lean and what to check before enabling it.",
    "Pruning is the automatic removal of backups that are no longer required by the retention policy.",
    [
      ["Definition", ["After each run, or on a schedule, a pruning process compares existing backups against the retention rules and deletes those that have expired."]],
      ["Why it matters", ["Without pruning, backup storage grows indefinitely, raising costs and eventually hitting quotas. Automatic pruning keeps usage predictable."], ["Controls storage cost", "Prevents quota exhaustion", "Enforces data minimization"]],
      ["Precautions", ["Make sure pruning never removes the last good backup, or a full backup that incrementals depend on. Consider what happens if backups fail for several days: count-based retention keeps the last N copies, while age-based retention may delete them all. Data Safeguard prunes old snapshots automatically according to retention settings."]]
    ],
    [
      ["Can pruned backups be recovered?", "Usually not. Treat pruning as permanent deletion."],
      ["Should pruning run if the latest backup failed?", "Ideally, retention logic should protect the most recent successful backups."]
    ],
    ["/glossary/retention-policy", "/glossary/storage-quota", "/features/retention-control", "/glossary/backup-rotation"]
  ),
  g(
    "compression",
    "Compression",
    "What Is Backup Compression?",
    "Backup Compression: Saving Space and Time",
    "Compression shrinks backup files by encoding repeated patterns efficiently. Learn common algorithms, trade-offs and how it interacts with encryption.",
    "Compression reduces the size of data by encoding repeated patterns more efficiently, so backups use less storage and transfer faster.",
    [
      ["Definition", ["Lossless algorithms such as gzip, zstd and LZ4 shrink data without losing any information. Text-heavy database dumps often compress well, while already-compressed images and archives do not."]],
      ["Trade-offs", ["Higher compression levels save more space but use more CPU and time. Faster algorithms suit large, frequent jobs; stronger ones suit long-term storage."], ["gzip: widely supported", "zstd: good balance of speed and ratio", "LZ4: very fast, lower ratio"]],
      ["Order with encryption", ["Compress before encrypting. Encrypted data looks random and cannot be compressed effectively afterward."]]
    ],
    [
      ["Does compression slow down restores?", "Decompression adds some time, but smaller files may transfer faster, so the net effect varies."],
      ["Should I compress already compressed files?", "Usually there is little benefit."]
    ],
    ["/glossary/deduplication", "/glossary/storage-quota", "/glossary/database-dump", "/glossary/encryption-at-rest"]
  ),
  g(
    "deduplication",
    "Deduplication",
    "What Is Data Deduplication?",
    "Deduplication in Backup Storage",
    "Deduplication stores identical chunks of data only once, cutting backup storage use. Learn how file-level and block-level deduplication work and their limits.",
    "Deduplication is a technique that detects identical pieces of data and stores them only once, replacing duplicates with references.",
    [
      ["Definition", ["File-level deduplication removes identical files. Block-level or chunk-level deduplication splits data into pieces, hashes each one and stores only unique chunks."]],
      ["Benefits in backup", ["Repeated full backups of slowly changing data contain mostly the same content. Deduplication can reduce the storage needed for long retention significantly, depending on how much the data changes."], ["Efficient long retention", "Less data transferred", "Depends on data change patterns"]],
      ["Limits", ["Encrypted or compressed data deduplicates poorly unless deduplication happens first. A damaged shared chunk can affect many backups, so integrity checks are important."]]
    ],
    [
      ["Is deduplication the same as compression?", "No. Compression shrinks data within a file; deduplication removes repeats across files or backups."],
      ["Does deduplication increase risk?", "It concentrates data, so verifying the integrity of shared chunks matters."]
    ],
    ["/glossary/compression", "/glossary/checksum", "/glossary/storage-quota", "/glossary/full-backup"]
  ),
  g(
    "backup-catalog",
    "Backup Catalog",
    "What Is a Backup Catalog?",
    "Backup Catalog: Indexing Your Backups",
    "A backup catalog is an index of what backups exist, what they contain and where they are stored. Learn why a catalog speeds up finding the right restore point.",
    "A backup catalog is an index that records which backups exist, when they were taken, what they contain, where they are stored and whether they succeeded.",
    [
      ["Definition", ["Catalogs let operators find the right backup without opening every file. Entries typically include source, timestamp, size, status, location and retention expiry."]],
      ["Why it matters", ["During an incident, time spent searching for the correct backup adds directly to recovery time. A clear history also shows gaps, such as days when jobs failed."], ["Source and timestamp", "Status and size", "Storage location", "Expiry under retention"]],
      ["In practice", ["Data Safeguard's Backups and Backup History areas, with Downloads, serve this purpose by showing what ran and letting teams retrieve copies."]]
    ],
    [
      ["What if the catalog is lost?", "Some tools can rebuild it by scanning storage; others cannot. Protect the catalog as carefully as the backups."],
      ["Is a catalog required?", "Not strictly, but it makes restores much faster and less error-prone."]
    ],
    ["/glossary/backup-job", "/glossary/restore", "/glossary/recovery-time-objective-rto", "/features/scheduled-hands-free-backups"]
  ),
  g(
    "backup-job",
    "Backup Job",
    "What Is a Backup Job?",
    "Backup Job: Definition and Lifecycle",
    "A backup job is one configured run that copies data from a source to storage. Learn the typical stages of a job and the signals worth monitoring.",
    "A backup job is a defined task that copies data from a specific source to a backup destination, either once or on a recurring schedule.",
    [
      ["Definition", ["A job ties together a source, a destination, credentials, a schedule and a retention rule. Each execution produces a backup and a result such as success or failure."]],
      ["Lifecycle", ["A typical run connects to the source, reads or exports data, optionally compresses and encrypts it, uploads it, verifies it and then applies retention."], ["Connect and authenticate", "Export and package data", "Encrypt and store", "Verify and prune"]],
      ["Monitoring", ["Watch for failures, unusual duration and unexpected size changes. A sudden drop in backup size can signal missing data. Data Safeguard runs and verifies jobs automatically and emails on failures."]]
    ],
    [
      ["What is a job versus a schedule?", "The schedule says when to run; the job defines what runs."],
      ["Why would a job fail?", "Common reasons include expired credentials, network issues, permission changes and full storage."]
    ],
    ["/glossary/backup-schedule", "/glossary/alerting", "/glossary/backup-verification", "/features/scheduled-hands-free-backups"]
  ),
  g(
    "backup-schedule",
    "Backup Schedule",
    "What Is a Backup Schedule?",
    "Backup Schedule: How to Plan Frequency",
    "A backup schedule sets when and how often backups run. Learn how to derive frequency from RPO, avoid peak hours and stagger jobs across many sources.",
    "A backup schedule defines when and how often backup jobs run for each source.",
    [
      ["Definition", ["Schedules are commonly written as cron expressions, such as hourly, nightly at 02:00 or weekly on Sunday. Different data sets often warrant different schedules."]],
      ["Choosing frequency", ["Start from the RPO: how much data loss is acceptable for this system. Then consider load, backup duration and storage cost. Critical transactional databases may need frequent backups; static assets may need only weekly ones."], ["Derive frequency from RPO", "Avoid peak usage times", "Stagger jobs to spread load", "Account for time zones"]],
      ["In Data Safeguard", ["Data Safeguard schedules backups with cron and per-project retention policies, so each project can have its own cadence."]]
    ],
    [
      ["Should all databases share one schedule?", "Not necessarily. Match each schedule to the data's importance and change rate."],
      ["What time zone do cron schedules use?", "It depends on the scheduler. Confirm whether it uses UTC or a local zone."]
    ],
    ["/glossary/cron-expression", "/glossary/recovery-point-objective-rpo", "/features/scheduled-hands-free-backups", "/cron"]
  ),
  g(
    "restore-testing",
    "Restore Testing",
    "What Is Restore Testing?",
    "Restore Testing: Proving Backups Work",
    "Restore testing means regularly restoring backups to confirm they are complete and usable. Learn how to plan restore drills and what to measure during them.",
    "Restore testing is the practice of regularly restoring backups into a test environment to confirm that they work and to measure how long recovery takes.",
    [
      ["Definition", ["A backup is only valuable if it restores. Restore tests check the whole path: finding the backup, retrieving it, decrypting it, loading it and confirming the application can use the data."]],
      ["Planning a drill", ["Pick a backup, restore it to an isolated environment, run checks and record the time taken and any problems. Rotate which systems you test, and include someone other than the usual operator."], ["Restore to an isolated target", "Validate data with real checks", "Time every step", "Update the runbook"]],
      ["Using the results", ["Measured restore times show whether your RTO is realistic. Problems found during drills are far cheaper to fix than problems found during an outage. Data Safeguard's Restore Guide is a useful place to start documenting steps."]]
    ],
    [
      ["How often should restores be tested?", "Many teams test critical systems monthly or quarterly, and after major changes."],
      ["Is automated verification enough?", "It helps, but a periodic full restore checks things automation can miss."]
    ],
    ["/glossary/backup-verification", "/glossary/recovery-time-objective-rto", "/glossary/restore", "/glossary/mean-time-to-recovery-mttr"]
  ),
  g(
    "mean-time-to-recovery-mttr",
    "Mean Time to Recovery (MTTR)",
    "What Is Mean Time to Recovery (MTTR)?",
    "Mean Time to Recovery (MTTR) Defined",
    "Mean time to recovery is the average time it takes to restore service after an incident. Learn how MTTR is measured and which practices bring it down.",
    "Mean time to recovery (MTTR) is the average time between the start of an incident and the full restoration of service, measured across many incidents.",
    [
      ["Definition", ["MTTR is calculated by adding the recovery time of each incident and dividing by the number of incidents. The abbreviation is also used for mean time to repair or respond, so define it clearly in your reports."]],
      ["What drives it", ["MTTR includes detection, diagnosis, decision-making and the restore itself. Slow alerting or unclear ownership can outweigh the technical restore time."], ["Fast failure detection", "Clear ownership and runbooks", "Practiced restore procedures"]],
      ["MTTR versus RTO", ["RTO is the target you commit to. MTTR is what actually happens on average. Comparing the two shows whether your recovery planning is realistic."]]
    ],
    [
      ["Is a low MTTR always good?", "Generally, but also watch incident frequency. Fast recovery from frequent incidents still signals a problem."],
      ["How can I reduce MTTR?", "Improve alerting, document restores and run regular drills."]
    ],
    ["/glossary/recovery-time-objective-rto", "/glossary/restore-testing", "/glossary/alerting", "/glossary/disaster-recovery"]
  ),
  g(
    "service-level-agreement-sla",
    "Service Level Agreement (SLA)",
    "What Is an SLA (Service Level Agreement)?",
    "SLA: Service Level Agreement Explained",
    "An SLA is a contract that defines the service level a provider commits to and what happens if it is missed. Learn the common SLA terms and how to read them.",
    "A service level agreement (SLA) is a formal commitment between a provider and a customer that defines expected service levels and the remedies if they are not met.",
    [
      ["Definition", ["SLAs often cover availability, support response times and sometimes recovery commitments. They usually specify how metrics are measured and what credits or remedies apply."]],
      ["Related terms", ["A service level indicator (SLI) is the measured metric. A service level objective (SLO) is the internal target. The SLA is the external, contractual promise, typically looser than internal SLOs."], ["SLI: what you measure", "SLO: the target", "SLA: the contractual commitment"]],
      ["Reading an SLA", ["Check exclusions, measurement windows and how to claim remedies. Data Safeguard lists SLA and onboarding as part of its Enterprise plan; contact sales for the specific terms."]]
    ],
    [
      ["Does an SLA guarantee no downtime?", "No. It defines acceptable levels and remedies when they are missed."],
      ["Is an SLA the same as an SLO?", "No. An SLO is an internal target; an SLA is a contractual commitment."]
    ],
    ["/pricing/enterprise-plan", "/glossary/recovery-time-objective-rto", "/glossary/business-continuity", "/contact"]
  ),
  g(
    "data-sovereignty",
    "Data Sovereignty",
    "What Is Data Sovereignty?",
    "Data Sovereignty: Where Your Data Lives",
    "Data sovereignty is the idea that data is subject to the laws of the country where it is stored. Learn how it affects backup storage location decisions.",
    "Data sovereignty is the principle that data is subject to the laws and governance of the country or region where it is collected or stored.",
    [
      ["Definition", ["Related terms include data residency, which is the physical or geographic location of data, and data localization, which describes laws that require certain data to stay within a jurisdiction."]],
      ["Why backups are affected", ["Backups are copies of data, so they are generally subject to the same rules as the originals. Storing backups in another region or with a different provider may raise residency questions."], ["Know where each copy is stored", "Check provider and region choices", "Document cross-border transfers"]],
      ["Getting it right", ["Requirements vary by country, industry and contract. Consult your legal or compliance team before choosing backup storage locations, and confirm storage location details with any vendor."]]
    ],
    [
      ["Is data residency the same as sovereignty?", "Not exactly. Residency is about location; sovereignty is about which laws apply."],
      ["Do backups count for residency rules?", "Often yes. Treat backups as copies of the original data."]
    ],
    ["/glossary/offsite-backup", "/use-cases/backups-and-audit-preparation", "/industries/backups-in-public-sector-it", "/security"]
  ),
  g(
    "droplet",
    "Droplet",
    "What Is a DigitalOcean Droplet?",
    "DigitalOcean Droplet: Definition",
    "A Droplet is a DigitalOcean virtual machine. Learn what Droplets are, how snapshots and backups for them work, and what data still needs separate protection.",
    "A Droplet is DigitalOcean's name for a Linux-based virtual machine running on its cloud infrastructure.",
    [
      ["Definition", ["Droplets come in various sizes and types and host applications, databases and services. Each has its own disk, and you can attach additional block storage volumes."]],
      ["Protecting Droplets", ["DigitalOcean provides Droplet snapshots taken on demand and an optional automated backup feature. These capture the disk image, which helps rebuild a server quickly."], ["Disk-level snapshots", "Provider backup options", "Application-level backups for databases"]],
      ["Beyond disk images", ["Databases running on a Droplet benefit from application-consistent dumps in addition to disk images. Keeping copies outside the same account adds protection. Data Safeguard lists DigitalOcean as a supported source and storage target."]]
    ],
    [
      ["Is a Droplet snapshot enough for a database?", "It may be crash-consistent. A database dump provides a cleaner, portable copy."],
      ["Are Droplet snapshots stored offsite?", "They remain within DigitalOcean, so consider an additional copy elsewhere."]
    ],
    ["/integrations/digitalocean", "/glossary/snapshot", "/guides/digitalocean-backup-strategy", "/glossary/managed-database"]
  ),
  g(
    "managed-database",
    "Managed Database",
    "What Is a Managed Database?",
    "Managed Database: What the Provider Handles",
    "A managed database is a database service run by a cloud provider that handles setup, patching and often backups. Learn what is managed and what remains yours.",
    "A managed database is a database service operated by a cloud provider, which handles infrastructure tasks such as provisioning, patching, failover and often automated backups.",
    [
      ["Definition", ["Examples include Amazon RDS, DigitalOcean Managed Databases and MongoDB Atlas. You connect with a connection string while the provider runs the servers."]],
      ["Shared responsibility", ["Providers protect the infrastructure, but you remain responsible for your data, access control and how long you need copies. Provider backups may have limited retention and usually live in the same account."], ["Provider: servers, patching, failover", "You: data, access, retention needs", "Both: understanding restore options"]],
      ["Independent backups", ["An independent copy stored outside the provider account protects against account issues, accidental database deletion and retention limits. Data Safeguard supports MySQL, PostgreSQL and MongoDB as sources."]]
    ],
    [
      ["Do managed databases need extra backups?", "Often yes, for longer retention and copies outside the provider account."],
      ["Can I run dumps against a managed database?", "Usually, with a user that has the required read privileges."]
    ],
    ["/glossary/connection-string", "/integrations/postgresql", "/integrations/mysql", "/glossary/offsite-backup"]
  ),
  g(
    "connection-string",
    "Connection String",
    "What Is a Connection String?",
    "Connection String: Format and Security",
    "A connection string holds the details needed to connect to a database, such as host, port, user and options. Learn the format and how to handle it safely.",
    "A connection string is a single text value containing the details an application needs to connect to a database, such as host, port, database name, user and options.",
    [
      ["Definition", ["Many databases use a URI format, for example postgresql://user:password@host:5432/dbname or mongodb+srv://user:password@cluster/db. Options such as TLS settings are often added as query parameters."]],
      ["Security", ["Connection strings often include passwords, which makes them secrets. Keep them out of source code, logs and chat messages, and give the user only the privileges needed."], ["Treat as a secret", "Enable TLS options", "Use least-privilege users", "Rotate after exposure"]],
      ["In backup tools", ["Backup platforms need connection details to reach each source. In Data Safeguard, credentials are encrypted on entry and write-only, so they are not displayed after saving."]]
    ],
    [
      ["Why do special characters break connection strings?", "Characters such as @ or : in passwords must be URL-encoded in URI formats."],
      ["Should I use the admin user for backups?", "No. Create a dedicated user with only the required privileges."]
    ],
    ["/glossary/write-only-credentials", "/glossary/service-account", "/glossary/encryption-in-transit", "/glossary/managed-database"]
  ),
  g(
    "service-account",
    "Service Account",
    "What Is a Service Account?",
    "Service Account: Non-Human Identities",
    "A service account is an identity used by software rather than a person. Learn how service accounts work and how to scope them for backup integrations.",
    "A service account is a non-human identity that applications and automated processes use to authenticate to systems and APIs.",
    [
      ["Definition", ["Cloud platforms such as Google Cloud and AWS (through IAM roles and users) use service identities for automation. Databases also use dedicated users for applications and backup jobs."]],
      ["Good practice", ["Give each integration its own service account so access can be scoped, monitored and revoked independently. Avoid sharing personal accounts with tools."], ["One account per integration", "Minimum required permissions", "Rotate keys and passwords", "Disable when unused"]],
      ["Why it matters for backups", ["Backup service accounts often have read access to all important data. Scoping them tightly and storing their credentials securely limits the impact if one is exposed."]]
    ],
    [
      ["Can a service account use MFA?", "Usually not in the same way as people, so protect its keys and limit its permissions."],
      ["Should backups run under a personal account?", "No. If that person leaves, backups may break, and access is harder to audit."]
    ],
    ["/glossary/least-privilege", "/glossary/api-token", "/glossary/write-only-credentials", "/glossary/role-based-access-control-rbac"]
  ),
  g(
    "api-token",
    "API Token",
    "What Is an API Token?",
    "API Token: Definition and Safe Handling",
    "An API token is a secret string that authenticates requests to a service. Learn about token scopes and expiry, and how to store and rotate tokens safely.",
    "An API token is a secret value that a program sends with requests to prove its identity or permissions to an API.",
    [
      ["Definition", ["Examples include GitHub personal access tokens, DigitalOcean API tokens and cloud access keys. A token often carries scopes that define what it can do."]],
      ["Handling tokens safely", ["Tokens work like passwords. Anyone who has one can act with its permissions, so store them securely, keep them out of repositories and limit their scope and lifetime."], ["Use the narrowest scopes", "Set expiry where supported", "Rotate regularly", "Revoke immediately if exposed"]],
      ["In backup integrations", ["Sources such as GitHub and DigitalOcean commonly use tokens. Data Safeguard encrypts credentials on entry and treats them as write-only."]]
    ],
    [
      ["Is a token safer than a password?", "Often, because it can be scoped and revoked independently. It must still be protected."],
      ["What should I do if a token leaks?", "Revoke it, issue a new one and review activity logs for misuse."]
    ],
    ["/glossary/service-account", "/glossary/oauth", "/glossary/write-only-credentials", "/integrations/github"]
  ),
  g(
    "weekly-digest",
    "Weekly Digest",
    "What Is a Weekly Digest?",
    "Weekly Digest: Summary Reports by Email",
    "A weekly digest is a scheduled summary email of activity over the past week. Learn what a useful backup digest includes and how it complements real-time alerts.",
    "A weekly digest is a summary message, usually an email, that reports activity and status over the previous week.",
    [
      ["Definition", ["Digests group information that does not need immediate action, so recipients get an overview without a stream of individual notifications."]],
      ["What a backup digest covers", ["A useful backup digest highlights how many jobs ran, which failed, storage trends and any items that need attention. It helps stakeholders who do not watch dashboards stay informed."], ["Job successes and failures", "Storage usage and trends", "Items needing follow-up"]],
      ["Digests and alerts", ["Digests are not a substitute for immediate alerts. Data Safeguard sends email alerts on failures and storage-quota warnings, plus a weekly digest, and offers reports and scheduled reports."]]
    ],
    [
      ["Who should receive the digest?", "People responsible for backups, plus leads who need periodic visibility."],
      ["Can a digest replace failure alerts?", "No. Failures should be reported as they happen."]
    ],
    ["/glossary/alerting", "/features/alerts-and-reports", "/faq/alerts-and-reports-faq", "/glossary/storage-quota"]
  ),
  g(
    "alerting",
    "Alerting",
    "What Is Alerting?",
    "Alerting for Backups: What to Notify On",
    "Alerting notifies people when something needs attention, such as a failed backup. Learn which backup events deserve alerts and how to avoid alert fatigue.",
    "Alerting is the practice of automatically notifying the right people when a system event needs attention, such as a failed job or a resource nearing its limit.",
    [
      ["Definition", ["Alerts are triggered by rules on events or metrics and delivered through channels such as email, chat or paging tools. Good alerts are actionable and reach someone who can respond."]],
      ["What to alert on for backups", ["Failed jobs are the obvious case. Also consider jobs that did not run at all, backups much smaller than usual and storage approaching its quota."], ["Job failures", "Missed schedules", "Unusual size changes", "Storage-quota warnings"]],
      ["Avoiding alert fatigue", ["Too many noisy alerts lead people to ignore them. Route alerts to owners, keep them specific and review them periodically. Data Safeguard emails on failures and storage-quota warnings."]]
    ],
    [
      ["Is email alerting enough?", "For many teams, yes, as long as someone owns the inbox. Critical systems may also need paging."],
      ["What is alert fatigue?", "When frequent low-value alerts cause people to overlook important ones."]
    ],
    ["/glossary/weekly-digest", "/features/alerts-and-reports", "/glossary/backup-job", "/glossary/mean-time-to-recovery-mttr"]
  ),
  g(
    "organization",
    "Organization",
    "What Is an Organization in a SaaS App?",
    "Organization: The Top-Level Account Unit",
    "In SaaS, an organization is the top-level account that groups members, projects, billing and data. Learn how organizations relate to tenants and roles.",
    "In software platforms, an organization is the top-level account that groups a company's or team's members, projects, settings, billing and data.",
    [
      ["Definition", ["Members belong to an organization and receive roles within it. Projects and resources sit inside the organization, and plans and limits usually apply at this level."]],
      ["Organizations and tenancy", ["In multi-tenant platforms, the organization is often the tenant boundary: data from one organization must never be visible to another."]],
      ["In Data Safeguard", ["Data Safeguard gives each organization a dedicated, isolated database. Members are invited into the organization and given per-role permissions, and plan limits for databases, storage and members apply per plan."]]
    ],
    [
      ["Can one person belong to several organizations?", "Many platforms allow it. Check the product's account settings."],
      ["Is an organization the same as a workspace?", "Terms vary. Some products use workspace for the top level, others for a subdivision such as a project."]
    ],
    ["/glossary/tenant-isolation", "/glossary/project-workspace", "/glossary/member-invite", "/faq/organizations-and-tenancy-faq"]
  ),
  g(
    "project-workspace",
    "Project Workspace",
    "What Is a Project Workspace?",
    "Project Workspace: Grouping Related Work",
    "A project workspace groups related resources, settings and schedules within an organization. Learn how projects help organize backups by app or client.",
    "A project workspace is a container within an organization that groups related resources, such as databases and repositories, along with their settings.",
    [
      ["Definition", ["Projects separate work by application, environment, team or client. Settings applied at the project level affect everything in it, which keeps configuration consistent."]],
      ["Organizing backups by project", ["Grouping sources by project makes it easier to set the right schedule and retention for each system and to see which backups belong to which application."], ["One project per app or client", "Separate production from staging", "Consistent policy per project"]],
      ["In Data Safeguard", ["Data Safeguard has a Projects area, and cron schedules and retention policies are set per project. Agencies and service providers can use projects to separate work for different clients."]]
    ],
    [
      ["Should staging and production share a project?", "Often not, since they usually need different schedules and retention."],
      ["Can projects have different retention?", "In Data Safeguard, yes. Retention policies are set per project."]
    ],
    ["/glossary/organization", "/glossary/retention-policy", "/use-cases/backups-for-agencies", "/features/scheduled-hands-free-backups"]
  ),
  g(
    "member-invite",
    "Member Invite",
    "What Is a Member Invite?",
    "Member Invite: Adding People to a Team",
    "A member invite adds a person to an organization with a chosen role. Learn good practice for inviting teammates, assigning roles and removing access later.",
    "A member invite is a request, usually sent by email, that lets a person join an organization in an application with a specified role.",
    [
      ["Definition", ["An administrator enters the person's email and selects a role. The recipient accepts the invite, signs in and gains the permissions of that role."]],
      ["Good practice", ["Assign the lowest role that meets the person's needs, prefer company email addresses and review pending invites so old ones do not linger. Remove access promptly when people leave."], ["Choose the least privileged role", "Use work email addresses", "Clear stale invites", "Offboard promptly"]],
      ["In Data Safeguard", ["Data Safeguard supports member invites with per-role permissions, a Members area and an audit log. Member limits are 3 on Free, 15 on Pro and 50 on Business, with Enterprise custom."]]
    ],
    [
      ["Do invited members count toward plan limits?", "Plan limits apply to members. Contact sales to confirm how pending invites are counted."],
      ["Can I change a member's role later?", "Typically yes, through access control settings."]
    ],
    ["/glossary/role-based-access-control-rbac", "/glossary/organization", "/features/roles-rbac-and-audit", "/faq/team-and-access-faq"]
  ),
];
