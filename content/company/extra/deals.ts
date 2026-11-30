import type { Extra } from "../../types";

export const extra: Record<string, Extra> = {
  "/deals": {
    sections: [
      {
        heading: "How to read any campaign page in five minutes",
        body: [
          "Every campaign page follows the same shape, so you can skim it quickly. The opening explains the situation the page is built around, such as a busy trading period, a team returning from leave or a budget review. The middle sections turn that situation into practical backup steps. Near the end, a status section tells you plainly whether any offer has been published for that campaign, and if not, says so.",
          "Read the status section first if price is your main question, then go back to the practical sections. The checklists are useful on any day of the year, whether or not a campaign is running, because the backup risks they describe do not follow the calendar.",
        ],
        bullets: [
          "Opening: the situation the campaign is about",
          "Middle: practical steps and the plan that fits",
          "Status: whether an offer has been published, and how to confirm",
        ],
      },
      {
        heading: "What to prepare before talking to sales",
        body: [
          "A conversation with sales is quicker and more precise when you bring a few facts. Count the databases and repositories you want to protect, estimate their total size including the backups you plan to keep, and note how many people need access. Add any requirements that come from your own customers or your organization, such as single sign-on or contractual support commitments.",
          "With those numbers, sales can tell you which published plan fits and whether any campaign offer applies to you. Without them, the answer will usually be a set of follow-up questions. You can find current usage in Plan & Usage if you already have an account.",
        ],
        bullets: [
          "Number of databases and repositories",
          "Estimated storage, including retention",
          "Number of members who need access",
          "Security, support or procurement requirements",
        ],
      },
      {
        heading: "Common mistakes when shopping for backup tools on a deadline",
        body: [
          "Seasonal promotions across the software industry often push buyers to decide quickly. With backups, a rushed decision tends to produce the same few problems: a plan sized for today rather than next year, sources left out because nobody made an inventory, and a setup that is never restore-tested because the purchase felt like the finish line.",
          "A better habit is to treat any campaign as a prompt to review, not a reason to hurry. Start on the plan that fits your current numbers, prove that a restore works, and only then think about whether a larger plan or a different timing would make sense for your organization.",
        ],
      },
    ],
    faqs: [
      { q: "Do campaign pages ever list coupon codes?", a: "None are published on these pages today. If Data Safeguard ever issues an offer, its terms, eligibility and dates will be written on the relevant campaign page. Treat any code you see elsewhere with caution and confirm it with sales through /contact/contact-sales before relying on it." },
      { q: "Is every campaign page relevant to every customer?", a: "No. Each page is written for a particular situation, such as peak trading, a holiday break or budget planning. Pick the one that matches what is happening in your organization. The plan figures are the same on every page, so you will not miss a better price by reading a different one." },
      { q: "Can I use the checklists without buying anything?", a: "Yes. The checklists describe general good practice for backups and work on any plan, including Free at $0. Several steps, such as making an inventory or inviting a second member, cost nothing and are worth doing whether or not you ever upgrade." },
    ],
  },

  "/deals/black-friday": {
    sections: [
      {
        heading: "Planning a change freeze around the busy weekend",
        body: [
          "Many online stores adopt a change freeze before their busiest trading days: a period in which no non-essential deploys or schema changes are allowed. Backups belong inside that plan. The last confirmed, restore-tested backup before the freeze is your baseline, and every scheduled job during the freeze extends it.",
          "Agree the freeze dates internally and write them next to your backup schedule. If a promotion needs a late database change, take a manual note of when it happened so that anyone restoring later knows which backups were taken before and after it. That simple record saves confusion during a stressful incident.",
        ],
      },
      {
        heading: "What a peak-day incident looks like, step by step",
        body: [
          "Picture a promotion script that overwrites prices in the products table at mid-morning. The first step is to stop further damage: pause the script and, if needed, the affected feature. The second is to find the most recent backup taken before the change, using Backup History to see job times and outcomes.",
          "The third step is deciding how to restore. Restoring the whole database would also roll back every order since that backup, which is usually worse than the original problem. A common approach is to restore into a separate environment and copy back only the affected table or rows. Practising this before the peak is what makes it fast on the day.",
        ],
        bullets: [
          "Contain the damage first",
          "Locate the last good backup in Backup History",
          "Restore to a separate environment, not straight over production",
          "Copy back only what was damaged, then verify",
        ],
      },
      {
        heading: "After the rush: winding down safely",
        body: [
          "Once traffic returns to normal, it is tempting to switch schedules back immediately. Wait until returns, refunds and late fulfilment have settled, since those still change order data. Then relax the schedule and review retention so that the extra peak-period backups do not stay in storage longer than you need them.",
          "Finally, hold a short review. Note any failure alerts you received, how quickly they were handled and whether storage approached its limit. Those notes become next year's checklist and make the following peak easier to prepare for.",
        ],
      },
    ],
    faqs: [
      { q: "Should staging databases be backed up during peak season too?", a: "If staging holds anything you would struggle to recreate, such as test fixtures or promotional configuration being prepared, it is worth including. Remember that each connected database counts toward your plan limit, so check the count in Plan & Usage before adding several environments at once." },
      { q: "Is it safe to restore directly over production during a sale?", a: "As general practice, restoring over a live database during trading risks losing orders placed since the backup. Restoring into a separate environment and copying back only the damaged data is usually safer. Rehearse the approach with the Restore Guide before the busy period." },
      { q: "How do I avoid running out of storage with hourly backups?", a: "Estimate how many extra backups the peak schedule creates and their size, then compare with your plan limit. Set retention so older peak copies age out, and watch for storage-quota warning emails, which Data Safeguard sends as you approach your limit." },
    ],
  },

  "/deals/cyber-monday": {
    sections: [
      {
        heading: "Mapping who can reach your backups",
        body: [
          "Before changing anything, draw a simple map of access. List every person who is a member of your Data Safeguard organization, what role they hold, and why. Then list the people and systems that know the database credentials used for backups, which are often more than you expect: deploy scripts, old laptops, shared password vaults.",
          "Comparing the two lists usually reveals gaps. Someone may have backup access through the app but no current reason to need it, or a credential may be known to a contractor who has finished their work. The map turns a vague worry into specific items to fix.",
        ],
        bullets: [
          "Members and their roles in the app",
          "Where backup source credentials are stored outside the app",
          "Automated systems that use those credentials",
        ],
      },
      {
        heading: "Common backup security mistakes",
        body: [
          "A frequent mistake is using a full administrator database account for backups when a read-capable account would do. If the backup credential leaks, it then grants far more than reading data. Creating a dedicated account with only the permissions a backup needs is a general good practice worth checking during this review.",
          "Another is leaving downloaded backup files on personal machines after a restore test. A restored copy outside the controlled environment carries the same sensitivity as production. Agree where test restores happen and delete local copies afterwards. A third mistake is never reading the audit log, so changes to schedules or retention go unnoticed.",
        ],
      },
      {
        heading: "Recording the review so it is repeatable",
        body: [
          "Write down what you checked, what you changed and who did it. Because Data Safeguard keeps an activity and audit log, many of the changes you make during the review will already be recorded, and your notes can simply point to them.",
          "Keep the notes somewhere the next reviewer can find them. A year later, the same list becomes a starting point, and comparing the two reviews shows whether access is drifting. If customers ask about your security practices, a dated record of regular reviews is more convincing than a general statement.",
        ],
      },
    ],
    faqs: [
      { q: "Should backup credentials be different from application credentials?", a: "As general good practice, yes. A dedicated database account for backups, with only the permissions it needs, limits the damage if it leaks and makes rotation easier. In Data Safeguard, the credential is stored write-only, so it is not displayed back after saving." },
      { q: "How often should backup access be reviewed?", a: "There is no single rule. Many teams review at least once a year and also whenever someone leaves or changes role. Tying the review to a fixed date, such as this campaign, helps it happen reliably rather than only after an incident." },
      { q: "What should I do with backup files downloaded for testing?", a: "Treat them like production data. Restore them only into environments you control, limit who can open them, and delete local copies once the test is finished. Note in your review records where test restores are allowed to take place." },
    ],
  },

  "/deals/11-11-singles-day": {
    sections: [
      {
        heading: "A single-point-of-failure audit, step by step",
        body: [
          "Start with one important system and ask four questions in turn: how many copies of its data exist, where each copy lives, how many people can restore it, and when that restore was last proven. Write the answers in a short table. Any answer of 'one' or 'never' is a single point of failure.",
          "Repeat for your other important systems. The audit rarely takes more than an hour for a small team, and it gives you a prioritised list: fix the systems that are both important and have the most single points first. Data Safeguard can help with copies and people, but the audit itself is a thinking exercise.",
        ],
        bullets: [
          "How many copies exist?",
          "Where does each copy live?",
          "How many people can restore it?",
          "When was a restore last proven?",
        ],
      },
      {
        heading: "Redundancy for knowledge, not just data",
        body: [
          "The most overlooked single point is often a person. If only one engineer knows which credentials are used, how schedules are set or where restored data should go, their absence turns a routine restore into guesswork. Redundancy here means documentation plus practice.",
          "Ask a second member to perform a restore while the usual owner watches without helping. Note every point where they get stuck, then improve your notes. Role-based permissions let you give that second person the access they need for the task without making them a full administrator.",
        ],
      },
      {
        heading: "Where redundancy can go too far",
        body: [
          "Adding copies and people reduces risk, but each also has a cost. More copies use more storage and may sit in more places that need securing. More members widen access, which needs regular review. The goal is to remove single points, not to multiply everything.",
          "A sensible balance for many teams is two or three people who can restore, at least one copy away from the original system, and retention that covers the time it typically takes to notice a problem. Review that balance as your organization grows rather than adding redundancy by default.",
        ],
      },
    ],
    faqs: [
      { q: "Does a backup on the same server count as a second copy?", a: "It protects against some mistakes, such as an accidental delete, but not against losing the server itself. General guidance such as the 3-2-1 rule recommends at least one copy in a different location, so a single-server failure cannot remove every copy." },
      { q: "How many people should be able to restore our data?", a: "There is no fixed number, but having at least two people who have actually practised a restore removes the one-person dependency. On Data Safeguard's Free plan you can have up to 3 members, so even a very small team can add a deputy." },
      { q: "Is the Restore Guide enough documentation on its own?", a: "It explains how restoring works in Data Safeguard. Your team will also need notes specific to your setup: which project holds which source, where restored data should go, and who to tell. Keep those notes alongside the link to the guide." },
    ],
  },

  "/deals/christmas": {
    sections: [
      {
        heading: "A pre-break handover note template",
        body: [
          "Before people leave, write a one-page handover for backups. It should name the person on call, the mailbox that receives failure alerts, the projects that matter most and the first action to take if a backup fails. Keep it short enough to read on a phone.",
          "Include where the Restore Guide is, who has permission to restore, and who should be told before anything is restored into production. During a holiday, the person on call may not be the usual owner, so the note should not assume knowledge they lack.",
        ],
        bullets: [
          "Who is on call, and on which dates",
          "Which mailbox receives alerts",
          "The most important projects, in priority order",
          "First steps if a job fails, and who approves a restore",
        ],
      },
      {
        heading: "Deciding what can wait until January",
        body: [
          "Not every alert during a break needs an immediate response. A single failed job on a low-change reporting database may safely wait a day or two, while repeated failures on the main customer database cannot. Decide these priorities before the break, so the person on call is not judging under pressure.",
          "Write a simple rule for each important project: respond within the day, respond within a few days, or wait until the team returns. Base it on how much data changes during the holiday and how much loss the business could accept. These are your own targets, not service commitments from Data Safeguard.",
        ],
      },
      {
        heading: "Coming back after the break",
        body: [
          "On the first working day, read the weekly digest and Backup History for the whole break rather than only the latest job. Look for gaps, repeated failures that resolved themselves and any storage-quota warnings.",
          "Then check whether anything changed while people were away, such as a new database created by an automated process or a credential that expired. If you tightened retention or schedules for the break, decide whether to keep or reverse those changes. A short return check prevents small issues from carrying into the new year.",
        ],
      },
    ],
    faqs: [
      { q: "Should we pause backups while the business is closed?", a: "Usually not. Even when few people work, systems may still receive data from customers or automated processes. Keeping schedules running costs little and preserves your recovery options. If data truly does not change, a less frequent schedule is a safer choice than stopping entirely." },
      { q: "Who should receive failure alerts over the holidays?", a: "An address that someone on call actually reads, ideally a shared mailbox rather than one person's inbox. Test it before the break by checking that a recent alert or digest arrived there, so nobody discovers a routing problem on the 27th." },
      { q: "How do I check storage will last through the holiday?", a: "Look at current usage in Plan & Usage and estimate how many backups will be created during the break. If the total approaches your limit, adjust retention beforehand. Data Safeguard also sends storage-quota warnings by email, which helps if your estimate was off." },
    ],
  },

  "/deals/new-year": {
    sections: [
      {
        heading: "Setting targets with the people who own the risk",
        body: [
          "Recovery targets are only useful if the business agrees with them. An engineer may set a nightly backup, while the sales team assumes that no order could ever be lost. Early in the year, sit down with the people who depend on each system and agree, in plain words, how much loss and downtime they could accept.",
          "Write the agreed targets next to each system and share them. When they are visible, tradeoffs become easier to discuss: a tighter target may need more frequent backups and more storage, and everyone can see why. Revisit them whenever the business changes significantly.",
        ],
      },
      {
        heading: "Common reasons backup resolutions fail",
        body: [
          "The first is vagueness. 'Improve backups' has no finish line, so it is never done. The second is ownership: a goal shared by everyone is often owned by nobody. Give each goal one named owner and one date.",
          "The third is measuring the wrong thing. A long run of successful jobs feels reassuring, but it does not prove you can restore. Make at least one goal about restoring, not just backing up. The fourth is overloading the year with too many changes. Two or three well-chosen goals usually achieve more than ten.",
        ],
        bullets: [
          "Vague goals with no finish line",
          "No single owner",
          "Counting jobs instead of proving restores",
          "Too many goals at once",
        ],
      },
      {
        heading: "Checking in each quarter",
        body: [
          "Put a short backup check in the calendar at the start of each quarter. Compare recent Backup History against your targets, read any failure alerts from the period, and confirm the quarter's restore drill is scheduled.",
          "Use Plan & Usage to see whether storage and database counts are growing faster than expected. If they are, you can plan a plan change calmly rather than reacting to a limit. A fifteen-minute review four times a year is enough to keep the year's goals alive.",
        ],
      },
    ],
    faqs: [
      { q: "Should every system have the same recovery targets?", a: "No. A customer-facing order database usually needs tighter targets than an internal reporting store. Setting targets per system lets you spend storage and effort where loss would hurt most, and Data Safeguard lets you set schedules and retention per project to match." },
      { q: "Who should own backup goals for the year?", a: "Pick one named person per goal, even in a small team. They do not need to do all the work, but they are responsible for checking progress each quarter. Shared ownership without a name tends to drift until something goes wrong." },
      { q: "What is a realistic first goal for a team with no backups?", a: "Connect your most important source, set a schedule and complete one successful restore into a test environment. That single goal covers the most risk. The Free plan at $0 is enough to achieve it for up to 3 databases." },
    ],
  },

  "/deals/boxing-day": {
    sections: [
      {
        heading: "Running the inventory as a short workshop",
        body: [
          "An inventory is quicker when the right people are in the room for an hour. Invite someone who knows the infrastructure, someone who knows the application, and someone who knows which data the business relies on. Each tends to remember different systems.",
          "Start from the product and work backwards: for each feature, ask where its data lives. Then look at infrastructure accounts, such as DigitalOcean or Amazon S3, for resources nobody mentioned. Finish with code repositories in GitHub. Record everything in a simple shared table rather than trying to perfect it in the meeting.",
        ],
      },
      {
        heading: "Fields worth recording for each source",
        body: [
          "Beyond the name and location, a few extra details make the inventory far more useful. Record how quickly the data changes, because that guides the schedule. Record any obligation to keep or delete it, because that guides retention. Record who owns it, so decisions have someone to ask.",
          "Also note whether the source would be hard to recreate. A database of customer orders cannot be rebuilt; a cache can. That distinction helps you decide what to protect first if you are working within the limits of a smaller plan.",
        ],
        bullets: [
          "Owner and contact",
          "Approximate size and growth",
          "How often it changes",
          "Retention or deletion obligations",
          "Whether it could be recreated without a backup",
        ],
      },
      {
        heading: "Keeping the inventory current",
        body: [
          "An inventory is out of date the day after a new service launches. Add a step to your release process: when a new database, bucket or repository is created, someone adds it to the list and decides whether it needs a backup project.",
          "Then compare the inventory with your Data Safeguard projects a few times a year. Anything on the list without a project is a gap; any project without an entry on the list may be obsolete. That comparison takes minutes once the inventory exists.",
        ],
      },
    ],
    faqs: [
      { q: "Should I back up everything on the inventory?", a: "Not necessarily. Prioritise data that is important and hard to recreate, such as customer records or code. Caches and generated files may not need backups. Ranking the list helps you fit the most valuable sources within your plan's database and storage limits." },
      { q: "How do I estimate storage before I start?", a: "Take the current size of each source and multiply roughly by the number of backups your retention policy will keep, allowing for growth. This gives a rough upper estimate. Once backups are running, Plan & Usage shows actual usage, which is the figure to rely on." },
      { q: "Who should own the inventory?", a: "One person should be responsible for keeping it current, usually whoever owns your backup setup. Everyone who creates new systems should know to tell them. Without a named owner, inventories tend to go stale within months." },
    ],
  },

  "/deals/year-end-clearance": {
    sections: [
      {
        heading: "Building a simple backup cost model",
        body: [
          "A useful forecast has three inputs: how many databases you expect to protect, how much backup storage you expect to use, and how many people need access. Estimate each for the start and end of next year, then check which published plan each estimate falls into.",
          "If all three stay within one tier, the forecast is simply that plan's monthly price times twelve. If one input crosses a limit during the year, note the month it is likely to happen and budget for the higher plan from then. This keeps the forecast tied to real limits rather than guesswork.",
        ],
        bullets: [
          "Databases now and at year end",
          "Storage now and at year end, including retention",
          "Members now and at year end",
        ],
      },
      {
        heading: "Explaining backup spend to non-technical approvers",
        body: [
          "Approvers rarely need to understand cron schedules. They need to know what risk the spend reduces and what would happen without it. Describe it in business terms: how much data the company could lose, how long systems could be down, and what that would mean for customers and revenue.",
          "Then show evidence that the setup is working, such as a summary from Backup History or a scheduled report, and the date of your last successful restore drill. Spending that is visibly maintained and tested is easier to approve than a line item that looks like insurance nobody checks.",
        ],
      },
      {
        heading: "Mistakes that make backup budgets go wrong",
        body: [
          "The most common is budgeting for today's size. Data usually grows, and longer retention multiplies that growth, so a forecast based on current usage often falls short. A second is ignoring team growth: member limits can require an upgrade even when storage is fine.",
          "A third is assuming discounts. Budget using published prices, and treat any offer that is later confirmed in writing as a saving rather than an assumption. A fourth is forgetting Enterprise lead time: if you may need custom terms, start the conversation with sales well before your budget deadline.",
        ],
      },
    ],
    faqs: [
      { q: "Should I budget for a plan change mid-year?", a: "If your forecast shows databases, storage or members crossing a plan limit during the year, yes. Note the expected month and budget the higher published price from then. Reviewing Plan & Usage each quarter tells you whether the forecast is still accurate." },
      { q: "Can I base the budget on a campaign offer?", a: "It is safer not to. No offer is published on this page, and offer terms are only valid once issued in writing. Budget with the published monthly prices and treat any confirmed offer as an unplanned saving." },
      { q: "What evidence helps justify the spend?", a: "A record that backups run and verify, from Backup History or scheduled reports, plus the date and duration of recent restore drills. Together they show the spend buys working recovery, not just stored files. Pair them with your agreed recovery targets." },
    ],
  },

  "/deals/easter": {
    sections: [
      {
        heading: "Practical ways to search for hidden data",
        body: [
          "Start with billing. Cloud invoices list every running resource, including the ones nobody remembers creating. Go line by line through your DigitalOcean and Amazon S3 charges and match each item to an owner. Anything unmatched deserves a closer look.",
          "Next, search your code and configuration for connection strings and bucket names. Applications often reveal data stores that are missing from documentation. Finally, ask around: support staff and analysts frequently know about databases that engineers have forgotten, because they use them every day.",
        ],
        bullets: [
          "Read cloud bills line by line",
          "Search code and configuration for connection details",
          "List GitHub repositories, including forks and personal accounts used for work",
          "Ask non-engineering teams which data tools they rely on",
        ],
      },
      {
        heading: "Deciding what to do with each find",
        body: [
          "Not everything you find needs a backup. For each item, decide among three options: protect it, retire it, or leave it with a documented reason. A prototype database used by real customers should be protected. An old export bucket with no current use may be better deleted, after checking any retention obligations.",
          "Retiring data reduces risk as well as cost: data that no longer exists cannot leak or be lost. Record the decision for each find so the next hunt does not repeat the same discussion.",
        ],
      },
      {
        heading: "Stopping hidden data from returning",
        body: [
          "Shadow data reappears whenever creating a database is easier than registering it. A light rule helps: any new data store used by customers must have an owner and a backup decision before launch. Keep the rule short, or people will bypass it.",
          "Organising Data Safeguard projects around services or teams makes gaps easier to spot, because a new service with no project stands out. Repeat the hunt once or twice a year; each round is faster than the last.",
        ],
      },
    ],
    faqs: [
      { q: "Is it safe to delete data we find with no owner?", a: "Be careful. First confirm nothing depends on it, and check any legal or contractual obligation to keep it. A cautious approach is to take a backup, restrict access, wait for a period to see whether anyone notices, and only then delete it." },
      { q: "What if hidden data lives in a source Data Safeguard does not list?", a: "The published sources are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3. For anything else, contact sales to confirm, and in the meantime record the source in your inventory with a plan for protecting it by other means." },
      { q: "How often should we hunt for hidden data?", a: "Once or twice a year suits many teams, plus a quick check after major projects or reorganisations, when new systems are most likely to appear without documentation. The first hunt takes longest; later ones mostly confirm the inventory." },
    ],
  },

  "/deals/valentines-day": {
    sections: [
      {
        heading: "Writing an honest data protection statement",
        body: [
          "A short public statement about how you protect customer data can build trust, provided every sentence is true. Describe what you do, not what you hope: how often backups run, that they are encrypted, who can access them and how often you test restores.",
          "Avoid absolute words such as 'never' or 'guaranteed'. If you use Data Safeguard, you can accurately say that backups are scheduled, automatically verified and encrypted at rest with AES-256-GCM. Do not imply certifications or legal commitments you have not made. Ask someone outside engineering to read the statement for clarity.",
        ],
        bullets: [
          "State facts you can show evidence for",
          "Describe your own targets and drills",
          "Avoid absolutes and unearned claims",
          "Review the statement when your setup changes",
        ],
      },
      {
        heading: "Communicating with customers during a data incident",
        body: [
          "Trust is tested most when something goes wrong. Customers generally respond better to early, factual updates than to silence followed by a polished explanation. Say what happened, what data is affected as far as you know, and what you are doing about it.",
          "Backups shape what you can promise. If you know your last good backup time and have practised restores, you can give a realistic estimate of recovery. Without that knowledge, any estimate is a guess. That is a strong reason to run restore drills before you ever need to explain an incident.",
        ],
      },
      {
        heading: "Keeping questionnaire answers consistent",
        body: [
          "Teams that answer many security questionnaires often give slightly different answers each time, which can cause doubt. Keep a single, maintained set of answers about backups and reuse it, updating it whenever your setup changes.",
          "Store evidence alongside each answer: the relevant settings, recent Backup History, and audit log entries that show access is controlled. When a reviewer asks a follow-up question, you can answer from evidence rather than memory.",
        ],
      },
    ],
    faqs: [
      { q: "Should we tell customers which backup provider we use?", a: "That is your decision and may depend on your contracts. Many teams describe their practices without naming vendors. If you do name Data Safeguard, describe only its verified features and make clear which practices, such as restore drills, are your own." },
      { q: "What should a customer-facing statement avoid?", a: "Absolute promises, unverified certifications, specific recovery times you have not tested and vague phrases such as 'bank-level security'. Plain, specific facts you can support with evidence are more credible and less likely to cause problems later." },
      { q: "How do restore drills help customer trust?", a: "They turn recovery from an assumption into a measured fact. When you know how long a restore took in practice, you can give customers realistic answers in questionnaires and during incidents, which is more reassuring than general promises." },
    ],
  },

  "/deals/summer-sale": {
    sections: [
      {
        heading: "Planning cover against the leave calendar",
        body: [
          "Open the team's leave calendar and mark the weeks when the usual backup owner is away. For each of those weeks, name who covers backups and confirm they will actually be available, not on leave themselves.",
          "Overlapping absences are the real risk. Two deputies on holiday at the same time recreate the single-owner problem. Spotting the overlap early lets you adjust plans or arrange temporary cover. Share the final schedule with everyone who might receive an alert, so they know who to contact.",
        ],
      },
      {
        heading: "A practice week before the holidays start",
        body: [
          "A week before the first long absence, let the deputy run things while the owner is still around but stays hands-off. The deputy reads alerts, checks Backup History and performs one restore into a test environment using the Restore Guide.",
          "Every question the deputy asks during that week is a gap in documentation. Write the answers into the handover notes. By the time the owner leaves, the deputy has done the job once with a safety net, which is far better than doing it for the first time during an incident.",
        ],
        bullets: [
          "Deputy monitors alerts and history for a week",
          "Deputy completes one test restore unaided",
          "Questions become documentation",
          "Owner reviews the notes before leaving",
        ],
      },
      {
        heading: "Mistakes that leave summer cover hollow",
        body: [
          "A deputy without the right permissions cannot act. Check their role allows what they need to do before the owner leaves, rather than discovering a missing permission during a failure. Equally, avoid giving deputies more access than they need simply to save time.",
          "Another mistake is routing alerts only to the owner's personal inbox. Out-of-office replies do not fix a backup. Use a shared address or add the deputy. Finally, do not change schedules or retention just before leaving; changes made in a hurry are the ones most likely to fail unnoticed.",
        ],
      },
    ],
    faqs: [
      { q: "How do I give a deputy temporary access?", a: "Invite them as a member and assign a role that matches the tasks they will cover. When the owner returns, review whether the access is still needed and adjust it. The audit log records role changes, so the adjustment is traceable." },
      { q: "What should the owner check on return?", a: "Read the audit log and Backup History for the absence, review any failure alerts and storage-quota warnings, and talk briefly with the deputy. Note anything they found confusing and improve the handover notes for the next holiday." },
      { q: "Is a shared alert mailbox better than individual inboxes?", a: "For holiday periods, usually yes. A shared address keeps working when individuals are away and makes it clear that alerts belong to a role rather than a person. Make sure at least one available person checks it each day." },
    ],
  },

  "/deals/back-to-business": {
    sections: [
      {
        heading: "Running the restore drill, step by step",
        body: [
          "Pick one important source and the most recent verified backup. Prepare a test environment that cannot be confused with production, ideally with a clearly different name. Start a timer, then follow the Restore Guide exactly as written, noting any step that is unclear.",
          "When the restore finishes, check the data, not just the completion message. Count rows in key tables, open a few recent records and confirm the newest data matches the backup time you expected. Stop the timer once the data is usable and record the duration against your recovery time target.",
        ],
        bullets: [
          "Prepare a clearly labelled test environment",
          "Follow the Restore Guide and time the whole process",
          "Check real records, not only the job status",
          "Record the duration and any confusing steps",
        ],
      },
      {
        heading: "Common findings after a quiet period",
        body: [
          "Returning teams often find a credential that was rotated during the break without the backup connection being updated, causing jobs to fail. Another frequent finding is a new database or repository created just before the break and never added to a project.",
          "Storage can also creep up during quiet periods if retention is long and nobody is pruning. None of these are unusual, and all are easier to fix in the first week back than after the busy season begins. Treat each as a small task with an owner and a date.",
        ],
      },
      {
        heading: "Sharing the results with the team",
        body: [
          "Send a short note after the check: what was reviewed, what was fixed and how long the restore drill took. Keep it brief, as a few lines is enough. The note shows that backups are actively maintained and gives newer team members a picture of how things work.",
          "Over several returns, the notes become a record of improvement. If restore time is falling and fewer issues appear each time, the process is working. If the same problem keeps recurring, it needs a permanent fix rather than another round of patching.",
        ],
      },
    ],
    faqs: [
      { q: "Which source should the restore drill use?", a: "Start with the source whose loss would hurt most, usually the main customer or order database. Rotate to other sources on later drills, including a GitHub repository, so that every important source has been restored at least once over time." },
      { q: "What if the restore drill takes longer than our target?", a: "That is a useful finding, not a failure. Look at where time was spent, such as preparing the environment, transferring data or checking it, and improve the slowest step. Then repeat the drill. Targets should be tested against reality, not assumed." },
      { q: "Should restore drills ever use production?", a: "As general practice, no. Restore into a separate, clearly labelled environment so a mistake cannot overwrite live data. Production restores should be reserved for real incidents and approved by whoever owns the affected system." },
    ],
  },

  "/deals/spring-sale": {
    sections: [
      {
        heading: "Running the clean-up in a safe order",
        body: [
          "Order matters in a clean-up. Begin with reviewing, not deleting: list projects, retention settings and members, and mark what you think should change. Share the list with the owners of each system before acting, since a project that looks retired may still support something important.",
          "Then change access first, because removing stale members carries little risk. Next adjust retention, letting old copies age out according to the new policy. Delete whole projects last, and only after confirming that nothing depends on their backups. This order means a mistake at any step is easy to notice and reverse.",
        ],
        bullets: [
          "Review and list proposed changes",
          "Confirm with system owners",
          "Tidy members and roles",
          "Adjust retention",
          "Retire projects last",
        ],
      },
      {
        heading: "Balancing storage savings against recovery needs",
        body: [
          "Shorter retention saves storage, but it also shortens how far back you can recover. Before reducing any policy, ask how long problems in that system typically take to discover. If issues are sometimes noticed weeks later, keep at least some copies from that far back.",
          "A rotation scheme lets you keep reach without keeping everything: frequent recent copies plus a few older ones. That approach often reduces storage noticeably while preserving the ability to recover from a late-discovered problem.",
        ],
      },
      {
        heading: "Mistakes to avoid while tidying",
        body: [
          "The biggest mistake is deleting a project's backups because the live system was retired, without checking whether anyone needs its historical data. Records may still be required for accounting, legal or customer reasons. Confirm before removing.",
          "Another is removing a member who still receives alerts or owns a restore procedure, without reassigning those duties first. A third is tidying everything in one afternoon with no record. Note what you changed and why, so that if a question arises later, the audit log and your notes together explain it.",
        ],
      },
    ],
    faqs: [
      { q: "Can shorter retention help me move to a smaller plan?", a: "It can reduce storage use, which is one of the plan limits. Database and member counts also matter. After pruning, check Plan & Usage to see whether all three fit a smaller published plan, and contact sales to confirm how changing plans works." },
      { q: "Should retired services keep their backups?", a: "It depends on whether anyone still needs that data and on any obligations to keep or delete it. Confirm with the system owner and, where relevant, legal or finance, before removing a retired service's backups permanently." },
      { q: "How often should we spring clean backups?", a: "Once a year suits many teams, with lighter checks when people leave or services are retired. Regular small tidy-ups are easier and safer than an occasional large one, because each change is easier to understand and verify." },
    ],
  },

  "/deals/anniversary": {
    sections: [
      {
        heading: "Running the review as a short meeting",
        body: [
          "Gather the backup owner, someone from the team that depends most on the data, and whoever approves spending. Allow an hour. Before the meeting, the owner pulls together figures from Backup History, the audit log, reports and Plan & Usage.",
          "Spend the first half on what happened during the year: failures, restores, changes. Spend the second half on what should change next year. End with no more than three agreed actions, each with an owner. A review that produces a long list usually produces little change.",
        ],
        bullets: [
          "Prepare figures in advance",
          "Half the time on the past year",
          "Half on next year",
          "Finish with three actions and owners",
        ],
      },
      {
        heading: "Signs that the setup has drifted",
        body: [
          "Over a year, a backup setup can stop matching the business it protects. Warning signs include new products without backup projects, retention policies that were never revisited after data grew, and members whose roles no longer match their responsibilities.",
          "Another sign is a widening gap between recovery targets and actual restore times. If drills are taking longer than they used to, the data may have grown or the process may have become more complicated. These signs are easiest to spot when you compare this year's figures with last year's.",
        ],
      },
      {
        heading: "Turning the review into next year's plan",
        body: [
          "Translate each agreed action into specific changes: a new project, a revised retention policy, a scheduled restore drill or a planned plan change. Put dates on them and add them to the calendar.",
          "Keep the review notes with the previous year's. Over time, these records show how your backup practice has matured and can support conversations with auditors, customers or investors who ask how you protect data. That continuity is the real value of an annual review.",
        ],
      },
    ],
    faqs: [
      { q: "What if we had no incidents this year?", a: "That is good news, but still review. Check that restore drills actually happened, since a quiet year can hide an untested setup. Also look at growth in Plan & Usage, which may show a limit approaching even when nothing went wrong." },
      { q: "When should we hold the annual review?", a: "Any fixed date works, such as the anniversary of when you started using Data Safeguard or the start of your financial year. The key is consistency, so the comparison between years is fair and the review does not slip indefinitely." },
      { q: "Who should attend the review?", a: "The person who owns backups, someone from a team that depends heavily on the data, and someone who can approve changes or spending. Keeping the group small helps the meeting reach decisions rather than becoming a general discussion." },
    ],
  },

  "/deals/founders-day": {
    sections: [
      {
        heading: "Reading backup status without a technical background",
        body: [
          "You do not need to understand every setting to know whether backups are healthy. Ask for three simple indicators each month: whether any backups failed and were fixed, when the last successful restore drill happened, and how close you are to plan limits.",
          "Data Safeguard's weekly digest and reports summarise backup activity in a form you can read without logging into each project. If you prefer, ask your team to forward a monthly summary. The goal is to notice trends, such as repeated failures, rather than to manage details yourself.",
        ],
        bullets: [
          "Failures this month, and whether they were fixed",
          "Date of the last successful restore drill",
          "Usage against plan limits",
        ],
      },
      {
        heading: "Backups in fundraising and customer due diligence",
        body: [
          "Investors and larger customers sometimes ask how a company protects its data. A founder who can answer clearly, with recovery targets, a recent restore date and an outline of who has access, makes a stronger impression than one who has to defer every question to engineering.",
          "Prepare a short, honest summary in advance. Describe Data Safeguard's verified features accurately and your own practices separately. Do not claim certifications or guarantees you do not hold; due diligence tends to uncover overstatements.",
        ],
      },
      {
        heading: "Mistakes founders commonly make with backups",
        body: [
          "One is assuming that a cloud provider backs up everything automatically. Some services offer limited protection, but responsibility for recoverable copies usually sits with you. Another is letting a single early engineer hold all backup knowledge, which becomes a serious risk if they leave.",
          "A third is postponing backups until after launch or a funding round. Early data is often the hardest to replace, because it includes your first customers. Starting on the Free plan at $0 removes the cost argument for waiting.",
        ],
      },
    ],
    faqs: [
      { q: "How much time should a founder spend on backups?", a: "Very little, once things are set up. Agree recovery targets once, read a monthly summary, and ask about restore drills a few times a year. The heavy lifting belongs with your team and automation; your role is to own the risk decisions." },
      { q: "What should I say if an investor asks about data protection?", a: "Describe your recovery targets, when you last restored successfully, who can access backups and how that is recorded. Describe the tools you use accurately and keep your own practices separate from vendor features. Honest, specific answers are more convincing than broad assurances." },
      { q: "What happens to backup knowledge if a key engineer leaves?", a: "If it lives only in their head, much of it leaves with them. Reduce that risk early by inviting a second member, documenting your setup and having someone else complete a restore. Data Safeguard's audit log also records past configuration changes." },
    ],
  },

  "/deals/flash-sale": {
    sections: [
      {
        heading: "What to gather before the afternoon starts",
        body: [
          "Most setup delays come from waiting for information, not from the software. Before you start, collect the connection details for the source you plan to protect: host, port, database name and a user with appropriate access. For GitHub or cloud storage, confirm you can authorise access to the right account.",
          "Decide two things in advance: how often the backup should run and how long copies should be kept. Even rough answers are enough to begin, since both can be adjusted later. Finally, prepare somewhere safe to run a test restore, so the last step does not stall.",
        ],
        bullets: [
          "Connection details for one source",
          "A rough schedule, such as nightly",
          "A rough retention period",
          "A test environment for the restore",
        ],
      },
      {
        heading: "Common snags in a first setup",
        body: [
          "Network access is a frequent snag: a database may only accept connections from certain addresses, so the backup service cannot reach it at first. Check your firewall or access rules if the first connection fails. Another is permissions: the database user may be able to log in but not read every table.",
          "A third is choosing a schedule that runs during heavy use. For a first setup, pick a quieter time and observe how the job behaves. Fixing these early, while you are focused on setup, is much easier than diagnosing them weeks later.",
        ],
      },
      {
        heading: "What to do the week after",
        body: [
          "After the first afternoon, let backups run for a few days and watch Backup History. Confirm that jobs succeed consistently, not just once, and that alerts would reach the right person if one failed.",
          "Then add the next most important source, following the same steps. Within a week or two, a small team can usually protect its core data. Revisit the schedule and retention you chose in a hurry, and adjust them to match the recovery targets you actually want.",
        ],
      },
    ],
    faqs: [
      { q: "Which source should I connect first?", a: "The one whose loss would hurt most and which would be hardest to recreate, usually the main production database. Starting there gives the biggest reduction in risk for an afternoon's work. Repositories and storage buckets can follow in later sessions." },
      { q: "What if my database rejects the connection?", a: "Check that the database accepts connections from outside its network and that any firewall or access list allows it. Also confirm the username and password are correct and the user has permission to read the data. These are the most common causes." },
      { q: "Can I change the schedule later?", a: "Yes. Schedules and retention are set per project and can be changed at any time. Picking something sensible quickly and refining it after a few days of real results is usually better than delaying setup to find the perfect setting." },
    ],
  },

  "/deals/lifetime-deal": {
    sections: [
      {
        heading: "Questions to ask about any long-term backup commitment",
        body: [
          "Whatever a vendor offers, a long-term arrangement is only as good as the service behind it over the years. Before committing to any backup tool for the long run, ask how limits are defined, what happens when you outgrow them, and how you could export your data if you ever left.",
          "Ask, too, how the service handles changes to the sources you use, since databases and platforms evolve. These questions apply to any provider. For Data Safeguard, sales can answer them against the published plans; no lifetime terms exist to compare against.",
        ],
        bullets: [
          "How are limits defined, and what happens when you reach them?",
          "How do upgrades and downgrades work?",
          "How would you retrieve your backups if you left?",
          "Who do you contact when requirements change?",
        ],
      },
      {
        heading: "Designing retention for years, not weeks",
        body: [
          "Long-term thinking changes retention design. Instead of keeping every daily copy for a fixed period, many teams keep recent copies frequently and older ones more sparsely, such as monthly copies for a longer span. This keeps the ability to look far back without storage growing out of control.",
          "Decide what the long horizon is for. Some data needs to be recoverable from months ago because problems surface late; other data has rules about how long it may be kept at all. Write those reasons down so future team members understand the policy instead of changing it at random.",
        ],
      },
      {
        heading: "Keeping restores possible as systems change",
        body: [
          "An old backup is only useful if you can still restore it. Over years, database versions change, schemas evolve and the people who knew the old system move on. Occasionally restore an older backup, not just the latest, to confirm it still works with your current tools and knowledge.",
          "Keep brief notes on major changes, such as a database version upgrade or a schema redesign, next to your retention policy. When someone needs to recover data from before that change, the notes explain what to expect.",
        ],
      },
    ],
    faqs: [
      { q: "Why not just keep every backup forever?", a: "It uses ever more storage, which counts toward plan limits, and it may conflict with obligations to delete personal data after a period. A tiered approach, with recent frequent copies and sparser older ones, usually balances reach and cost better." },
      { q: "Should we test old backups as well as new ones?", a: "Yes, occasionally. Testing only the latest backup does not prove that older copies still restore cleanly with current tools. Picking an older copy for one of your yearly drills is a simple way to check long-term recoverability." },
      { q: "How do I compare long-term costs without a lifetime price?", a: "Use the published monthly prices and your growth forecast to estimate costs over the period you care about, including likely plan changes. Contact sales if you need a quote for Enterprise or want to discuss longer arrangements." },
    ],
  },

  "/deals/startup-and-small-business": {
    sections: [
      {
        heading: "A first-month setup for a small team",
        body: [
          "In the first week, connect your production database and set a nightly schedule. In the second, add your main GitHub repository and any staging database that would be painful to rebuild. That covers three sources, which fits the Free plan.",
          "In the third week, invite a second team member and have them read Backup History and confirm they receive failure alerts. In the fourth, run your first restore into a test environment and note how long it took. By the end of the month, you have protection, a second person who understands it and a measured restore time.",
        ],
        bullets: [
          "Week 1: production database, nightly",
          "Week 2: main repository and staging",
          "Week 3: second member and alert check",
          "Week 4: first restore drill",
        ],
      },
      {
        heading: "Signs it is time to upgrade",
        body: [
          "The clearest signal is a limit you can see in Plan & Usage: a fourth database you need to protect, storage approaching 10 GB, or a fourth person who needs access. Storage-quota warning emails are another prompt to look at the numbers.",
          "Softer signals include customers asking about access controls or support commitments in their contracts. Those may point toward Business or Enterprise rather than Pro. Upgrade in response to these signals, not because of a calendar date or a hoped-for offer.",
        ],
      },
      {
        heading: "Small business mistakes that cost the most",
        body: [
          "Many small businesses rely on a single laptop or a single cloud account for everything, so one lost device or compromised login affects all their data. Others back up the database but forget the code, or the reverse. And many never test a restore until the day they need one.",
          "Each of these is cheap to fix early. Keep backups separate from the systems they protect, cover both data and code, and do one restore drill as soon as backups are running. These habits matter more than which plan you are on.",
        ],
      },
    ],
    faqs: [
      { q: "Can a non-technical small business owner set this up?", a: "Someone needs the connection details for each source, which often means a developer or IT contractor. Once connected, schedules, alerts and history are managed in the app, so an owner can monitor things without deep technical knowledge." },
      { q: "Should we back up code as well as databases?", a: "Yes, if your business depends on custom code. Hosted repositories are generally reliable, but accidental deletion or account problems still happen. GitHub is a listed Data Safeguard source, so code can sit under the same schedules and alerts as your databases." },
      { q: "What is the cheapest sensible setup for a tiny team?", a: "The Free plan at $0, covering your most important database, your main repository and one other source, with at least two members who can restore. Add a restore drill, and you have solid basic protection without spending runway." },
    ],
  },

  "/deals/world-productivity-day": {
    sections: [
      {
        heading: "Measuring the busywork you have now",
        body: [
          "Before automating, measure. For two weeks, ask everyone who touches backups to note each task and roughly how long it took: running a dump, copying a file, checking a log, deleting old copies, answering a question about where a backup is. Small tasks are easy to underestimate until they are written down.",
          "The list shows where automation will save the most and also where gaps exist. A task that should have happened but did not, such as a skipped weekly check, is a sign that the manual process is fragile, regardless of time spent.",
        ],
      },
      {
        heading: "Migrating from homemade scripts safely",
        body: [
          "If you already run backup scripts, do not switch them off on day one. Set up the equivalent schedule in Data Safeguard and let both run in parallel for a short period. Compare results in Backup History with your script's output to confirm the new jobs cover the same data.",
          "Once you are confident, retire the scripts one at a time and remove any credentials they used. Leftover scripts with old credentials are a security risk and a source of confusion. Note in your documentation which system now owns each backup.",
        ],
        bullets: [
          "Run old and new in parallel briefly",
          "Compare coverage and results",
          "Retire scripts one by one",
          "Remove credentials the scripts used",
        ],
      },
      {
        heading: "Spending the reclaimed time well",
        body: [
          "Automation frees time, but only if it is used deliberately. Some of it should go back into backups: a regular restore drill, a quarterly look at retention and an annual access review. These are the human tasks that automation cannot replace.",
          "The rest can go to the product. Make the trade visible: if the team saved a few hours a month on manual checks, say so, and note what was done with them. That helps justify the tooling and keeps attention on outcomes rather than on how busy backup work feels.",
        ],
      },
    ],
    faqs: [
      { q: "How long should old scripts run alongside new schedules?", a: "Long enough to see several successful runs and compare the results, often a week or two depending on your schedule. The aim is confidence that coverage matches, not a fixed number of days. Then retire scripts one at a time." },
      { q: "Does automation mean nobody needs to look at backups?", a: "No. Automation removes routine running and checking, but people still need to respond to alerts, review history occasionally, adjust retention and practise restores. Those tasks take far less time than manual backups, but they still matter." },
      { q: "What busywork is easiest to automate first?", a: "Usually the repetitive cycle of running a backup on a timetable and deleting old copies. Moving those to a scheduled project with a retention policy removes the most frequent manual steps and the most common cause of gaps." },
    ],
  },

  "/deals/halloween": {
    sections: [
      {
        heading: "The quiet failure: backups that stopped weeks ago",
        body: [
          "One of the most unsettling discoveries is that backups stopped running long before anyone noticed. A changed password, a moved database or a full disk can break a job, and if alerts go to an unread inbox, the silence looks like success.",
          "The defence is making failure loud and reviewing quiet periods. Route failure alerts to an address people read, and use the weekly digest as a regular sign of life. If a digest does not arrive or shows fewer jobs than expected, investigate. Silence should prompt a question, not reassurance.",
        ],
      },
      {
        heading: "The lost credential and the departed admin",
        body: [
          "Another common scenario is not a technical failure at all. The only person who knew how backups worked leaves, and with them goes the knowledge of which credentials are used and how to restore. The backups may be fine, but nobody can use them confidently.",
          "The defence is shared knowledge and recorded access. With several members holding suitable roles, written notes and a practised restore by more than one person, a departure becomes an inconvenience rather than a crisis. The audit log helps the remaining team see what was configured and when.",
        ],
        bullets: [
          "At least two people who have restored",
          "Written notes for your specific setup",
          "Roles reviewed when people leave",
        ],
      },
      {
        heading: "Running a tabletop exercise",
        body: [
          "Pick one of the scenarios on this page and talk it through as a team for thirty minutes, without touching any systems. Who notices first? Who decides what to restore? Where is the last good backup? How do you tell customers?",
          "Tabletop exercises reveal gaps cheaply: missing permissions, unclear ownership and assumptions nobody had checked. Write down each gap and fix the most important ones. Then pick a different scenario for next time. This costs nothing and works on any plan.",
        ],
      },
    ],
    faqs: [
      { q: "How would we notice that backups had silently stopped?", a: "Data Safeguard sends email alerts on failures and a weekly digest of activity. Make sure both go to an address someone reads. Treat a missing digest or an unexpectedly low job count as a reason to check Backup History straight away." },
      { q: "What is a tabletop exercise?", a: "A structured discussion in which a team walks through a hypothetical incident step by step, without changing real systems. It tests decisions, ownership and communication, and often reveals gaps in documentation or access that a technical test would miss." },
      { q: "Which scenario should we rehearse first?", a: "The one most likely in your environment. For many teams, that is an accidental delete or overwrite in production, because it is common and recovery speed matters. Later exercises can cover less frequent but more severe scenarios." },
    ],
  },

  "/deals/secret-deal": {
    sections: [
      {
        heading: "What happens after you contact sales",
        body: [
          "When you send your details through /contact/contact-sales, the first reply will usually confirm what you need and ask about anything missing. Expect questions about your sources, storage, members and any security or procurement requirements, since these decide which plan fits.",
          "From there, the conversation either points you to a published plan or opens a discussion about Enterprise terms. Any offer or custom arrangement should be confirmed in writing before you rely on it. If something is unclear, ask for it to be stated plainly; you should never have to guess what applies.",
        ],
      },
      {
        heading: "Writing a clear request",
        body: [
          "A clear request saves time on both sides. Lead with a one-line summary of what you want to protect, then give the numbers. Mention anything unusual, such as sources outside the published list, strict data retention rules or a decision deadline set by your own organization.",
          "Be specific about what you need answered: plan fit, a quote, paperwork for procurement or confirmation of a feature. A focused question gets a focused answer. Sending several unrelated questions at once is fine, but number them so none are missed.",
        ],
        bullets: [
          "One-line summary of your goal",
          "Sources, storage and member counts",
          "Security, support or procurement needs",
          "Specific questions, numbered",
        ],
      },
      {
        heading: "How to judge any 'secret' offer you are shown",
        body: [
          "Across the software industry, buyers sometimes encounter offers presented as exclusive, hidden or available for a short time only. A few simple checks help with any vendor. Is the offer in writing? Are eligibility and dates stated? Does it come from an official channel?",
          "If the answer to any of these is no, pause. For Data Safeguard specifically, offers are only real if they are published on a campaign page or confirmed by sales in writing. Anything else, including codes shared on third-party sites, should be checked before you act on it.",
        ],
      },
    ],
    faqs: [
      { q: "Will asking sales commit me to anything?", a: "No. Asking about plan fit, pricing or terms is just a conversation. You decide whether to proceed after you have the answers in writing. Bringing clear numbers simply helps sales give you a precise reply sooner." },
      { q: "What if I have seen a discount code on another website?", a: "Treat it with caution. Data Safeguard only honours offers published on its campaign pages or confirmed by sales in writing. Send the details to sales through /contact/contact-sales and ask whether the code is genuine before relying on it." },
      { q: "Can sales help with procurement paperwork?", a: "Contact sales and describe exactly what your procurement process requires. They can tell you what is available. No specific documents or terms are published on this page, so confirm details directly rather than assuming." },
    ],
  },
};
