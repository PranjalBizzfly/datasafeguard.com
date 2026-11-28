import type { Extra } from "../types";
export const extra: Record<string, Extra> = {
  "cron-every-15-minutes-for-backups": {
    sections: [
      {
        heading: "Worked example: a 15-minute tier with a short window",
        body: [
          "Picture an order table that changes all day. A team schedules */15 * * * * and keeps those copies for 24 hours. That is 4 runs an hour multiplied by 24 hours, so the policy holds 96 restore points at any moment. If one copy is roughly S in size, the tier needs about 96 × S of storage before compression. If the table grows, S grows, and the total grows with it.",
          "Most teams cannot afford 96 full copies for long, which is why the window stays short. A separate nightly schedule with a longer retention window covers older history. In Data Safeguard, schedules and retention policies are set per project, so a team can keep the high-frequency tier in its own project and watch its footprint in Plan & Usage against the plan's storage limit.",
        ],
        bullets: [
          "Restore points held = runs per hour × hours retained",
          "Approximate storage = restore points × average copy size",
          "Re-check the arithmetic whenever the source grows noticeably",
        ],
      },
      {
        heading: "Staggering quarter-hour jobs across many databases",
        body: [
          "Ten databases all firing at minutes 0, 15, 30 and 45 means ten jobs competing for network and storage bandwidth at the same instant, four times an hour. Shifting each job by a minute or two spreads the load. Writing 2-59/15 * * * * starts at minute 2 and then repeats every 15 minutes, giving 2, 17, 32 and 47. A second database could use 4-59/15, a third 6-59/15, and so on.",
          "This variant uses a range with a step, which standard cron supports. Keep each offset smaller than the interval, and keep a short note of which database owns which offset so that a new source does not land on a busy slot. Check the Backup History view after a day to confirm that runs no longer overlap.",
        ],
        bullets: [
          "2-59/15 runs at 2, 17, 32, 47",
          "7-59/15 runs at 7, 22, 37, 52",
          "Keep a written map of offsets per source",
        ],
      },
      {
        heading: "Questions to settle before committing to quarter-hour runs",
        body: [
          "Before turning this schedule on, ask the data owner a direct question: if the last 15 minutes of changes disappeared, what would it cost? If the answer is little, a slower cadence is cheaper and simpler. If the answer is a lot, ask the follow-up: how quickly would someone notice a failed run? A 15-minute schedule with nobody watching alerts protects less than an hourly schedule with an attentive owner.",
          "Also ask who reviews storage growth. A tier that writes 96 copies a day reacts sharply to source growth, so somebody should glance at Plan & Usage on a regular cadence and respond to storage-quota warnings.",
        ],
        bullets: ["What does 15 minutes of lost data cost?", "Who receives and acts on failure alerts?", "Who watches storage growth?"],
      },
    ],
    faqs: [
      { q: "What RPO does a 15-minute schedule give?", a: "In the best case, the most recent copy is at most about 15 minutes old, plus however long the job takes to finish. If one run fails, the gap doubles to around 30 minutes until the next success, which is why failure alerts matter at this cadence. Data Safeguard sends email alerts on failures so a missed run does not go unnoticed." },
      { q: "How do I confirm a 15-minute job is actually firing?", a: "Count the entries. Over any full hour you should see four completed runs in the history view, spaced about 15 minutes apart. Gaps, doubled entries or start times drifting later each hour suggest jobs are failing, overlapping or running longer than the interval. Review this on the first day and again after any change to the source." },
    ],
  },
  "cron-every-30-minutes-for-backups": {
    sections: [
      {
        heading: "Worked example: half-hourly copies kept for two days",
        body: [
          "Suppose a team schedules */30 * * * * and keeps those copies for 48 hours. Two runs an hour over 48 hours gives 96 restore points. With an average copy size of S, the tier needs roughly 96 × S. Halving the retention window to 24 hours halves that figure to 48 × S, while still letting the team step back through a full day in half-hour increments.",
          "The useful question is how far back anyone realistically needs half-hour precision. Mistakes in application data are often noticed within hours, not weeks. Beyond that point, a nightly or weekly copy is enough. Set the half-hourly policy's retention to cover the detection window, and let a separate, longer policy cover the rest. Data Safeguard lets you set schedules and retention per project, so each tier can be tuned on its own.",
        ],
        bullets: [
          "24-hour window: 48 restore points",
          "48-hour window: 96 restore points",
          "Size the window to how quickly problems are usually noticed",
        ],
      },
      {
        heading: "Offsets and ranges for a half-hourly job",
        body: [
          "The default */30 fires at minutes 0 and 30, the same minutes many other scheduled tasks use. A list such as 10,40 * * * * keeps the same spacing but moves away from the crowded top and bottom of the hour. To spread several databases, give each its own pair, such as 5,35 and 20,50.",
          "Ranges in the hour field narrow the job further. 0,30 8-20 * * * runs every half hour only between 08:00 and 20:30, which suits data that changes mostly during the working day. Remember that whatever happens overnight is then covered only by another schedule, so pair it with a nightly job.",
        ],
        bullets: [
          "10,40 * * * * keeps half-hour spacing off the busy minutes",
          "0,30 8-20 * * * limits runs to the day",
          "Pair a daytime-only job with a nightly run",
        ],
      },
      {
        heading: "Common mistakes with half-hourly schedules",
        body: [
          "The most frequent mistake is writing 30 * * * * when the intent was every 30 minutes. That expression runs once an hour, at half past, which halves the expected number of copies. Another is keeping half-hourly copies for weeks out of caution, which multiplies storage without adding much practical value.",
          "A third mistake is forgetting the runtime. If a job regularly takes 25 minutes, it leaves almost no slack, and any slowdown on the source causes overlap. Measure runtimes in the backup history during the first week and adjust before the pattern becomes a problem.",
        ],
        bullets: ["30 * * * * is hourly, not half-hourly", "Long windows at high frequency rarely pay off", "Leave slack between runtime and interval"],
      },
    ],
    faqs: [
      { q: "How does a half-hourly cadence translate into RPO?", a: "The worst-case data loss is roughly 30 minutes plus the job's own runtime. If your business can tolerate losing that much work, the schedule fits. If a failed run would push exposure to an hour or more and that is unacceptable, make sure failure alerts reach someone who can act on them quickly." },
      { q: "How can I check that both runs each hour happen?", a: "Look at the backup history across a few hours and confirm two entries per hour at the expected minutes. Also look at how long each run takes. If runtimes creep toward 30 minutes, the next job may start before the previous one finishes, and you should lengthen the interval or reduce what each run covers." },
    ],
  },
  "hourly-cron-schedule-for-backups": {
    sections: [
      {
        heading: "Worked example: hourly copies with a weekly window",
        body: [
          "A team runs an hourly job and wants to step back through the last seven days. That is 24 runs a day for 7 days, or 168 restore points. At an average copy size of S, the tier holds about 168 × S. If that is too much, keep hourly copies for 72 hours (72 × S) and let a nightly schedule keep one copy per day for the rest of the week and beyond.",
          "Writing the numbers down before choosing the window prevents surprises later. It also makes the conversation with stakeholders concrete: hourly precision for three days costs this much, for seven days it costs more than double. Data Safeguard shows storage use in Plan & Usage and sends storage-quota warnings, which help confirm that the arithmetic matches reality once the policy runs.",
        ],
        bullets: [
          "72-hour window: 72 restore points",
          "7-day window: 168 restore points",
          "Use a nightly tier for anything older",
        ],
      },
      {
        heading: "Staggering hourly jobs and checking they fire",
        body: [
          "When every database runs at 0 * * * *, all of them start together. Give each one its own minute instead: 5 * * * * for the first, 15 * * * * for the second, 25 * * * * for the third. The cadence stays hourly, but peak load drops because jobs no longer overlap. A range such as 5 6-22 * * * keeps an hourly cadence but only during the active part of the day.",
          "To verify, open the backup history after the first 24 hours and count runs per source. You should see 24, each starting at the same minute past the hour. A missing hour usually means a failed run, which should also have produced an email alert. A run that takes most of an hour is a warning sign that the cadence is too tight for the source's size.",
        ],
        bullets: [
          "Assign each source a unique minute",
          "Expect 24 entries per source per day",
          "Investigate any run that takes close to an hour",
        ],
      },
      {
        heading: "A short checklist for rolling out hourly backups",
        body: [
          "Roll out an hourly schedule in steps rather than across every source at once. Start with one database, confirm a day of runs, check that a copy can be restored by following the Restore Guide, then add the next source at a different minute. This keeps any problem limited to one source and makes the cause easy to find.",
          "Once all sources are live, set a recurring reminder to review the configuration. Data changes in size and importance over time, and a source that justified hourly copies last year may now need only nightly ones, or the reverse.",
        ],
        bullets: ["Enable one source first", "Confirm 24 runs and a successful test restore", "Add further sources at distinct minutes", "Review the cadence periodically"],
      },
    ],
    faqs: [
      { q: "What is the RPO of an hourly backup?", a: "Up to about one hour of changes, plus the time the job takes to complete. One failed run widens that to about two hours. If losing an hour of data would be serious, consider whether a tighter schedule or a separate method that captures continuous changes is needed for that source." },
      { q: "Should hourly and nightly copies live in the same project?", a: "They can, but keeping each tier in its own project makes the retention windows easier to reason about, because schedules and retention policies are set per project in Data Safeguard. Whatever you choose, document which policy is responsible for which window." },
    ],
  },
  "cron-every-2-hours-for-backups": {
    sections: [
      {
        heading: "Worked example: two-hourly copies kept for five days",
        body: [
          "The expression 0 */2 * * * fires 12 times a day. A five-day retention window therefore holds 12 × 5 = 60 restore points, and the tier needs about 60 × S, where S is the average copy size. Compare that with an hourly schedule over the same window, which would hold 120. Moving from hourly to two-hourly halves storage for the same history length.",
          "That saving is the main reason teams pick this cadence. The cost is a wider gap between restore points. A practical policy keeps two-hourly copies for a few days, then relies on a nightly tier with a longer window. Review the numbers each quarter, because a source that doubles in size doubles the tier's footprint even if the schedule never changes.",
        ],
        bullets: [
          "12 runs per day",
          "Storage ≈ 12 × days retained × S",
          "Half the footprint of hourly for the same window",
        ],
      },
      {
        heading: "Variants: odd hours, offsets and daytime ranges",
        body: [
          "The plain form runs on even hours. 0 1-23/2 * * * shifts it to odd hours, which helps when two databases share a cadence: one on even hours, the other on odd hours. Minute offsets add another layer, so 20 */2 * * * runs at 00:20, 02:20 and so on.",
          "A range limits the job to part of the day. 0 8-20/2 * * * runs at 08:00, 10:00 and on through 20:00, seven runs in total. That suits systems that are quiet overnight. If you use it, add a nightly job so that changes made late in the evening are captured before the next morning.",
        ],
        bullets: [
          "0 1-23/2 * * * runs on odd hours",
          "20 */2 * * * runs at 20 past every even hour",
          "0 8-20/2 * * * runs seven times between 08:00 and 20:00",
        ],
      },
      {
        heading: "Deciding between hourly and two-hourly",
        body: [
          "Two questions usually decide it. First, how much does the extra hour of potential loss matter for this source? Second, does the halved storage footprint free up room for something more valuable, such as a longer nightly window? If the second answer is yes and the first is small, two-hourly is the better use of your plan's capacity.",
          "Consider the source's write pattern as well. If writes cluster in a few busy hours, a two-hourly job that lands just after each busy period may protect almost as well as an hourly one, at half the storage cost.",
        ],
        bullets: ["Value of the extra hour of RPO", "Storage freed for other tiers", "When writes actually happen"],
      },
    ],
    faqs: [
      { q: "How do I verify a two-hourly schedule after setting it?", a: "Check the history for 12 runs per day at the hours you expect. If you used an odd-hour or offset variant, confirm the first run landed where you intended, because it is easy to type the wrong range. Failure alerts by email will flag runs that start but do not finish." },
      { q: "How should two-hourly backups map to an RPO target?", a: "A two-hourly schedule supports an RPO of roughly two hours plus job runtime. If your stated target is two hours exactly, leave margin: a run that takes 20 minutes means the newest copy can be up to about 2 hours 20 minutes behind. Write the target with that margin in mind." },
    ],
  },
  "cron-every-4-hours-for-backups": {
    sections: [
      {
        heading: "Worked example: six runs a day for two weeks",
        body: [
          "The expression 0 */4 * * * runs at 00:00, 04:00, 08:00, 12:00, 16:00 and 20:00. Six runs a day for 14 days gives 84 restore points, and about 84 × S of storage. A team that wants a month of history at this cadence would hold 180 copies, which is often more than needed. A common alternative keeps four-hourly copies for a week (42 copies) and daily copies for a month.",
          "The arithmetic makes the trade-off visible. Each extra week of four-hourly retention adds 42 copies. Each extra week of nightly retention adds only 7. That is why longer history usually comes from a slower tier. Data Safeguard applies retention per project, so each tier can have its own window and its own storage footprint in Plan & Usage.",
        ],
        bullets: [
          "6 runs per day, 42 per week",
          "Two weeks ≈ 84 × S",
          "Add history with a slower tier rather than a longer window",
        ],
      },
      {
        heading: "Staggering four-hourly jobs across databases",
        body: [
          "With a four-hour cycle there are many free slots. Database A can use 0 */4 * * *, database B 0 1-23/4 * * * (01:00, 05:00, 09:00 and so on), database C 0 2-23/4 * * *, and database D 0 3-23/4 * * *. Four sources each get a dedicated hour and never overlap, as long as each job finishes inside an hour.",
          "Before adopting the pattern, measure how long a typical run takes. If one source routinely needs two hours, give it two slots of quiet time by spacing its neighbours further away. After the change, look at the backup history across a full day and confirm each source has six entries at its own hours.",
        ],
        bullets: [
          "Rotate the starting hour: 0, 1, 2, 3",
          "Each source keeps six runs a day",
          "Measure runtime before choosing the spacing",
        ],
      },
      {
        heading: "How a four-hour cadence fits into a recovery plan",
        body: [
          "A cadence only matters if the restore works. Write down which copy you would choose for typical incidents: an accidental delete noticed within the hour points to the most recent four-hourly copy, while a bad migration noticed the next day might point to a copy from before the deploy. Knowing this in advance shortens decisions during an incident.",
          "Data Safeguard's Backup History lists past runs and the Restore Guide walks the team through recovery. Practise once with a four-hourly copy so the steps are familiar before they are needed.",
        ],
        bullets: ["Map incident types to the copy you would use", "Practise a restore before you need one", "Keep the plan next to the schedule documentation"],
      },
    ],
    faqs: [
      { q: "What RPO does a four-hourly schedule support?", a: "Up to about four hours of changes, plus job runtime. A single failed run stretches that to about eight hours. For many internal systems this is fine. For revenue or customer-facing data, compare the figure with what the business has agreed it can lose." },
      { q: "Why might a four-hourly job show only five runs on some days?", a: "Usually because a run failed or was skipped, for example due to a timeout. Daylight-saving changes can also affect jobs whose schedule follows a local time zone. Check the failure alerts for that day and confirm which time zone the schedule uses." },
    ],
  },
  "cron-every-6-hours-for-backups": {
    sections: [
      {
        heading: "Worked example: quarter-day copies with a ten-day window",
        body: [
          "A six-hourly schedule runs four times a day. Keeping copies for ten days holds 40 restore points, roughly 40 × S of storage. Doubling the window to 20 days doubles the copy count to 80. Many teams find ten days of six-hourly coverage, plus weekly copies for longer history, gives a good balance between restore choice and cost.",
          "It helps to name what each tier is for. The six-hourly tier answers the question: what did the data look like this morning, or yesterday afternoon? The weekly tier answers: what did it look like last month? When each tier has a clear purpose, choosing its retention window becomes a short discussion instead of a guess.",
        ],
        bullets: [
          "4 runs per day",
          "10 days ≈ 40 × S",
          "Give each tier a one-line purpose",
        ],
      },
      {
        heading: "Offset variants and how to check them",
        body: [
          "0 */6 * * * fires at midnight, 06:00, noon and 18:00. Shifting the start hour with a range is simple: 0 3-23/6 * * * runs at 03:00, 09:00, 15:00 and 21:00. Adding a minute offset, as in 30 3-23/6 * * *, avoids the top of the hour entirely. Each variant keeps the same six-hour spacing.",
          "After changing the expression, check the next few runs rather than assuming the edit worked. The first run after the change should land at the new time, and a full day should show four runs. If the new times overlap with heavy batch work on the source, move the offset again.",
        ],
        bullets: [
          "0 3-23/6 * * * runs at 03, 09, 15, 21",
          "30 3-23/6 * * * adds a half-hour offset",
          "Confirm four runs per day after any change",
        ],
      },
      {
        heading: "Common mistakes with six-hourly schedules",
        body: [
          "Writing * */6 * * * instead of 0 */6 * * * is a classic error. The asterisk in the minute field makes the job run every minute during the matching hours, which means 60 runs in each of four hours. Always set an explicit minute.",
          "Another mistake is choosing six hours because it sounds moderate, without checking it against the data owner's tolerance for loss. Make the decision explicit and record the agreed RPO next to the schedule, so the next person to review it understands why it was chosen.",
        ],
        bullets: ["Always set the minute field explicitly", "Record the agreed RPO alongside the expression", "Recheck the choice when the data's importance changes"],
      },
    ],
    faqs: [
      { q: "Is six hours a reasonable RPO?", a: "It depends on the data. For configuration stores, staging systems and slowly changing records it is often acceptable. For order or payment data, losing up to six hours of changes, plus runtime, is usually too much. Agree the RPO with the data's owner first, then choose the cadence." },
      { q: "How do I spread four databases on a six-hourly cycle?", a: "Give each one a different starting hour within the six-hour block, for example 0, 1, 2 and 3 as the first value of a 0-23/6 style range. Each source then has its own hour, four times a day, and runs do not overlap as long as each finishes within an hour." },
    ],
  },
  "cron-every-12-hours-for-backups": {
    sections: [
      {
        heading: "Worked example: two runs a day for a month",
        body: [
          "A 12-hourly schedule makes 2 copies a day. Keeping 30 days holds 60 restore points, about 60 × S of storage. That is twice a nightly-only policy over the same window, and far less than an hourly one. For many small and medium systems, this is a comfortable middle tier.",
          "A variation keeps both daily copies for one week (14 copies), and then only one per day for the remaining weeks. Whether that is possible depends on how your tool expresses retention. With per-project retention in Data Safeguard, the straightforward way is two schedules in two projects: a 12-hourly tier with a short window and a daily tier with a long one.",
        ],
        bullets: [
          "2 runs per day",
          "30 days ≈ 60 × S",
          "Split tiers when you want different windows",
        ],
      },
      {
        heading: "Choosing offsets that suit the workload",
        body: [
          "The default 0 */12 * * * runs at midnight and noon. Noon is often busy. 0 3,15 * * * keeps a 12-hour gap but moves the runs to 03:00 and 15:00. Another common pair is 0 6,18 * * *, which captures the state just before and just after a typical working day.",
          "Pick the pair based on when changes happen. If most writes occur during the working day, a run at the end of it captures them promptly. After changing the times, confirm two entries per day in the backup history and watch the runtime of the daytime run, which may be slower when the source is under load.",
        ],
        bullets: [
          "0 3,15 * * * avoids midnight and noon",
          "0 6,18 * * * brackets the working day",
          "Watch daytime runtimes for load effects",
        ],
      },
      {
        heading: "When to move off a 12-hour cadence",
        body: [
          "Signs that 12 hours is no longer enough include restores that regularly need data from between runs, a growing volume of daytime writes, or a business owner asking for tighter guarantees. Signs that it is more than needed include a source that barely changes and storage warnings caused by copies that are nearly identical.",
          "Review these signals at a regular interval. Changing a cron expression is quick; noticing that it should change is the harder part, so put the review on a calendar rather than relying on memory.",
        ],
        bullets: ["Restores often need in-between data: tighten", "Copies nearly identical: loosen", "Review on a fixed schedule"],
      },
    ],
    faqs: [
      { q: "How does a 12-hour cadence map to RPO?", a: "Worst-case loss is about 12 hours of changes plus runtime. If a run fails and nobody notices, it becomes about 24 hours. Email alerts on failures are what keep the practical RPO close to the scheduled one." },
      { q: "How can I tell if one of the two daily runs is being skipped?", a: "Look at a week of history and count entries per day. Two per day is expected. If the same slot is missing repeatedly, check whether that time collides with maintenance windows or heavy load on the source, and check the failure alert emails for that slot." },
    ],
  },
  "daily-backup-at-midnight-cron": {
    sections: [
      {
        heading: "Worked example: nightly copies with a 30-day window",
        body: [
          "A nightly schedule produces one copy per day. Keeping 30 days holds 30 restore points, about 30 × S of storage, where S is the average copy size. Extending to 90 days triples that to 90 × S. Because each day adds only one copy, a nightly tier is usually where longer retention windows are affordable.",
          "Many teams pair this with a weekly tier: 30 nightly copies plus 12 weekly copies gives roughly three months of history for 42 × S, instead of 90 × S for nightly-only retention. The trade-off is coarser choice in the older range. In Data Safeguard, schedules and retention are set per project, and Plan & Usage shows how close the total is to your plan's storage limit.",
        ],
        bullets: [
          "30 nightly copies ≈ 30 × S",
          "30 nightly + 12 weekly ≈ 42 × S for about three months",
          "90 nightly copies ≈ 90 × S",
        ],
      },
      {
        heading: "Why midnight gets crowded, and how to move off it",
        body: [
          "Midnight is the default for a great deal of scheduled work: log rotation, reports, cleanup tasks and other teams' backups. When many jobs share 0 0 * * *, they compete for the same resources. Moving to 15 0 * * * or 40 0 * * * keeps the job near midnight while avoiding the pile-up at minute zero.",
          "With many databases, give each its own slot: 10 0, 25 0, 40 0, 55 0, and then 10 1 for the fifth. After the change, review the next morning's backup history. Every source should show exactly one completed run, at its own time, with a runtime similar to previous nights. A sudden jump in runtime is worth investigating even if the run succeeded.",
        ],
        bullets: [
          "Use a minute offset to avoid 00:00",
          "Assign each source its own slot",
          "Compare runtimes night to night",
        ],
      },
      {
        heading: "Verifying a nightly schedule over its first week",
        body: [
          "During the first week, check every morning that one run per source finished and that its size is in the expected range. A copy that is much smaller than usual can indicate a failed connection or an empty result, even if the job reports success. A much larger one may indicate unexpected growth.",
          "After the week, rely on email alerts for failures and on the weekly digest for an overview, and look at the details only when something stands out. Schedule one test restore early so you know the nightly copies are usable, and not only present.",
        ],
        bullets: ["Check one run per source each morning", "Compare sizes for sudden changes", "Run a test restore in the first week"],
      },
    ],
    faqs: [
      { q: "What RPO does a nightly backup give?", a: "Up to about 24 hours of changes, plus runtime. A change made at 00:05 is not captured until the following midnight. If losing a full day of work would be serious for a source, add a more frequent tier for it rather than relying on nightly copies alone." },
      { q: "Midnight in which time zone?", a: "Cron evaluates the expression in whatever time zone the scheduler uses. Confirm which zone applies to your schedules so that midnight lands where you expect. If the details for your account are unclear, contact sales to confirm, and ask whether schedules follow UTC or a configurable zone." },
    ],
  },
  "daily-backup-at-2-am-cron": {
    sections: [
      {
        heading: "Worked example: a 2 AM tier sized for two weeks",
        body: [
          "One copy a day for 14 days holds 14 restore points, roughly 14 × S of storage. This short window suits sources that also have weekly or monthly copies elsewhere. If the team later wants 60 days, the tier grows to 60 × S, more than four times larger. Doing that arithmetic before changing the window avoids an unexpected storage-quota warning.",
          "A realistic policy for a mid-size application might be: daily at 2 AM, keep 14 days; weekly on Sunday, keep 8 weeks; monthly on the 1st, keep 12 months. That totals 14 + 8 + 12 = 34 copies covering a full year, rather than 365 daily copies. Each layer can live in its own Data Safeguard project with its own schedule and retention policy.",
        ],
        bullets: [
          "Daily for 14 days: 14 copies",
          "Weekly for 8 weeks: 8 copies",
          "Monthly for 12 months: 12 copies",
        ],
      },
      {
        heading: "Variants around 2 AM for multiple sources",
        body: [
          "If several databases all use 0 2 * * *, offset them inside the quiet window: 0 2, 20 2, 40 2, then 0 3. Alternatively, use the hour field with a list such as 0 2 for the primary database and 30 1 or 30 3 for secondary ones. Keep in mind that 2 AM local time is the hour most often affected by daylight-saving changes.",
          "A safe way to verify is to compare the expected and actual start times over a week, including any DST change date. On the transition night, check whether the job ran once, twice or not at all. If the behaviour is unexpected, moving the job to a UTC-based time or out of the 01:00 to 03:00 band avoids the problem.",
        ],
        bullets: [
          "Offset sources by 20 minutes inside the window",
          "Check behaviour on DST change nights",
          "Consider 03:30 or UTC if DST causes trouble",
        ],
      },
      {
        heading: "Questions to ask before choosing 2 AM",
        body: [
          "Is 2 AM actually quiet for this system? Global users, overnight batch jobs and other teams' maintenance can make it busier than expected. Look at activity graphs on the source if you have them. Which time zone does the schedule follow, and does it observe daylight saving?",
          "Finally, who is awake if the job fails? A failure alert at 2 AM may sit unread for hours. That is acceptable if the next run is a day away and the morning check catches it, but decide that deliberately rather than by accident.",
        ],
        bullets: ["Is the source quiet at this hour?", "Which time zone applies?", "Who sees a 2 AM failure, and when?"],
      },
    ],
    faqs: [
      { q: "How does a 2 AM nightly cadence relate to RPO?", a: "Like any daily schedule, it supports an RPO of up to about 24 hours plus runtime. The time of day affects which work is at risk: a failure late in the afternoon would lose most of that day's changes. Teams with heavy daytime writes often add a midday run." },
      { q: "How do I know the 2 AM job is not overlapping with other maintenance?", a: "List the other scheduled tasks on the source, such as index rebuilds or batch imports, and their times. Compare them with the backup's start time and its typical runtime from the backup history. If windows overlap, move the backup or the maintenance task so they finish separately." },
    ],
  },
  "twice-daily-backup-cron-schedule": {
    sections: [
      {
        heading: "Worked example: two fixed times with a three-week window",
        body: [
          "The expression 0 1,13 * * * runs at 01:00 and 13:00. Keeping three weeks holds 2 × 21 = 42 restore points, about 42 × S of storage. If the team keeps only one week of both runs, that drops to 14 copies. The point of a twice-daily schedule is usually to protect daytime work, so the window can often be shorter than a nightly-only tier.",
          "A tidy pattern pairs a twice-daily project kept for one week with a nightly or weekly project kept for longer. Each project in Data Safeguard has its own schedule and retention, so the two windows stay independent. Check storage in Plan & Usage after the first full week to confirm the estimate.",
        ],
        bullets: [
          "2 runs per day",
          "1 week ≈ 14 × S",
          "3 weeks ≈ 42 × S",
        ],
      },
      {
        heading: "Picking and staggering the pair of times",
        body: [
          "Lists make it easy to choose any two times. 30 0,12 * * * runs at 00:30 and 12:30. 0 7,19 * * * brackets a working day. Times do not need to be exactly 12 hours apart: 0 2,16 * * * captures the night state and mid-afternoon state for a team whose busiest hours are the morning.",
          "With several databases, keep the same pair of hours and change the minute: 0 1,13 for one, 20 1,13 for the next, 40 1,13 for the third. Then verify by counting two entries per source per day in the backup history. If the midday run is consistently slower, it is competing with live traffic and may need a different time.",
        ],
        bullets: [
          "Choose times around when changes happen",
          "Stagger by minute across sources",
          "Expect two entries per source per day",
        ],
      },
      {
        heading: "Common mistakes with twice-daily expressions",
        body: [
          "Writing 0,30 1,13 * * * produces four runs a day, not two, because each listed minute combines with each listed hour. Another common mistake is choosing two times that are too close, such as 0 1,4 * * *, which leaves a long uncovered gap for the rest of the day.",
          "Check the spacing by writing out the gaps between runs across 24 hours. The largest gap is your effective worst case, and that is the number to compare with the RPO the data owner expects.",
        ],
        bullets: ["Each minute × each hour = total runs", "Write out the gaps across 24 hours", "The largest gap is your worst case"],
      },
    ],
    faqs: [
      { q: "What is the RPO of a twice-daily schedule?", a: "It depends on the gap between the two runs. With 01:00 and 13:00 the worst case is about 12 hours plus runtime. With uneven times such as 02:00 and 16:00, the longest gap is 14 hours, so that is the figure to compare with your RPO target." },
      { q: "Is there a shorthand for twice daily?", a: "There is no standard @ shortcut for twice a day. Use a list in the hour field, such as 0 1,13 * * *, or a step such as 0 */12 * * *. The list form gives you full control over which two hours are used." },
    ],
  },
  "weekdays-only-backup-cron": {
    sections: [
      {
        heading: "Worked example: weekday copies kept for six weeks",
        body: [
          "0 2 * * 1-5 runs five times a week. Six weeks of retention holds 5 × 6 = 30 restore points, about 30 × S of storage. A seven-day schedule over the same six weeks would hold 42. Skipping weekends saves roughly two sevenths of the tier's storage, but only makes sense when weekend changes are rare or covered elsewhere.",
          "Note what the expression actually captures. A run at 02:00 on Monday captures everything up to Monday morning, including any weekend activity. The gap is that Friday's work is not captured until Monday at 02:00, roughly three days later. If that matters, add a Friday evening run or switch to a seven-day schedule.",
        ],
        bullets: [
          "5 runs per week",
          "6 weeks ≈ 30 × S",
          "Friday's changes wait until Monday 02:00",
        ],
      },
      {
        heading: "Weekday variants and verification",
        body: [
          "Day-of-week ranges combine with any time. 0 20 * * 1-5 runs at the end of each working day instead of the early morning, which captures Friday's work on Friday night. 0 2 * * 2-6 runs Tuesday to Saturday early morning, which is another way to capture each working day the night after it ends.",
          "To verify, look at a full calendar week in the backup history. You should see five entries on the days you expect and none on the others. If you see Sunday runs, check whether day 0 slipped into the range. If you see nothing on Monday, check the time zone, since early-morning runs can fall on the previous day in UTC.",
        ],
        bullets: [
          "0 20 * * 1-5 runs on weekday evenings",
          "0 2 * * 2-6 captures each working day the night after",
          "Check day boundaries when the scheduler uses UTC",
        ],
      },
      {
        heading: "Decision criteria for skipping weekends",
        body: [
          "Skip weekends only when you can answer yes to three questions. Are weekend writes rare or unimportant? Would a weekend incident wait until Monday anyway? Is there some other copy, such as a weekly job, covering the weekend if needed? If any answer is no, a seven-day schedule is safer.",
          "Revisit the decision when the product changes. A consumer-facing feature that launches with weekend usage can quietly turn a weekday-only schedule from reasonable to risky.",
        ],
        bullets: ["Weekend writes rare or unimportant", "Weekend incidents can wait", "Another copy covers the gap"],
      },
    ],
    faqs: [
      { q: "What RPO does a weekday-only schedule give?", a: "On weekdays it behaves like a daily schedule, so about 24 hours. Over the weekend the gap stretches to about 72 hours, from Friday 02:00 to Monday 02:00. Your RPO is effectively the longest gap, so state it as up to three days unless weekend changes are covered by another job." },
      { q: "How do I stagger weekday jobs across many databases?", a: "Keep the day range 1-5 and vary the minute or hour for each source, for example 0 2, 20 2 and 40 2. This keeps the business rule the same while avoiding several jobs starting at once." },
    ],
  },
  "weekends-only-backup-cron": {
    sections: [
      {
        heading: "Worked example: weekend copies kept for three months",
        body: [
          "0 3 * * 6,0 runs on Saturday and Sunday. That is 2 runs a week, so 13 weeks of retention holds about 26 restore points, roughly 26 × S of storage. This is small compared to a daily tier, which is why weekend runs are often used for larger, slower jobs, such as an archive copy of a big repository or a full copy of a database that is too heavy to process on weekdays.",
          "A weekend tier works best alongside a lighter weekday schedule. For example, nightly copies kept for two weeks plus weekend copies kept for three months covers recent detail and medium-term history. Each tier can sit in its own Data Safeguard project with separate cron and retention settings.",
        ],
        bullets: [
          "2 runs per week",
          "13 weeks ≈ 26 × S",
          "Pair with a weekday tier for recent detail",
        ],
      },
      {
        heading: "Variants and checks for weekend schedules",
        body: [
          "If one weekend copy is enough, 0 3 * * 6 runs on Saturday only. If the job is heavy and you want to spread multiple sources, put some on Saturday and some on Sunday, or vary the hour: 0 1 * * 6, 0 4 * * 6, 0 1 * * 0. A range such as 0 */6 * * 6,0 runs every six hours across both weekend days for teams that do most of their changes then.",
          "Weekend jobs are easy to forget because few people look at results on Monday. Make it a habit to check the backup history or the weekly digest on Monday morning. Data Safeguard also sends email alerts on failures, which helps make sure a failed Saturday run is noticed before the next weekend.",
        ],
        bullets: [
          "0 3 * * 6 runs Saturday only",
          "Split heavy sources across Saturday and Sunday",
          "Review results on Monday morning",
        ],
      },
      {
        heading: "Common mistakes with weekend schedules",
        body: [
          "Writing 0 3 * * 6-0 is a mistake in many implementations, because ranges are expected to run from low to high. Use the list 6,0 instead. Another mistake is setting both day-of-month and day-of-week, which in standard cron causes the job to run when either matches, not only when both do.",
          "Finally, teams sometimes put the heaviest jobs on the weekend and forget that runtimes grow with the data. Check that weekend jobs still finish well before Monday morning.",
        ],
        bullets: ["Use 6,0 rather than 6-0", "Avoid mixing day-of-month and day-of-week", "Confirm heavy jobs finish before Monday"],
      },
    ],
    faqs: [
      { q: "How does a weekend-only cadence map to RPO?", a: "The longest gap is from Sunday's run to the next Saturday, about six days. That is a long RPO, so weekend-only schedules should rarely be the only protection for data that changes during the week." },
      { q: "Is 7 accepted for Sunday?", a: "Many cron implementations accept both 0 and 7 for Sunday, but not all. Using 0 is the most portable choice. If you are unsure how a particular scheduler treats 7, test it and check that a run appears on Sunday." },
    ],
  },
  "weekly-sunday-backup-cron": {
    sections: [
      {
        heading: "Worked example: a grandfather-father-son layout",
        body: [
          "A weekly Sunday job is often the middle layer of a three-tier policy. Daily copies kept for 7 days, weekly Sunday copies kept for 5 weeks and monthly copies kept for 12 months gives 7 + 5 + 12 = 24 restore points covering a year. At an average copy size of S that is about 24 × S of storage, compared with 365 × S for a year of daily copies.",
          "The weekly layer bridges the gap between the end of daily retention and the start of monthly copies. Without it, a problem noticed after ten days would have to be restored from the previous month. With per-project schedules and retention in Data Safeguard, each layer can be expressed as its own project with its own cron expression and window.",
        ],
        bullets: [
          "Daily × 7 + weekly × 5 + monthly × 12 = 24 copies",
          "About a year of history",
          "Weekly copies fill the gap after daily retention ends",
        ],
      },
      {
        heading: "Staggering and checking Sunday jobs",
        body: [
          "Sunday early morning is a popular slot for maintenance, so many jobs end up at 0 3 * * 0. Spreading sources across the morning, such as 0 2, 0 3, 0 4 and 0 5, keeps each job's load separate. Heavy sources can be moved to Saturday with 0 3 * * 6 if they would not finish in time.",
          "Because a weekly job runs only 52 times a year, a single silent failure leaves a large gap. Confirm each Sunday run in the backup history on Monday, and make sure failure alerts go to a shared inbox or a person who is not on leave. The weekly digest from Data Safeguard gives a quick summary that is easy to scan at the start of the week.",
        ],
        bullets: [
          "Spread sources across Sunday morning",
          "Confirm the run every Monday",
          "Route failure alerts to someone available",
        ],
      },
      {
        heading: "Choosing the weekly retention count",
        body: [
          "The number of weekly copies to keep should cover the period between the end of daily retention and the start of monthly retention. If daily copies last 7 days and monthly copies are taken on the 1st of each month, around 4 to 5 weekly copies close the gap. Keeping more adds history depth; keeping fewer leaves holes.",
          "Write the three windows in a single line, such as 7 days, 5 weeks, 12 months, and check that there is no period where no copy exists.",
        ],
        bullets: ["Bridge daily and monthly windows", "4 to 5 weekly copies is a common bridge", "Check for holes in coverage"],
      },
    ],
    faqs: [
      { q: "What RPO does a weekly Sunday schedule provide on its own?", a: "Up to seven days of changes. On its own that is rarely enough for active data. Treat the weekly copy as a history layer that sits behind a daily or more frequent schedule, not as the main protection." },
      { q: "Can I run the weekly job at a different time on the same day?", a: "Yes. Only the minute and hour fields change: 30 22 * * 0 runs on Sunday evening instead of early morning. An evening run captures the whole of Sunday's changes, which some teams prefer if weekend activity is significant." },
    ],
  },
  "weekly-monday-backup-cron": {
    sections: [
      {
        heading: "Worked example: Monday copies as a start-of-week baseline",
        body: [
          "0 6 * * 1 runs once a week on Monday morning. Keeping 8 weeks holds 8 restore points, about 8 × S. Keeping 26 weeks holds 26 × S and covers half a year. Because the tier grows by only one copy per week, long windows remain affordable, which makes weekly copies a good home for medium-term history.",
          "A Monday 06:00 copy captures the state of the system after the weekend and before the working week starts. That makes it a clean reference point: if a change made during the week causes trouble, the Monday copy shows what things looked like before. Pair it with daily copies kept for a week or two so recent restores do not depend on the weekly layer.",
        ],
        bullets: [
          "8 weeks ≈ 8 × S",
          "26 weeks ≈ 26 × S",
          "A clean pre-week reference point",
        ],
      },
      {
        heading: "Variants and how to confirm the run",
        body: [
          "Shifting the time is simple: 0 5 * * 1 runs an hour earlier, 30 6 * * 1 half an hour later. If Monday mornings are already busy, 0 22 * * 0 captures the same state on Sunday night. With several sources, use 0 5, 20 5, 40 5 and 0 6 on Monday so the jobs do not all start together.",
          "Because the run lands at the start of the working day, it is easy to confirm. Make checking the backup history part of the Monday routine. Check that the run finished before business hours started, and that its runtime is in line with previous weeks. A long runtime may mean the job is still active when users arrive.",
        ],
        bullets: [
          "0 22 * * 0 captures the same state on Sunday night",
          "Stagger sources by 20 minutes",
          "Confirm the run finished before working hours",
        ],
      },
      {
        heading: "Using Monday copies around releases",
        body: [
          "If your team ships releases during the week, the Monday copy is a natural pre-release snapshot. Before a large migration later in the week, note which Monday copy precedes it, so that if the migration needs reversing you already know your fallback point.",
          "For changes with higher risk, do not rely on the weekly copy alone. Use the daily tier or a fresher copy taken just before the change, because days of other data would be lost if you restored only to Monday.",
        ],
        bullets: ["Note the Monday copy before migrations", "Use a fresher copy for risky changes", "Keep the weekly copy as a fallback"],
      },
    ],
    faqs: [
      { q: "How does a Monday weekly schedule map to RPO?", a: "On its own it supports an RPO of up to seven days. In practice it should sit behind a daily or more frequent tier, which sets the real RPO. The weekly copy adds history depth, not recovery precision." },
      { q: "Will a Monday 06:00 job clash with users starting work?", a: "It can, if the job runs long or users start early. Look at the typical runtime in the backup history and move the start earlier if it regularly finishes after the working day begins." },
    ],
  },
  "monthly-first-day-backup-cron": {
    sections: [
      {
        heading: "Worked example: twelve monthly copies plus a yearly anchor",
        body: [
          "0 3 1 * * runs on the 1st of each month. Keeping 12 copies gives a year of month-start snapshots for about 12 × S of storage, where S is the average copy size. Keeping 24 doubles that. Because the tier only grows by one copy a month, it is the cheapest way to hold long history, though each copy may be larger than recent daily ones if the data keeps growing.",
          "A full layered policy might be: daily for 14 days, weekly for 8 weeks, monthly for 12 months. That is 14 + 8 + 12 = 34 copies. If S grows over the year, the older monthly copies will be smaller than the newest ones, so estimate with the current size to stay on the safe side. Data Safeguard lets each tier be its own project with its own cron and retention.",
        ],
        bullets: [
          "12 monthly copies ≈ 12 × S",
          "Estimate with today's size, not last year's",
          "Monthly is the cheapest layer for long history",
        ],
      },
      {
        heading: "Staggering month-start jobs",
        body: [
          "The 1st of the month is busy. Billing runs, reports and other teams' month-end jobs often land on the same night. Moving sources to different hours, such as 0 2 1 * *, 0 3 1 * * and 0 4 1 * *, spreads the load. For very large sources, 0 3 2 * * runs on the 2nd, which still gives a clear monthly reference point away from the busiest night.",
          "Verifying a monthly job takes deliberate effort, because a failure may not be noticed for weeks. Put a calendar reminder on the 2nd of each month to confirm the run in Backup History. Email alerts on failures help, but a human check closes the loop.",
        ],
        bullets: [
          "Spread sources across hours on the 1st",
          "Use the 2nd for heavy sources",
          "Check the run on the 2nd of each month",
        ],
      },
      {
        heading: "What a monthly cadence means for recovery",
        body: [
          "On its own, a monthly copy supports an RPO of up to a month, which is not a realistic target for active data. Its job is different: it lets you answer questions about older states of the data, such as how a record looked before a change months ago, or recover from a problem that went unnoticed for weeks.",
          "Make sure everyone who might restore knows that monthly copies exist and how to find them. The Restore Guide and Backup History in Data Safeguard are the places to start.",
        ],
        bullets: [
          "Monthly copies add depth, not precision",
          "Useful for late-detected problems",
          "Tell the team the copies exist",
        ],
      },
    ],
    faqs: [
      { q: "Should monthly copies use a different project from daily ones?", a: "It is usually clearer. Schedules and retention policies are set per project in Data Safeguard, so a dedicated project for the monthly tier keeps its long retention window separate from the short window of daily copies." },
      { q: "How many monthly copies should I keep?", a: "It depends on how far back you realistically need to look and on any internal record-keeping requirements. Twelve is a common starting point. If you have regulatory obligations, consult your compliance team rather than guessing." },
    ],
  },
  "last-day-of-month-cron-workaround": {
    sections: [
      {
        heading: "Worked example: storage for a month-end tier",
        body: [
          "Whatever workaround you use, the goal is one copy per month taken at month end. Twelve months of retention holds 12 copies, about 12 × S. The trap is the 28-31 range on its own: 0 23 28-31 * * fires on every one of those days that exists, so a 31-day month produces four copies, not one. Twelve months of that would hold up to around 48 copies, roughly four times the intended storage.",
          "If your scheduler cannot add a last-day check, consider a 1st-of-month schedule instead. Its copy taken just after midnight on the 1st reflects the end of the previous month for most practical purposes, and it keeps the arithmetic simple: one run, one copy, every month.",
        ],
        bullets: [
          "Intended: 12 copies a year",
          "Raw 28-31 range: up to 4 runs a month",
          "A 1st-of-month run is the simplest alternative",
        ],
      },
      {
        heading: "Verifying a month-end schedule across a full year",
        body: [
          "Month-end logic is easy to get wrong, and errors only appear in certain months. Write out the expected run dates for the next twelve months, including February in both leap and non-leap years, and compare them with what the schedule actually does in Backup History as the year progresses.",
          "Check particularly at the end of February, April, June, September and November, the shorter months. If a run is missing or doubled, adjust the expression or switch to a 1st-of-month schedule.",
        ],
        bullets: [
          "List the expected dates for 12 months",
          "Check February and 30-day months closely",
          "Fall back to the 1st if logic misbehaves",
        ],
      },
      {
        heading: "RPO and staggering for month-end jobs",
        body: [
          "Like any monthly schedule, a month-end copy is a history layer, not a recovery-point guarantee. Daily or more frequent copies set the real RPO. The month-end copy is valuable when someone needs the state at the close of a period, for example to check figures after the books are closed.",
          "Month end is also busy for many systems. Stagger sources by hour, such as 22:00, 23:00 and 23:30, and confirm each finishes before midnight if the date of the copy matters to you.",
          "Record which workaround you chose and why in the project's notes. Month-end logic is the kind of decision that confuses the next person to inherit the schedule, and a single sentence explaining it saves a lot of guesswork later.",
        ],
        bullets: [
          "Month-end copies serve period-close questions",
          "Daily copies set the real RPO",
          "Stagger hours and finish before midnight",
        ],
      },
    ],
    faqs: [
      { q: "Can I schedule a true last-day backup in Data Safeguard?", a: "Schedules in Data Safeguard use cron expressions. Whether non-standard extensions such as L are accepted is not something we can confirm here. Contact sales to confirm, and ask specifically which cron syntax is supported, because that determines whether you need a workaround at all." },
      { q: "How do I avoid four copies from a 28-31 range?", a: "Plain cron cannot tell whether a day is the last of the month. Either use a scheduler that adds a last-day check, or switch to a 1st-of-month schedule shortly after midnight, which gives one copy per month reflecting the previous month's end." },
    ],
  },
  "quarterly-backup-cron-schedule": {
    sections: [
      {
        heading: "Worked example: quarterly copies kept for three years",
        body: [
          "0 3 1 1,4,7,10 * runs four times a year. Keeping three years of quarterly copies holds 12 restore points, about 12 × S of storage. That is the same count as a year of monthly copies, but spanning three times the period. This is why quarterly copies are often the outermost layer of a retention policy.",
          "A full policy might look like this: daily for 14 days, weekly for 8 weeks, monthly for 12 months, quarterly for 3 years. Total copies: 14 + 8 + 12 + 12 = 46, covering three years. Each layer can be its own Data Safeguard project, which keeps the different retention windows easy to see and change independently.",
        ],
        bullets: [
          "4 runs per year",
          "3 years ≈ 12 × S",
          "Often the outermost retention layer",
        ],
      },
      {
        heading: "Variants and staggering for quarterly runs",
        body: [
          "Not every organisation's quarter starts in January. If your fiscal quarters begin in February, use 0 3 1 2,5,8,11 *. If you prefer a run a few days into the quarter, when month-start load has passed, use 0 3 3 1,4,7,10 *. Several sources can share the date and spread by hour: 0 2, 0 3 and 0 4.",
          "Verification matters more here than anywhere, because there are only four runs a year. Put each expected date in a shared calendar with an owner, and confirm the run in Backup History on the following day.",
        ],
        bullets: [
          "Match the month list to your fiscal calendar",
          "Run a few days in to avoid month-start load",
          "Assign an owner to check each quarterly run",
        ],
      },
      {
        heading: "Where quarterly sits relative to RPO",
        body: [
          "Quarterly copies say almost nothing about RPO, which is set by your most frequent tier. What they offer is deep history: the ability to recover data that was lost or corrupted long ago without anyone noticing. Decide in advance who may restore from such old copies, because older data can reintroduce records that were deliberately removed.",
          "Per-role permissions in Data Safeguard help limit who can download or restore, and the audit log records what was done. Agreeing these rules before an incident avoids hurried decisions about very old data.",
        ],
        bullets: [
          "Frequent tiers set RPO; quarterly sets depth",
          "Agree who may restore old copies",
          "Use RBAC and the audit log to control and record it",
        ],
      },
    ],
    faqs: [
      { q: "How do I test a quarterly backup without disrupting production?", a: "Restore it into a separate, non-production environment and check that key tables, collections or repositories open and look complete. The Restore Guide in Data Safeguard walks the team through recovery steps. Doing this once a year for one quarterly copy is a reasonable minimum." },
      { q: "Should quarterly copies count toward plan storage?", a: "Plan storage limits apply to what you store, and Data Safeguard shows usage in Plan & Usage. Exactly how retained copies are counted against a plan is a detail to confirm: contact sales to confirm, and ask how long-retention copies affect your quota." },
    ],
  },
  "hourly-backups-during-business-hours": {
    sections: [
      {
        heading: "Worked example: working-hour copies for two weeks",
        body: [
          "0 9-17 * * 1-5 fires at 09:00 through 17:00 inclusive, nine runs per weekday, 45 per week. Keeping two weeks holds 90 restore points, about 90 × S of storage. That is fewer than a round-the-clock hourly schedule, which would hold 336 copies over the same two weeks, because nights and weekends are skipped.",
          "Pair it with a nightly job, such as 0 2 * * *, kept for a month: 30 more copies. The combined policy gives hourly detail during the working day and a daily baseline for everything else, for about 120 × S of storage in total.",
        ],
        bullets: [
          "9 runs per weekday, 45 per week",
          "2 weeks ≈ 90 × S",
          "Add a nightly tier for out-of-hours changes",
        ],
      },
      {
        heading: "Variants for different working patterns",
        body: [
          "Extended hours are easy: 0 8-19 * * 1-5 covers 08:00 to 19:00. Teams that want half-hour detail can use 0,30 9-17 * * 1-5, eighteen runs a day. A team spread across time zones might combine two ranges in the hour field, such as 0 6-10,14-18 * * 1-5, covering two regional peaks.",
          "Stagger sources by minute so they do not all start at the top of each hour: 5 9-17, 20 9-17 and 35 9-17. Check the first full day in Backup History: each source should show nine entries at its own minute.",
        ],
        bullets: [
          "0 8-19 * * 1-5 for longer days",
          "0,30 9-17 * * 1-5 for half-hourly detail",
          "Stagger each source by minute",
        ],
      },
      {
        heading: "RPO inside and outside working hours",
        body: [
          "During the working day, this pattern supports an RPO of about an hour. Outside it, the RPO depends entirely on the other schedules you run. Changes made at 18:30 by an automated process are not captured until the next morning unless a nightly job runs.",
          "State the RPO in two parts when you document it, for example one hour during business hours and 24 hours otherwise. That makes the limits clear to anyone who relies on the schedule.",
          "Also consider public holidays. Cron has no holiday calendar, so the job still runs on a bank holiday weekday. That is harmless, since an extra copy costs little, but if your team works through some weekends or holidays, remember that this schedule will not cover those days.",
        ],
        bullets: [
          "About one hour during business hours",
          "Set by other jobs outside business hours",
          "Document both figures",
        ],
      },
    ],
    faqs: [
      { q: "How do I confirm that no runs happen at weekends?", a: "Look at the backup history for a Saturday and Sunday after the schedule has been active for a week. There should be no entries from this schedule. If there are, check the day-of-week field for a missing range or an asterisk." },
      { q: "Does this schedule protect against overnight batch jobs going wrong?", a: "Only if the next morning's 09:00 run is soon enough. If an overnight job corrupts data, the latest good copy is the 17:00 run from the previous day. A nightly run just before batch jobs start gives a fresher restore point." },
    ],
  },
  "off-peak-nightly-backup-cron": {
    sections: [
      {
        heading: "Worked example: an off-peak tier sized for six weeks",
        body: [
          "30 3 * * * runs once a day. Six weeks of retention holds 42 copies, about 42 × S of storage. Moving to eight weeks adds 14 copies, for 56 × S. Because daily cadence grows storage slowly, the main decision is usually how far back the team needs day-level detail before weekly or monthly copies take over.",
          "A sensible starting policy is off-peak nightly for six weeks plus monthly for a year: 42 + 12 = 54 copies. Data Safeguard sets schedules and retention per project, and Plan & Usage shows whether the total fits the plan's storage limit.",
        ],
        bullets: [
          "6 weeks ≈ 42 × S",
          "8 weeks ≈ 56 × S",
          "Add monthly copies for longer history",
        ],
      },
      {
        heading: "Staggering several sources inside one quiet window",
        body: [
          "If the quiet window runs from about 02:00 to 05:00, three hours must hold every job. Measure each source's typical runtime in Backup History, then line them up: the largest first at 30 2, a medium one at 30 3, small ones at 0 4 and 15 4. Leave a buffer at the end so a slow night does not push into the morning.",
          "Repositories and databases can share the window, but they stress different resources. A GitHub repository copy mainly uses network bandwidth, while a database copy also loads the database itself. Mixing them can use the window more efficiently than running all databases back to back.",
        ],
        bullets: [
          "Measure runtimes before allocating slots",
          "Largest jobs first, small jobs last",
          "Leave a buffer before the window ends",
        ],
      },
      {
        heading: "Confirming the window stays off-peak",
        body: [
          "Usage patterns drift. A new market, a marketing campaign or a new batch process can turn 03:30 into a busy time. Every few months, compare backup runtimes with the source's activity at that hour. If runtimes are rising faster than data size, contention is a likely cause.",
          "The RPO of this schedule is up to about 24 hours plus runtime, like any nightly job. If that becomes too loose, add a midday run rather than moving the off-peak job into busier hours.",
          "Keep in mind that off-peak for your users may not be off-peak for the infrastructure. Shared hosts, managed database maintenance windows and other tenants' jobs can all be active at the same hour. If runtimes vary widely from night to night without a change in data size, that is a hint to try a different slot.",
        ],
        bullets: [
          "Recheck the quiet window every few months",
          "Rising runtimes can signal contention",
          "Add a midday run for a tighter RPO",
        ],
      },
    ],
    faqs: [
      { q: "How do I find my off-peak window if I have no traffic graphs?", a: "Start by asking what scheduled processes and user activity you already know about, then pick a candidate time and compare backup runtimes over a couple of weeks. Consistently short runtimes suggest little contention. Database or hosting dashboards usually show load by hour if you have access to them." },
      { q: "What RPO does an off-peak nightly backup give?", a: "Up to roughly a day of changes, plus runtime. The off-peak timing improves reliability and reduces load, but it does not change the RPO. For tighter targets, add another schedule." },
    ],
  },
  "cron-syntax-reference-for-backups": {
    sections: [
      {
        heading: "Worked example: from expression to storage estimate",
        body: [
          "Any cron expression can be turned into a storage estimate in three steps. First, count runs per day: */15 * * * * gives 96, 0 */6 * * * gives 4, 0 2 * * * gives 1. Second, multiply by the retention window in days to get copies held. Third, multiply by the average copy size S.",
          "For example, 0 */4 * * * kept for 10 days holds 6 × 10 = 60 copies, about 60 × S. For weekly or monthly expressions, count runs per week or month instead. Doing this for every schedule before enabling it, and comparing with your plan's storage limit in Plan & Usage, avoids storage-quota surprises later.",
        ],
        bullets: [
          "Runs per day × days retained = copies held",
          "Copies held × average size ≈ storage",
          "Repeat the estimate when data grows",
        ],
      },
      {
        heading: "Reading an expression aloud to check it",
        body: [
          "A reliable way to catch mistakes is to read the expression field by field. 15 2 * * 1-5 reads as: at minute 15, of hour 2, every day of the month, every month, on Monday to Friday. 0 */6 * * * reads as: at minute 0, every sixth hour. If the sentence does not match what you intended, the expression is wrong.",
          "Watch for asterisks where a specific value was meant. An asterisk in the minute field almost always signals an error for backup jobs, because it means every minute.",
        ],
        bullets: [
          "Read each field in order",
          "Compare the sentence with your intent",
          "Treat a minute-field asterisk as a red flag",
        ],
      },
      {
        heading: "Mapping cadence to RPO at a glance",
        body: [
          "The interval between runs sets the best-case RPO, and failures stretch it. A rough rule is that worst-case data loss equals the longest gap between successful runs plus job runtime. For */15 that is about 15 minutes; for 0 2 * * * about a day; for 0 2 * * 1-5 about three days, because of the weekend.",
          "Always compute the longest gap, not the average. Uneven expressions such as twice-daily runs at 02:00 and 16:00, or weekday-only schedules, have gaps far longer than their average suggests. Failure alerts by email keep a single missed run from silently doubling the gap.",
        ],
        bullets: [
          "Worst case = longest gap + runtime",
          "Uneven schedules hide long gaps",
          "Alerts stop missed runs going unnoticed",
        ],
      },
    ],
    faqs: [
      { q: "How do I spread many jobs that share the same cadence?", a: "Keep the hour, day and month fields the same and change the minute for each job, or use ranges with steps such as 5-59/15 and 10-59/15. This keeps the cadence while preventing every job from starting at once." },
      { q: "How can I check an expression before relying on it?", a: "List the next several times you expect it to run, then watch the first few actual runs in Backup History. If the times differ, check the time zone and each field. A cron expression that has never been observed running should not be trusted with production data." },
    ],
  },
};
