import type { Article } from "./types";

export const cronPages: (Article & { expression: string; plain: string })[] = [
  {
    slug: "cron-every-15-minutes-for-backups",
    expression: "*/15 * * * *",
    plain: "At minutes 0, 15, 30 and 45 of every hour, every day.",
    title: "Cron Every 15 Minutes for Backups",
    seoTitle: "Cron Every 15 Minutes (*/15 * * * *) for Backups",
    description: "What */15 * * * * means, when a 15-minute backup cadence makes sense, its storage and load costs, and how to pair it with a short retention window.",
    h1: "Running backups every 15 minutes",
    intro: "The expression */15 * * * * fires four times an hour. It is one of the tightest schedules teams use for backups, and it only pays off for data that changes constantly.",
    sections: [
      {
        heading: "When a 15-minute cadence fits",
        body: [
          "A 15-minute schedule caps your recovery point objective (RPO) at roughly a quarter hour, assuming every job succeeds. That suits small, high-value datasets such as an order table, a configuration store or a repository that many people push to during the day.",
          "For large databases it is usually the wrong tool. If a full dump takes longer than 15 minutes, runs will overlap, compete for I/O and may never finish cleanly. Measure the duration of a single job before choosing this cadence."
        ]
      },
      {
        heading: "Trade-offs: storage, load and RPO",
        body: [
          "Ninety-six runs a day multiplies storage quickly when each run is a full copy. It also adds steady read load on the source, which can matter on a small managed database or a rate-limited API."
        ],
        bullets: [
          "Lower RPO in exchange for more storage and more source load.",
          "More jobs means more chances to notice a failure early, but also more alert noise if a source is flaky.",
          "Overlapping runs are a common failure mode; make sure only one job per source runs at a time."
        ]
      },
      {
        heading: "Pairing with retention",
        body: [
          "Frequent snapshots should be short-lived. A common pattern keeps the 15-minute copies for a day or two and relies on a separate daily or weekly schedule for longer history. In Data Safeguard you set cron and retention policies per project, and old snapshots prune automatically, so you can keep a tight high-frequency project alongside a longer-lived daily one.",
          "Watch your storage quota. Storage-quota warnings and failure emails help, but the cheapest fix is a retention window sized to the cadence."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "*/15 counts from minute 0 of each hour, not from when the schedule was saved. Time zones rarely matter at this frequency, though a DST change can make an hour appear to have extra or missing runs in local-time logs."
        ]
      }
    ],
    faqs: [
      { q: "Is */15 the same as 0,15,30,45?", a: "Yes. In standard cron the step syntax */15 in the minute field expands to 0, 15, 30 and 45." },
      { q: "Should I run full backups every 15 minutes?", a: "Only if a full backup is small and finishes well inside the interval. Otherwise choose a longer cadence or a method designed for continuous change capture." }
    ],
    related: ["/cron/cron-every-30-minutes-for-backups", "/glossary/recovery-point-objective-rpo", "/features/retention-control", "/cron/cron-syntax-reference-for-backups"]
  },
  {
    slug: "cron-every-30-minutes-for-backups",
    expression: "*/30 * * * *",
    plain: "At minutes 0 and 30 of every hour, every day.",
    title: "Cron Every 30 Minutes for Backups",
    seoTitle: "Cron Every 30 Minutes (*/30 * * * *) Explained",
    description: "How the */30 * * * * schedule works, which workloads justify half-hourly backups, the storage trade-offs, and how long to retain these frequent copies.",
    h1: "Backups every 30 minutes",
    intro: "The expression */30 * * * * runs twice an hour, on the hour and at half past. It is a middle ground between near-continuous protection and an hourly job.",
    sections: [
      {
        heading: "Who uses a half-hourly schedule",
        body: [
          "Teams pick 30 minutes when losing an hour of work would hurt but a 15-minute cadence creates too much load or storage. Typical examples are a busy application database during business growth, or a shared repository where several developers merge throughout the day.",
          "The rule of thumb is simple: the job must reliably finish in well under 30 minutes, including upload time to storage."
        ]
      },
      {
        heading: "Costs to weigh",
        body: [
          "Forty-eight runs a day is still a lot of copies. If each is a full dump, storage grows fast, and the source sees regular read spikes."
        ],
        bullets: [
          "RPO of about 30 minutes when jobs succeed.",
          "Half the run count of a 15-minute schedule, so roughly half the storage and load.",
          "A single failed run doubles your effective RPO to an hour until the next success."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "Keep half-hourly copies for a short window, often 24 to 72 hours, and let a daily schedule carry longer history. Because Data Safeguard lets you set cron and retention policies per project, you can split frequent and long-term protection into separate projects with their own pruning rules.",
          "Email alerts on failures matter more at this cadence: the value of frequent backups disappears quickly if a broken job goes unnoticed."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "Avoid writing 30 * * * * by mistake. That runs once an hour at minute 30, not every 30 minutes. Also check that half-hourly jobs do not collide with other scheduled maintenance on the same server."
        ]
      }
    ],
    faqs: [
      { q: "What is the difference between */30 and 30 in the minute field?", a: "*/30 means every 30 minutes (minutes 0 and 30). A plain 30 means only minute 30, so once per hour." },
      { q: "How long should I keep half-hourly backups?", a: "Usually a few days at most. Longer history is cheaper to keep at daily or weekly granularity." },
      { q: "Can I combine half-hourly and nightly schedules?", a: "Yes. Many teams keep a short-lived half-hourly tier for recent changes and a nightly tier with longer retention for history." }
    ],
    related: ["/cron/cron-every-15-minutes-for-backups", "/cron/hourly-cron-schedule-for-backups", "/glossary/backup-schedule", "/features/alerts-and-reports"]
  },
  {
    slug: "hourly-cron-schedule-for-backups",
    expression: "0 * * * *",
    plain: "At minute 0 of every hour, every day.",
    title: "Hourly Cron Schedule for Backups",
    seoTitle: "Hourly Cron (0 * * * *) for Database Backups",
    description: "The hourly cron expression 0 * * * * explained, with guidance on when hourly backups are worth it, storage impact, retention pairing and common mistakes.",
    h1: "Hourly backups with 0 * * * *",
    intro: "The expression 0 * * * * runs at the top of every hour. Hourly is a common default for production databases that change through the day.",
    sections: [
      {
        heading: "When hourly makes sense",
        body: [
          "An hourly schedule caps data loss at about one hour. For many business applications that is an acceptable RPO, and it keeps run counts at a manageable 24 per day.",
          "It works best when a single backup finishes in a few minutes. If a job takes 40 minutes, hourly runs leave little slack for retries or slow uploads."
        ]
      },
      {
        heading: "Trade-offs",
        body: ["Hourly copies are a balance point, but they still add up."],
        bullets: [
          "Storage: 24 copies a day, or 168 a week, if nothing is pruned.",
          "Load: a short read burst every hour on the source.",
          "Thundering herd: many systems schedule work at minute 0; consider an offset such as 7 * * * * to avoid contention."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "A common pattern keeps hourly snapshots for one to seven days, then relies on daily and weekly copies for older history, similar to a grandfather-father-son rotation. With Data Safeguard you define cron and retention per project, and expired snapshots prune automatically to keep storage lean.",
          "Review usage against your plan's storage limit. Storage-quota warnings give notice before you run out."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "In local time, DST transitions create one day with 23 hours and one with 25, so you will see one fewer or one extra run. If you schedule in UTC this does not happen."
        ]
      }
    ],
    faqs: [
      { q: "Is @hourly the same as 0 * * * *?", a: "In implementations that support the @hourly shortcut, yes. Not every scheduler accepts shortcuts, so the five-field form is more portable." },
      { q: "Why offset hourly jobs from minute 0?", a: "Many jobs run at the top of the hour. A small offset spreads load and reduces contention." },
      { q: "Do hourly backups replace transaction log shipping?", a: "No. Hourly snapshots bound data loss to about an hour. Continuous log-based methods, where a database supports them, are a separate technique for finer-grained recovery and are planned on their own." }
    ],
    related: ["/cron/cron-every-2-hours-for-backups", "/glossary/gfs-rotation", "/features/scheduled-hands-free-backups", "/glossary/recovery-point-objective-rpo"]
  },
  {
    slug: "cron-every-2-hours-for-backups",
    expression: "0 */2 * * *",
    plain: "At minute 0 of every second hour (00:00, 02:00, 04:00 and so on).",
    title: "Cron Every 2 Hours for Backups",
    seoTitle: "Cron Every 2 Hours (0 */2 * * *) for Backups",
    description: "Understand 0 */2 * * *, which runs at minute 0 every second hour. Learn when a two-hour backup cadence fits, its RPO trade-off and sensible retention.",
    h1: "Backups every two hours",
    intro: "The expression 0 */2 * * * runs twelve times a day, on even hours. It halves the run count of an hourly schedule while keeping data loss bounded to about two hours.",
    sections: [
      {
        heading: "Where it fits",
        body: [
          "Two-hour backups suit moderately active systems: internal tools, staging databases that testers rely on, or production data where an hour of extra exposure is acceptable in exchange for less load.",
          "It is also a reasonable step up for teams that started with nightly backups and now want intraday protection without doubling infrastructure costs."
        ]
      },
      {
        heading: "Trade-offs",
        body: [
          "Twelve runs a day keeps storage growth moderate. Each job has up to two hours to finish, which leaves room for larger dumps or slower storage targets. The cost is a worst-case RPO of about two hours, longer if a run fails."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "Keep two-hourly copies for a few days, then let daily snapshots take over. In Data Safeguard, cron and retention policies are set per project and old snapshots prune automatically, so the frequent tier does not grow without limit."
        ],
        bullets: [
          "Short tier: two-hourly copies for 2 to 7 days.",
          "Long tier: daily or weekly copies for weeks or months.",
          "Check usage against your storage quota."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "*/2 in the hour field starts at hour 0. If you want odd hours, write 1-23/2. Remember that the hours are in whatever time zone the scheduler uses, so a DST shift can move or skip a run in local time."
        ]
      }
    ],
    faqs: [
      { q: "How do I run every 2 hours on odd hours?", a: "Use 0 1-23/2 * * *, which fires at 01:00, 03:00 and so on." },
      { q: "Is a two-hour RPO good enough?", a: "It depends on how much data you can afford to recreate. Agree the target with the people who own the data." },
      { q: "What happens if a run takes longer than two hours?", a: "The next run may start while the previous one is still going, which adds load and can produce inconsistent results. Measure job duration and lengthen the interval if runs approach the limit." }
    ],
    related: ["/cron/hourly-cron-schedule-for-backups", "/cron/cron-every-4-hours-for-backups", "/glossary/retention-policy", "/cron/cron-syntax-reference-for-backups"]
  },
  {
    slug: "cron-every-4-hours-for-backups",
    expression: "0 */4 * * *",
    plain: "At minute 0 past every fourth hour (00:00, 04:00, 08:00, 12:00, 16:00, 20:00).",
    title: "Cron Every 4 Hours for Backups",
    seoTitle: "Cron Every 4 Hours (0 */4 * * *) Explained",
    description: "Learn what 0 */4 * * * does, why six backups a day suits many mid-sized workloads, and how to size retention and avoid overlap with peak traffic hours.",
    h1: "Backups every four hours",
    intro: "The expression 0 */4 * * * runs six times a day. It is a practical cadence for data that changes during the day but does not justify hourly copies.",
    sections: [
      {
        heading: "When four hours is right",
        body: [
          "Six runs a day gives intraday coverage for CRMs, content databases, analytics stores and repositories with steady but not constant activity. It suits teams that can tolerate redoing a few hours of work after an incident.",
          "Because each slot falls at fixed hours, look at where they land. 08:00, 12:00 and 16:00 may coincide with business peaks; shifting to 0 2-22/4 * * * moves runs to 02:00, 06:00, 10:00 and so on."
        ]
      },
      {
        heading: "Trade-offs",
        body: ["The four-hour cadence balances cost against exposure."],
        bullets: [
          "RPO of about four hours per successful run.",
          "Six copies a day keeps storage growth modest.",
          "Long jobs have plenty of time to finish before the next run."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "Keep four-hourly snapshots for about a week, and a daily or weekly series for longer. Data Safeguard lets you set cron and retention per project, with old snapshots pruned automatically, and email alerts tell you when a run fails so a gap does not silently stretch to eight hours."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "If the scheduler uses local time, DST changes shift where runs land relative to UTC. Document which time zone your schedules assume."
        ]
      }
    ],
    faqs: [
      { q: "Can I start the four-hour cycle at 02:00?", a: "Yes. Use 0 2-22/4 * * * to run at 02:00, 06:00, 10:00, 14:00, 18:00 and 22:00." },
      { q: "Is every 4 hours enough for production?", a: "For many systems it is. If an incident would cost more than four hours of data, choose a shorter cadence." },
      { q: "How do I know if four hours is too long?", a: "Ask what it would cost to recreate four hours of changes after an incident. If the answer is unacceptable, shorten the interval; if no one would notice, a longer cadence may be enough." }
    ],
    related: ["/cron/cron-every-6-hours-for-backups", "/cron/cron-every-2-hours-for-backups", "/glossary/backup-window", "/features/alerts-and-reports"]
  },
  {
    slug: "cron-every-6-hours-for-backups",
    expression: "0 */6 * * *",
    plain: "At minute 0 past every sixth hour (00:00, 06:00, 12:00, 18:00).",
    title: "Cron Every 6 Hours for Backups",
    seoTitle: "Cron Every 6 Hours (0 */6 * * *) for Backups",
    description: "The 0 */6 * * * expression runs four backups a day. See which workloads suit a six-hour cadence, the RPO trade-off and a retention plan that fits it.",
    h1: "Backups every six hours",
    intro: "The expression 0 */6 * * * fires four times a day, at midnight, 06:00, noon and 18:00. It gives each quarter of the day its own restore point.",
    sections: [
      {
        heading: "Good fits",
        body: [
          "Six-hourly backups suit systems with clear working periods, such as an internal admin database, a staging environment, or object storage that receives batch uploads a few times a day.",
          "It is also useful for teams spread across time zones, where activity is spread out but not intense in any one hour."
        ]
      },
      {
        heading: "Trade-offs",
        body: [
          "Four runs a day keeps storage and source load low. The trade-off is a worst-case RPO near six hours, which doubles to twelve if one run fails and nobody notices."
        ],
        bullets: [
          "Low run count and easy capacity planning.",
          "Noon and 18:00 may land on peak usage; consider an offset.",
          "Failure alerts are essential at longer intervals."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "A typical plan keeps six-hourly copies for one to two weeks. Weekly copies then carry longer history. In Data Safeguard you set cron and retention policies per project and old snapshots prune automatically, which keeps usage within your plan's storage."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "Shifting the schedule is easy: 0 3-21/6 * * * runs at 03:00, 09:00, 15:00 and 21:00. Confirm the scheduler's time zone so the shift lands where you expect, especially around DST changes."
        ]
      }
    ],
    faqs: [
      { q: "How do I offset a six-hour schedule?", a: "Use a range with a step, for example 0 3-21/6 * * * to start at 03:00." },
      { q: "Is 0 0,6,12,18 * * * the same?", a: "Yes. A list of hours and the */6 step produce the same four run times." },
      { q: "Do six-hourly backups need failure alerts?", a: "Yes. A single missed run silently doubles the gap between restore points, so make sure failure notifications reach someone who will act on them the same day." }
    ],
    related: ["/cron/cron-every-4-hours-for-backups", "/cron/cron-every-12-hours-for-backups", "/glossary/recovery-point-objective-rpo", "/features/retention-control"]
  },
  {
    slug: "cron-every-12-hours-for-backups",
    expression: "0 */12 * * *",
    plain: "At minute 0 past every twelfth hour (00:00 and 12:00).",
    title: "Cron Every 12 Hours for Backups",
    seoTitle: "Cron Every 12 Hours (0 */12 * * *) Explained",
    description: "What 0 */12 * * * means, how twice-a-day backups at midnight and noon compare with nightly runs, and how to size retention for a 12-hour cadence.",
    h1: "Backups every 12 hours",
    intro: "The expression 0 */12 * * * runs at midnight and noon. It is the simplest way to double the protection of a nightly backup.",
    sections: [
      {
        heading: "When to use it",
        body: [
          "A 12-hour cadence suits data that changes mainly during working hours and where losing half a day is tolerable. The noon run captures the morning's work; the midnight run captures the afternoon and evening.",
          "If you prefer different times, such as 01:00 and 13:00, use 0 1,13 * * *. See the twice-daily page for that variant."
        ]
      },
      {
        heading: "Trade-offs",
        body: ["Two runs a day is cheap but leaves longer gaps."],
        bullets: [
          "RPO up to about 12 hours.",
          "The noon run lands at a busy time for many applications; check the source can absorb it.",
          "Each job has a large window to finish."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "Many teams keep 12-hourly copies for two to four weeks. Because Data Safeguard sets cron and retention per project and prunes old snapshots automatically, you can match the retention window to how far back people usually need to restore."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "Midnight jobs collide with other nightly tasks such as log rotation or reporting. On DST change days, a local-time midnight still exists, but a 02:00 job may not; that is one reason to avoid the 01:00 to 03:00 window in local time."
        ]
      }
    ],
    faqs: [
      { q: "Is 0 */12 * * * the same as 0 0,12 * * *?", a: "Yes, both run at 00:00 and 12:00." },
      { q: "Should I move the noon run?", a: "If noon is a peak for your application, shift both runs, for example to 03:00 and 15:00." },
      { q: "Should both 12-hourly runs be full backups?", a: "For most teams using simple dumps, yes, since each restore point should stand on its own. Where a tool supports incremental methods, those can reduce the size of the second run." }
    ],
    related: ["/cron/twice-daily-backup-cron-schedule", "/cron/cron-every-6-hours-for-backups", "/glossary/backup-schedule", "/features/scheduled-hands-free-backups"]
  },
  {
    slug: "daily-backup-at-midnight-cron",
    expression: "0 0 * * *",
    plain: "At 00:00 every day.",
    title: "Daily Backup at Midnight Cron",
    seoTitle: "Daily at Midnight Cron (0 0 * * *) for Backups",
    description: "The 0 0 * * * schedule runs one backup at midnight. Learn when a nightly backup is enough, the midnight contention problem and how to set retention.",
    h1: "Daily backups at midnight",
    intro: "The expression 0 0 * * * runs once a day at 00:00. Nightly backups are the most common baseline for small teams and side projects.",
    sections: [
      {
        heading: "Why nightly is a common baseline",
        body: [
          "A daily backup gives one restore point per day with minimal load. For many databases and repositories that is enough, especially when paired with weekly copies kept for longer.",
          "Midnight also gives a clean daily boundary, which makes it easy to say which day a snapshot represents."
        ]
      },
      {
        heading: "Trade-offs",
        body: ["Daily backups are cheap, but the gaps are long."],
        bullets: [
          "RPO up to 24 hours.",
          "Midnight is a popular time; reports, log rotation and other jobs often run then.",
          "Midnight in which time zone? A server in UTC may run during your users' evening."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "A common starting point keeps daily copies for 7 to 30 days and weekly or monthly copies for longer. In Data Safeguard, cron and retention policies are set per project and expired snapshots prune automatically. Failure emails and the weekly digest help confirm the nightly job is actually running."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "If midnight is busy, try a quieter minute such as 0 2 * * * or 17 1 * * *. Always confirm the time zone the schedule is evaluated in."
        ]
      }
    ],
    faqs: [
      { q: "Is @daily the same as 0 0 * * *?", a: "Where the shortcut is supported, @daily and @midnight both mean 0 0 * * *." },
      { q: "Is one backup a day enough?", a: "It is enough if losing up to a day of changes is acceptable. Otherwise add an intraday schedule." },
      { q: "How long should I keep nightly backups?", a: "Long enough to cover the time it usually takes to notice a problem. Corruption or accidental deletion is often found days later, so 14 to 30 days of nightly copies is a common starting point." }
    ],
    related: ["/cron/daily-backup-at-2-am-cron", "/cron/off-peak-nightly-backup-cron", "/glossary/retention-policy", "/features/scheduled-hands-free-backups"]
  },
  {
    slug: "daily-backup-at-2-am-cron",
    expression: "0 2 * * *",
    plain: "At 02:00 every day.",
    title: "Daily Backup at 2 AM Cron",
    seoTitle: "Daily at 2 AM Cron (0 2 * * *) for Backups",
    description: "Why 0 2 * * * is a popular nightly backup slot, how it avoids midnight contention, and the daylight saving time trap that can skip or repeat the run.",
    h1: "Daily backups at 2 AM",
    intro: "The expression 0 2 * * * runs once a day at 02:00. It is a favourite nightly slot because traffic is usually low and midnight jobs have finished.",
    sections: [
      {
        heading: "Why 2 AM",
        body: [
          "Early morning hours tend to be the quietest for regional applications. Running at 02:00 avoids the cluster of jobs that start at midnight while still finishing before the working day.",
          "It is a good default for production databases where one daily restore point is acceptable."
        ]
      },
      {
        heading: "The DST trap",
        body: [
          "In many regions, clocks jump from 02:00 to 03:00 in spring and repeat 01:00 to 02:00 in autumn. Depending on the cron implementation, a 02:00 local-time job may be skipped, delayed, or run twice on those days.",
          "The simplest fixes are to schedule in UTC or to pick a time outside the transition window, such as 03:30 or 00:30."
        ]
      },
      {
        heading: "Trade-offs and retention",
        body: [
          "A daily run means an RPO of up to 24 hours and low cost. Pair it with a retention window that covers how late people notice problems; data corruption is often discovered days after it happens."
        ],
        bullets: [
          "Daily copies kept for 14 to 30 days is a common starting range.",
          "Add weekly or monthly copies for longer history.",
          "Data Safeguard sets cron and retention per project, with automatic pruning of old snapshots."
        ]
      }
    ],
    faqs: [
      { q: "Will a 2 AM job run on DST change days?", a: "It depends on the scheduler. Some skip it, some run it late, some run it twice. Use UTC or avoid 01:00 to 03:00 local time." },
      { q: "Is 2 AM quiet for global apps?", a: "Not necessarily. For a worldwide audience, look at your traffic graphs to find the real low point." },
      { q: "What happens if the 2 AM job fails?", a: "Without a failure alert, nobody may notice until a restore is needed. Make sure failures are reported by email so the gap can be fixed before the next night." }
    ],
    related: ["/cron/daily-backup-at-midnight-cron", "/cron/off-peak-nightly-backup-cron", "/glossary/backup-window", "/cron/cron-syntax-reference-for-backups"]
  },
  {
    slug: "twice-daily-backup-cron-schedule",
    expression: "0 1,13 * * *",
    plain: "At 01:00 and 13:00 every day.",
    title: "Twice-Daily Backup Cron Schedule",
    seoTitle: "Twice Daily Cron (0 1,13 * * *) for Backups",
    description: "Run backups twice a day with 0 1,13 * * *. Learn how to choose the two times, how list syntax works, and how retention should treat both daily copies.",
    h1: "Twice-daily backups",
    intro: "The expression 0 1,13 * * * uses a list in the hour field to run at 01:00 and 13:00. You can pick any two hours that suit your workload.",
    sections: [
      {
        heading: "Choosing the two times",
        body: [
          "The usual goal is one run after the busiest part of the working day and one overnight. For an office-hours application, 13:00 captures the morning and 01:00 captures the afternoon and evening.",
          "Unlike 0 */12 * * *, a list lets you place runs unevenly, for example 0 6,19 * * * to bracket a working day."
        ]
      },
      {
        heading: "Trade-offs",
        body: ["Two runs a day doubles nightly protection at modest cost."],
        bullets: [
          "RPO up to about 12 hours, or less during the period you care about most.",
          "A midday run may hit the source while users are active.",
          "Storage doubles compared with a single daily run."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "Some teams keep both daily copies for a week, then only the overnight copy for longer. In Data Safeguard, cron and retention are set per project, so one approach is a twice-daily project with a short window and a separate nightly project with a longer one."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "Do not put a space after the comma: 1, 13 breaks the field. Confirm the scheduler's time zone so the midday run does not drift into peak traffic after a DST change."
        ]
      }
    ],
    faqs: [
      { q: "Can I list minutes and hours together?", a: "Yes. For example 30 6,18 * * * runs at 06:30 and 18:30." },
      { q: "Is twice daily better than every 12 hours?", a: "They are the same frequency. A list gives you control over exactly when the two runs happen." },
      { q: "How do I decide which of the two runs to keep longer?", a: "Keep the run that represents the most complete state of a day, usually the overnight one, and treat the midday copy as short-lived protection for the working day." }
    ],
    related: ["/cron/cron-every-12-hours-for-backups", "/cron/daily-backup-at-2-am-cron", "/glossary/recovery-point-objective-rpo", "/features/retention-control"]
  },
  {
    slug: "weekdays-only-backup-cron",
    expression: "0 2 * * 1-5",
    plain: "At 02:00 on Monday through Friday.",
    title: "Weekdays-Only Backup Cron",
    seoTitle: "Weekdays Only Cron (0 2 * * 1-5) for Backups",
    description: "Use 0 2 * * 1-5 to back up Monday to Friday. Learn when skipping weekends is safe, why Monday's run matters, and the timing details that catch people out.",
    h1: "Backups on weekdays only",
    intro: "The expression 0 2 * * 1-5 runs at 02:00 Monday through Friday. It suits systems that are only changed during the working week.",
    sections: [
      {
        heading: "When to skip weekends",
        body: [
          "Internal tools, business-hours CRMs and development databases often see no weekend activity. Skipping Saturday and Sunday saves storage and reduces the number of near-identical copies.",
          "Be careful with the timing. A 02:00 Monday run captures Friday's work only if nothing changed over the weekend; the Friday evening changes are captured by the Saturday run that no longer exists. Consider 0 2 * * 2-6 so the Saturday run covers Friday."
        ]
      },
      {
        heading: "Trade-offs",
        body: ["Fewer runs, but blind spots if the assumption breaks."],
        bullets: [
          "Five copies a week instead of seven.",
          "Weekend changes from automation, scheduled jobs or on-call fixes are not covered until the next run.",
          "RPO can stretch beyond 48 hours for weekend activity."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "Retention measured in days covers fewer restore points on a weekday schedule. If you want ten restore points, keep two weeks. Data Safeguard sets cron and retention per project and prunes old snapshots automatically."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "Day of week numbering starts at 0 for Sunday in standard cron, and 7 is also accepted as Sunday by many implementations. Mon-Fri names work in many schedulers but are less portable than numbers."
        ]
      }
    ],
    faqs: [
      { q: "Does 1-5 mean Monday to Friday?", a: "Yes. In standard cron, 0 is Sunday, 1 is Monday and 5 is Friday." },
      { q: "How do I capture Friday's changes promptly?", a: "Run Tuesday to Saturday early morning with 0 2 * * 2-6, so each run covers the previous working day." },
      { q: "What if someone deploys on a Saturday?", a: "A weekend change is not captured until the next scheduled run. Either take a manual backup before weekend work or switch to a daily schedule if weekend changes are common." }
    ],
    related: ["/cron/weekends-only-backup-cron", "/cron/hourly-backups-during-business-hours", "/glossary/backup-schedule", "/cron/cron-syntax-reference-for-backups"]
  },
  {
    slug: "weekends-only-backup-cron",
    expression: "0 3 * * 6,0",
    plain: "At 03:00 on Saturday and Sunday.",
    title: "Weekends-Only Backup Cron",
    seoTitle: "Weekends Only Cron (0 3 * * 6,0) for Backups",
    description: "The 0 3 * * 6,0 schedule runs on Saturday and Sunday. See when weekend-only backups are useful, such as heavy full copies, and why they rarely stand alone.",
    h1: "Backups on weekends only",
    intro: "The expression 0 3 * * 6,0 runs at 03:00 on Saturday and Sunday. Weekend runs are usually a complement to a weekday schedule, not a replacement.",
    sections: [
      {
        heading: "Typical uses",
        body: [
          "Weekends are often the quietest period for business systems, which makes them a good window for large or slow jobs: full copies of big databases, complete repository mirrors, or bulk object storage copies.",
          "Weekend-only schedules can also protect data that only changes at weekends, such as event or retail systems with weekend peaks, though in that case the backup should follow the activity."
        ]
      },
      {
        heading: "Trade-offs",
        body: ["Two runs a week leaves long gaps."],
        bullets: [
          "RPO of up to five days for weekday changes if this is your only schedule.",
          "Heavy jobs avoid business-hours load.",
          "Failures may go unnoticed until Monday unless alerts reach someone."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "Weekend copies often serve as the long-lived tier: keep them for one to three months while weekday copies are pruned sooner. In Data Safeguard you can set cron and retention per project, so the weekend project can hold a longer retention window. Email alerts on failure help catch a broken weekend run before the week starts."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "6,0 and 0,6 mean the same thing. Some implementations also accept 7 for Sunday, but 0 is the portable choice. Watch time zones: Saturday 03:00 UTC is Friday evening in the Americas."
        ]
      }
    ],
    faqs: [
      { q: "Can I write Sat,Sun instead of 6,0?", a: "Many schedulers accept three-letter names, but numbers are more portable." },
      { q: "Should weekend backups be my only backups?", a: "Usually not. Pair them with a daily or weekday schedule for shorter RPO." },
      { q: "Why run on both Saturday and Sunday?", a: "Two runs give a second chance if the first fails, and the Sunday copy captures any Saturday activity. If one weekly copy is enough, a single Sunday run is simpler." }
    ],
    related: ["/cron/weekdays-only-backup-cron", "/cron/weekly-sunday-backup-cron", "/glossary/full-backup", "/features/alerts-and-reports"]
  },
  {
    slug: "weekly-sunday-backup-cron",
    expression: "0 3 * * 0",
    plain: "At 03:00 every Sunday.",
    title: "Weekly Sunday Backup Cron",
    seoTitle: "Weekly on Sunday Cron (0 3 * * 0) for Backups",
    description: "Schedule a weekly Sunday backup with 0 3 * * 0. Learn how weekly copies anchor a rotation scheme, how long to keep them, and Sunday timing pitfalls.",
    h1: "Weekly backups on Sunday",
    intro: "The expression 0 3 * * 0 runs once a week, early on Sunday. Weekly copies are the middle tier in most rotation schemes.",
    sections: [
      {
        heading: "The role of a weekly copy",
        body: [
          "In a grandfather-father-son rotation, daily copies are kept briefly, weekly copies longer, and monthly copies longest. A Sunday run is a natural weekly anchor because it captures the full working week.",
          "On its own, a weekly schedule is rarely enough for production data, but it is fine for archives, documentation repositories and rarely changed configuration."
        ]
      },
      {
        heading: "Trade-offs",
        body: ["Weekly runs are cheap and quiet."],
        bullets: [
          "RPO up to seven days if used alone.",
          "Low storage growth, so longer retention is affordable.",
          "Sunday early morning usually has spare capacity for long jobs."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "Keep weekly copies for one to three months, so you can restore to a point before a slowly discovered problem. In Data Safeguard, cron and retention policies are set per project, so a weekly project can keep snapshots much longer than a daily one. Old snapshots prune automatically."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "Sunday is 0 in standard cron; many implementations also accept 7. Daylight saving changes in many regions happen on Sunday mornings, so avoid 01:00 to 03:00 local time or schedule in UTC. 03:00 is safe in some regions and not others."
        ]
      }
    ],
    faqs: [
      { q: "Is @weekly the same as 0 3 * * 0?", a: "No. Where supported, @weekly means 0 0 * * 0, which is midnight on Sunday." },
      { q: "How many weekly copies should I keep?", a: "Four to twelve is a common range. Base it on how long problems usually take to surface." },
      { q: "Can a weekly schedule be my only backup?", a: "Only for data that changes rarely, such as archives or reference configuration. For active production data, add a daily schedule and keep the weekly copy as a longer-lived tier." }
    ],
    related: ["/cron/weekly-monday-backup-cron", "/glossary/gfs-rotation", "/glossary/backup-rotation", "/features/retention-control"]
  },
  {
    slug: "weekly-monday-backup-cron",
    expression: "0 6 * * 1",
    plain: "At 06:00 every Monday.",
    title: "Weekly Monday Backup Cron",
    seoTitle: "Weekly on Monday Cron (0 6 * * 1) Explained",
    description: "The 0 6 * * 1 schedule runs a backup early every Monday. Learn why some teams prefer a Monday checkpoint, its trade-offs, and how to keep it reliable.",
    h1: "Weekly backups on Monday morning",
    intro: "The expression 0 6 * * 1 runs at 06:00 every Monday. A Monday checkpoint captures everything up to the start of the new week.",
    sections: [
      {
        heading: "Why Monday",
        body: [
          "A Monday morning run includes any weekend maintenance, migrations or automated changes, giving a clean baseline before the team starts work. If something goes wrong during the week, you can restore to a known Monday state.",
          "It also means the result is visible when people are at their desks. A failure on Monday morning is noticed and fixed the same day, unlike a Sunday failure that can sit unseen."
        ]
      },
      {
        heading: "Trade-offs",
        body: ["A Monday run lands close to the start of business."],
        bullets: [
          "Jobs must finish before load rises; 06:00 may be too late in some regions.",
          "Weekly RPO if used alone.",
          "Good visibility for failures and follow-up."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "Treat the Monday copy as your weekly tier and keep it for one to three months. With Data Safeguard, cron and retention are set per project, and the weekly digest and failure emails give you a quick check that the job ran."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "Public holidays still trigger the job, which is usually what you want. If your team spans time zones, 06:00 in one zone may be mid-morning in another; state the zone explicitly in your runbook."
        ]
      }
    ],
    faqs: [
      { q: "Monday or Sunday for weekly backups?", a: "Either works. Sunday avoids load; Monday improves visibility. Choose based on traffic and who watches alerts." },
      { q: "Can I combine this with daily runs?", a: "Yes. Most teams run daily backups and keep one weekly copy for longer." },
      { q: "What should I check after the Monday run?", a: "Confirm the job succeeded, the backup size looks normal compared with previous weeks, and storage usage is within your plan. A sudden size drop can signal a problem with the source." }
    ],
    related: ["/cron/weekly-sunday-backup-cron", "/glossary/weekly-digest", "/features/alerts-and-reports", "/glossary/retention-policy"]
  },
  {
    slug: "monthly-first-day-backup-cron",
    expression: "0 3 1 * *",
    plain: "At 03:00 on the first day of every month.",
    title: "Monthly First-Day Backup Cron",
    seoTitle: "Monthly Cron on the 1st (0 3 1 * *) for Backups",
    description: "Run a monthly backup on the first of each month with 0 3 1 * *. Learn how monthly copies serve long-term history, retention sizing and common pitfalls.",
    h1: "Monthly backups on the first day",
    intro: "The expression 0 3 1 * * runs at 03:00 on day 1 of every month. Monthly copies are the long-term tier of most retention plans.",
    sections: [
      {
        heading: "What monthly copies are for",
        body: [
          "Monthly snapshots let you go back months, which helps when a problem is discovered late, when someone asks what data looked like at month end, or when a deleted record needs recovery long after the fact.",
          "Running on the first day captures the state at the close of the previous month, which lines up with many reporting cycles."
        ]
      },
      {
        heading: "Trade-offs",
        body: ["Monthly runs are cheap individually but add up over long retention."],
        bullets: [
          "Twelve copies a year if kept for a year.",
          "Each copy may be large, since it is often a full backup.",
          "Not a substitute for daily protection."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "Decide how far back you truly need to restore, then set retention to match, often 6 to 12 months. Data Safeguard sets cron and retention per project, and old snapshots prune automatically. Check that long retention fits your plan's storage; storage-quota warnings help you track it."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "Day 1 always exists, so this schedule is reliable, unlike day 31. Be aware of how cron combines day-of-month and day-of-week: if both are restricted, most implementations run when either matches. Leave day-of-week as * here."
        ]
      }
    ],
    faqs: [
      { q: "Is @monthly the same?", a: "Where supported, @monthly means 0 0 1 * *, midnight on the first." },
      { q: "Why not run on the last day?", a: "Standard cron has no last-day field. See the monthly last-day workaround page for options." },
      { q: "Should monthly copies be tested?", a: "Yes. Old copies are the ones most likely to surprise you during a restore. Restoring one into a test environment from time to time confirms the data and the process still work." }
    ],
    related: ["/cron/last-day-of-month-cron-workaround", "/cron/quarterly-backup-cron-schedule", "/glossary/gfs-rotation", "/features/retention-control"]
  },
  {
    slug: "last-day-of-month-cron-workaround",
    expression: "0 23 28-31 * *",
    plain: "At 23:00 on days 28 to 31; combine with a check so the job only proceeds when tomorrow is the 1st.",
    title: "Last Day of Month Cron Workaround",
    seoTitle: "Last Day of Month in Cron: Workarounds Explained",
    description: "Standard cron has no last-day-of-month field. Learn the common workarounds, from the 28-31 date check to running on the 1st, and their trade-offs.",
    h1: "Running a backup on the last day of the month",
    intro: "Standard five-field cron cannot express the last day of the month directly. Teams use a few well-known workarounds instead.",
    sections: [
      {
        heading: "Why there is no simple expression",
        body: [
          "The day-of-month field accepts fixed numbers. Months have 28, 29, 30 or 31 days, so no single number works. Some schedulers, such as Quartz, support an L character for last day, but classic cron and many hosted schedulers do not."
        ]
      },
      {
        heading: "Common workarounds",
        body: ["Pick the one your scheduler can support."],
        bullets: [
          "Date check: schedule 0 23 28-31 * * and have the job exit unless tomorrow's date is the 1st. On Linux this is often written as a test like [ \"$(date -d tomorrow +%d)\" = \"01\" ] before the command. Note that % must be escaped in a crontab line.",
          "Run on the 1st instead: 0 0 1 * * at midnight captures the end of the previous month in almost every practical sense.",
          "Use a scheduler that supports L, if your platform offers one.",
          "Run on the 28th: always exists, but misses the last few days of most months."
        ]
      },
      {
        heading: "Trade-offs",
        body: [
          "The date check is precise but depends on the job being able to run a shell condition, which hosted schedulers may not allow. Running on the 1st is the simplest and is portable, but the snapshot is labelled with the new month. For backups, that is usually fine: the data is the month-end state."
        ]
      },
      {
        heading: "In Data Safeguard",
        body: [
          "Data Safeguard lets you set cron and retention policies per project. For portability, the safest option is a first-of-month schedule such as 0 0 1 * *, paired with retention long enough for your monthly history. Contact support if you need to confirm which expression features are accepted."
        ]
      }
    ],
    faqs: [
      { q: "Does 0 0 L * * work?", a: "Only in schedulers that support the L extension. Standard cron does not." },
      { q: "Is a 1st-of-month backup the same as month end?", a: "A run at 00:00 on the 1st captures the data as it stood at the end of the previous month, which is what most teams need." }
    ],
    related: ["/cron/monthly-first-day-backup-cron", "/cron/cron-syntax-reference-for-backups", "/glossary/cron-expression", "/cron/quarterly-backup-cron-schedule"]
  },
  {
    slug: "quarterly-backup-cron-schedule",
    expression: "0 3 1 1,4,7,10 *",
    plain: "At 03:00 on the first day of January, April, July and October.",
    title: "Quarterly Backup Cron Schedule",
    seoTitle: "Quarterly Cron (0 3 1 1,4,7,10 *) for Backups",
    description: "Use 0 3 1 1,4,7,10 * to run a backup at the start of each quarter. Learn when quarterly copies are useful, how long to keep them and what to verify.",
    h1: "Quarterly backups",
    intro: "The expression 0 3 1 1,4,7,10 * runs four times a year, at the start of each calendar quarter. It is the longest-horizon tier most teams schedule.",
    sections: [
      {
        heading: "Why quarterly copies",
        body: [
          "Quarterly snapshots give a long-term record that is cheap to retain for a year or more. They help answer questions about historic state and offer a fallback when every shorter-lived copy has already been pruned.",
          "They are not a primary protection layer. Pair them with daily and weekly schedules."
        ]
      },
      {
        heading: "Trade-offs",
        body: ["Four runs a year are inexpensive, but each one matters more."],
        bullets: [
          "A failed quarterly run leaves a three-month gap in the long tier.",
          "Copies may be large and kept for a long time, so plan storage.",
          "Restores from old copies may hit schema or version differences."
        ]
      },
      {
        heading: "Retention and verification",
        body: [
          "Keep quarterly copies for as long as your organization needs historic restore points; one to several years is common, but agree it with whoever owns data retention policy. In Data Safeguard, cron and retention are set per project and jobs verify automatically. Because these runs are rare, test a restore from one periodically using the Restore Guide."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "If your fiscal quarters differ from calendar quarters, change the month list, for example 2,5,8,11. Month names such as JAN,APR are accepted by many schedulers but numbers are more portable."
        ]
      }
    ],
    faqs: [
      { q: "Can I use */3 in the month field?", a: "Yes. 0 3 1 */3 * runs in months 1, 4, 7 and 10, the same as the list." },
      { q: "Should quarterly backups be kept forever?", a: "Only if you have a reason to. Long retention costs storage; set a defined window." },
      { q: "Are quarterly backups useful for small projects?", a: "They can be, as a cheap long-term fallback. For a small side project, monthly copies with a year of retention may give similar value with simpler planning." }
    ],
    related: ["/cron/monthly-first-day-backup-cron", "/glossary/restore-testing", "/glossary/retention-policy", "/features/retention-control"]
  },
  {
    slug: "hourly-backups-during-business-hours",
    expression: "0 9-17 * * 1-5",
    plain: "At minute 0 of every hour from 09:00 to 17:00, Monday through Friday.",
    title: "Hourly Backups During Business Hours",
    seoTitle: "Business Hours Hourly Cron (0 9-17 * * 1-5)",
    description: "The 0 9-17 * * 1-5 schedule runs hourly during the working day. Learn when to focus backups on business hours and how to cover evenings and weekends.",
    h1: "Hourly backups during business hours",
    intro: "The expression 0 9-17 * * 1-5 runs at the top of each hour from 09:00 to 17:00 on weekdays, nine runs a day. It concentrates protection where changes happen.",
    sections: [
      {
        heading: "When this pattern fits",
        body: [
          "Many business applications change almost entirely during working hours. Hourly copies then, with nothing overnight, give a low RPO when it matters and avoid dozens of identical copies at night.",
          "The range 9-17 is inclusive, so the last run is 17:00. If work continues to 18:00, extend to 9-18 so the final changes are captured."
        ]
      },
      {
        heading: "Trade-offs",
        body: ["You trade overnight coverage for lower volume."],
        bullets: [
          "About 45 runs a week instead of 168 for plain hourly.",
          "Backup load lands during peak usage, so keep jobs light.",
          "Late-night and weekend changes are not captured unless another schedule covers them."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "Pair business-hours copies with a nightly or weekly schedule for longer history. Keep the hourly copies for a few days. Data Safeguard lets you set cron and retention per project, so the intraday and nightly layers can each have their own pruning rules."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "Business hours are local, but servers often run in UTC. A 9-17 range in UTC is the wrong window for a team in another time zone, and DST shifts the offset twice a year. Convert carefully and document the zone."
        ]
      }
    ],
    faqs: [
      { q: "Does 9-17 include 17:00?", a: "Yes. Cron ranges are inclusive at both ends." },
      { q: "How do I cover evenings too?", a: "Add a nightly schedule, for example 0 2 * * *, in a separate project or job." },
      { q: "Will hourly runs slow down my application during the day?", a: "They can if each job is heavy. Keep business-hours jobs small, check source load while they run, and move large full copies to an overnight schedule." }
    ],
    related: ["/cron/hourly-cron-schedule-for-backups", "/cron/weekdays-only-backup-cron", "/cron/off-peak-nightly-backup-cron", "/glossary/recovery-point-objective-rpo"]
  },
  {
    slug: "off-peak-nightly-backup-cron",
    expression: "30 3 * * *",
    plain: "At 03:30 every day.",
    title: "Off-Peak Nightly Backup Cron",
    seoTitle: "Off-Peak Nightly Cron (30 3 * * *) for Backups",
    description: "Schedule nightly backups off-peak with 30 3 * * *. Learn how to find your quiet window, avoid DST and midnight collisions, and size nightly retention.",
    h1: "Off-peak nightly backups",
    intro: "The expression 30 3 * * * runs at 03:30 each day. The exact time matters less than the principle: run heavy jobs when the source is quietest.",
    sections: [
      {
        heading: "Finding your off-peak window",
        body: [
          "Look at traffic and database load graphs to find the real low point. For a regional application it is often between 02:00 and 05:00 local time. For global services there may be no truly quiet hour, only a least-busy one.",
          "Also check what else runs at night: index maintenance, analytics exports and reports all compete for the same window."
        ]
      },
      {
        heading: "Why 03:30",
        body: [
          "A half-hour offset avoids the many jobs scheduled on the hour, and 03:30 sits outside the 01:00 to 03:00 window where DST transitions happen in many regions, so the run is neither skipped nor repeated."
        ],
        bullets: [
          "Minimal user impact.",
          "Clear of midnight and on-the-hour contention.",
          "Finishes before the working day in most regions."
        ]
      },
      {
        heading: "Retention pairing",
        body: [
          "Nightly copies are often kept for 14 to 30 days, with weekly and monthly tiers behind them. In Data Safeguard, cron and retention policies are set per project and old snapshots prune automatically. Failure emails mean a broken night is noticed in the morning."
        ]
      },
      {
        heading: "Pitfalls",
        body: [
          "If the job grows over time, it may run into the morning peak. Track job duration and move the start earlier, or split large sources into separate jobs."
        ]
      }
    ],
    faqs: [
      { q: "Is 03:30 safe from DST problems everywhere?", a: "It avoids the common 01:00 to 03:00 transition window, but rules vary. Scheduling in UTC removes the issue." },
      { q: "What if my job runs into business hours?", a: "Start earlier, reduce the job's scope, or split it across several schedules." },
      { q: "Should every source use the same off-peak time?", a: "Not necessarily. Staggering start times, for example 03:00, 03:30 and 04:00, avoids several jobs competing for the same network, storage and database resources at once." }
    ],
    related: ["/cron/daily-backup-at-2-am-cron", "/cron/daily-backup-at-midnight-cron", "/glossary/backup-window", "/features/scheduled-hands-free-backups"]
  },
  {
    slug: "cron-syntax-reference-for-backups",
    expression: "* * * * *",
    plain: "Five fields: minute, hour, day of month, month, day of week. All asterisks means every minute.",
    title: "Cron Syntax Reference for Backups",
    seoTitle: "Cron Syntax Reference: Fields, Ranges and Steps",
    description: "A complete reference to standard five-field cron syntax: allowed values, ranges, lists, steps, shortcuts and the day-of-month and day-of-week gotcha.",
    h1: "Cron syntax reference",
    intro: "A standard cron expression has five space-separated fields. This reference covers each field, the operators, and the details that most often cause wrong schedules.",
    sections: [
      {
        heading: "The five fields",
        body: ["Fields are read left to right."],
        bullets: [
          "Minute: 0-59.",
          "Hour: 0-23.",
          "Day of month: 1-31.",
          "Month: 1-12, or JAN-DEC in many implementations.",
          "Day of week: 0-6 with 0 as Sunday; many implementations also accept 7 for Sunday and SUN-SAT names."
        ]
      },
      {
        heading: "Operators",
        body: ["Each field accepts these forms."],
        bullets: [
          "* matches every value.",
          "a-b is an inclusive range, for example 9-17.",
          "a,b,c is a list, for example 1,15 with no spaces.",
          "*/n is a step from the start of the range, for example */15 for every 15 minutes.",
          "a-b/n steps within a range, for example 1-23/2 for odd hours."
        ]
      },
      {
        heading: "Shortcuts and extensions",
        body: [
          "Many schedulers accept @hourly (0 * * * *), @daily or @midnight (0 0 * * *), @weekly (0 0 * * 0), @monthly (0 0 1 * *) and @yearly (0 0 1 1 *). Some, such as Quartz, add a seconds field and characters like L, W and #. These are not part of standard cron, so do not assume a given scheduler supports them."
        ]
      },
      {
        heading: "Gotchas",
        body: [
          "If both day of month and day of week are restricted, classic cron runs when either matches, not both. So 0 3 1 * 1 runs on the 1st and on every Monday.",
          "Times are evaluated in the scheduler's time zone. In local time, DST changes can skip or repeat jobs between roughly 01:00 and 03:00. In a crontab file, % has special meaning and must be escaped."
        ]
      },
      {
        heading: "Using cron with Data Safeguard",
        body: [
          "Data Safeguard lets you set cron and retention policies per project. Sticking to standard five-field syntax is the most portable choice; Contact sales to confirm whether specific extensions are accepted."
        ]
      }
    ],
    faqs: [
      { q: "What does * * * * * mean?", a: "Every minute of every hour of every day." },
      { q: "Is day of week 0 or 1 for Monday?", a: "1 is Monday. 0 is Sunday, and many implementations also accept 7 as Sunday." },
      { q: "Can cron run every 90 minutes?", a: "Not with a single standard expression. Use two expressions or a different interval." }
    ],
    related: ["/glossary/cron-expression", "/cron/last-day-of-month-cron-workaround", "/cron/cron-every-15-minutes-for-backups", "/features/scheduled-hands-free-backups"]
  }
];
