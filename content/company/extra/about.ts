import type { Extra } from "../../types";

export const extra: Record<string, Extra> = {
  "/about": {
    sections: [
      {
        heading: "How a typical team starts on the platform",
        body: [
          "Most teams begin by creating a Project that mirrors something they already think about as a unit, such as a product, a client or an environment. Inside that Project they connect one or more sources from the supported list, set a cron schedule that matches how often the data changes, and choose a retention policy that reflects how far back they may need to go. From that point the platform runs each job and verifies it automatically, and every run is recorded in Backup History.",
          "The second step is usually people rather than data. Members are invited, given roles that match their responsibilities, and from then on their actions appear in the audit log. Teams that take a little time over this early on tend to have far fewer questions later about who can change a schedule, who can download a copy and who should receive alerts when something fails. It is worth treating roles as part of the backup design, not an afterthought."
        ],
        bullets: [
          "Create a Project for each product, client or environment",
          "Connect sources and enter credentials once, encrypted on entry",
          "Set a cron schedule and retention policy per Project",
          "Invite members and assign roles before the first incident, not during it"
        ]
      },
      {
        heading: "What Data Safeguard does not try to be",
        body: [
          "Being clear about scope helps teams plan. Data Safeguard is a backup platform: it copies data on a schedule, encrypts it, keeps it for as long as your retention policy says and records what happened. It is not a replacement for high availability, replication or a disaster recovery plan that covers people, processes and infrastructure. Those remain decisions your organization owns, and a backup platform is one important component inside them.",
          "As general good practice, teams should write down how a backup fits into their wider recovery approach. Which systems need to come back first? Who decides when to restore? Where will a restored copy run? Answering those questions alongside your backup configuration turns stored copies into an actual recovery capability, and makes the Restore Guide in the app far more useful when the day comes."
        ]
      },
      {
        heading: "A short checklist for evaluating us",
        body: [
          "If you are comparing backup options, a practical evaluation beats reading claims. Connect a non-critical source on the Free plan, let a few scheduled jobs run, and look at what the platform tells you. Did the runs appear in Backup History? Did a deliberately broken credential produce a failure email? Can you see your own actions in the audit log? These checks take little time and reveal more than any feature table.",
          "It is also worth checking the things that are easy to overlook: how credentials behave after they are saved, how retention affects storage over a few weeks, and how members with different roles experience the app. Write down what you find and share it with whoever owns backup in your team. That record becomes the start of your own internal backup documentation, whatever you decide."
        ],
        bullets: [
          "Run scheduled jobs on a non-critical source",
          "Trigger a failure on purpose and confirm the alert arrives",
          "Review the audit log for your own changes",
          "Practise a restore using the Restore Guide"
        ]
      }
    ],
    faqs: [
      { q: "Do I need to install an agent on my servers?", a: "Data Safeguard is a hosted platform you use through the web app, where sources are connected and schedules are set. If your environment has specific network or access constraints, describe them to our team through the contact page so we can tell you what applies to your setup." },
      { q: "Can I organise backups by client or environment?", a: "Yes. Projects are the organising unit, and each Project has its own cron schedule and retention policy. Many teams create one Project per product, client or environment so that policies, history and access stay easy to understand and review." },
      { q: "Does a backup platform replace a disaster recovery plan?", a: "No. Backups are one part of recovery. As general practice, you also need to decide restore priorities, who authorises a restore and where restored systems will run. The platform provides the copies, history and Restore Guide; the wider plan remains yours." }
    ]
  },

  "/about/our-story": {
    sections: [
      {
        heading: "Lessons the problem taught us",
        body: [
          "Looking closely at fragile backup setups teaches a few consistent lessons. The first is that the failure is rarely technical at the start. A script works; what breaks is ownership, monitoring and the assumption that someone else is watching. The second is that silence is the most dangerous state a backup can be in, because a job that stops quietly looks exactly like one that is running fine until the day you need it.",
          "The third lesson is that convenience and security pull against each other unless the tool resolves the tension. People paste credentials into chat because it is quick. People skip retention because deciding is tedious. A product that makes the secure, tidy option also the quick option removes the temptation entirely, and that thinking runs through most of the design decisions in Data Safeguard."
        ],
        bullets: [
          "Ownership fails before technology does",
          "Silent failure is worse than loud failure",
          "Secure defaults must also be the convenient ones"
        ]
      },
      {
        heading: "How the story shows up in everyday use",
        body: [
          "The story is easiest to see in ordinary moments. When a new engineer joins, they are invited as a member with a role rather than handed a shared password. When a database password changes, it is entered once and encrypted, never displayed again. When a job fails overnight, an email arrives rather than the failure waiting to be discovered. Each of these small moments replaces a habit that, in older setups, quietly built up risk.",
          "Over weeks, the effect compounds. Backup History becomes a record you can point to, the audit log answers questions that once needed a meeting, and the weekly digest gives a summary without anyone having to assemble it. None of this is dramatic, which is the point. The goal was always to make reliable backup boring in the best sense."
        ]
      },
      {
        heading: "If your story sounds familiar",
        body: [
          "Many teams recognise themselves in the problem described above. If you do, a useful first step is an honest inventory: list every database and repository you depend on, note how each is currently backed up, who owns it and when a restore was last tested. Gaps usually become obvious within an hour, and the list itself is valuable whatever tool you choose next.",
          "From there, prioritise the sources whose loss would hurt most and bring them under a scheduled, monitored process first. On Data Safeguard that means a Project, a cron schedule, a retention policy and alerts. Then work down the list. Moving in stages is safer than a single migration, and it gives your team time to build confidence in each step."
        ]
      }
    ],
    faqs: [
      { q: "Is the product still changing?", a: "Yes. The platform has grown around the questions teams ask after a backup runs, and that continues. We publish roadmap details only once they are confirmed, so if you depend on a particular capability, ask our team directly rather than relying on assumptions." },
      { q: "Can I share my own backup story with you?", a: "Please do. Stories about what went wrong in previous setups help us understand real problems. Send them through the contact page. If you would like your experience published, the case study programme explains how approval and anonymity work." },
      { q: "Where should I start if my current backups are fragile?", a: "Start with an inventory of every source, its current backup method, its owner and its last tested restore. Then move the most critical sources to a scheduled, monitored process first and work through the rest in stages rather than all at once." }
    ]
  },

  "/about/mission-and-vision": {
    sections: [
      {
        heading: "Turning the mission into team practice",
        body: [
          "A mission statement only helps if it changes what people do. For a team adopting Data Safeguard, the mission translates into a handful of concrete habits: every important source belongs to a Project, every Project has a schedule and retention policy someone chose deliberately, failures are acted on rather than ignored, and restores are practised before they are needed. These habits are what turn a tool into a dependable process.",
          "It helps to assign each habit an owner. Someone reviews the weekly digest, someone checks storage against plan limits, someone schedules the next restore test. On a small team that may all be one person, and that is fine, as long as it is written down. The product handles the mechanics; people still decide what good looks like and notice when reality drifts away from it."
        ],
        bullets: [
          "Every critical source in a Project with a deliberate schedule",
          "Named owners for alerts, storage and restore testing",
          "A regular review of the weekly digest and reports"
        ]
      },
      {
        heading: "What the vision means for different roles",
        body: [
          "For an engineer, the vision means not lying awake wondering whether last night's dump completed, because Backup History and failure emails answer that. For a team lead, it means being able to answer a manager's question about backup coverage with a report instead of a guess. For someone responsible for security, it means credentials that cannot be read back and an organization whose data is walled off in its own database.",
          "For auditors and reviewers, the vision means evidence that already exists rather than evidence assembled in a hurry. The audit log records who changed what, reports summarise activity, and scheduled reports can be set to arrive regularly. Each role gets a different benefit from the same underlying record, which is why we treat accountability as a core objective rather than an extra."
        ]
      },
      {
        heading: "Measuring progress in your own organization",
        body: [
          "You do not need our metrics to judge whether the mission is working for you. Choose a few simple indicators of your own: how many critical sources are covered by a schedule, how quickly failures are noticed and fixed, how recently each important source had a restore tested, and whether storage is staying within limits thanks to retention. Track them monthly and look for trends rather than single numbers.",
          "As general practice, a quarterly backup review is a useful rhythm. Bring the reports and audit log, check that schedules and retention still match how the business uses its data, and remove access that is no longer needed. Those reviews make the mission tangible and give you a clear record of improvement over time."
        ]
      }
    ],
    faqs: [
      { q: "How do I know if our backup practice meets the mission?", a: "Pick a few indicators: coverage of critical sources, time to notice and fix failures, recency of restore tests and storage within limits. Backup History, the audit log and reports provide most of the evidence. Review them on a regular schedule rather than only after incidents." },
      { q: "Does the vision depend on a particular plan?", a: "The core practices of scheduled backups, retention, encryption, isolation and audit logging are platform features. Plans differ mainly by capacity, identity integration, SLA and onboarding. Contact sales if you need to confirm a plan-specific detail before deciding." },
      { q: "Can I suggest an objective you should adopt?", a: "Yes. Our direction follows the problems teams bring to us, so suggestions are genuinely useful. Send them through the contact or feedback routes, explaining the problem you face rather than only the feature you want, so we understand the underlying need." }
    ]
  },

  "/about/our-values": {
    sections: [
      {
        heading: "Putting the same values into your own setup",
        body: [
          "The values that shape the product also make good principles for how you configure it. Security by default suggests giving new members the narrowest role that lets them work and widening it only when needed. Isolation suggests keeping clients or business units in clearly separated Projects or organizations. Transparency suggests reviewing the audit log regularly rather than only when something has gone wrong.",
          "Respect for time suggests setting retention once, thoughtfully, so that nobody has to clear out old snapshots by hand. It also means routing alerts to people who can act on them, rather than to a shared inbox no one reads. Applying these principles takes very little effort at setup and saves a great deal of confusion later, especially as a team grows."
        ],
        bullets: [
          "Start members on the narrowest workable role",
          "Separate clients and units clearly",
          "Send alerts to people who can act",
          "Review the audit log on a schedule"
        ]
      },
      {
        heading: "Where values meet trade-offs",
        body: [
          "Values are only meaningful when they cost something. Write-only credentials are a good example: once saved, they cannot be viewed again, which occasionally means re-entering a credential rather than copying it out. We accept that small inconvenience because the alternative, credentials that can be read back by anyone with access, carries a much larger risk.",
          "Honesty in claims has a similar cost. Pages without testimonials, awards or customer logos can look sparse compared with competitors who display them freely. We would still rather present a short, accurate page than a busy one built on material we cannot verify. When those trade-offs come up, we try to explain them openly, as on this page, so you can judge them yourself."
        ]
      },
      {
        heading: "How to tell if a vendor shares these values",
        body: [
          "If you are assessing any backup vendor, including us, you can test values rather than trust statements. Ask whether credentials can be viewed after saving. Ask how one customer's data is separated from another's. Ask to see what an audit record looks like. Ask what the vendor does not claim, and why. Clear, specific answers are a good sign; vague reassurance is not.",
          "As general good practice, record those answers in your vendor assessment so they can be revisited at renewal. Values that hold up under specific questions tend to hold up in practice. For Data Safeguard, the security, trust and features pages give the specifics, and our team will answer follow-up questions directly through the contact page."
        ]
      }
    ],
    faqs: [
      { q: "Why can I not view a credential after saving it?", a: "Credentials are write-only by design. Preventing them from being displayed again removes a common route to accidental exposure. If a credential changes, enter the new one; it will be encrypted on entry like the original and never shown back." },
      { q: "How should values influence how we assign roles?", a: "Follow least privilege. Give each member the narrowest role that lets them do their work, and widen it only when there is a clear need. Per-role permissions support this, and the audit log lets you review changes to access over time." },
      { q: "What questions reveal a vendor's real values?", a: "Ask specific ones: can credentials be read back, how are customers isolated, what does an audit record contain, and what does the vendor decline to claim. Specific, checkable answers indicate values that are built into the product rather than written only in marketing." }
    ]
  },

  "/about/leadership": {
    sections: [
      {
        heading: "What vendor reviewers usually need from leadership",
        body: [
          "When procurement or security teams ask about leadership, they are rarely interested in biographies for their own sake. They usually want to know who is accountable for security decisions, who signs agreements, who to escalate to if a serious issue arises, and whether the company is stable enough to rely on. Those are reasonable questions, and they can often be answered without a public profile page.",
          "If those are your questions, put them to sales directly and say what your review process requires. It is much faster to answer a specific request, such as a named security contact for an Enterprise agreement, than to infer what a general profile page should contain. Your request also helps us shape what this page will eventually include."
        ],
        bullets: [
          "Who owns security and data handling decisions",
          "Who signs and manages agreements",
          "Escalation route for serious issues",
          "Contacts for onboarding on Enterprise"
        ]
      },
      {
        heading: "Preparing a leadership-related enquiry",
        body: [
          "A clear enquiry gets a clear answer. State who you are, which organization you represent, and why you need the information: a vendor assessment, a contract, a partnership discussion or a media request. Mention any deadline and the format you need, such as a short written statement or a call. This lets the request go to the right person first time.",
          "For media requests, describe the outlet, the topic and how any comments would be used. For procurement, list the specific questions in your questionnaire that relate to leadership or governance. Avoid sending sensitive internal documents in a first message; agree on how they will be shared once you know who is handling the request."
        ]
      },
      {
        heading: "Governance you can verify in the product",
        body: [
          "Some aspects of governance are visible without knowing who leads the company. Inside your own organization, you control who holds which role, and every change is recorded in the audit log. Data is held in a dedicated, isolated database per organization, backups are encrypted at rest with AES-256-GCM, and credentials are write-only.",
          "As general good practice, a vendor assessment should weigh these verifiable controls at least as heavily as leadership information. People change roles over time; structural controls in the product persist. Combining both, a named contact for accountability and verified features for protection, gives the most reliable picture of a vendor."
        ]
      }
    ],
    faqs: [
      { q: "Can I get a named security contact before profiles are published?", a: "Ask sales and explain what your review requires. Named contacts and escalation paths are typically handled as part of an agreement, and Enterprise plans include onboarding. We will tell you plainly what can be provided for your situation." },
      { q: "What should I include in a leadership enquiry?", a: "Say who you are, your organization, why you need the information, any deadline and the format you want. For media, describe the outlet and topic. Specific requests reach the right person faster and get more useful answers." },
      { q: "Is leadership information required to assess security?", a: "It helps with accountability, but verifiable controls matter more. Review encryption at rest, write-only credentials, tenant isolation, per-role permissions and the audit log on the security and trust pages, and pair them with a named contact obtained through sales." }
    ]
  },

  "/about/our-team": {
    sections: [
      {
        heading: "How the functions work together on a backup",
        body: [
          "A single scheduled backup touches almost every function. Product decides how schedules, retention and Projects should behave. Engineering builds the connection to each source and the job that runs. Security shapes how the credential is stored and how the data is encrypted and isolated. Support explains how to read Backup History and what an alert means. Sales helps you choose a plan with the right capacity.",
          "Thinking about it this way helps when you need help. A question about why a job failed is a support question first. A question about how credentials are protected belongs with security material. A question about whether you need more databases or members is a plan question. Routing your question well usually means a faster and more useful answer."
        ],
        bullets: [
          "Job failures and alerts: support",
          "Encryption, isolation and access: security pages and trust material",
          "Capacity, plans and agreements: sales",
          "Feature ideas: feedback and contact routes"
        ]
      },
      {
        heading: "What to send when you ask for help",
        body: [
          "Good support starts with good detail. When contacting support about a backup issue, include the Project name, the source type, roughly when the problem began and what you see in Backup History. If you received a failure email, mention it. Describe anything that changed recently, such as a rotated password, a moved database or a new firewall rule, because changes are the most common cause of new failures.",
          "Do not send credentials, database contents or backup files in a support message. Credentials are designed to stay encrypted and write-only, and there is no need to share them for diagnosis. If more information is needed, support will tell you what and how. Checking the Restore Guide, guides and FAQ first often resolves common questions before a ticket is needed."
        ]
      },
      {
        heading: "Building your own backup team",
        body: [
          "Just as our functions divide the work, your organization benefits from clear roles around backup. As general practice, someone should own the configuration of schedules and retention, someone should respond to alerts, someone should test restores, and someone should review access and audit records. On a small team these can be the same person, but naming them makes gaps visible.",
          "Per-role permissions in Data Safeguard let you reflect that division in the product itself. Members can be invited with roles that match their responsibilities, and the audit log shows how each role is used. Revisit the arrangement when people join or leave, because outdated access is one of the most common gaps found during reviews."
        ]
      }
    ],
    faqs: [
      { q: "What details should I give support about a failed backup?", a: "Include the Project, source type, when the issue started, what Backup History shows, any failure email and recent changes such as rotated passwords or network rules. Never send credentials or backup contents; support will request anything else it needs through an appropriate route." },
      { q: "Can I talk to engineering directly?", a: "Start with support for technical issues and sales for plan or Enterprise questions. They will involve other functions when that is the best way to resolve your request. Enterprise plans include onboarding, which involves working with our team on your setup." },
      { q: "How should we divide backup responsibilities internally?", a: "Name owners for configuration, alert response, restore testing and access review. One person can hold several roles on a small team. Reflect those responsibilities in per-role permissions and review them whenever someone joins, changes role or leaves." }
    ]
  },

  "/about/locations": {
    sections: [
      {
        heading: "Questions to ask about data location",
        body: [
          "If data location matters to your organization, prepare precise questions before speaking to any backup vendor. Ask where backup copies are stored, whether that location is fixed or chosen per account, and where the platform's own application data is held. Ask how storage targets you configure, such as your own cloud storage, affect where copies end up.",
          "As general practice, also ask how location would be communicated if it changed, and get the answers in writing for your records. Data Safeguard lists Google Drive and DigitalOcean as storage targets in the app; for the details that apply to your account and plan, ask sales. Clear, written answers make internal approvals and later audits much simpler."
        ],
        bullets: [
          "Where are backup copies stored?",
          "Is location fixed or selectable?",
          "How do configured storage targets affect location?",
          "How would a change be communicated?"
        ]
      },
      {
        heading: "Working across regions and time zones",
        body: [
          "Teams spread across locations face a practical backup challenge: cron schedules run at specific times, and what is quiet overnight for one office may be peak hours for another. When setting schedules, think about when each source is least busy and when the people who respond to alerts are working. A failure email at 3am is less useful if nobody sees it until the next afternoon.",
          "Because the platform is web-based, members can work from anywhere, and per-role permissions apply wherever they are. It is still worth agreeing who covers alerts in each time zone and documenting that arrangement. Pair it with the weekly digest so that anything missed during the week is caught at a predictable point."
        ]
      },
      {
        heading: "Corporate details for contracts and invoices",
        body: [
          "Finance and legal teams often need registered company details rather than an office to visit. Typical requests include the legal entity name, a registered address for contracts and invoices, and tax-related details. These are reasonable requests and are best handled directly rather than through a public page, so the right information goes to the right person.",
          "When asking, state the purpose, such as supplier onboarding, a purchase order or a contract review, and the format your system needs. If your organization uses a supplier portal, mention it. Sending a single, complete request through the contact page or the location contact route usually resolves these questions in one exchange."
        ]
      }
    ],
    faqs: [
      { q: "Can I choose where my backups are stored?", a: "Google Drive and DigitalOcean appear as storage targets in the app. For what applies to your account, including location details, ask sales and request the answer in writing so it can be kept with your vendor assessment records." },
      { q: "How should we schedule backups across time zones?", a: "Schedule each source for its quietest period and make sure someone who can respond to alerts is working when jobs run. Agree alert coverage across offices, and use the weekly digest as a regular check for anything missed." },
      { q: "How do I request company details for supplier onboarding?", a: "Send one request through the contact page or location contact route, stating the purpose, the details your system needs and any supplier portal involved. Complete requests are easier to route and are usually resolved faster." }
    ]
  },

  "/about/awards-and-recognition": {
    sections: [
      {
        heading: "Why badges can mislead backup buyers",
        body: [
          "Awards and rankings often measure things that matter less for backup than for other software: visibility, design, growth or popularity among reviewers. None of these tells you whether a job will run at 2am next Tuesday, whether a failure will be noticed, or whether a restore will work. A backup decision is ultimately about reliability and protection, which badges rarely test directly.",
          "Some recognition is also pay-to-enter or based on small samples, and the criteria are not always published. As general good practice, treat any badge, from any vendor, as a starting point for questions rather than as evidence. Ask what was assessed, by whom, when, and whether it still applies to the product you would actually be buying."
        ],
        bullets: [
          "What exactly was assessed?",
          "Who assessed it, and were they independent?",
          "When was it awarded, and is it still current?",
          "Does it apply to the product and plan you would use?"
        ]
      },
      {
        heading: "Evidence you can gather yourself",
        body: [
          "The strongest evidence about a backup platform is evidence from your own environment. Over a trial period, keep a simple log: how many scheduled jobs ran, how many failed, how quickly you were told, how long a practice restore took and whether it produced usable data. Those figures are specific to your sources and your team, which makes them more relevant than any general award.",
          "On Data Safeguard, Backup History, failure emails, the weekly digest and the audit log provide most of this record automatically. Combine them with notes from a practice restore using the Restore Guide. The result is a short internal report you can share with decision-makers, built from facts you observed rather than claims you were shown."
        ]
      },
      {
        heading: "How independent review fits in",
        body: [
          "Independent reviews and assessments can be valuable when their scope is clear. Security questionnaires, your own penetration testing arrangements where agreements permit, and reviews by your compliance team all produce evidence tailored to your obligations. Data Safeguard does not claim certifications, so your review should focus on the verified features and the answers our team provides.",
          "If your organization requires specific documentation, raise it with sales early in the evaluation rather than at the end. Knowing your requirements up front lets us say honestly what can and cannot be provided, which saves time on both sides and avoids surprises late in a procurement process."
        ]
      }
    ],
    faqs: [
      { q: "Should a lack of awards worry us?", a: "Not by itself. Awards rarely test backup reliability. Judge any vendor on whether jobs run and verify, how data is encrypted and isolated, how access is logged and whether restores work. A trial on your own sources gives better evidence than badges." },
      { q: "What should we record during a trial?", a: "Log scheduled runs, failures, how quickly alerts arrived, how long a practice restore took and whether the restored data was usable. Backup History, alerts, the weekly digest and the audit log supply most of this, and notes from a restore complete it." },
      { q: "Can you complete our security questionnaire?", a: "Ask sales early in your evaluation and share the questionnaire or its requirements. We will answer based on verified features and tell you plainly where something is not claimed, such as certifications, so your review rests on accurate information." }
    ]
  },

  "/products": {
    sections: [
      {
        heading: "How the capabilities work together in one job",
        body: [
          "It is easier to understand the platform by following a single job rather than reading capabilities one by one. A cron schedule on a Project triggers the job. The stored credential, encrypted on entry and write-only, is used to reach the source. The copy is encrypted at rest with AES-256-GCM and stored within your organization's isolated environment, then verified automatically.",
          "The result is recorded in Backup History. If the job failed, an email alert goes out. Over time, retention prunes older snapshots so storage stays lean, and storage-quota warnings flag when you are approaching your plan's limit. Any change someone makes to the schedule or retention along the way is captured in the audit log, and reports summarise the whole picture."
        ],
        bullets: [
          "Schedule triggers the job",
          "Encrypted, write-only credential reaches the source",
          "Copy encrypted at rest and verified",
          "History, alerts, retention and audit record the outcome"
        ]
      },
      {
        heading: "Choosing a plan by working backwards",
        body: [
          "A reliable way to choose a plan is to count what you actually need to protect. List every database you intend to back up, estimate how much storage your retention policy will require, and count the people who need access. Compare those numbers with plan limits, leaving some room for growth, rather than starting from price and hoping it fits.",
          "Storage depends heavily on retention. Keeping many snapshots of a large database uses far more space than keeping a few, so decide retention first and then estimate storage. If you are unsure, starting on the Free plan with a representative source gives you real data on size, and storage-quota warnings will tell you when you are approaching a limit."
        ]
      },
      {
        heading: "Common setup mistakes to avoid",
        body: [
          "A few mistakes come up repeatedly with any backup platform. One is putting every source into a single Project, which forces one schedule and one retention policy onto data with very different needs. Another is setting retention so short that a problem discovered a week later has no clean copy to restore from, or so long that storage fills unexpectedly.",
          "Other common mistakes are giving every member the broadest role, sending alerts to an address nobody monitors, and never practising a restore. Each is easy to fix at setup and harder to fix during an incident. Spending an hour reviewing Projects, retention, roles and alert recipients before going live is one of the most valuable things a team can do."
        ]
      }
    ],
    faqs: [
      { q: "How do I estimate how much storage I need?", a: "Decide retention first, then multiply the approximate size of each backup by the number of snapshots you will keep, and add room for growth. Running a representative source on the Free plan gives real sizes, and storage-quota warnings flag when you approach a limit." },
      { q: "Should each database have its own Project?", a: "Not necessarily, but sources with different change rates or recovery needs usually benefit from separate Projects, because each Project has its own cron schedule and retention policy. Group sources that share the same requirements and separate those that do not." },
      { q: "Where can I see whether a job succeeded?", a: "Backup History records each run. Failures also trigger an email alert, the weekly digest summarises activity, and reports and scheduled reports give a broader view for team leads or reviewers who do not use the app every day." }
    ]
  },

  "/services": {
    sections: [
      {
        heading: "Preparing for an onboarding conversation",
        body: [
          "Whether you are on Enterprise with onboarding included or simply asking for advice, preparation makes the conversation far more productive. Bring a list of sources with their types and approximate sizes, a rough view of how often each changes, and any requirements for how long copies must be kept. Note who in your team will own configuration, alerts and restore testing.",
          "It also helps to bring your constraints: identity provider requirements if you need SSO/SAML, any data location questions, and internal approval steps that must happen before go-live. With that information, the discussion can focus on decisions rather than discovery, and you will leave with a setup plan that reflects your real environment."
        ],
        bullets: [
          "Inventory of sources, types and sizes",
          "Expected change rates and retention needs",
          "Named owners for configuration, alerts and restores",
          "Identity, location and approval constraints"
        ]
      },
      {
        heading: "A step-by-step self-serve implementation",
        body: [
          "Teams implementing on their own can follow a simple sequence. Start with one non-critical source in a test Project to learn how scheduling, Backup History and alerts behave. Next, design your Projects around recovery needs, set schedules based on how much data you can afford to lose, and choose retention based on how far back you may need to restore.",
          "Then invite members with appropriate roles, confirm failure alerts reach people who will act on them, and set up the weekly digest or scheduled reports for anyone who needs a summary. Finally, practise a restore of at least one important source using the Restore Guide. Only once that restore succeeds should you consider the implementation complete."
        ]
      },
      {
        heading: "Knowing when to ask for help",
        body: [
          "Self-serve works well for most setups, but some situations justify a conversation. These include a large number of sources moving at once, strict requirements on retention or data location, complex team structures with many roles, or a need for formal commitments such as an SLA. In those cases, talking to sales early avoids rework later.",
          "Ask for help too if something in your setup feels uncertain, such as whether a schedule is frequent enough or whether retention leaves enough history. As general practice, it is better to raise a question before an incident than to discover the answer during one. Support and sales will tell you honestly what assistance is available on your plan."
        ]
      }
    ],
    faqs: [
      { q: "What should we prepare before onboarding?", a: "Prepare an inventory of sources with types and sizes, expected change rates, retention requirements, named owners for configuration, alerts and restores, and constraints such as SSO/SAML, data location questions and internal approval steps. This keeps the discussion focused on decisions." },
      { q: "When is our implementation finished?", a: "When important sources run on deliberate schedules, retention is set, members have appropriate roles, alerts reach people who act on them, and at least one practice restore has succeeded using the Restore Guide. Until a restore works, the setup is not yet proven." },
      { q: "Can you review a setup we built ourselves?", a: "Describe what you would like reviewed to support or sales, along with your plan. We will tell you honestly what help is available. For Enterprise customers, onboarding is included, and the scope is agreed as part of the contract." }
    ]
  },

  "/solutions": {
    sections: [
      {
        heading: "Diagnosing which problem you actually have",
        body: [
          "Teams sometimes arrive believing they have one problem and discover another. A team that asks about database backup may really be struggling with ownership, because existing backups run but nobody watches them. A team asking about audit may find their real gap is that no restore has ever been tested. Diagnosing accurately saves effort and points you to the right solution.",
          "A few questions help. Do backups exist for every critical source? Would you know within a day if one failed? Can you say who changed a backup setting last month? Have you restored from a backup recently? A 'no' to any of these indicates where to begin, and often more than one solution on this page applies at once."
        ],
        bullets: [
          "Coverage: does every critical source have a backup?",
          "Visibility: would you know about a failure within a day?",
          "Accountability: can you trace changes to a person?",
          "Recoverability: have you tested a restore recently?"
        ]
      },
      {
        heading: "Combining solutions as you grow",
        body: [
          "Solutions rarely stay separate for long. A startup that begins with database backup soon adds GitHub repositories. An agency that starts by isolating clients later needs evidence for a client's audit. Because all of these run on the same platform, combining them does not mean adding new tools; it usually means adding Projects, members and reports to an existing organization.",
          "As you combine solutions, revisit your structure. Projects that made sense for a few sources may need splitting as requirements diverge. Roles granted early may be broader than necessary. A periodic review of Projects, retention, roles and reports keeps the setup aligned with how your team now works, rather than how it worked when you started."
        ]
      },
      {
        heading: "Mistakes that undermine each solution",
        body: [
          "Each solution has a typical way of going wrong. Database backups fail quietly when a password is rotated and nobody updates the stored credential, so make credential changes part of your rotation process. Repository backups lose value if retention is too short to catch an accidental deletion noticed weeks later. Isolation weakens if members are given access across clients they do not serve.",
          "Audit preparation fails most often through timing: evidence is gathered only when an auditor asks. As general practice, set up scheduled reports and review the audit log regularly so the record already exists. In every case, a practice restore remains the single best check that a solution is actually working."
        ]
      }
    ],
    faqs: [
      { q: "How do I know which solution to start with?", a: "Ask four questions: does every critical source have a backup, would you know about a failure within a day, can you trace changes to a person, and have you tested a restore recently. Start with whichever answer is 'no' and has the highest impact." },
      { q: "What happens to backups when we rotate a database password?", a: "Jobs using the old credential will fail and trigger a failure email. Make updating the stored credential part of your rotation process. The new credential is encrypted on entry and write-only, like the original." },
      { q: "How can we be ready for an audit before it is announced?", a: "Set up scheduled reports, review the audit log regularly and keep Backup History consistent. Record practice restores too. Evidence collected continuously is more convincing than evidence gathered in a hurry, though your compliance team should confirm what your obligations require." }
    ]
  },

  "/customers": {
    sections: [
      {
        heading: "How needs change as a team grows",
        body: [
          "Backup needs tend to change in predictable stages. At first, the priority is simply having scheduled, verified copies of a few databases without hiring anyone to manage them. As the team grows, more sources appear, more people need access, and the questions shift toward visibility: which jobs failed, who changed what, and how close storage is to its limit.",
          "Later, accountability and identity matter more. Larger teams want consistent roles, sign-in through their identity provider and evidence for reviewers. Plans reflect those stages, from Free through Pro and Business to Enterprise with SSO/SAML, SLA and onboarding. Knowing which stage you are in helps you configure for today without boxing yourself in for tomorrow."
        ],
        bullets: [
          "Early: scheduled, verified copies with minimal effort",
          "Growing: visibility through alerts, digests and reports",
          "Established: consistent roles, identity integration and evidence"
        ]
      },
      {
        heading: "What different teams should configure first",
        body: [
          "Small teams should configure failure alerts before anything else, because with few people the risk is that nobody notices a problem. SaaS and engineering teams should design Projects carefully, since separate schedules and retention for each product or environment keep policies sensible. Agencies and service providers should set up separation and roles before onboarding clients, not after.",
          "Whatever the segment, a practice restore belongs near the start. It confirms that the whole chain works, from schedule to stored copy to usable data. As general practice, repeat it after major changes, such as moving a database or changing its version, because those are the moments when restores are most likely to surprise you."
        ]
      },
      {
        heading: "Talking to us about your segment",
        body: [
          "If your organization does not fit neatly into a segment described here, that is common and not a problem. Describe your situation to sales: the sources you run, how many people need access, any separation requirements between teams or clients, and what evidence you need to produce. That description is more useful to us than a label.",
          "Sales can then suggest a plan and an approach to structuring Projects and roles. If you are not ready to talk, the use-case and industry pages describe general scenarios, and the Free plan lets you explore the workflow with up to 3 databases, 10 GB and 3 members without a credit card."
        ]
      }
    ],
    faqs: [
      { q: "What should a small team set up first?", a: "Failure alerts, sent to someone who will act on them. With few people, the biggest risk is an unnoticed failure. Then add a sensible retention policy and practise one restore so you know the full chain works before you depend on it." },
      { q: "How should an agency structure client backups?", a: "Plan separation and roles before onboarding clients. Keep clients clearly separated, give members access only to the clients they serve, and use the audit log to review changes. Ask sales which plan fits your number of databases, storage and members." },
      { q: "We do not fit any segment. Is the platform still suitable?", a: "Quite possibly. Segments are only a guide. Describe your sources, access needs, separation requirements and evidence needs to sales, or try the workflow on the Free plan to see whether it fits before committing to anything." }
    ]
  },

  "/case-studies": {
    sections: [
      {
        heading: "What taking part involves, step by step",
        body: [
          "Taking part in the programme follows a simple sequence. First, you contact us with a short description of your use case and what you are comfortable sharing. Next, we agree on scope, including whether the study will name your organization or describe it by segment only. Then a conversation covers your setup, the decisions you made and what you learned.",
          "We draft the study from that conversation and send it to you for review. You can correct details, remove anything you are not comfortable with, or withdraw before publication. Only after written approval does a study appear on this page. Throughout, figures appear only if you have measured them and agreed to share them."
        ],
        bullets: [
          "Initial contact and use-case summary",
          "Agree scope and naming",
          "Interview about setup and lessons",
          "Draft, review and written approval"
        ]
      },
      {
        heading: "Preparing material for a useful study",
        body: [
          "The most useful case studies are concrete. Before an interview, it helps to gather notes on what your backups looked like before, which sources you connected, how you structured Projects, and why you chose your schedules and retention. Note any incidents or near misses that shaped your approach, if you are comfortable discussing them.",
          "If you have measured anything, such as how often failures occurred or how long a practice restore took, bring the figures and say how they were measured. Make sure you have internal permission to share before the interview, particularly if your organization has a communications or legal review process. Sorting this out early prevents delays at the approval stage."
        ]
      },
      {
        heading: "Using case studies well when they appear",
        body: [
          "When studies are published, read them for the decisions rather than the outcome. How did the team decide on Project structure? Why that retention period? How do they handle alerts and restore testing? Those choices transfer between organizations far better than headline results, which depend heavily on each team's starting point.",
          "As general good practice, treat any vendor case study as one input among several. Compare it with your own trial results, your requirements and the documented features. A study from a team similar to yours can help you plan, but your own practice restore remains the evidence that matters most."
        ]
      }
    ],
    faqs: [
      { q: "How long does the case study process take?", a: "We have not set a fixed timeline, because it depends on scheduling the interview and on your internal review. The steps are contact, agreeing scope, an interview, a draft and your written approval. You can withdraw at any point before publication." },
      { q: "Do we need measured results to take part?", a: "No. A study can focus on the setup, decisions and lessons learned. Figures appear only if you have measured them and agree to share them, along with how they were measured. Qualitative accounts can be just as useful to readers." },
      { q: "Should we involve our legal or communications team?", a: "If your organization has a review process for public statements, yes, and early. Getting internal permission before the interview avoids delays and changes at the approval stage, and helps you decide whether to be named or described by segment only." }
    ]
  },

  "/testimonials": {
    sections: [
      {
        heading: "How the testimonial process works",
        body: [
          "If you offer a testimonial, the process is straightforward. You send your comments in your own words through the contact page. We confirm how you would like to be identified, whether by name and organization, by role only, or not at all. If we suggest any edit for length or clarity, we send the exact wording back to you for approval.",
          "Nothing is published until you approve it in writing. Once published, the testimonial stays only as long as you are happy with it; if you ask us to remove it, we will. We also keep a record of the approval, so it is always clear that the words on the page are ones you agreed to."
        ],
        bullets: [
          "Send comments in your own words",
          "Choose how you are identified",
          "Approve any edits in writing",
          "Withdraw at any time"
        ]
      },
      {
        heading: "Feedback that helps more than praise",
        body: [
          "Not all useful feedback belongs on a testimonials page. Some of the most valuable messages describe something confusing, a setup that took longer than expected, or an alert that did not make sense. That kind of feedback shapes the product directly, and we treat it as just as welcome as praise.",
          "When sending feedback, be specific: which part of the app, what you expected, and what happened instead. If it relates to a particular job, mention the Project and when it occurred, but never include credentials or backup contents. Specific feedback is much easier to act on than general impressions, whether positive or negative."
        ]
      },
      {
        heading: "Reading testimonials critically anywhere",
        body: [
          "As general good practice, read any vendor testimonial with a few questions in mind. Is the person identifiable, or at least described in a way that suggests a real organization? Does the quote describe something specific, or only general enthusiasm? Does the testimonial relate to the capability you care about? Specific, attributable comments are more informative than anonymous superlatives.",
          "Testimonials are also a snapshot. Products and teams change, so a comment from long ago may not reflect the current experience. For backup in particular, nothing replaces checking the essentials yourself: scheduled runs, failure alerts, access controls and a successful practice restore."
        ]
      }
    ],
    faqs: [
      { q: "How will I be identified in a testimonial?", a: "You choose: by name and organization, by role only, or anonymously if appropriate. We confirm your preference before drafting anything, and we publish only the wording and identification you approve in writing. You can change your mind and ask for removal later." },
      { q: "Is negative feedback welcome?", a: "Yes. Critical feedback about confusing screens, slow setup or unclear alerts is often the most useful. Be specific about where it happened and what you expected. Never include credentials or backup contents when sending feedback." },
      { q: "How should I judge testimonials from any vendor?", a: "Look for identifiable sources, specific detail and relevance to the capability you need, and consider how recent they are. Then verify the essentials yourself with a trial: scheduled runs, failure alerts, access controls and a practice restore." }
    ]
  },

  "/success-stories": {
    sections: [
      {
        heading: "A good-practice checklist for backup success",
        body: [
          "You can measure your own success against a short checklist without waiting for anyone else's story. Every critical source is covered by a scheduled job. Each Project has a retention policy chosen deliberately. Failure emails go to someone who acts on them, usually within a working day. Storage stays within plan limits, helped by retention pruning and quota warnings.",
          "Beyond the mechanics, success means people and evidence. Members hold roles that match their responsibilities, and access is reviewed when people change roles or leave. The audit log is checked periodically, the weekly digest or scheduled reports are read, and at least one restore of an important source has been practised recently with the Restore Guide."
        ],
        bullets: [
          "All critical sources scheduled",
          "Deliberate retention per Project",
          "Alerts acted on promptly",
          "Roles reviewed and audit log checked",
          "A recent, successful practice restore"
        ]
      },
      {
        heading: "Signs that success is slipping",
        body: [
          "Backup setups decay gradually, so it helps to know the warning signs. A rising number of failures in Backup History, or failures that remain unresolved for days, suggest that alerts are being ignored. Repeated storage-quota warnings suggest retention no longer matches data growth. New databases that never made it into a Project suggest coverage has fallen behind.",
          "Other signs are human. Former team members still listed under Members, nobody sure who reads the weekly digest, or a restore that has not been tested in a long time. None of these is a crisis on its own, but each one weakens the chain. Catching them early, during a regular review, keeps a quiet backup history genuinely quiet."
        ]
      },
      {
        heading: "Writing your own internal success story",
        body: [
          "Even if you never share it publicly, writing a short internal account of your backup setup is valuable. Describe what you protect, how Projects are organised, why schedules and retention were chosen, who owns which responsibilities, and when restores were last tested. Include what went wrong along the way and what you changed as a result.",
          "This document helps new team members understand the setup quickly, supports internal reviews and audits, and gives you a baseline to measure improvement against. Update it after significant changes or incidents. If you later decide to share your experience publicly, it also makes the case study process far easier."
        ]
      }
    ],
    faqs: [
      { q: "What are early signs our backup practice is slipping?", a: "Unresolved failures in Backup History, repeated storage-quota warnings, new sources missing from Projects, former members still holding access and restores that have not been tested for a long time. Each is easy to fix if caught during a regular review." },
      { q: "Should we document our backup setup internally?", a: "Yes. A short internal account of sources, Project structure, schedules, retention, owners and restore tests helps onboarding, reviews and audits. Update it after significant changes or incidents, and it becomes a baseline for measuring improvement over time." },
      { q: "Can success be measured on the Free plan?", a: "Yes. The checklist on this page applies on any plan. With up to 3 databases, 10 GB and 3 members, you can run scheduled jobs, act on alerts, review the audit log and practise a restore to judge the outcome for yourself." }
    ]
  }
};
