import type { Extra } from "../../types";

export const extra: Record<string, Extra> = {
  "/feedback": {
    sections: [
      {
        heading: "Writing feedback step by step",
        body: [
          "Start by writing one sentence that names the goal you had, such as restoring last night's PostgreSQL backup into a staging server or checking that a weekly GitHub job ran. Then describe the path you took through the app, screen by screen, and note the exact point where the experience fell short of what you expected. Keeping the goal and the path separate helps the team tell a missing feature apart from a feature that exists but is hard to find.",
          "Next, add what you did instead. Workarounds are valuable evidence because they show what the need really is and how much effort it costs today. If you exported data by hand, wrote a script around a job, or asked a colleague to check Backup History every morning, say so. Finally, read the message back once and remove anything sensitive, such as hostnames you would rather not share, tokens or connection strings."
        ],
        bullets: [
          "One sentence on the goal",
          "The screens or steps you used",
          "Where it fell short",
          "Your workaround, if any",
          "A final check for secrets before sending"
        ]
      },
      {
        heading: "Feedback about the website and documentation",
        body: [
          "Feedback is not limited to the app. If a guide under /guides skipped a step, a cron example on /cron did not match what you needed, or a glossary entry left you with more questions than answers, that is useful to hear. Documentation problems often cause more lost time than missing features, because people act on the instructions they find.",
          "When reporting a documentation issue, include the page address, the sentence or section concerned and what you think is wrong or unclear. If you found a better explanation elsewhere, describe the idea in your own words rather than pasting copyrighted text. Factual errors about the product are especially helpful to flag, because the site aims to state only published facts and to correct anything that drifts from them."
        ]
      },
      {
        heading: "Common mistakes that make feedback hard to use",
        body: [
          "The most frequent problem is bundling many unrelated points into one long message. It is easier to act on feedback when each idea stands on its own, so consider sending separate notes for separate topics, or at least numbering them. Another common issue is describing a solution without the problem behind it; a specific button request may have a simpler answer once the underlying need is clear.",
          "It also helps to avoid mixing feedback with an urgent problem. If a backup is failing right now, a feedback message is the slow route. Send the problem to support first and, once it is resolved, share any wider thoughts about how the experience could have been smoother. That keeps urgent work moving and still captures the lesson."
        ],
        bullets: [
          "Several unrelated ideas in one message",
          "A proposed solution with no description of the need",
          "Urgent failures sent as feedback instead of support",
          "Screenshots or text that reveal credentials"
        ]
      }
    ],
    faqs: [
      { q: "Can I send feedback about a guide or glossary page?", a: "Yes. Documentation feedback is welcome. Include the page address, the section concerned and what seemed wrong or unclear. Factual errors about the product are particularly useful to report, because the site aims to describe only published facts and to correct anything inaccurate." },
      { q: "Is it useful to send feedback about something that works well?", a: "Yes. Knowing what people rely on helps avoid changing it for the worse. Say which part of the product or site worked well for you and why, for example a clear Backup History view or a helpful alert, so the reason is understood." },
      { q: "Should I send several ideas together or separately?", a: "Separate messages, or at least clearly numbered points, are easier to read and track. Each idea can then be considered on its own merits instead of getting lost inside a longer note about something else." }
    ]
  },

  "/feedback/complaints": {
    sections: [
      {
        heading: "Preparing your complaint before you send it",
        body: [
          "A little preparation makes a complaint quicker to understand. Gather the dates involved, copies or summaries of any earlier messages, and any alert emails or error text connected to the issue. If the complaint concerns billing, note the plan you are on and the charge or invoice you are questioning. If it concerns a product event, note the project and source affected.",
          "Write the timeline in order, as short factual statements, before adding how the situation affected you. Separating facts from impact helps whoever reviews the complaint establish what happened first, and then weigh what an appropriate response would be. Keep copies of everything you send so you can refer to it later if you ask for the matter to be looked at again."
        ],
        bullets: [
          "Dates and times, in order",
          "Earlier messages or support conversations",
          "Alert emails or error text, if relevant",
          "Billing references for charge-related complaints",
          "Your own copy of everything sent"
        ]
      },
      {
        heading: "Using in-product records as evidence",
        body: [
          "Data Safeguard keeps several records that can help establish facts. Backup History shows past jobs for a project, the audit log records actions taken within the organization, and Plan & Usage shows where you stand against plan limits. Owners and administrators can review these areas and refer to what they show in a complaint.",
          "Referring to these records is more reliable than recalling events from memory, especially when several team members were involved. If a complaint concerns who changed a setting or when a job last succeeded, quoting the relevant entry gives the reviewer a shared starting point. Do not share credentials or connection strings when doing this; they are write-only in the product and are never needed to investigate."
        ]
      },
      {
        heading: "Keeping a complaint constructive",
        body: [
          "A complaint is most likely to lead to a useful outcome when it is specific about what you are asking for. That might be an explanation, a correction to your account, a change to how something is handled in future, or simply a formal acknowledgement that something went wrong. Stating the outcome makes it easier to judge whether the response has resolved the matter.",
          "It is reasonable to express frustration, but focusing on facts and outcomes helps the process move. If more than one issue is involved, list them separately so none is missed. And if you are still affected by an ongoing technical problem, keep the support conversation open alongside the complaint so the fix is not delayed while the complaint is reviewed."
        ]
      }
    ],
    faqs: [
      { q: "Can a team member complain on behalf of our organization?", a: "Yes. Say in the message that you are writing for your organization, and include the account email and organization name so records can be found. If the complaint concerns account changes, an owner or administrator may be best placed to reference the audit log." },
      { q: "Should I stop using support while a complaint is open?", a: "No. If a technical problem is still affecting you, keep the support conversation going so the issue can be fixed. The complaint deals with dissatisfaction and a formal response; support deals with getting things working again." },
      { q: "What if I am not satisfied with the response?", a: "Under general good practice, you can ask for the matter to be reviewed again. Explain which part of the response you disagree with and why. A formal escalation route has not yet been published, so send the request through /contact." }
    ]
  },

  "/speak-up": {
    sections: [
      {
        heading: "Choosing the right route",
        body: [
          "The speak-up area has several pages because concerns differ. If the matter is about honesty, conflicts of interest or misuse of data, the ethics page fits. If it is about how people are treated at work, the workplace page fits. If it involves wrongdoing that affects others or the public, such as fraud or a serious legal breach, the whistleblowing page fits. If staying unidentified matters most to you, start with the anonymous reporting page.",
          "Do not worry about choosing perfectly. Many concerns touch more than one category, and a concern raised through the wrong route can still be redirected. What matters most is that the concern is raised, described clearly, and sent through a channel that treats it seriously and confidentially."
        ]
      },
      {
        heading: "Preparing to raise a concern",
        body: [
          "Before writing, take a moment to note down what you saw, heard or found, when it happened and who was involved. Write it as soon as you can, while details are fresh, and keep your notes somewhere private. Specific facts make a concern easier to assess than general impressions, though impressions are still worth mentioning if that is all you have.",
          "Think about what you are comfortable sharing about yourself, and whether you want to be contacted again. Avoid collecting evidence in ways that break rules or access systems you are not authorised to use; describe where evidence can be found instead. It is also wise not to discuss the concern widely, both to protect the people involved and to avoid affecting any later review."
        ],
        bullets: [
          "What happened, when and where",
          "Who was involved or witnessed it",
          "Where supporting records can be found",
          "How and whether you want to be contacted"
        ]
      },
      {
        heading: "What happens after a concern is raised",
        body: [
          "Under good practice, a concern is first read to understand what kind of matter it is and how urgent it may be. It is then passed to someone without a conflict of interest, who decides whether more information or a formal investigation is needed. The person who raised it may be asked follow-up questions, and is told as much about progress and outcome as confidentiality allows.",
          "Data Safeguard's formal procedure for these steps has not yet been published, so this describes general practice rather than a commitment. When the speak-up policy is published on this page, it will set out the actual steps that apply."
        ]
      }
    ],
    faqs: [
      { q: "What if my concern fits more than one category?", a: "Choose the route that seems closest and mention that the concern touches other areas. A concern sent through one route can be redirected, so the important thing is to raise it with clear, specific detail rather than to get the category exactly right." },
      { q: "Should I gather evidence before raising a concern?", a: "Note down what you know, but do not access systems or records you are not authorised to use. Describe where relevant evidence can be found instead. A good-faith concern can be raised without proof, and reviewers can follow up on what you describe." },
      { q: "Can I talk to someone before deciding to report?", a: "You can send an initial message through /contact asking about the process before sharing details. Independent advice from a legal adviser or a public advice body can also help you understand your options before you decide how to proceed." }
    ]
  },

  "/speak-up/anonymous-reporting": {
    sections: [
      {
        heading: "Protecting your identity when you write",
        body: [
          "Even when a channel does not record who sent a report, the content can reveal the author. Details such as a conversation only two people were in, a document only you received, or a distinctive writing style may make you identifiable. Before sending, read the report as if you were the person it concerns and ask whether anything would point to you.",
          "You can balance this by describing events in a way that keeps the facts but removes unnecessary personal markers. For example, describe what was said rather than exactly how you came to hear it, if that is not essential. Where a detail would identify you but is essential to the concern, consider whether a confidential report, where your identity is protected but known to a few people, would serve you better."
        ],
        bullets: [
          "Remove details only you would know, if not essential",
          "Avoid using a work device or account if that concerns you",
          "Check attachments for names or metadata",
          "Consider confidential reporting as an alternative"
        ]
      },
      {
        heading: "Making an anonymous report actionable",
        body: [
          "Because investigators may not be able to ask you questions, an anonymous report should try to answer them in advance. Think about what someone reviewing it would ask: what exactly happened, how you know, whether it is still happening, and where records might be found. Answering these in the first message makes it far more likely the concern can be assessed properly.",
          "If a future anonymous channel offers a reference code or a way to check back, use it. Returning to answer follow-up questions keeps your identity hidden while giving reviewers what they need. Until such a channel is published here, remember that the current contact form asks for a name and email, so it is not an anonymous route."
        ]
      },
      {
        heading: "Deciding between anonymous and confidential",
        body: [
          "Anonymity suits situations where you fear being identified at all, even by the people handling the report. Confidential reporting suits situations where you are willing for a small number of people to know who you are, in return for easier follow-up and the chance to be told about the outcome. Neither choice is wrong.",
          "Some people start anonymously and later decide to identify themselves once they are more comfortable with how the matter is being handled. Others prefer to make a confidential report from the outset. If you are unsure, independent advice can help you weigh the protections available where you live or work."
        ]
      }
    ],
    faqs: [
      { q: "Can the content of my report identify me?", a: "Yes, it can. Details that only you would know, attachments with metadata or a recognisable writing style may point to you. Read your report back before sending and remove any identifying detail that is not essential to understanding the concern." },
      { q: "Can I start anonymously and identify myself later?", a: "In many reporting processes, yes. Some people do this once they feel more comfortable. Data Safeguard has not yet published an anonymous channel, so check this page for details of how that would work once one is in place." },
      { q: "Is the contact form a safe anonymous option?", a: "No. The contact form asks for a name and email, so it is not anonymous. It can be used for confidential reporting, where your identity is known but protected. Consider external bodies or independent advice if anonymity is essential for you." }
    ]
  },

  "/speak-up/ethics-concerns": {
    sections: [
      {
        heading: "Recognising an ethical grey area",
        body: [
          "Many ethical concerns start as a feeling that something is not quite right rather than a clear breach. Useful questions to ask yourself include whether the action would be comfortable to explain openly to customers, whether it benefits someone personally at the expense of others, and whether it relies on information or access that was given for a different purpose.",
          "If the answer to any of these is uncomfortable, it is worth raising. Grey areas are exactly where a second view helps, and a good reporting process welcomes questions as well as allegations. You can frame your message as a request for guidance if you are not sure a problem exists, which can feel easier than making an accusation."
        ],
        bullets: [
          "Would this be comfortable to explain openly?",
          "Does someone gain personally at others' expense?",
          "Is information or access being used for a different purpose?",
          "Is anything being hidden or left unrecorded?"
        ]
      },
      {
        heading: "Concerns involving data and access",
        body: [
          "For a backup service, examples of data-related concerns might include someone trying to obtain source credentials they do not need, requests to bypass role permissions, pressure to download backups for purposes unrelated to the customer's instructions, or suggestions to switch off or avoid recorded activity. Each of these could indicate misuse even if no harm has yet occurred.",
          "The product's design helps here: credentials are write-only, roles control who can act, and an activity log records actions within each organization. Customers who suspect misuse within their own organization can review their audit log as a first step. Anyone who sees a pattern that suggests misuse should still raise it, because technical controls work best alongside people willing to speak up."
        ]
      },
      {
        heading: "Describing the concern clearly",
        body: [
          "Write down what you observed in plain language, separating what you saw directly from what you were told and what you suspect. That distinction helps whoever reviews the concern decide how to proceed and avoids unfairness to people named in it. Include dates, the systems or documents involved, and anyone else who may have relevant knowledge.",
          "If the concern relates to a customer organization, include the organization name and any audit log entries you can legitimately see. Do not send credentials, backup contents or personal data beyond what is needed to describe the concern. A short, factual description is usually more useful than a long account."
        ]
      }
    ],
    faqs: [
      { q: "Can I ask for guidance instead of making a report?", a: "Yes. If you are unsure whether something is a problem, you can describe the situation and ask for a view. Framing it as a question is legitimate and often helps clarify grey areas before they become serious issues." },
      { q: "Should I include backup data as evidence?", a: "No. Describe where relevant records can be found instead of sending backup contents, credentials or more personal data than is needed. Audit log entries you are entitled to view can be referenced to support a concern about data access." },
      { q: "What if the person involved is senior?", a: "Raise the concern anyway. Good practice is that concerns are reviewed by someone independent of the matter, whatever the seniority of the people involved. Mention the seniority so the concern can be routed appropriately." }
    ]
  },

  "/speak-up/workplace-concerns": {
    sections: [
      {
        heading: "Keeping a record of what happened",
        body: [
          "If you are experiencing a workplace problem, a simple private record can make a later conversation much easier. Note the date, what was said or done, who was present and how it affected you. Keep copies of relevant messages where you are entitled to do so. Writing things down soon after they happen keeps the details accurate.",
          "A record is useful whether you decide to raise the issue informally or formally. It helps you describe a pattern, rather than a single incident, when that is what is happening. Store your notes somewhere private and personal, and avoid copying confidential company or customer information into them beyond what is needed."
        ],
        bullets: [
          "Date and time of each incident",
          "What was said or done",
          "Who was present",
          "How it affected you or your work"
        ]
      },
      {
        heading: "Informal and formal routes",
        body: [
          "An informal route usually means a conversation with the person involved or with a manager, aimed at stopping the behaviour and moving on. It can be quick and less stressful, and it suits misunderstandings or minor issues. It is not suitable where you feel unsafe, where the behaviour is serious, or where an informal attempt has already failed.",
          "A formal route means a written concern that is recorded and reviewed under a process. It suits harassment, discrimination, retaliation and any situation where you want a clear outcome. Formal workplace procedures for Data Safeguard are still being prepared, so for now a formal concern can be raised through /contact and marked confidential."
        ]
      },
      {
        heading: "Remote work and wellbeing",
        body: [
          "Workplace concerns are not limited to an office. People who work remotely can experience exclusion, unreasonable contact outside working hours, online harassment or an unsafe home working set-up. These are legitimate concerns and can be raised in the same way as any other.",
          "If you are supporting a colleague who is struggling, encourage them to keep a record and to raise the concern themselves where possible. You can also raise a concern about something you witnessed. Respect their privacy when doing so, and share only what is needed to describe the situation."
        ]
      }
    ],
    faqs: [
      { q: "Can I raise a concern about something that happened to a colleague?", a: "Yes. Witnesses can raise concerns. Describe what you saw and when, respect your colleague's privacy, and where possible let them know you intend to raise it. Sharing only what is needed helps protect everyone involved." },
      { q: "Do remote-work issues count as workplace concerns?", a: "Yes. Online harassment, exclusion, unreasonable contact out of hours or an unsafe home set-up are all workplace matters. Raise them the same way as any other concern, through /contact marked confidential, until formal procedures are published here." },
      { q: "Should I try an informal conversation first?", a: "It depends. An informal conversation can resolve minor issues quickly, but it is not appropriate if you feel unsafe, the behaviour is serious or an earlier attempt failed. In those cases, a formal concern is a reasonable first step." }
    ]
  },

  "/speak-up/whistleblower-procedures": {
    sections: [
      {
        heading: "Before you report: practical steps",
        body: [
          "Start by writing down the facts as you understand them: what the suspected wrongdoing is, when you became aware of it, who appears to be involved and what records might show it. Keep this account private. If you have spoken to anyone else about it, note who and when, as that may matter later.",
          "Do not take or copy material you are not entitled to access, and do not breach confidentiality obligations to gather evidence. Describing where evidence is held is usually enough for an investigation to locate it. If you are unsure what you may lawfully share, independent legal advice before reporting can help protect your position."
        ],
        bullets: [
          "A private written account of the facts",
          "Where relevant records are held",
          "Who else may have knowledge",
          "Independent advice if you are unsure of your rights"
        ]
      },
      {
        heading: "Internal versus external reporting",
        body: [
          "Many frameworks encourage reporting internally first, because it gives an organisation the chance to investigate and put things right quickly. Internal reporting also tends to allow faster follow-up. However, internal reporting is not always appropriate, for example where those involved are in a position to influence the outcome.",
          "External reporting to a regulator or authority may be available and, in some places, protected by law. The rules about which bodies to approach and what protections apply vary by jurisdiction. This page does not set out those rules; it simply notes that raising a concern with Data Safeguard does not prevent you from using external routes."
        ]
      },
      {
        heading: "Security and data protection concerns",
        body: [
          "Some serious concerns relate to security, such as a suspected cover-up of a data incident or deliberate weakening of controls. These can be raised as whistleblowing matters. If you have instead found a technical vulnerability in the product, the responsible disclosure process at /trust/responsible-disclosure is the right route for reporting it.",
          "The difference is between reporting a flaw and reporting conduct. A vulnerability report describes a technical weakness so it can be fixed. A whistleblowing report describes wrongdoing by people, such as concealing a problem. If a situation involves both, it is reasonable to use both routes and mention each in the other."
        ]
      }
    ],
    faqs: [
      { q: "Should I report internally or to a regulator?", a: "Many frameworks encourage internal reporting first, but it is not always appropriate. The available external routes and protections depend on where you are. Independent legal advice can help you decide which route fits your situation before you report." },
      { q: "Is a security vulnerability a whistleblowing matter?", a: "A technical vulnerability belongs at /trust/responsible-disclosure. A whistleblowing report concerns conduct, such as concealing an incident or deliberately weakening controls. If both apply, it is reasonable to use both routes." },
      { q: "Can I copy documents to support my report?", a: "Avoid taking or copying material you are not entitled to access. Describe where evidence is held instead. If you are unsure what you may lawfully share, seek independent legal advice before reporting." }
    ]
  },

  "/support": {
    sections: [
      {
        heading: "A quick triage routine for failed backups",
        body: [
          "When a failure alert arrives, a short routine usually finds the cause. First, read the alert for the project and source involved. Second, open Backup History for that project to see whether the failure is new or has repeated across several runs. Third, check Plan & Usage to rule out a storage or database limit. Fourth, consider recent changes, such as rotated credentials, a moved database or a changed network rule.",
          "Most failures fall into one of a few groups: the source cannot be reached, the saved credentials no longer work, the plan limit has been reached, or something changed on the source side. Identifying the group narrows the fix. If none of these explains the failure, that is the point to contact support with what you have checked."
        ],
        bullets: [
          "Read the alert: which project and source?",
          "Check Backup History: new or repeated?",
          "Check Plan & Usage: near a limit?",
          "Recall recent changes to the source"
        ]
      },
      {
        heading: "Building good support habits into your team",
        body: [
          "Support works best when your team knows who receives failure alerts and who is expected to act on them. Decide which members watch alerts and the weekly digest, and make sure at least one person besides the original set-up owner understands each project. Data Safeguard's member invites and roles make it straightforward to give the right people access.",
          "It is also worth agreeing in advance what counts as urgent. A missed run on a development database may wait; a missed run on a production database may not. Writing this down, even informally, means the person who sees the alert knows whether to fix it later, investigate now or contact support straight away."
        ]
      },
      {
        heading: "Support, backups and data protection in general",
        body: [
          "No support process replaces a sound backup strategy. Scheduled backups with a sensible retention policy, encryption at rest and regular restore rehearsals are what protect your data. Support helps when the system does not behave as expected, but the strongest position is one where problems are noticed early through alerts and confirmed through Backup History.",
          "General good practice is to keep more than one copy of critical data and to test that you can actually restore it. The help centre and source guides explain how to approach this for each supported source, and the restore checklists give a structure for rehearsal."
        ]
      }
    ],
    faqs: [
      { q: "Who in my team should receive failure alerts?", a: "Choose at least one person who can act on them, plus someone who understands each project besides its original owner. Data Safeguard's member invites and roles let you give the right people access so alerts are not missed when someone is away." },
      { q: "How do I know whether a failure is urgent?", a: "Agree in advance which projects are critical. A missed run on production data usually deserves immediate attention, while a development database may wait. Backup History shows whether the failure is isolated or repeating, which also helps judge urgency." },
      { q: "Can support help me design a backup strategy?", a: "The help centre, source guides and /cron are the best starting points for strategy. For questions about plans or an Enterprise agreement with onboarding, contact sales. Support is mainly for when the product is not behaving as expected." }
    ]
  },

  "/support/help-centre": {
    sections: [
      {
        heading: "Finding answers quickly",
        body: [
          "The fastest way to use the help centre is to start from the task rather than the product area. If you want to protect a new database, go to the guide for that source. If you want to know how often to run jobs, go to /cron. If you need data back, go straight to the restore resources. If a word is confusing, go to /glossary.",
          "When a guide does not match your situation exactly, look for the closest one and adapt it. Most backup concepts, such as schedules, retention and restore checks, apply across sources even when the connection details differ. If you still cannot find an answer, note which pages you checked when you contact support, so they do not send you back to the same place."
        ],
        bullets: [
          "Protecting a new source: /guides",
          "Choosing a schedule: /cron",
          "Getting data back: /product/restore-guide",
          "Understanding a term: /glossary"
        ]
      },
      {
        heading: "A first-week checklist",
        body: [
          "In the first week of using Data Safeguard, it helps to work through a short checklist. Connect one source and create a project. Set a cron schedule and retention policy that reflect how much data loss you can tolerate. Let at least one scheduled job run and confirm it in Backup History. Invite one colleague so that knowledge is not held by a single person.",
          "Then try a restore. Download a backup or follow the restore checklist for your source and bring the data back into a test environment. Doing this early, while nothing is urgent, confirms the backup is usable and shows you the steps you would follow under pressure. Finally, check that failure alerts reach someone who will act on them."
        ],
        bullets: [
          "Connect a source and create a project",
          "Set a schedule and retention policy",
          "Confirm a successful run in Backup History",
          "Invite a colleague",
          "Rehearse a restore into a test environment"
        ]
      },
      {
        heading: "Common setup mistakes",
        body: [
          "A frequent mistake is choosing a schedule based on convenience rather than tolerance for data loss. If losing a day of changes would be serious, a daily backup may not be enough. Another is setting retention so long that storage approaches the plan limit, which can cause jobs to fail later. Plan & Usage helps you keep an eye on this.",
          "Teams also sometimes forget to revisit saved credentials when they rotate passwords on the source. Because credentials in Data Safeguard are write-only, you update them by re-entering the new value. Finally, many teams never test a restore until they need one. A short rehearsal is the single most useful habit the help centre can encourage."
        ]
      }
    ],
    faqs: [
      { q: "What should I do in my first week?", a: "Connect a source, set a schedule and retention policy, confirm a successful run in Backup History, invite a colleague and rehearse a restore into a test environment. Check that failure alerts reach someone who will act on them." },
      { q: "My source is not exactly like the guide. What now?", a: "Use the closest guide and adapt it. Concepts such as scheduling, retention and restore checks apply across sources. If you remain stuck, contact support and mention which help pages you have already read." },
      { q: "Why might jobs start failing after a few weeks?", a: "Common causes include storage approaching the plan limit because of long retention, or rotated source credentials that need re-entering. Check Plan & Usage and your saved connection before contacting support." }
    ]
  },

  "/support/contact-support": {
    sections: [
      {
        heading: "A template for your first message",
        body: [
          "Structuring your message the same way each time saves effort for everyone. Open with a one-line summary, such as daily MySQL job failing since this morning. Follow with the organization, project and source, then the time the problem started and how often it has happened. Paste the exact error text, and list what you have already checked.",
          "End with the outcome you need and how urgent it is. If you are blocked from restoring production data, say so plainly. If the issue is an annoyance that can wait, say that too. Clear urgency helps your message be read in the right context and avoids unnecessary back and forth."
        ],
        bullets: [
          "Summary line",
          "Organization, project and source",
          "Start time and frequency",
          "Exact error text",
          "What you have checked",
          "Outcome needed and urgency"
        ]
      },
      {
        heading: "What happens after you contact support",
        body: [
          "After your message is received, it will usually be read for the details needed to understand the problem. If something is missing, expect a follow-up question, which is why a complete first message helps. Investigation may involve looking at the product behaviour you describe and suggesting changes to your configuration or source.",
          "While you wait, keep an eye on Backup History in case the next scheduled run behaves differently, and note any new error text. If the situation becomes more urgent, for example because a restore is now needed, reply in the same conversation rather than starting a new one so the history stays together. Response times are not published for non-Enterprise plans."
        ]
      },
      {
        heading: "Sharing information safely",
        body: [
          "Support should never need your passwords, tokens or connection strings, and you should not send them. If an error message contains a hostname or other detail you consider sensitive, you can describe it instead of pasting it. Screenshots are often helpful, but check them for secrets, personal data or unrelated information before attaching.",
          "This mirrors how the product itself treats credentials: they are write-only, so once saved they are never shown back. Keeping secrets out of support conversations follows the same principle. If you suspect a credential has been exposed, rotate it on the source and then re-enter the new value in Data Safeguard."
        ]
      }
    ],
    faqs: [
      { q: "Should I start a new message if the problem changes?", a: "Reply in the same conversation instead. Keeping the history together means anyone looking at it sees the full context, including what has already been tried. Mention clearly if the urgency has changed, for example because you now need a restore." },
      { q: "Can I send screenshots?", a: "Yes, screenshots often help. Check them first for passwords, tokens, connection strings, personal data or unrelated information, and crop or blur anything sensitive before attaching them to your message." },
      { q: "What if I think a credential was exposed?", a: "Rotate it on the source system straight away, then re-enter the new value in Data Safeguard. Credentials are write-only in the product, so you update them by entering the new value rather than editing the old one." }
    ]
  },

  "/contact/contact-sales": {
    sections: [
      {
        heading: "Estimating your needs before the call",
        body: [
          "A few rough numbers turn a general conversation into a specific one. Count the databases, repositories and storage sources you want to protect. Estimate the size of a single backup for each, then think about how many copies your retention policy will keep. That gives a rough total storage figure to compare against plan limits.",
          "Next, list who needs access and what they need to do. Some people will manage projects, others only need to view history or receive alerts. Role-based permissions let you match access to responsibility, so knowing the roles helps choose a plan with enough members. Note any requirement for single sign-on, which is part of Enterprise."
        ],
        bullets: [
          "Number of sources to protect",
          "Approximate backup size per source",
          "Copies kept under your retention policy",
          "People who need access, and their roles",
          "Single sign-on or procurement requirements"
        ]
      },
      {
        heading: "Common questions in evaluations",
        body: [
          "Teams evaluating a backup service tend to ask similar questions: which sources are supported, how schedules and retention work, how data is protected, how access is controlled and how restores are done. The published answers cover MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3 as sources, per-project cron and retention, AES-256-GCM encryption at rest and RBAC with an audit log.",
          "Other questions, such as billing arrangements, procurement paperwork or support terms for a specific plan, are not answered on the website. Bring them to sales directly. It is better to ask than to assume, especially where a contract or security review depends on the answer."
        ]
      },
      {
        heading: "Trying the product alongside the conversation",
        body: [
          "Many teams find it useful to run the Free plan while talking to sales. Free covers 3 databases, 10 GB and 3 members, which is enough to connect a real source, run scheduled jobs, check Backup History and rehearse a restore. That hands-on experience makes the sales conversation more concrete.",
          "If you do this, note anything that surprised you, both positive and negative, and raise it during the call. Questions grounded in real use tend to get clearer answers, and they help confirm whether a paid plan or an Enterprise agreement is the right next step for your team."
        ]
      }
    ],
    faqs: [
      { q: "How do I estimate how much storage I need?", a: "Multiply the approximate size of each backup by the number of copies your retention policy keeps, then add up across sources. Compare the total with plan limits on /pricing. Sales can help refine the estimate for your setup." },
      { q: "Can I try the product before talking to sales?", a: "Yes. The Free plan covers 3 databases, 10 GB and 3 members, enough to test the workflow on a real source. Start at /get-started and bring your observations into the sales conversation." },
      { q: "Who should join an Enterprise conversation?", a: "Include the people who own the backup work, security review and procurement. Involving them early helps cover SSO/SAML, the SLA, onboarding and any questionnaires in one conversation rather than several." }
    ]
  },

  "/contact/media-enquiries": {
    sections: [
      {
        heading: "Making a request easy to answer",
        body: [
          "The most helpful media requests are specific. Instead of asking for general comment on backups, list the exact questions you want answered and how the answers will be used. If you are writing a comparison or a round-up, say which aspects you are covering, such as supported sources, encryption or pricing, so the reply can focus on published facts relevant to your piece.",
          "Include your deadline and the format you prefer, such as written answers or a call. If you are quoting the website, mention the page you are quoting so accuracy can be checked. Requests that are clear from the outset tend to get faster, more useful replies, though response times are not guaranteed."
        ],
        bullets: [
          "Publication and audience",
          "Specific questions, numbered",
          "How the answers will be used",
          "Deadline and preferred format",
          "Pages already referenced"
        ]
      },
      {
        heading: "Accuracy and corrections",
        body: [
          "Data Safeguard aims to describe only published facts, and asks that coverage does the same. Plan details on /pricing, such as Free at $0 and Pro at $49 per month, can be cited as published, but they may change, so it is worth checking the page close to publication. Figures, customer names or certifications that do not appear on the site should not be attributed to the company.",
          "If you notice an inaccuracy in something already published about Data Safeguard, or on this website, please say so through /contact. Corrections are easier to make when the specific statement and its source are identified."
        ]
      },
      {
        heading: "Topics that suit general commentary",
        body: [
          "Beyond the product itself, media and analysts sometimes ask about general backup practice: why restore testing matters, how retention policies balance cost and recovery, or how encryption at rest fits into a wider security approach. These topics are covered in general terms on /learn and /glossary, which can be useful background reading.",
          "Requests for comment on general topics can be sent in the same way. Note that a named spokesperson has not been publicly listed, so please describe the kind of input you need rather than asking for a specific person."
        ]
      }
    ],
    faqs: [
      { q: "Can I cite prices from the website?", a: "Yes, as published on /pricing. Plans and prices can change, so check the page close to your publication date. Please do not attribute discounts, figures or customer claims that do not appear on the site." },
      { q: "How do I request a correction?", a: "Send the specific statement, where it appeared and what you believe is inaccurate through /contact with Media in the subject. Clear references make corrections quicker to review." },
      { q: "Is there background reading on backup practice?", a: "Yes. /learn has longer articles on backup practice and /glossary explains terms such as RPO, RTO, retention policy and encryption at rest. Both are written as general information rather than company statements." }
    ]
  },

  "/contact/partnership-enquiries": {
    sections: [
      {
        heading: "Preparing for a first partnership conversation",
        body: [
          "A first conversation goes further when both sides understand the context. Describe the clients or users you serve, the sources they typically rely on and how backups are handled for them today. If you already manage backups with scripts or another tool, explain what works and what does not, because that shapes how Data Safeguard might fit.",
          "Think about what success would look like for you: saving your team time, offering clients a clearer backup service, or integrating with a platform you build. Being clear about goals helps both sides decide quickly whether a partnership makes sense and what kind. Partner terms have not been published, so the first discussion is exploratory."
        ],
        bullets: [
          "Who your clients or users are",
          "Sources they rely on",
          "How backups are handled today",
          "What success would look like for you"
        ]
      },
      {
        heading: "Structuring multi-client backup work",
        body: [
          "Agencies and service providers often look after many environments with different requirements. One general approach is to keep each client's work clearly separated, apply a schedule and retention policy that reflect that client's needs, and give access only to the people responsible for it. Data Safeguard supports this with per-project cron schedules and retention, role-based permissions and member invites.",
          "Record-keeping matters too. When several team members work across clients, an audit log that records actions helps answer later questions about who changed what. Many service providers also agree with each client how restore requests will be handled, so the steps are clear before they are needed."
        ]
      },
      {
        heading: "Choosing the right route",
        body: [
          "Not every relationship is a partnership. If you want to buy Data Safeguard for your own organization, /contact/contact-sales is the right route. If you want to refer people in exchange for a reward, the affiliate programme at /affiliates/join-the-affiliate-programme may fit. If you want to supply a product or service to Data Safeguard, /vendors/become-a-vendor is the place to start.",
          "Partnership enquiries are best for organisations that will serve others with or alongside the product, or build something that relates to it. If you are unsure which route fits, describe your situation and the enquiry can be redirected."
        ]
      }
    ],
    faqs: [
      { q: "Can I keep each client's backups separate?", a: "Projects carry their own schedules and retention policies, and roles and invites control who can act. Contact sales to confirm the best organizational setup for your clients, since the product is multi-tenant with an isolated database per organization." },
      { q: "What if I am not sure I am a partner or an affiliate?", a: "Describe what you have in mind in your enquiry. Partnerships usually involve serving or building alongside the product, while affiliates refer others. Your enquiry can be redirected if another route fits better." },
      { q: "Should I describe my current backup tooling?", a: "Yes. Explaining how backups are handled today, including scripts or other tools, helps both sides judge how Data Safeguard might fit and what a partnership could improve for your clients." }
    ]
  },

  "/contact/location-contact-information": {
    sections: [
      {
        heading: "Making a location request quickly",
        body: [
          "When you ask for location details, say exactly which detail you need and what it is for. A procurement form might need a registered address, an invoice might need a billing address, and a legal notice needs an address for service. These can differ, so naming the purpose helps the request reach the right person and receive the right answer.",
          "If you have a form to complete, describe the fields it asks for rather than sending the form unprompted. Include your organization name and, if relevant, your plan or the sales conversation the request relates to. This page will be updated once confirmed details are supplied for publication."
        ],
        bullets: [
          "Which detail you need",
          "What it is for",
          "Your organization and plan",
          "Any related sales or legal conversation"
        ]
      },
      {
        heading: "Data residency questions in a security review",
        body: [
          "Security reviewers often ask where data lives, but the useful question is usually more specific: where are backups stored, who can access them and how are they protected? Office location rarely answers these. For Data Safeguard, storage targets in the app include Amazon S3, DigitalOcean and Google Drive, and backups are encrypted at rest with AES-256-GCM.",
          "If your organisation has residency requirements, write them down clearly and ask sales how they apply to your setup. It is also good practice to check the storage provider's own documentation for regional options and to record your decision as part of the review, so it can be revisited later."
        ]
      },
      {
        heading: "Contacting the right team from anywhere",
        body: [
          "Because the service is used online, each enquiry route works the same way wherever you are. Choosing the route that matches your purpose matters more than location. Sales handles plans, procurement and Enterprise agreements; support handles failing jobs and restores; media and partnership pages handle those specific conversations.",
          "If you are in a different time zone from the team, a complete first message reduces the number of exchanges needed. Include everything relevant up front, so a reply can resolve the request rather than ask for more information."
        ]
      }
    ],
    faqs: [
      { q: "Why do you ask what the address is for?", a: "A registered address, billing address and address for service can differ. Knowing the purpose helps your request reach the right person and receive the correct detail, rather than a general answer that may not suit your form or notice." },
      { q: "Does office location affect where my data is stored?", a: "Not necessarily. Backup storage depends on the storage target used, and targets in the app include Amazon S3, DigitalOcean and Google Drive. Ask sales how storage applies to your setup and any residency requirements." },
      { q: "Will these details be published later?", a: "Yes. Once confirmed details are supplied for publication, they will appear here and on /about/locations. Until then, they are available on request through /contact." }
    ]
  },

  "/legal": {
    sections: [
      {
        heading: "Which document answers which question",
        body: [
          "Legal questions usually start from a practical need. If you want to know what you can and cannot do with the service, the terms of service are the relevant document. If you want to know what personal information is collected and why, the privacy policy is relevant. If your organization will back up personal data and needs contractual commitments about processing, ask about the data processing agreement.",
          "Questions about what the website stores in your browser belong to the cookies page. Questions about using the brand or contacting the company formally belong to legal notices. Questions about open-source components used to build the site belong to third-party licences. The summaries on these pages point you to the right request; they do not set out terms themselves."
        ],
        bullets: [
          "Using the service: terms of service",
          "Personal information: privacy policy",
          "Processing customer data: DPA",
          "Browser storage: cookies",
          "Brand and formal contact: legal notices"
        ]
      },
      {
        heading: "Preparing a procurement or legal review",
        body: [
          "If your organization is reviewing Data Safeguard, it saves time to request the documents you need together. A typical review might include the terms of service, privacy policy and DPA, alongside a security questionnaire. Name each document in a single request through /contact/contact-sales and mention any deadline.",
          "As you review, record which version of each document you relied on and when you received it. Legal documents can be updated, and having a dated copy makes later questions easier to answer. The summaries on this site can help orient a reviewer, but decisions should rest on the authoritative text."
        ]
      },
      {
        heading: "How the product's published controls relate",
        body: [
          "Legal documents describe obligations; product controls describe how the service actually works. Reviewers often want both. The published controls include AES-256-GCM encryption at rest, write-only credentials, a dedicated isolated database per organization, role-based permissions and a complete audit log. These are summarised at /trust/security-practices.",
          "These are descriptions of the product rather than legal commitments. If you need a commitment about any of them, ask for it to be addressed in the authoritative documents or, for Enterprise customers, in the custom agreement."
        ]
      }
    ],
    faqs: [
      { q: "Can I request several legal documents at once?", a: "Yes. Name each document in a single request through /contact/contact-sales and mention any deadline. Requesting them together is efficient for procurement and legal reviews, especially when a security questionnaire is also involved." },
      { q: "Are the product security controls legal commitments?", a: "No. They describe how the product works. If you need a commitment about a particular control, ask for it to be addressed in the authoritative documents or, for Enterprise customers, in the custom agreement." },
      { q: "How should I keep track of document versions?", a: "Record which version of each authoritative document you relied on and when you received it. Documents can change, and a dated copy makes later questions about your review much easier to answer." }
    ]
  },

  "/legal/terms-of-service": {
    sections: [
      {
        heading: "Questions to ask when you review the terms",
        body: [
          "When the authoritative terms arrive, it helps to read them with specific questions in mind. Who in your organization is allowed to accept them? What happens to your backups if you change plan, stop paying or close your account? How are changes to the terms communicated? What responsibilities sit with you, such as keeping credentials up to date or monitoring alerts?",
          "For a backup service, it is particularly worth looking at anything that affects your ability to retrieve data. Consider how you would download or restore backups before an account change, and whether your internal processes allow time for that. These are general review questions, not statements of what the terms contain."
        ],
        bullets: [
          "Who can accept the terms for your organization",
          "What happens to backups on a plan change or closure",
          "How changes to the terms are communicated",
          "Which responsibilities sit with you"
        ]
      },
      {
        heading: "Shared responsibility in a backup service",
        body: [
          "As general good practice, any backup arrangement involves responsibilities on both sides. The service runs scheduled jobs and stores backups. The customer typically chooses sources, sets schedules and retention, keeps credentials current, watches alerts and tests restores. Understanding this split helps you read terms realistically.",
          "In Data Safeguard, the customer-side controls include per-project cron schedules and retention policies, write-only credentials that you re-enter when they change, failure alerts, the weekly digest and Backup History. Using these well is part of protecting your data regardless of what the terms say."
        ]
      },
      {
        heading: "Keeping a record of what you agreed",
        body: [
          "Once you accept the authoritative terms, keep a dated copy alongside your other vendor records. Note which plan you are on and, for Enterprise customers, where the custom agreement and SLA are stored. This makes it easier to answer later questions from auditors, finance or new team members.",
          "If your team changes, make sure the new owner of the backup work knows where these records are. Vendor documents that only one person can find become a problem exactly when someone needs them in a hurry."
        ]
      }
    ],
    faqs: [
      { q: "What should I check first in the authoritative terms?", a: "Look for who can accept them, what happens to backups on plan changes or account closure, how changes are communicated and which responsibilities sit with you. These are general review questions, not statements of what the terms contain." },
      { q: "Does using Data Safeguard remove my responsibility for backups?", a: "As general good practice, backup is a shared responsibility. You still choose sources, schedules and retention, keep credentials current, watch alerts and test restores. The authoritative terms set out the actual responsibilities." },
      { q: "Where should I keep the terms once accepted?", a: "Keep a dated copy with your other vendor records, together with your plan details and, for Enterprise customers, the custom agreement. Make sure more than one person on the team knows where it is." }
    ]
  },

  "/legal/privacy-policy": {
    sections: [
      {
        heading: "Website data versus backup data",
        body: [
          "Two different kinds of data are worth separating when thinking about privacy. The first is information you provide to the website or the company directly, such as what you enter in the contact form. The second is the data your organization backs up using the product, which may itself include personal information about your customers or staff.",
          "A privacy policy generally addresses the first kind. The second kind is usually addressed by a data processing agreement, because the service processes that data on your behalf. Knowing which category your question falls into helps you request the right document and ask the right questions."
        ]
      },
      {
        heading: "Exercising privacy rights",
        body: [
          "In many places, individuals have rights over their personal information, such as asking what is held about them, asking for corrections or asking for deletion. How those rights apply depends on the law where you are. The authoritative policy will explain how Data Safeguard handles such requests.",
          "Until that text is published, a request can be sent through /contact. Make it clear what you are asking for and include enough information to identify the records concerned, such as the email address you used. Avoid including more personal data than is needed."
        ],
        bullets: [
          "Say which right you are exercising",
          "Identify the records, for example by email address",
          "Do not include unnecessary personal data",
          "Keep a copy of your request"
        ]
      },
      {
        heading: "Minimising personal data in your backups",
        body: [
          "As general good practice, organisations should think about which personal data they back up and how long they keep it. Retention policies are a practical tool: keeping backups only as long as you need them for recovery limits the amount of personal data held over time. Data Safeguard lets you set retention per project.",
          "Access control matters too. Give access to backup projects only to the people who need it, using role-based permissions, and review the audit log from time to time. These steps support privacy obligations, though they do not on their own make an organisation compliant with any law."
        ]
      }
    ],
    faqs: [
      { q: "Does the privacy policy cover data I back up?", a: "Generally, a privacy policy covers personal information provided to the company directly. Data you back up using the product is usually addressed by a data processing agreement. Business customers can request a DPA at /legal/data-processing-agreement." },
      { q: "How do I ask what personal data is held about me?", a: "Send a request through /contact, stating what you are asking for and the email address you used. The authoritative policy, once published, will explain how such requests are handled." },
      { q: "How can retention policies help with privacy?", a: "Keeping backups only as long as needed for recovery limits how much personal data is held over time. Data Safeguard lets you set retention per project. This supports good practice but does not by itself guarantee compliance." }
    ]
  },

  "/legal/cookies": {
    sections: [
      {
        heading: "Checking what a site stores yourself",
        body: [
          "Most modern browsers let you inspect what a website stores. In the developer tools, a storage or application panel typically lists cookies and local storage for the current site. Looking there on this website, you can confirm what is kept in your browser, such as the theme preference.",
          "This is a useful habit for any site. It shows whether storage matches what a cookie notice says, and it helps you decide which sites you want to clear or block. You do not need to change anything to look; inspecting storage is read-only unless you choose to delete an entry."
        ]
      },
      {
        heading: "Clearing storage step by step",
        body: [
          "To clear the theme preference, open your browser settings and look for privacy or site data options. Find the entry for this website and clear its stored data. The next time you load the site, it will use its default theme, which follows your system setting where supported.",
          "If you use several browsers or devices, each keeps its own local storage, so you will need to clear each separately. Private or incognito windows usually discard stored data when they close, which means a theme choice made there will not be remembered."
        ],
        bullets: [
          "Open browser privacy or site data settings",
          "Find this website's entry",
          "Clear its stored data",
          "Repeat on each browser and device you use"
        ]
      },
      {
        heading: "Why preferences are kept on your device",
        body: [
          "Keeping a theme preference in local storage means the choice stays on your device and is not sent to a server with each request. For a simple display setting, that is a proportionate approach: it remembers what you chose without needing an account or tracking across visits.",
          "The same principle of collecting only what is needed is good practice more widely, including in backup work, where limiting what is stored and who can access it reduces risk. The authoritative policy is available on request if you need the formal position."
        ]
      }
    ],
    faqs: [
      { q: "How can I see what this site stores in my browser?", a: "Open your browser's developer tools and look at the storage or application panel for this site. It lists cookies and local storage entries. Looking is read-only unless you choose to delete something." },
      { q: "Why does my theme reset in a private window?", a: "Private or incognito windows usually discard stored data when they close, so a theme choice made there is not kept. The site then falls back to its default theme, which follows your system setting where supported." },
      { q: "Do I need to clear storage on every device?", a: "Yes. Each browser and device keeps its own local storage, so a preference set on one is not shared with another. Clear site data separately on each one you use." }
    ]
  },

  "/legal/accessibility": {
    sections: [
      {
        heading: "Using the site with assistive settings",
        body: [
          "Several built-in settings can make the site easier to use. Turning on reduced motion in your operating system will reduce animations, because the site respects that setting. Switching between light and dark themes can improve contrast for some readers. Browser zoom enlarges text and layout together, which is often more effective than changing font size alone.",
          "For keyboard users, the Tab key moves forward through links and controls and Shift with Tab moves back, with a visible focus style showing your position. Enter activates links and buttons. If you find a control that cannot be reached or used with the keyboard, that is exactly the kind of barrier worth reporting."
        ],
        bullets: [
          "Reduced motion in your operating system",
          "Light or dark theme",
          "Browser zoom for larger text and layout",
          "Tab and Shift+Tab to move between controls"
        ]
      },
      {
        heading: "What makes a barrier report useful",
        body: [
          "A useful report describes the page address, the task you were trying to complete and what got in the way. Include the browser, operating system and any assistive technology you used, such as a screen reader or magnifier, with versions if you know them. If the problem happens only in certain conditions, such as a particular zoom level, mention that too.",
          "You do not need technical knowledge to report a barrier. A plain description of what you expected and what happened is enough. If you have a suggestion for how it could work better, include it, but it is not required."
        ]
      },
      {
        heading: "Accessibility and technical content",
        body: [
          "Some content on a backup site is technical, such as cron expressions on /cron or code examples in guides. These can be harder to follow with assistive technology, especially when meaning depends on layout or symbols. Where an example is unclear, the surrounding text should explain what it does in words.",
          "If you rely on a screen reader and find a technical page hard to follow, tell us which example caused difficulty. Explaining the same information in another way, or providing it in a different format on request, is often possible."
        ]
      }
    ],
    faqs: [
      { q: "Can I navigate the site using only a keyboard?", a: "The site provides visible focus styles to support keyboard navigation with Tab and Shift+Tab. If you find a control you cannot reach or use with the keyboard, please report it through /contact with the page address." },
      { q: "Are technical examples accessible to screen readers?", a: "Code and cron examples can be harder to follow with assistive technology. Surrounding text aims to explain them in words. If an example is unclear, tell us which one and we will try to provide the information another way." },
      { q: "Do I need technical knowledge to report a barrier?", a: "No. Describe the page, what you were trying to do and what happened. Mentioning your browser and any assistive technology helps, but a plain description is enough to start." }
    ]
  },

  "/legal/legal-notices": {
    sections: [
      {
        heading: "Quoting and referencing site content",
        body: [
          "Brief quotation of site content for commentary, reviews or reporting is usually acceptable when it is accurate and attributed. Name Data Safeguard as the source and, where possible, link to the page quoted. Avoid altering quoted text in a way that changes its meaning, and check that any product details are still current before publishing.",
          "Reproducing whole pages, guides or significant portions of content goes beyond quotation and needs permission. If you want to reuse material more extensively, for example in training or partner documentation, ask through /contact and explain the intended use."
        ],
        bullets: [
          "Quote briefly and accurately",
          "Attribute Data Safeguard and link the page",
          "Check product details are still current",
          "Ask before reproducing larger portions"
        ]
      },
      {
        heading: "Preparing a rights or takedown notice",
        body: [
          "A clear notice helps a rights concern be reviewed. Identify the work you believe is affected and the content on this site you are concerned about, with its page address. Explain why you believe your rights are affected, and say what action you are asking for. If you are acting for someone else, say so.",
          "Keep the notice factual and include contact details for a reply. Because a registered address for service has not yet been published, send the notice through /contact, mark it as a legal notice and ask for the correct address if you need to serve documents formally."
        ]
      },
      {
        heading: "Third-party names and accuracy",
        body: [
          "This site mentions products such as MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3 and Google Drive because Data Safeguard works with them as sources or storage targets. These references describe compatibility; they are not claims of partnership, sponsorship or endorsement.",
          "If you represent one of these companies and believe a reference is inaccurate or uses your mark inappropriately, please tell us with the page address and the specific concern. Corrections are easier to make when the statement in question is identified precisely."
        ]
      }
    ],
    faqs: [
      { q: "Can I quote content from this website?", a: "Brief, accurate, attributed quotation for commentary or reporting is usually acceptable. Link to the page where possible. Reproducing whole pages or large portions needs permission, which you can request through /contact." },
      { q: "What should a takedown notice include?", a: "Identify your work, the content and page address concerned, why you believe your rights are affected, the action you are asking for and contact details. Send it through /contact and mark it as a legal notice." },
      { q: "Why are other companies' products named on the site?", a: "They are named to describe compatibility as sources or storage targets. The names belong to their owners and mention does not imply partnership or endorsement. Report any inaccurate reference with the page address." }
    ]
  },

  "/legal/disclaimer": {
    sections: [
      {
        heading: "Reading Educational Content Alongside Your Own Testing",
        body: [
          "Much of this website explains general backup practice, such as retention choices, restore testing and scheduling with cron expressions. That material describes common industry approaches. It is not advice tailored to your systems, data volumes or recovery objectives. Before relying on any approach in production, test it against your own databases and confirm that the restores you depend on actually work.",
          "Where a page describes Data Safeguard itself, it is limited to published product facts. If something you need is not stated on the site, treat it as unconfirmed and ask through the contact page before you make a decision that depends on it.",
        ],
      },
      {
        heading: "Applying general guidance safely",
        body: [
          "Guides and articles describe common approaches, but environments differ in size, structure and constraints. Before applying any guidance, read it through, identify which steps depend on your setup and try it first somewhere it cannot cause harm, such as a test environment or a copy of the data. Keep a record of what you changed.",
          "This is particularly important for restore steps. Restoring over a live database or repository can overwrite current data. Rehearsing in a separate environment confirms that the steps work for you and that the backup is usable, without risking what is running."
        ],
        bullets: [
          "Read the full guide first",
          "Identify steps that depend on your setup",
          "Test in a non-production environment",
          "Keep a record of changes",
          "Never rehearse a restore over live data"
        ]
      },
      {
        heading: "Examples and illustrations",
        body: [
          "Pages such as /cron include example expressions, and guides may include sample commands or settings. These are illustrations intended to explain a concept. They may need adapting for your time zone, scale or tooling, and should be checked before use rather than copied directly into production.",
          "Where an example uses placeholder names or values, replace them with your own and confirm the result behaves as expected. If an example appears to be wrong, please report it through /feedback so it can be reviewed."
        ]
      },
      {
        heading: "Third-party services and links",
        body: [
          "The site refers to third-party services, such as databases, code hosting and cloud storage providers, because Data Safeguard works with them. Their features, limits and documentation are controlled by those providers and can change independently of this site.",
          "When a task depends on a third-party service, check that provider's current documentation as well. If something described here no longer matches a provider's behaviour, let us know so the page can be updated."
        ]
      }
    ],
    faqs: [
      { q: "Can I copy cron or command examples directly?", a: "They are illustrations and may need adapting for your time zone, scale or tooling. Replace placeholders with your own values and test the result in a safe environment before relying on it in production." },
      { q: "Why test restore steps away from live data?", a: "Restoring over a live system can overwrite current data. Rehearsing in a separate environment confirms the steps and the backup work for you without risking what is running." },
      { q: "What if a third-party provider changes how something works?", a: "Providers control their own features and documentation. Check their current documentation when a task depends on them, and report any mismatch with this site through /feedback so the page can be updated." }
    ]
  },

  "/legal/third-party-licences": {
    sections: [
      {
        heading: "Why open-source acknowledgement matters",
        body: [
          "Open-source projects are built and maintained by communities and individuals who make their work available to others. Acknowledging them is a matter of courtesy as well as, in many cases, a condition of the licence. Many permissive licences require that copyright and licence notices are kept with copies of the software.",
          "For readers, acknowledgement also provides transparency about what a website is built on. Knowing that the site uses Next.js, React, Tailwind CSS and lucide icons helps technically minded visitors understand its foundations and find the original projects."
        ]
      },
      {
        heading: "Reviewing open-source use in your own vendors",
        body: [
          "As general good practice, organisations reviewing a software vendor may ask about open-source components. Typical questions include whether the vendor keeps an inventory of components, how it tracks their licences and how it handles security updates to them. A software bill of materials, where available, can answer much of this.",
          "These questions are reasonable to raise with any vendor, including Data Safeguard. This page covers only the marketing website, so for the app, include the request in your procurement conversation with sales."
        ],
        bullets: [
          "Is there an inventory of components?",
          "How are licences tracked?",
          "How are security updates applied?",
          "Is a software bill of materials available?"
        ]
      },
      {
        heading: "Finding a project's licence yourself",
        body: [
          "Each open-source project publishes its licence, usually in a file named LICENSE at the root of its repository, and in its package metadata. The project's website or repository README often states the licence as well. Reading it there gives you the authoritative text for that project.",
          "Licences can change between versions of a project, so check the version that is relevant to you. If you need confirmation of which versions are used on this site, request it through /contact."
        ]
      }
    ],
    faqs: [
      { q: "Where can I read a project's licence?", a: "Usually in a LICENSE file at the root of the project's repository and in its package metadata. That text is authoritative. Check the version relevant to you, because licences can change between versions." },
      { q: "Can I ask which versions are used on this site?", a: "Yes. Request it through /contact. A full list of third-party components and their licences is available on request." },
      { q: "Is it reasonable to ask a vendor about open-source use?", a: "Yes. Asking about component inventories, licence tracking, security updates and a software bill of materials is common good practice. For the Data Safeguard app, raise these questions with sales." }
    ]
  },

  "/legal/data-processing-agreement": {
    sections: [
      {
        heading: "Preparing your DPA request",
        body: [
          "A DPA review moves faster when your side is prepared. Before requesting the document, identify who will review it, usually someone from legal, privacy or security. Note the kinds of personal data your organization intends to back up, for example customer records in a database or files in cloud storage, and which sources hold them.",
          "It also helps to know your own requirements in advance, such as internal policies on where data may be stored, how long it may be kept and who may access it. Sending these alongside your request lets the conversation focus on how they apply, instead of discovering them part way through."
        ],
        bullets: [
          "Who will review the DPA",
          "Kinds of personal data you will back up",
          "Sources that hold that data",
          "Your internal storage, retention and access requirements"
        ]
      },
      {
        heading: "Mapping your obligations to product settings",
        body: [
          "A DPA sets out commitments, but several outcomes also depend on how you configure the product. Retention policies set per project determine how long backups are kept. Role-based permissions and member invites determine who in your organization can act on backups. The audit log provides a record of actions you can review.",
          "As general good practice, document how you have configured these settings for projects that contain personal data, and review them periodically. That record helps show your own diligence, complements the DPA and makes it easier to answer questions from auditors or data subjects."
        ]
      },
      {
        heading: "Common mistakes in DPA reviews",
        body: [
          "One common mistake is treating the DPA as the whole review. It covers processing commitments, but security questionnaires, terms of service and your own configuration all play a part. Another is reviewing the DPA without first understanding which personal data will be backed up, which makes it hard to judge whether its scope fits.",
          "A third is failing to keep the signed version somewhere accessible. When a question arises later, the team should be able to find the agreed text quickly. Store it with your other vendor records and note when it should be reviewed again."
        ]
      }
    ],
    faqs: [
      { q: "Who should review the DPA in my organization?", a: "Usually someone from legal, privacy or security, ideally working with the person who owns the backup configuration. That combination helps check both the document and how the product will actually be used for personal data." },
      { q: "Does the DPA cover how I configure retention?", a: "The DPA sets out commitments; your configuration also matters. Retention policies are set per project in the product. Document your settings for projects containing personal data and review them periodically alongside the DPA." },
      { q: "Can I send a security questionnaire with the DPA request?", a: "Yes, and it is efficient to do so. Send both through /contact/contact-sales so they can be handled in one conversation. /trust/security-practices summarises the published controls for reference." }
    ]
  }
};
