import type { Extra } from "../../types";

export const extra: Record<string, Extra> = {
  "/resources": {
    sections: [
      {
        heading: "Suggested reading paths by role",
        body: [
          "Different people arrive at the library with different jobs to do. A founder or team lead usually needs to understand what a sensible backup programme looks like before touching any settings, so the fundamentals in the learning articles are the right starting point, followed by the glossary entries for recovery point objective and recovery time objective.",
          "An engineer who already knows the system being protected can go straight to the guide for that source, read the scheduling and retention topic, then keep the restore checklist open while configuring the first project. A security or compliance reviewer will usually get most from the credential security guides and the security page, which describe encryption at rest, write-only credentials, role-based access and the audit log."
        ],
        bullets: [
          "Decision makers: learning fundamentals, then recovery objectives in the glossary",
          "Engineers: the source guide for your system, then the cron library",
          "Reviewers: credential security guides, then /security",
          "Operations owners: monitoring guides, then the FAQ on alerts"
        ]
      },
      {
        heading: "Turning reading into a working backup plan",
        body: [
          "Reading is only useful if it ends in decisions. A practical way to use the library is to keep a short planning note open as you go, and record one answer per system: what it holds, how much recent data you could afford to lose, how long it could be unavailable, and how far back you might need to recover from.",
          "Those four answers map directly onto settings. Tolerable data loss suggests a backup frequency, which the cron library helps you express. How far back you might need to go suggests a retention period, which in Data Safeguard is set per project. Downtime tolerance tells you how well rehearsed your restore steps need to be, which the restore checklists help you write down.",
          "Once the note exists, it doubles as documentation. New team members can read why each schedule was chosen rather than guessing, and reviews become a matter of checking whether the reasoning still holds."
        ]
      },
      {
        heading: "Common mistakes the library helps you avoid",
        body: [
          "Most backup problems come from a small set of habits rather than from exotic failures. Teams often set one schedule for everything regardless of how important each system is, keep backups for a fixed period without asking when a problem would actually be discovered, or assume that a job marked successful is a job that can be restored.",
          "Other frequent gaps concern people rather than technology: shared logins that make it impossible to tell who changed a setting, connection strings pasted into chat, and nobody clearly owning the alert emails. Each of these has a matching article or guide, and reading them before setup is far cheaper than discovering the gap during an incident."
        ],
        bullets: [
          "One schedule for every system, regardless of importance",
          "Retention chosen by habit rather than by discovery time",
          "Treating job success as proof of a restorable backup",
          "Shared accounts and credentials passed around informally",
          "Alerts that go to an address nobody reads"
        ]
      },
      {
        heading: "Keeping your own knowledge current",
        body: [
          "Backup arrangements drift. Databases are added, teams change and retention that once felt generous becomes too short. A light habit of revisiting the relevant guide whenever you add a source or change a project keeps your configuration aligned with your needs.",
          "The library itself is updated as pages are written and refined. When a statement about the product changes, the authoritative product pages are updated alongside, so if a guide and a feature page ever seem to disagree, the feature page and the in-app behaviour are the better reference, and a note through the contact page helps us fix the mismatch."
        ]
      }
    ],
    faqs: [
      { q: "Can I share library pages with clients or colleagues?", a: "Yes. The pages are public, so you can link to them freely. They are written as general backup practice with clearly separated product facts, which makes them suitable for explaining a backup plan to people outside your immediate team." },
      { q: "Is there a recommended order for reading the guides?", a: "Within a source, a natural order is backup strategy, then scheduling and retention, then credential security, then monitoring, and finally the restore checklist. That follows the sequence of setting up a project and then preparing for the day you need it." },
      { q: "Does the library cover sources that are not listed?", a: "No. Guides exist only for the published sources. The learning articles and glossary explain general practice that applies to most systems, but they do not describe product support for anything beyond the published source list. Contact sales to ask about other systems." }
    ]
  },

  "/blog": {
    sections: [
      {
        heading: "How tutorials will be structured",
        body: [
          "When tutorials are published, each will follow a predictable shape so readers can skim to the part they need. A tutorial should begin by stating who it is for and what you will have at the end, list what you need to prepare, and then walk through the steps in the order you would actually perform them.",
          "Every tutorial should also end with a check that the result works. For backups, that usually means confirming a job has run, reviewing it in Backup History and reading the Restore Guide for that source. A tutorial that stops at the point of configuration leaves out the most important part of the job."
        ],
        bullets: [
          "Audience and outcome stated at the top",
          "Preparation list before any steps",
          "Steps in real working order",
          "A verification step at the end"
        ]
      },
      {
        heading: "Editorial principles for every post",
        body: [
          "The blog will follow the same rules as the rest of the site. General backup practice is presented as practice, with no invented statistics or borrowed authority. Statements about Data Safeguard will be limited to features that have shipped and are described on the product pages.",
          "Where a post expresses an opinion, for example on how long nightly backups are typically worth keeping, it will say so and explain the reasoning so readers can decide whether it fits their situation. Corrections, if needed, will be made openly on the post rather than silently.",
          "These principles matter more for a backup company than for most. Readers may act on advice that affects their ability to recover data, so accuracy is treated as a requirement rather than a style preference."
        ]
      },
      {
        heading: "Using the site while the blog is empty",
        body: [
          "If you arrived here looking for something specific, the quickest route is usually the search or the resources hub. Questions about concepts are best answered by the learning articles, questions about a particular database or storage service by the guides, and questions about a word or acronym by the glossary.",
          "For questions about what the product does today, the feature pages and how-it-works page are the reference. For questions about cost and limits, the pricing pages list each plan. If none of these answer your question, that gap is exactly the kind of topic the blog should eventually cover, so it is worth telling us about it."
        ]
      }
    ],
    faqs: [
      { q: "How will I know when the first post is published?", a: "Posts will appear on this page when they are published. There is no subscription or notification mechanism yet, so checking back or asking through the contact page to hear about it is the practical option for now." },
      { q: "Will the blog repeat what is in the learning articles?", a: "It should not. Learning articles hold the core, lasting explanations. The blog is meant for tutorials, positions on practical questions and dated product updates, and it will link to the learning articles rather than restate them." },
      { q: "What makes a good topic suggestion?", a: "Describe the task you were trying to complete, the system involved and where you got stuck. A concrete problem, such as choosing retention for a busy PostgreSQL database, is much easier to turn into a useful tutorial than a broad subject." }
    ]
  },

  "/insights": {
    sections: [
      {
        heading: "Ownership is a control, not a formality",
        body: [
          "Backups without a named owner tend to decay quietly. Alerts land in a shared inbox, nobody feels responsible for acting on a failure, and retention settings stay as they were on the day someone first configured them. Naming an owner per project changes this, because there is always someone whose job it is to notice.",
          "Ownership does not mean one person doing everything. It means one person accountable for the schedule, the retention decision and the restore rehearsal, with others holding roles appropriate to their work. In Data Safeguard, members and per-role permissions make that division visible, and the audit log shows how responsibilities are exercised in practice."
        ],
        bullets: [
          "One accountable owner per project",
          "Alerts routed to people who can act on them",
          "Roles that match responsibilities",
          "A periodic review of whether ownership is still correct"
        ]
      },
      {
        heading: "Retention is a question about discovery",
        body: [
          "Retention is often set by habit, such as keeping thirty copies because that is a round number. A more useful framing is to ask how long it might take to notice that something has gone wrong. Silent data corruption, an accidental bulk deletion in a rarely used table, or a bad migration may not surface for weeks.",
          "If the problem is discovered after the last clean copy has expired, every remaining backup faithfully preserves the damage. That is why retention deserves a deliberate decision per project, weighed against storage cost and any obligations your organisation has about how long data may be kept. Longer is not automatically better; deliberate is."
        ]
      },
      {
        heading: "Separate the people who use data from the people who can destroy backups",
        body: [
          "A useful principle borrowed from wider security practice is that the ability to delete or alter backups should be rarer than the ability to read production data. If the same broad group can do both, a single compromised account or a single mistake can remove both the data and the means of recovering it.",
          "Applying this does not require complex machinery. It means reviewing who holds the most powerful roles, keeping that list short, and checking the activity log when settings or retention change unexpectedly. Write-only credentials support the same idea from another direction, since saved connection details cannot be read back by anyone browsing the app.",
          "Teams that apply this principle tend to find it clarifies other decisions too, such as who should be able to change schedules and who simply needs to see that jobs are succeeding."
        ]
      },
      {
        heading: "Questions worth asking in a quarterly review",
        body: [
          "A short, regular review keeps a backup programme honest without turning it into a project. The aim is not to audit everything, but to catch drift: new systems that were never added, people who left but kept access, and retention that no longer matches how the business uses its data.",
          "Keep the review to a fixed list of questions and record the answers. Over time, the record itself becomes evidence that backups are managed deliberately, which is useful when customers or auditors ask."
        ],
        bullets: [
          "Has any new data store appeared that is not backed up?",
          "Does every project still have a clear owner?",
          "Has anyone left or changed role without access being updated?",
          "When was the last full restore rehearsal, and did it meet the RTO?",
          "Is storage usage heading toward the plan quota?"
        ]
      }
    ],
    faqs: [
      { q: "Are these perspectives specific to Data Safeguard customers?", a: "No. They describe general backup practice that applies whatever tools you use. Where a point connects to the product, it refers only to published features such as per-project retention, role-based permissions, write-only credentials and the activity log." },
      { q: "How long should we keep backups?", a: "Start from how late you might discover a problem, then weigh storage cost and any legal or contractual retention obligations. There is no single correct number, which is why retention is worth deciding deliberately per project rather than copying a default." },
      { q: "Who should own backups in a small team?", a: "Usually the person closest to the data, often the engineer who runs the database. What matters is that ownership is explicit, that alerts reach that person, and that someone else knows enough to perform a restore if the owner is unavailable." }
    ]
  },

  "/research-reports": {
    sections: [
      {
        heading: "Questions research could usefully answer",
        body: [
          "Research is most valuable when it answers questions practitioners actually face but cannot easily answer alone. Examples include how teams decide on retention periods, how often they rehearse restores, how responsibility for backups is divided between engineering and operations, and what tends to go wrong when a restore is attempted for real.",
          "These are illustrations of the kind of question a report might take on, not a list of announced titles. No report topics have been committed to, and any future report would explain its question and why it matters before presenting findings."
        ]
      },
      {
        heading: "How to read any backup research critically",
        body: [
          "Whether a report comes from us in future or from anyone else, a few checks help separate useful evidence from marketing. Ask who was surveyed or measured, how they were selected, and whether the people responding had a reason to answer one way. A sample of enthusiastic users of one product says little about teams in general.",
          "Look as well for definitions. Terms such as backup failure or recovery time can be measured in very different ways, and two reports using the same phrase may be counting different things. Finally, be wary of precise-looking figures with no stated method, especially where they support the publisher's product.",
          "These are the same tests we intend to pass ourselves, which is why the standards on this page focus on source, method and limitations."
        ],
        bullets: [
          "Who was in the sample, and how were they chosen?",
          "How were key terms defined and measured?",
          "Does the publisher benefit from a particular result?",
          "Are limitations stated plainly?"
        ]
      },
      {
        heading: "Building your own evidence in the meantime",
        body: [
          "For most teams, the most relevant evidence about backups is their own. Keeping a simple record of restore rehearsals, including the date, the system, how long it took and what went wrong, gives you real data about your recovery time that no external report can.",
          "The app helps with part of this. Backup History records each job, the Audit Log records changes to configuration, and Scheduled Reports can deliver summaries to people who need them. Pairing that with your own notes on restore rehearsals gives a fuller picture of how well your backup programme actually performs."
        ]
      }
    ],
    faqs: [
      { q: "Will research reports promote Data Safeguard?", a: "Any report will be clearly attributed to Data Safeguard and will separate original findings from product information. Where the product is mentioned, it will be limited to published, verified features, and the method will be stated so readers can judge the findings for themselves." },
      { q: "Can I suggest a research question?", a: "Yes. Use the contact page and describe the question and why answering it would help your team. Suggestions are a useful signal of which topics are worth investigating, although no commitment can be made about whether or when a report will follow." },
      { q: "Is there external research you recommend now?", a: "We do not maintain a list of recommended external studies. The learning library explains widely accepted practice without citing figures, and the critical-reading checklist on this page can help you assess any research you find elsewhere." }
    ]
  },

  "/whitepapers": {
    sections: [
      {
        heading: "Preparing for a technical review",
        body: [
          "Whitepaper requests are most productive when the reviewer already knows what decision they are supporting. Before contacting sales, it helps to write down which risks your organisation is most concerned about, which internal policies a backup platform must satisfy, and who will sign off on the evaluation.",
          "With that context, material can be matched to the questions that matter rather than sent as a general pack. It also makes follow-up conversations shorter, because both sides understand what evidence is being sought and what is out of scope for the review."
        ],
        bullets: [
          "The decision the review supports",
          "Your organisation's key risk concerns",
          "Relevant internal policies or standards",
          "Who will approve the outcome"
        ]
      },
      {
        heading: "The shared responsibility question",
        body: [
          "Every hosted backup platform divides responsibility between provider and customer, and a careful review makes that line explicit. Published facts cover what the platform does: encryption at rest with AES-256-GCM, write-only credentials, an isolated database per organization, role-based access and a complete audit log.",
          "Other things remain with the customer. Choosing who becomes a member and with which role, deciding schedules and retention, responding to failure alerts, rehearsing restores and protecting the accounts used to sign in are organisational decisions. Technical material is most useful when it helps reviewers see clearly where the platform's controls end and their own processes need to begin.",
          "Asking explicitly about this boundary during a review is good practice for any vendor, not only this one."
        ]
      },
      {
        heading: "Questions reviewers commonly bring",
        body: [
          "Reviewers evaluating a backup platform often ask similar questions, and knowing them in advance makes requests faster to answer. Some can be answered from public pages such as /security and the feature pages. Others concern details that are not published and need a direct conversation.",
          "Where something is not published, sales will tell you what can be shared rather than guessing. It is better for a review to record an open question honestly than to rely on an assumption."
        ],
        bullets: [
          "How is one organization's data kept separate from another's?",
          "What protects stored backups from being read or altered?",
          "Who inside our organization can view, download or delete backups?",
          "How are saved credentials protected after entry?",
          "What evidence of activity is available for our own audits?"
        ]
      }
    ],
    faqs: [
      { q: "Can whitepapers be shared inside our organisation?", a: "Ask when you request material. Sharing arrangements are discussed directly with sales, so mention who in your organisation will need to read it and whether it will form part of a formal procurement record." },
      { q: "Do whitepapers replace a security questionnaire?", a: "Not necessarily. A whitepaper explains design reasoning, while a questionnaire asks specific questions in your organisation's format. Many reviews use both. Tell sales which you need and they can advise on the most efficient route." },
      { q: "Is there a whitepaper on restore procedures?", a: "No whitepaper titles are listed publicly. For restores, the in-app Restore Guide and the restore checklists in /guides are the published material. Ask sales if you need something more formal for a review." }
    ]
  },

  "/webinars-and-demos": {
    sections: [
      {
        heading: "Getting the most from the time",
        body: [
          "A demo is short, so agree internally beforehand what you most need to learn. A useful approach is to list your three biggest open questions and send them with your request, so the session can be built around them rather than following a generic tour.",
          "During the demo, take notes against those questions and mark each as answered, partly answered or open. Anything left open becomes a written follow-up. That record is useful later when you explain the evaluation to colleagues who could not attend."
        ],
        bullets: [
          "Send your top questions in advance",
          "Bring the person who will configure backups day to day",
          "Bring the person who will approve access and security",
          "Note what remains open for written follow-up"
        ]
      },
      {
        heading: "What to evaluate on the Free plan first",
        body: [
          "Many evaluators find a demo more valuable after a short hands-on trial. Connecting a non-critical database on the Free plan, setting a schedule and letting a few jobs run gives you firsthand experience of the workflow and turns abstract questions into specific ones.",
          "During a self-guided trial, try the full loop rather than stopping at connection. Check that jobs appear in Backup History, read the Restore Guide for your source, invite a colleague as a member with a limited role, and look at the Audit Log to see how actions are recorded. Bring anything surprising to the demo.",
          "Use test or non-sensitive data for early experiments until your organisation has approved the platform for production data."
        ]
      },
      {
        heading: "After the demo",
        body: [
          "A good evaluation ends with a written decision, even if the decision is to wait. Summarise which needs the product met, which it did not, and what still needs confirming. For security-sensitive organisations, this is the point to request deeper technical material or to send a questionnaire.",
          "If the decision is to proceed, plan the first projects deliberately: start with one or two important systems, agree owners and retention, and schedule an early restore rehearsal. Expanding from a well-understood first project is usually smoother than connecting everything at once."
        ]
      }
    ],
    faqs: [
      { q: "Can the demo use our own data?", a: "A demo is a walkthrough with sales, so there is no need to connect production systems. If you want to see your own data in action, a Free plan trial with a non-critical database is the safer route, followed by a demo to discuss what you found." },
      { q: "Will a demo cover restores?", a: "You can ask for it. The Restore Guide is part of the app, and seeing how restores are approached for your sources is one of the most useful things to cover. Mention it in your request so time is set aside." },
      { q: "Can we ask about pricing during a demo?", a: "Yes. Published plans are Free at $0, Pro at $49 per month, Business at $199 per month and Enterprise on custom terms. Questions about which plan fits your usage, or about Enterprise terms, are a natural part of the conversation." }
    ]
  },

  "/events": {
    sections: [
      {
        heading: "What makes a good backup session for an audience",
        body: [
          "Backups can be a dry subject on a stage, so the sessions that work best are practical and specific. Rather than a survey of every technique, a strong session takes one question, such as how to decide retention, and works through it with a realistic example the audience can apply the following week.",
          "Sessions also land better when they admit trade-offs. Longer retention costs storage, tighter schedules add load, and stricter access control adds friction. Talking openly about those tensions is more useful to practitioners than presenting any single approach as perfect."
        ]
      },
      {
        heading: "Information to include in a speaker request",
        body: [
          "A complete request makes it much easier to decide whether a session is a good fit and what form it should take. Organisers who describe their audience in some detail, including roles and typical experience with backups, help the session pitch at the right level.",
          "It is also worth stating any constraints up front, such as a code of conduct, recording and publication plans, or rules about product mentions. Some community events prefer no product content at all, and a general-practice session can be shaped to respect that."
        ],
        bullets: [
          "Event name, format and expected audience",
          "Proposed date and whether it is in person or online",
          "Session length and any topic you have in mind",
          "Recording plans and rules on product mentions",
          "Your code of conduct, if the event has one"
        ]
      },
      {
        heading: "Running your own internal backup workshop",
        body: [
          "You do not need an external event to build backup skills in a team. A short internal workshop, held around a planned restore rehearsal, is often more valuable than any talk. One person drives the restore while others observe, note where steps were unclear, and time how long recovery takes.",
          "Afterwards, update the written runbook with what you learned and compare the time taken with your recovery time objective. The learning articles and the restore checklists in /guides make good preparation reading, and repeating the exercise periodically keeps the knowledge spread across more than one person."
        ]
      }
    ],
    faqs: [
      { q: "Will event sessions be product demos?", a: "Not by default. Sessions focus on general backup practice first, with product examples limited to verified features. If an organiser prefers no product content, mention it in the request and the session can be shaped around practice alone." },
      { q: "Can we use library material in our own event?", a: "The resource library is public and can be linked to freely. If you plan to reproduce substantial content, for example in printed material or slides, ask through the contact page first so the request can be considered." },
      { q: "How are confirmed events announced?", a: "Confirmed events will be listed on this page with a date, a location or online link and a short description. There is no separate mailing list or calendar feed at present." }
    ]
  },

  "/partners": {
    sections: [
      {
        heading: "How a service partner engagement typically works",
        body: [
          "For a firm running backups on behalf of clients, a sensible engagement follows the same steps as any good backup programme, with clearer documentation because more than one party is involved. First, agree with the client which systems are in scope and what recovery objectives apply to each. Then configure projects, schedules and retention to match, and record the reasoning.",
          "Next, set access deliberately. Partner staff should join as members with roles suited to their work, and the client should keep ownership of its organization. Finally, agree how failure alerts are handled, how often restores are rehearsed and what is reported back to the client. Writing these down at the start avoids most later disputes."
        ],
        bullets: [
          "Agree scope and recovery objectives with the client",
          "Configure schedules and retention per project",
          "Grant individual member access with suitable roles",
          "Agree alert handling and restore rehearsals",
          "Report back on a regular cadence"
        ]
      },
      {
        heading: "Responsibilities between partner, client and platform",
        body: [
          "Three parties are involved in a partner-delivered backup service, and each has a distinct role. The platform provides the published capabilities: scheduled backups, per-project retention, encryption at rest, write-only credentials, an isolated database per organization, role-based access and an audit log.",
          "The partner provides expertise and operational effort: configuring those capabilities sensibly, watching alerts and running restore rehearsals. The client remains responsible for decisions about its own data, including what must be protected, how long it may be kept and who in its own organisation should have access. A written agreement between partner and client is the right place to make these lines explicit."
        ]
      },
      {
        heading: "Good practice for multi-client operations",
        body: [
          "Firms looking after many clients face a particular risk: convenience pushing toward shortcuts that blur boundaries between clients. Keeping each client in its own organization, using individual accounts rather than shared ones, and never reusing credentials across clients preserves the separation the platform is designed to provide.",
          "Consistency is the other half. Using the same naming conventions, schedule patterns and review checklist across clients makes it much easier for any member of the partner team to understand a client's setup quickly, and it makes gaps stand out. The activity log then provides a record of what each person did for each client."
        ]
      }
    ],
    faqs: [
      { q: "Does a client need its own account if a partner manages backups?", a: "Keeping each client in its own organization is good practice, because it preserves isolation and lets the client keep ownership. Contact sales to confirm how a specific multi-client arrangement should be set up for your situation." },
      { q: "Who pays for the subscription in a partner arrangement?", a: "That depends on the arrangement and is agreed directly. Published plan prices apply as listed on the pricing page, and any partner-specific terms would be agreed in writing rather than published here." },
      { q: "Can a partner use the product for its own internal systems too?", a: "Nothing published prevents it, and using the product internally is a good way for a partner team to become familiar with the workflow before configuring it for clients. The Free plan is a low-cost way to start." }
    ]
  },

  "/partners/become-a-partner": {
    sections: [
      {
        heading: "Preparing before you apply",
        body: [
          "The most useful preparation is hands-on familiarity with the workflow. Before writing to us, set up an internal project on the Free plan, connect a non-critical source, choose a schedule and retention, invite a colleague with a limited role and review the result in Backup History and the Audit Log.",
          "That experience lets your enquiry speak concretely about how you would deliver the service. It also helps you judge honestly whether the platform suits your clients, which is better for everyone than a partnership that starts on assumptions."
        ],
        bullets: [
          "Run an internal trial project end to end",
          "Read the restore guidance for the sources your clients use",
          "Sketch how you would onboard a typical client",
          "Note any questions the trial raised"
        ]
      },
      {
        heading: "Describing your delivery model",
        body: [
          "Beyond who you are, a strong enquiry explains how you would actually look after a client's backups. Who on your team would configure projects? How would alerts be monitored? How often would you rehearse restores, and how would you report to the client?",
          "It also helps to explain how you handle access today. Firms that already use individual accounts, least-privilege roles and documented handovers will find the platform's member and access controls fit naturally into their practice. If your current practices differ, it is better to say so and describe how you would adapt.",
          "None of this needs to be long. A few clear paragraphs are more useful than a formal proposal at the enquiry stage."
        ]
      },
      {
        heading: "Common mistakes in partner enquiries",
        body: [
          "Some enquiries are hard to act on because they leave out the essentials. The most common gaps are describing services in generic terms without saying which systems clients run, asking about terms before explaining the intended relationship, and proposing joint marketing without any existing client need.",
          "Another frequent issue is confusing partnership with affiliation. If your main activity is publishing content rather than delivering services, the affiliate programme is probably the better route, and applying there directly will save time."
        ],
        bullets: [
          "Generic service descriptions with no systems named",
          "Leading with commercial terms rather than fit",
          "No indication of real client demand",
          "Applying as a partner when affiliation fits better"
        ]
      }
    ],
    faqs: [
      { q: "Can a freelancer apply, or only firms?", a: "The page does not exclude individuals. What matters is having clients who need dependable backups and the ability to configure and look after them well. Describe your situation honestly in the enquiry and the team can discuss fit." },
      { q: "Should I mention specific clients by name?", a: "Only if you have their permission. You can describe clients in general terms, such as sector, size and the systems they run, which is usually enough to discuss fit without sharing confidential details." },
      { q: "What if my clients use sources that are not listed?", a: "Say so in your enquiry. The published sources are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3. Support for anything beyond those is not announced, so it is better to raise the question early than to assume." }
    ]
  },

  "/partners/find-a-partner": {
    sections: [
      {
        heading: "Preparing before you look for help",
        body: [
          "Whether you work with a partner, sales or your own team, a little preparation makes the first conversation far more productive. List the data stores you need to protect, who currently looks after each one, and roughly how much data each holds.",
          "Then think about recovery objectives in plain language: for each system, how much recent work could the business tolerate losing, and how long could it manage without it? You do not need precise answers, but even rough ones let a helper propose sensible schedules and retention instead of generic defaults."
        ],
        bullets: [
          "An inventory of databases, repositories and storage",
          "Current owners for each system",
          "Approximate data volumes",
          "Rough tolerance for data loss and downtime"
        ]
      },
      {
        heading: "Questions to ask any prospective helper",
        body: [
          "Before giving anyone access to backups, ask how they will work and what you will receive. A capable helper should be able to explain how they decide schedules and retention, how they handle failure alerts, and how often they rehearse restores, in terms you can follow.",
          "Ask as well what documentation they will leave behind. At a minimum you should receive a description of each project's configuration and the reasoning behind it, along with written restore steps your own team could follow. If a helper cannot describe these clearly, that is a useful warning sign."
        ],
        bullets: [
          "How will you decide schedules and retention?",
          "Who will receive and act on failure alerts?",
          "How and how often will you test restores?",
          "What documentation will we receive?",
          "What happens to your access when the work ends?"
        ]
      },
      {
        heading: "Ending or changing an engagement safely",
        body: [
          "Engagements end for many reasons, and a clean exit protects your data. When work with an outside helper finishes, review the member list and remove or reduce their access, then check the audit log for any recent changes you did not expect.",
          "Make sure you hold the documentation you were promised and that at least one person in your own team understands how backups are configured. If the helper connected sources using credentials they created, consider rotating those credentials in the source systems and updating the saved connections, since write-only storage means the app will not show the old values."
        ]
      }
    ],
    faqs: [
      { q: "Do I need a partner to use Data Safeguard?", a: "No. Many teams set up and run backups themselves: connect sources, choose schedules and retention, and invite members. A partner is an option for teams that lack time or want someone else to handle backup operations." },
      { q: "Will Data Safeguard recommend a specific firm?", a: "No partners are listed yet, so there is no directory to recommend from. Sales can discuss your needs and possible next steps, and Enterprise plans include onboarding, which may cover some of what you would otherwise seek elsewhere." },
      { q: "Should an outside helper own our organization?", a: "Good practice is for your own organisation to keep ownership and for outside helpers to join as members with the narrowest suitable role. That way you keep control of access, and the activity log records what they do." }
    ]
  },

  "/vendors": {
    sections: [
      {
        heading: "How supplier risk is generally weighed",
        body: [
          "Not every supplier carries the same risk, and treating them all identically wastes effort on both sides. A common approach across the industry is to consider three questions: will the supplier have access to systems, will it handle data, and how hard would it be to replace if something went wrong?",
          "A supplier answering no to all three needs little review. One with access to sensitive systems or data needs much more, including questions about its own security practices and subcontractors. This proportionate approach is reflected across the vendor pages, which describe general good practice rather than a fixed checklist."
        ],
        bullets: [
          "Access to systems or infrastructure",
          "Handling of personal or customer data",
          "Difficulty of replacement if the supplier fails",
          "Reliance on further subcontractors"
        ]
      },
      {
        heading: "What a good first enquiry looks like",
        body: [
          "The clearest supplier enquiries are short and specific. They say what is offered, why it is relevant to a company that protects customers' data, and what the supplier would need from Data Safeguard to deliver it, including any system or data access.",
          "Being upfront about access needs is particularly helpful. It lets the enquiry be routed and assessed proportionately from the start, and it signals that the supplier understands why a backup company takes access seriously. Detailed brochures can wait until there is an identified need."
        ]
      },
      {
        heading: "Principles that run through every vendor page",
        body: [
          "The vendor section is built around a small number of ideas that mirror the product itself. Access should be individual, limited and removed when no longer needed. Sensitive information should be protected and handled only for its agreed purpose. Actions should be traceable to a person.",
          "Suppliers who already work this way will find the expectations familiar. Those who do not should read the requirements and policies pages before enquiring, since these principles will shape any assessment. Throughout, binding obligations are set only in individual written agreements, and nothing on these pages forms a contract."
        ]
      }
    ],
    faqs: [
      { q: "Do all suppliers go through a security review?", a: "Not to the same depth. Review is proportionate to risk. A supplier with no access to systems or data needs little assessment, while one with access to sensitive systems should expect detailed questions, as described on the vendor requirements page." },
      { q: "Can a supplier also be a customer?", a: "Nothing published prevents it. The two relationships are separate, so use the product under the normal published plans and raise any supply enquiry through the vendor route." },
      { q: "Who should a supplier contact first?", a: "Use the contact page or start with the become-a-vendor page, which explains what to include. There is no named procurement contact or supplier portal published at present." }
    ]
  },

  "/vendors/become-a-vendor": {
    sections: [
      {
        heading: "Preparing your documentation in advance",
        body: [
          "Suppliers who expect to handle data or access systems can shorten any later assessment by preparing documentation before they are asked. A plain-language summary of your security practices is often more useful than a long policy library, provided it is accurate and specific.",
          "Cover how your staff accounts are managed, how access is granted and removed, how sensitive data is protected, which subcontractors you rely on and how you would notify a customer of an incident. Where you hold independent certifications or audit reports, note them, but do not let them replace a clear description of practice."
        ],
        bullets: [
          "A one- or two-page security practice summary",
          "Your approach to account and access management",
          "A list of relevant subcontractors",
          "Your incident notification process",
          "Any certifications or audit reports you hold"
        ]
      },
      {
        heading: "Common mistakes that slow an enquiry down",
        body: [
          "Several habits make supplier enquiries harder to process. Sending the same message repeatedly, copying many unrelated contacts or attaching large catalogues without a clear summary rarely helps. A single, specific message routed through the contact page is easier to act on.",
          "Another common issue is vagueness about access. If a supplier will need system or data access but the enquiry does not say so, the need tends to surface late and the assessment restarts. Stating access needs at the beginning, even approximately, keeps the process proportionate and avoids rework for everyone involved."
        ]
      },
      {
        heading: "Onboarding expectations once agreed",
        body: [
          "If a relationship is agreed, good practice is for onboarding to follow the same principles as the assessment. Each person at the supplier who needs access should have an individual account, granted only the access the work requires, and the contract should name who to contact about security matters.",
          "It is equally good practice to plan the end of the relationship at the start. Agree how data will be returned or securely deleted and how access will be removed when work finishes. Settling these points early is much easier than negotiating them when a contract is ending."
        ]
      }
    ],
    faqs: [
      { q: "Should I send a contract template with my enquiry?", a: "It is not necessary at the first stage. Relationships are formalised in a written agreement negotiated case by case, and that conversation only begins once a potential need has been identified." },
      { q: "Can I enquire about several services at once?", a: "Yes, but describe each one briefly and say which is most relevant to a backup platform. A focused enquiry is easier to assess than a full catalogue." },
      { q: "Do I need to sign a confidentiality agreement before discussing work?", a: "That depends on what is being discussed. Where confidential information needs to be shared during assessment, a confidentiality agreement is a common step and can be raised once a potential need exists." }
    ]
  },

  "/vendors/vendor-requirements": {
    sections: [
      {
        heading: "How to answer a security questionnaire well",
        body: [
          "Questionnaires can feel repetitive, but the quality of answers matters a great deal. The best responses are specific and honest: they describe what you actually do, name the tools or processes involved in general terms, and say clearly where a control is partial or not yet in place.",
          "Avoid answering yes to everything. Reviewers generally trust a supplier more when it acknowledges a gap and explains how risk is managed in the meantime. Keep a maintained master set of answers so each questionnaire does not start from scratch, and review it whenever your own practices change."
        ],
        bullets: [
          "Describe actual practice, not aspirations",
          "Be explicit about partial or missing controls",
          "Keep a maintained master set of answers",
          "Name an owner who can answer follow-up questions"
        ]
      },
      {
        heading: "Access requirements in practice",
        body: [
          "For suppliers who need system access, the practical expectations are straightforward to describe and often harder to sustain. Each person should have their own account. Access should be limited to the systems and actions the work requires, reviewed periodically and removed promptly when someone leaves the project or the work ends.",
          "Strong authentication on supplier accounts is widely regarded as good practice, as is avoiding long-lived shared credentials. Where secrets must be exchanged, they should travel through an agreed secure method rather than email or chat. These mirror the product's own principles of role-based access, write-only credentials and an audit log of activity."
        ]
      },
      {
        heading: "A readiness checklist for higher-risk suppliers",
        body: [
          "Before entering an assessment for work involving data or systems, it is worth checking your own readiness against a short list. None of these points is a published mandatory requirement, but each is a common area of questioning, and having clear answers ready makes assessment faster and smoother.",
          "If several items on the list are not yet in place, that is useful to know early. It may be better to address them before enquiring, or to explain in your enquiry how you would manage the associated risk."
        ],
        bullets: [
          "Individual accounts for every person with access",
          "A documented process for granting and removing access",
          "Encryption of sensitive data in transit and at rest",
          "A named contact for security matters",
          "A written incident response and notification process",
          "A current list of subcontractors and their roles"
        ]
      }
    ],
    faqs: [
      { q: "What if we cannot meet every expectation listed?", a: "Say so honestly during assessment and explain how the related risk is managed. Requirements are proportionate to the service, and final requirements are set in the written agreement, so a gap is a topic for discussion rather than an automatic exclusion." },
      { q: "How often might requirements be reviewed after contracting?", a: "No review schedule is published. As general practice, many organisations revisit supplier assessments periodically and whenever the scope of a supplier's access changes. Any specific arrangement would be set out in the agreement." },
      { q: "Do these expectations apply to individual contractors?", a: "The same principles apply in proportion to the work. An individual contractor with system access would be expected to use their own account, limit access to what the task needs and protect any data they handle." }
    ]
  },

  "/vendors/vendor-policies": {
    sections: [
      {
        heading: "Why these standards exist",
        body: [
          "A backup company holds copies of customers' most important data, and customers reasonably expect that trust to extend to everyone involved in delivering the service. Supplier standards are one of the ways that expectation is met in practice.",
          "The intent is not to burden suppliers with paperwork, but to make sure the same care applied inside the product, such as limited access, encrypted storage and traceable actions, is not undone at the edges of the business. Suppliers who share these values usually find the standards straightforward to follow."
        ]
      },
      {
        heading: "Ending a supplier relationship cleanly",
        body: [
          "The end of a relationship is when data handling most often goes wrong. Access lingers, copies remain on laptops or in shared folders, and nobody is sure what was returned. Planning the exit at the start of a contract avoids most of these problems.",
          "As general good practice, a clean exit involves removing every account the supplier held, returning or securely deleting data and confirming in writing that this has been done. Any credentials the supplier used should be rotated. Keeping a short exit checklist in the contract makes these steps routine rather than a negotiation."
        ],
        bullets: [
          "Remove all supplier accounts and access",
          "Return or securely delete data, then confirm in writing",
          "Rotate any credentials the supplier used",
          "Retrieve documentation and handover notes"
        ]
      },
      {
        heading: "Practical checklist for supplier staff",
        body: [
          "Policies are only effective if the individuals doing the work understand them. Suppliers can help by briefing their own staff before work begins, in plain terms, on what is expected when handling information or accessing systems connected to Data Safeguard.",
          "A short, practical checklist is usually more effective than a long policy document. It should be easy to remember and should tell people what to do when something feels wrong, including how to report a possible incident quickly rather than waiting to be certain."
        ],
        bullets: [
          "Use only your own account; never share it",
          "Use information only for the agreed work",
          "Keep data off personal devices and unmanaged services",
          "Never send credentials by email or chat",
          "Report suspected incidents promptly, even if unsure"
        ]
      }
    ],
    faqs: [
      { q: "Do these standards apply to a supplier's subcontractors?", a: "As general practice, standards should flow down to anyone a supplier relies on for the work, especially where data or systems are involved. The specific obligations for subcontractors would be set out in the written agreement." },
      { q: "What if a supplier is unsure whether something is an incident?", a: "Report it anyway, through the contact agreed in the contract or via /contact. Early reporting of a possible issue is far more useful than delayed reporting of a confirmed one, and nobody should be discouraged from raising a concern in good faith." },
      { q: "Can these standards change?", a: "This page summarises intent and may be updated. The authoritative policies are those provided during contracting, and any change to binding obligations would be handled under the terms of the individual agreement." }
    ]
  },

  "/affiliates": {
    sections: [
      {
        heading: "Content formats that tend to work well",
        body: [
          "Recommendations are most persuasive when they solve a real problem for the reader. A tutorial that walks through choosing a backup schedule for a PostgreSQL database, a comparison of retention approaches, or an honest write-up of a restore rehearsal will usually serve readers far better than a generic list of tools.",
          "Formats that teach also age well. A clear explanation of the 3-2-1 rule or of recovery objectives remains useful long after publication, and the product mention can sit naturally alongside it. The learning articles and guides on this site are good reference material for getting the general practice right."
        ],
        bullets: [
          "Step-by-step tutorials for a specific source",
          "Explainers on recovery objectives or retention",
          "Honest accounts of setting up or rehearsing a restore",
          "Checklists readers can apply to their own systems"
        ]
      },
      {
        heading: "Claims to avoid",
        body: [
          "Some claims are tempting in promotional content but are not supported by published facts. Affiliates should not describe uptime figures, customer counts, compliance certifications, point-in-time recovery or integrations beyond the published sources, and should not suggest that any plan includes discounts that are not published.",
          "It is equally important not to overstate what backups achieve. A backup service helps an organisation recover data, but it does not replace an organisation's own decisions about retention, access and restore testing. Content that is honest about this builds more lasting trust with readers than content promising that a tool solves everything."
        ]
      },
      {
        heading: "Good disclosure practice",
        body: [
          "Disclosure works best when a reader cannot miss it. A clear statement near the start of a piece or video, in plain words, that you may benefit if readers sign up through your link, is better than a note buried at the end or hidden behind a link.",
          "Rules on disclosure vary by country and platform, so affiliates should check the requirements that apply to them. Beyond legal obligations, disclosure is simply good practice: technical audiences are quick to notice undisclosed promotion, and transparency protects both your reputation and the programme's."
        ]
      }
    ],
    faqs: [
      { q: "Can I compare Data Safeguard with other tools?", a: "Comparisons can be useful to readers, provided they are fair and accurate. Describe Data Safeguard only through published features, describe other tools accurately, and avoid claims about any product that you cannot support." },
      { q: "Can I use the Data Safeguard name and logo?", a: "Use of brand names and logos is normally covered in affiliate terms, which are issued on acceptance. Until you have those terms, refer to the product by name in plain text and avoid presenting your content as official." },
      { q: "Is affiliate content reviewed before publication?", a: "No review process is published. Any requirements of that kind would be set out in the terms issued on acceptance. Accurate, clearly disclosed content is expected in every case." }
    ]
  },

  "/affiliates/join-the-affiliate-programme": {
    sections: [
      {
        heading: "Preparing a strong application",
        body: [
          "A strong application shows that you understand both your audience and the subject. Before applying, try the product on the Free plan with a test database, so you can describe the workflow from experience: connecting a source, setting a cron schedule, choosing retention and checking jobs in Backup History.",
          "Then choose two or three pieces of your existing work that best show how you explain technical topics. Pieces about databases, infrastructure or developer tooling are naturally relevant, but clarity and accuracy matter more than subject alone."
        ],
        bullets: [
          "Hands-on experience from a Free plan trial",
          "Two or three representative pieces of work",
          "A short description of your audience's roles",
          "A concrete idea for how you would feature the product"
        ]
      },
      {
        heading: "Writing a content plan in your application",
        body: [
          "A brief content plan helps reviewers see how you would recommend the product in a way that genuinely serves readers. It does not need to be long: a title, a one-line summary and the intended format for one or two pieces is usually enough.",
          "Good plans start from a reader problem, such as setting up nightly backups for a small team, and show where the product fits within a wider explanation of good practice. Plans built around the product alone, with little for the reader to learn, are less likely to be a good fit for the programme."
        ]
      },
      {
        heading: "Mistakes to avoid while you wait",
        body: [
          "The period between applying and acceptance is where most avoidable problems arise. Do not create referral links, display badges or describe yourself as an official affiliate before you have accepted the issued terms. Do not promise your audience discounts or special arrangements that have not been offered.",
          "You can still write honestly about the product as any user could, provided you describe only published features. If you do, make sure that content will still be accurate once you become an affiliate, adding clear disclosure at that point rather than retrofitting claims."
        ]
      }
    ],
    faqs: [
      { q: "Can I apply if I publish in a language other than English?", a: "Nothing published excludes it. Describe your channels and audience in the application, including the language you publish in, and the team can consider whether the fit is right." },
      { q: "Should I send traffic figures?", a: "You can include them if they help, but they are not the main criterion. Links to representative work and a clear description of who reads it say more about fit than numbers alone." },
      { q: "Can I reapply if I am not accepted?", a: "No reapplication policy is published. If your channels or content change significantly, it is reasonable to get in touch again through /contact/partnership-enquiries and explain what is different." }
    ]
  },

  "/affiliates/affiliate-terms": {
    sections: [
      {
        heading: "How to review affiliate terms when you receive them",
        body: [
          "Reading terms carefully at the start saves misunderstandings later. A useful approach is to read them once in full, then return to the sections that most affect your day-to-day work: how referrals are attributed, which promotion methods are allowed, how brand assets may be used and what disclosure is required.",
          "Write down any questions as you go and raise them before you accept, through /contact/partnership-enquiries. It is far easier to clarify a point before you begin promoting than to resolve a disagreement afterwards. If anything is significant to your business, consider getting your own independent advice."
        ],
        bullets: [
          "Read in full once, then focus on attribution and promotion rules",
          "List questions and raise them before accepting",
          "Check disclosure and brand-use requirements",
          "Seek independent advice if the stakes are significant"
        ]
      },
      {
        heading: "Record keeping for affiliates",
        body: [
          "Whatever the specific terms, good record keeping protects you. Keep a dated copy of the terms you accepted and of any later updates you are notified about. Keep a simple list of where and when you published content that includes referral links.",
          "If a question arises about attribution or eligibility, these records make it much easier to resolve. They also help you check that older content remains accurate, since product facts and plans may change over time and outdated claims should be corrected rather than left in place."
        ]
      },
      {
        heading: "Keeping promotion accurate over time",
        body: [
          "Affiliate content often stays online for years, while products and pricing evolve. Building a habit of reviewing your older posts periodically, and comparing them with the current features and pricing pages, keeps your recommendations trustworthy.",
          "If you find a statement that is no longer accurate, update it and, where appropriate, add a note that the article was revised. This is good practice for readers and helps meet the general expectation, stated across the programme pages, that affiliates describe the product using verified, current facts only."
        ]
      }
    ],
    faqs: [
      { q: "What happens if the terms change after I accept them?", a: "How changes are handled would be set out in the issued terms themselves. As general practice, keep a copy of each version you are notified about and review whether any change affects how you promote the product." },
      { q: "Do affiliate terms override the main terms of service?", a: "They cover different relationships. The terms of service govern use of the product, while affiliate terms govern the referral relationship. How the two interact would be set out in the issued affiliate terms; ask if anything is unclear." },
      { q: "Can I negotiate the affiliate terms?", a: "Nothing published says either way. If a specific point matters to you, raise it through /contact/partnership-enquiries before accepting, and explain why." }
    ]
  }
};
