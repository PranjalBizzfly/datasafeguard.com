import type { Extra } from "../../types";

export const extra: Record<string, Extra> = {
  "/careers": {
    sections: [
      {
        heading: "What a good note of interest looks like",
        body: [
          "A useful note is short and specific. Start with the kind of work you do, such as database administration, backend engineering, security, interface design or customer support, and the problems you enjoy solving. Then say what draws you to backup and data protection in particular. A sentence about a restore you once had to perform, or a backup failure you learned from, often says more than a long list of tools.",
          "Link to public work if you have it: a repository, an article, a talk or a design portfolio. Keep the note readable in a minute or two. Because no roles are open, there is no form to fill in and no fixed format, so clarity matters more than completeness. If a relevant role opens later, a clear note makes it easier to see the connection."
        ],
        bullets: [
          "The type of work you do and the level you work at",
          "Why backup and data protection interest you",
          "Links to public work, if any",
          "How you would prefer to be contacted"
        ]
      },
      {
        heading: "Skills that transfer to backup work",
        body: [
          "Backup platforms sit at the meeting point of several disciplines. Experience running MySQL, PostgreSQL or MongoDB in production teaches how dumps, consistency and restore times behave in practice. Familiarity with GitHub, DigitalOcean and Amazon S3 helps with the repository and cloud sources the product supports. Security experience applies directly to encrypted storage, credential handling and access control.",
          "Less obvious skills matter too. Writing clear documentation helps customers through a stressful restore. Designing calm, legible interfaces helps people read Backup History and alerts quickly. Support experience builds the patience to help someone whose data is at risk. As general practice, people who have been on call for data systems tend to understand why verification and alerting deserve attention."
        ]
      },
      {
        heading: "Common mistakes when reaching out",
        body: [
          "The most common mistake is sending a full CV with personal details through a general contact form before any formal process exists. Keep sensitive documents back until you are told how applications will be handled. Another is writing a generic message that could be sent to any company; it is hard to judge fit from that.",
          "It also helps not to assume details that have not been published, such as locations, salary bands or team structure. Asking about them is fine, but they will be stated with each listing when roles exist. Finally, avoid following up repeatedly. Registering interest once is enough, and this page is where openings will appear."
        ]
      }
    ],
    faqs: [
      { q: "Will I get a reply if I register interest?", a: "Response practices for career enquiries have not been published, so this page does not promise a reply or a timeline. Your note helps the company understand who is interested in this kind of work, and any role that opens will be listed here with its own application route." },
      { q: "Should I attach a CV to my note?", a: "It is better not to. Without a formal application process in place, a short note with links to public work is enough. If a suitable role opens, you will be told how to apply and how your personal information will be handled before you need to share documents." },
      { q: "Do I need experience with every supported source?", a: "No. The product spans databases, repositories, cloud storage, security and interface work, and no single person needs depth in all of them. Describe where your experience is strongest and how it relates to protecting data reliably." }
    ]
  },
  "/news": {
    sections: [
      {
        heading: "How to read an announcement when one appears",
        body: [
          "Each announcement will be written to answer three questions: what changed, who it affects and whether you need to act. When you read one, start with the last question. A new supported source may be purely optional, while a change to how alerts behave might mean reviewing your notification settings. Checking the date tells you whether the change is already live or still to come.",
          "If an announcement touches something your backups depend on, it is worth checking your own setup afterwards. Open the relevant project, confirm schedules and retention still match your needs, and look at Backup History for the next few runs. Announcements describe the change; your own Backup History shows how it played out for your data."
        ],
        bullets: [
          "Check whether action is required",
          "Note the date the change takes effect",
          "Review affected projects and their schedules",
          "Watch the next few runs in Backup History"
        ]
      },
      {
        heading: "Telling company news apart from your account signals",
        body: [
          "Company news and account signals serve different purposes. News describes changes to the product or the company that apply to many customers. Account signals, such as failure alerts, storage-quota warnings and the weekly digest, describe what is happening to your own backups right now. Neither replaces the other.",
          "A practical habit is to route account alerts to people who can act on them quickly, and to treat company news as something to review periodically. If you only follow news, you could miss a failed job. If you only follow alerts, you could miss a planned change. Using both gives a complete picture without either becoming noise."
        ]
      },
      {
        heading: "Checking claims you see elsewhere",
        body: [
          "Third-party articles, comparison sites and forum posts sometimes describe products inaccurately or describe an older version. If you read something about Data Safeguard elsewhere, such as a new feature, a partnership or a pricing change, compare it with the features, security and pricing pages on this site, which describe the product as it is today.",
          "Where a claim cannot be found on this site, treat it as unconfirmed and ask directly. This matters most for anything that affects your data protection decisions, such as supported sources, plan limits or security controls. Relying on the official pages keeps your planning grounded in what the product actually does."
        ]
      }
    ],
    faqs: [
      { q: "Will I be notified by email when news is posted?", a: "A news subscription or mailing list has not been published, so this page does not promise one. The email alerts and weekly digest in the app cover your own backups. For company news, check this page, and contact sales or support if you want to ask about a specific upcoming change." },
      { q: "Will past changes be listed retroactively?", a: "No. The page will not be backfilled with invented milestones. Entries will begin when there is something real and dated to report. The features, security and pricing pages already describe the product as it stands today, which is the most reliable reference in the meantime." },
      { q: "What should I do if an announcement affects my plan?", a: "Read what changed and whether action is needed, then check Plan & Usage in the app to see your current consumption. If you are unsure how the change applies to your account, contact sales or support with the details of your setup." }
    ]
  },
  "/media-and-press": {
    sections: [
      {
        heading: "Describing the product accurately",
        body: [
          "When writing about Data Safeguard, the safest approach is to use the company's own description: automated, encrypted, multi-tenant backups for databases, repositories and cloud. Avoid shortening that to claims the product has not made, such as disaster recovery guarantees, uptime promises or compliance status. None of those have been published, and implying them can mislead readers.",
          "Be precise about categories. MySQL, PostgreSQL and MongoDB are database sources; GitHub is a repository source; DigitalOcean and Amazon S3 are cloud sources. Google Drive and DigitalOcean appear as storage targets in the app. Getting these distinctions right helps readers understand what the product protects and where backups can be kept."
        ],
        bullets: [
          "Use the published one-line description",
          "Separate sources from storage targets",
          "Quote list prices as list prices, not revenue",
          "Do not imply certifications, customers or usage figures"
        ]
      },
      {
        heading: "Preparing a request that gets accurate material",
        body: [
          "The quality of the answer depends on the quality of the request. Say what kind of piece you are writing, such as a news item, a comparison, a review or an analyst note, because the appropriate material differs. List the specific facts you want to confirm rather than asking for everything, and say which format you need for logos or screenshots.",
          "If you are comparing Data Safeguard with other tools, share the criteria you are using. That allows the response to focus on the verified facts that are relevant, and to state clearly where information is not published. Including your deadline lets the request be prioritised sensibly, although specific response times have not been published."
        ]
      },
      {
        heading: "Screenshots and product imagery",
        body: [
          "Screenshots age quickly as interfaces change. Rather than capturing your own from an old trial or reusing images from another site, request current screenshots through the media enquiries route. That keeps your piece consistent with the product your readers will actually see.",
          "If you do capture screenshots from your own account, check that they do not reveal credentials, connection details, member emails or backup names that could identify real systems. Credentials in Data Safeguard are write-only and not shown back after saving, but surrounding details such as hostnames or project names can still be sensitive. Use a test project with neutral names where possible."
        ]
      }
    ],
    faqs: [
      { q: "Can I describe Data Safeguard as enterprise-ready?", a: "It is better to describe what has been published: an Enterprise plan with custom pricing, unlimited usage, SSO/SAML, an SLA and onboarding. Labels like enterprise-ready imply judgements the company has not made, so stick to the specific facts and let readers draw their own conclusions." },
      { q: "Can I name customers who use the product?", a: "No customers have been published, so please do not name any. If a company tells you directly that it uses Data Safeguard, attribute the statement to that company rather than to Data Safeguard, and consider asking the media enquiries route for comment." },
      { q: "Can I use a screenshot from my own trial account?", a: "You can, but check it carefully for hostnames, project names, member details or anything else identifying. Requesting current screenshots through the media enquiries route is the safer option and keeps images consistent with the live product." }
    ]
  },
  "/investor-information": {
    sections: [
      {
        heading: "What to include in an investor enquiry",
        body: [
          "A clear enquiry is easier to route and answer. State who you are, the organization you represent and the nature of your interest, for example an early conversation, a specific proposal or a research request. Say what information you are looking for and whether you are able to sign a confidentiality agreement if one is required.",
          "Keep the first message brief and avoid sending confidential documents of your own until there is a basis for exchanging them. If you represent a fund or firm, a link to its public website helps establish context. The contact page is the route; mark the enquiry clearly so it does not get mixed in with product or support questions."
        ],
        bullets: [
          "Your name, role and organization",
          "The nature of your interest",
          "The information you are seeking",
          "Whether confidentiality terms are acceptable"
        ]
      },
      {
        heading: "Understanding the market the product serves",
        body: [
          "Without making claims about the company, it is possible to describe the problem the product addresses. Teams running databases, repositories and cloud storage need copies of that data that are scheduled, protected and restorable. Many small teams handle backups with scripts that fail silently, while larger teams need access control, audit trails and isolation between environments.",
          "Data Safeguard's published features map to those needs: cron schedules and retention per project, automatic verification, email alerts on failure, AES-256-GCM encryption at rest, write-only credentials, per-role permissions, a complete audit log and a dedicated, isolated database per organization. Anyone assessing the business can evaluate those features directly, including by trying the Free plan."
        ]
      },
      {
        heading: "Evaluating the product first-hand",
        body: [
          "Public product information can be checked independently. The Free plan costs $0 and covers 3 databases, 10 GB and 3 members, which is enough to connect a test source, set a schedule, run a backup and look at Backup History, alerts and the Restore Guide. That gives a practical sense of how the product behaves.",
          "As general practice in due diligence, hands-on evaluation complements documents rather than replacing them. It shows usability and fit, while commercial and corporate questions still need answers from the company. Keep the two separate in your notes so observations about the product are not mistaken for information about the business."
        ]
      }
    ],
    faqs: [
      { q: "Can I see revenue or customer numbers?", a: "No revenue or customer figures have been published, and the list prices on this site say nothing about either. If you have a legitimate investment interest, make an enquiry through the contact page. Any information shared will come from the company directly and may be subject to confidentiality terms." },
      { q: "Is the company raising money?", a: "Funding activity has not been published, and this page makes no statement about it. Nothing on this site is an offer of securities. If you want to discuss investment, use the contact page and describe your interest." },
      { q: "Where can I find corporate governance details?", a: "Board, ownership and policy information has not been published. The governance page explains the access and audit controls in the product, and corporate governance documents are available on request through sales or the contact page." }
    ]
  },
  "/sustainability": {
    sections: [
      {
        heading: "Setting retention with intent",
        body: [
          "A retention policy is a decision about how far back you may need to restore. Start by asking what kinds of problems you are protecting against. Accidental deletion is usually noticed within days. Silent data corruption or a bad migration may take weeks to discover. Legal or contractual obligations can require longer histories for specific data.",
          "Set retention per project to match those answers rather than applying one long default everywhere. Data Safeguard prunes older snapshots automatically once they pass the period you define, so the policy does the clean-up for you. Write down the reasoning behind each project's retention so it can be revisited later instead of being extended by habit."
        ],
        bullets: [
          "Identify how long problems typically take to surface",
          "Check any obligations that require longer retention",
          "Set retention per project, not one global default",
          "Record the reason for each choice"
        ]
      },
      {
        heading: "Reducing what goes into each backup",
        body: [
          "Storage savings are not only about how many copies you keep but also about what each copy contains. As general practice, review whether databases include large tables of regenerable data, such as caches, temporary logs or derived reports, which could be rebuilt rather than restored. Excluding or separating such data where your tooling allows reduces every snapshot.",
          "Another common source of waste is duplicate coverage: the same data backed up through two projects or two schedules after a reorganisation. Reviewing Projects and Backups periodically helps spot overlaps. Removing redundant jobs saves compute on every run and storage for the full retention period, which compounds over time."
        ]
      },
      {
        heading: "An annual storage review checklist",
        body: [
          "A short yearly review keeps backup storage proportionate. Start with Plan & Usage to see total consumption and how it has changed. Then walk through each project and confirm the source still exists, the schedule still matches how often data changes, and retention still matches recovery needs.",
          "Finish by testing a restore from an older snapshot. If you never need copies that old, that is evidence retention could be shorter. If a restore from that age turns out to be important, the review has confirmed the policy is justified. Either way, the decision is based on evidence rather than habit."
        ],
        bullets: [
          "Review Plan & Usage and storage-quota warnings",
          "Remove jobs for sources that no longer exist",
          "Align cron schedules with real change frequency",
          "Test a restore from an older snapshot"
        ]
      }
    ],
    faqs: [
      { q: "Does shorter retention increase risk?", a: "It can, if it falls below how long problems take to discover. The aim is to match retention to real recovery needs, not to minimise it. Consider how long corruption or mistakes usually go unnoticed in your systems, and check any obligations, before shortening retention for a project." },
      { q: "How do storage-quota warnings help?", a: "They tell you when usage approaches your plan limit, which is a natural prompt to review retention and schedules. Rather than upgrading by default, check whether old snapshots or redundant jobs explain the growth, then decide whether more storage is genuinely needed." },
      { q: "Can I measure the footprint of my own backups?", a: "Data Safeguard has not published energy or emissions measurements. You can track the drivers you control, namely storage used in Plan & Usage and the number and frequency of scheduled jobs, and use those as practical indicators when reviewing your setup." }
    ]
  },
  "/esg-overview": {
    sections: [
      {
        heading: "Answering ESG questionnaires about a backup supplier",
        body: [
          "Supplier ESG questionnaires often mix questions that a software product can answer with questions only a company can answer. Product questions, such as how data is protected or how access is controlled, can be addressed from Data Safeguard's published features. Company questions, such as workforce policies, emissions or board composition, require information that has not been published.",
          "When you send a questionnaire to sales, it helps to mark which questions are mandatory for your process and which are informational. Answers will draw on verified facts where possible, and unpublished items will be marked as not available or answered directly by the company. That is more useful to your assessment than optimistic answers that cannot be supported."
        ],
        bullets: [
          "Separate product questions from company questions",
          "Mark mandatory versus informational items",
          "Include your deadline and submission format",
          "Expect unpublished items to be marked clearly"
        ]
      },
      {
        heading: "How your own backup practice affects your ESG position",
        body: [
          "For many organizations, the backup supplier matters to ESG mainly through data protection and governance. A breach of backup data can expose personal information about customers or employees, which is a social risk. Poorly controlled access to backups is a governance risk. Both depend partly on how you configure the tool.",
          "Using per-role permissions, reviewing the audit log, setting retention that avoids keeping personal data longer than needed, and responding to failure alerts are practical steps within your control. Documenting those steps gives your own ESG or risk reporting something concrete to point to, independent of any supplier rating."
        ]
      },
      {
        heading: "Common pitfalls in ESG claims",
        body: [
          "A frequent mistake in supplier assessments is treating the absence of a published report as either a pass or a fail without asking. Another is copying a supplier's marketing language into an ESG submission as if it were a verified disclosure. Both create problems if the assessment is later reviewed.",
          "A safer approach is to cite only what a supplier has formally stated, note where information is not available, and record when you asked. For Data Safeguard, the verified statements are the product controls listed on the security and governance pages. Anything beyond that should be obtained from the company directly and recorded as such."
        ]
      }
    ],
    faqs: [
      { q: "Can I cite this page in an ESG submission?", a: "You can cite the product facts it contains, such as encryption at rest, write-only credentials, isolation per organization, per-role permissions and the audit log. This page is not an ESG report or disclosure, so do not present it as one. Request anything further from sales." },
      { q: "Which ESG area does a backup product affect most?", a: "Usually social and governance, through protection of personal data and control over who can access copies of it. Environmental impact relates mainly to storage and compute, which retention and sensible schedules help keep proportionate." },
      { q: "Will an ESG report be published in future?", a: "No plans have been published. If formal disclosures are produced, they will appear on this page. Until then, the product-level facts here and on the linked pages are what can be stated, and other questions should go to sales." }
    ]
  },
  "/csr-and-community": {
    sections: [
      {
        heading: "Getting started on the Free plan step by step",
        body: [
          "For a small team or volunteer project, the quickest way to benefit is to protect the one dataset you could least afford to lose. Sign up, create a project, and connect that source, whether it is a MySQL, PostgreSQL or MongoDB database, a GitHub repository or cloud storage on DigitalOcean or Amazon S3.",
          "Choose a cron schedule that matches how often the data changes, set retention, and make sure failure alerts reach someone who will read them. After the first run, check Backup History and walk through the Restore Guide once. A backup you have restored at least once is far more trustworthy than one you have only scheduled."
        ],
        bullets: [
          "Pick the most critical dataset first",
          "Create a project and connect the source",
          "Set a schedule and retention",
          "Route alerts to an active inbox",
          "Test a restore with the Restore Guide"
        ]
      },
      {
        heading: "Responsible practice for small teams and volunteers",
        body: [
          "Community projects often depend on a single maintainer who holds every password. That is a risk to the project as much as to the data. Use member invites and per-role permissions so that more than one trusted person can see backup status, and so access can be removed cleanly when someone steps away.",
          "Create dedicated backup credentials with only the permissions needed rather than reusing an administrator account. Because Data Safeguard treats credentials as write-only, they are not shown back after saving, but rotating them when volunteers change is still good practice. Keep a short written note of what is backed up and how to restore it."
        ]
      },
      {
        heading: "Using the learning resources in your organization",
        body: [
          "The guides, glossary and cron reference on this site can serve as training material for people new to backups. A volunteer joining a nonprofit's technical team, for example, can read the glossary entries on retention and pruning before changing a schedule. That reduces mistakes made from unfamiliar terminology.",
          "As general practice, pair reading with a hands-on exercise: restore a recent backup to a test environment and compare it with the source. Learning that a restore works, and how long it takes, is the most valuable lesson in backup practice, and it applies whichever tool an organization uses."
        ]
      }
    ],
    faqs: [
      { q: "Is the Free plan time-limited?", a: "The published Free plan is $0 with 3 databases, 10 GB of storage and 3 members, and the site states no credit card is required. No trial period has been published for it. Check the pricing page for current details, and contact sales if your needs exceed those limits." },
      { q: "Can volunteers share one account?", a: "It is better to invite each person as a member with an appropriate role. Shared logins make it hard to remove access when someone leaves and blur the audit log. The Free plan includes 3 members, which suits many small projects." },
      { q: "Can I reuse the guides in my own training?", a: "The guides are free to read without an account. Usage or licensing terms for republishing them have not been published, so link to the pages rather than copying them, and contact the company if you want to reproduce material." }
    ]
  },
  "/governance": {
    sections: [
      {
        heading: "Designing roles around responsibility",
        body: [
          "Before inviting members, decide who needs to do what. In many teams, a small group configures sources and credentials, a wider group monitors Backup History and responds to alerts, and fewer people still should be able to download or restore production data. Mapping those responsibilities first makes role assignment straightforward.",
          "Apply least privilege: give each person the narrowest role that lets them do their job, and grant more only when there is a reason. Data Safeguard provides per-role permissions; confirm the exact permission set available on your plan with sales, then document which role each team function should hold so new members are added consistently."
        ],
        bullets: [
          "List the tasks: configure, monitor, restore, administer",
          "Assign each task to a team function",
          "Map functions to roles with least privilege",
          "Document the mapping for future invites"
        ]
      },
      {
        heading: "Joiners, movers and leavers",
        body: [
          "Most access problems arise when people change roles or leave and their permissions are not updated. A simple process helps: invite new members only through an approved request, adjust roles when someone changes team, and remove members promptly when they leave. The Members and Access Control areas of the app are where those changes are made.",
          "Where Google OAuth SSO is used, or SSO/SAML on the Enterprise plan, sign-in follows your identity provider, which helps keep access aligned with employment status. Even so, review the member list periodically and compare it against the audit log to confirm every change was intended. Credentials saved for sources should be rotated if someone with knowledge of them leaves."
        ]
      },
      {
        heading: "A quarterly governance review",
        body: [
          "A regular review turns controls into evidence. Each quarter, export or review the member list, check each person's role against the documented mapping, and read the audit log for configuration and access changes. Note anything unexpected and follow it up.",
          "Also confirm that failure alerts and storage-quota warnings reach the right people, and that scheduled reports are still going to an active recipient. Record the date, the reviewer and the outcome. Over time, those records show that oversight is continuous, which is usually what internal and external reviewers want to see."
        ],
        bullets: [
          "Review members and roles",
          "Read audit log entries for access and configuration changes",
          "Check alert and report recipients",
          "Record reviewer, date and findings"
        ]
      }
    ],
    faqs: [
      { q: "Who should own backup governance internally?", a: "Usually the team responsible for the systems being backed up, with oversight from security or compliance where those functions exist. The key is that one named owner reviews access and the audit log regularly, rather than assuming someone else is doing it." },
      { q: "Does SSO remove the need for access reviews?", a: "No. SSO ties sign-in to your identity provider, which helps when people leave, but roles inside Data Safeguard still need to match responsibilities. A periodic review of members, roles and the audit log remains good practice regardless of how people sign in." },
      { q: "What should I do if the audit log shows an unexpected change?", a: "Identify who made it and confirm whether it was approved. If it was not, revert the change, review that member's role, and consider rotating any affected source credentials. Record what happened and what you did, so the incident becomes part of your governance evidence." }
    ]
  },
  "/trust": {
    sections: [
      {
        heading: "Running a vendor assessment step by step",
        body: [
          "A structured assessment saves time on both sides. Start by reading the security, privacy and compliance pages to understand the published controls. Then list the requirements your organization must confirm, separating those already answered by published facts from those that need a direct response.",
          "Next, run a hands-on evaluation on the Free plan with non-production data to see how projects, schedules, alerts and restores work. Finally, send outstanding questions, a security questionnaire if you use one, and any request for a data processing agreement to sales. Record the answers and their source so your decision can be reviewed later."
        ],
        bullets: [
          "Read the trust centre pages",
          "Separate answered and unanswered requirements",
          "Evaluate on the Free plan with test data",
          "Send remaining questions to sales",
          "Record answers and their sources"
        ]
      },
      {
        heading: "Trust as a shared responsibility",
        body: [
          "A backup provider's controls are only part of the picture. Data Safeguard encrypts backups at rest, keeps credentials write-only and isolates each organization. How you configure the product decides the rest: which members have which roles, whether alerts reach someone, how long retention keeps data and whether restores are ever tested.",
          "As general practice, write down which controls the provider handles and which your team handles. That division makes gaps visible. For example, encryption at rest does not help if a member with broad permissions downloads a backup to an unprotected laptop. Clear ownership on your side complements the published controls on the provider's side."
        ]
      },
      {
        heading: "Signs of a trustworthy backup setup",
        body: [
          "Trust should be earned continually through evidence, not assumed once at purchase. In practice, that evidence looks like Backup History showing successful runs, alerts being acted on, the audit log showing only expected changes, and restore tests completed on a regular schedule.",
          "If any of these are missing, the setup is less trustworthy regardless of the provider. A weekly digest that nobody reads, or retention that has quietly filled the quota, are common warning signs. Reviewing them regularly keeps confidence grounded in what your backups actually do."
        ]
      }
    ],
    faqs: [
      { q: "Which trust centre page should I read first?", a: "Start with security practices, which describes the verified technical controls. Then read privacy practices and compliance to understand how data is handled and how features can support your obligations. Certifications and responsible disclosure cover status and vulnerability reporting." },
      { q: "Can I test the product before sharing production data?", a: "Yes. The Free plan is $0 and lets you connect test sources, run scheduled backups and try the Restore Guide. Many teams evaluate with non-production data first, then complete questionnaires and agreements before moving production systems." },
      { q: "What if a statement I need is not in the trust centre?", a: "Ask sales directly and name the specific requirement. The trust centre only includes published facts, so a missing statement means the information has not been published, not that the answer is necessarily negative. You will get an answer from the company rather than an assumption." }
    ]
  },
  "/trust/security-practices": {
    sections: [
      {
        heading: "Securing your side of the connection",
        body: [
          "The credentials you give a backup service define what it can reach. As general good practice, create a dedicated database user or access token for backups, grant it read access only to what needs backing up, and avoid reusing administrator or application credentials. That limits the impact if a credential is ever exposed elsewhere.",
          "For GitHub, prefer a token scoped to the repositories you want to back up. For Amazon S3 and DigitalOcean, use keys restricted to the relevant buckets or resources where the provider allows it. Record where each credential is used and rotate it on a schedule, updating it in Data Safeguard, where it remains write-only once saved."
        ],
        bullets: [
          "Use dedicated, least-privilege backup credentials",
          "Scope tokens and keys to specific resources",
          "Never reuse administrator credentials",
          "Rotate on a schedule and after staff changes"
        ]
      },
      {
        heading: "Protecting backups after download",
        body: [
          "Encryption at rest protects backups while they are stored by the service. Once someone downloads a backup to restore it, protection depends on where that copy goes. A database dump on an unencrypted laptop or a shared drive can undo the benefits of every control upstream.",
          "Limit who can download backups through per-role permissions, restore into controlled environments, and delete local copies once a restore is complete. Treat backup files with the same care as the production data they contain, because they usually contain all of it. The audit log can help you confirm afterwards who performed restore-related actions."
        ]
      },
      {
        heading: "Responding to a suspected compromise",
        body: [
          "If you suspect a credential or account has been compromised, act quickly and in order. Rotate the affected source credentials at the source first, then update them in Data Safeguard. Review the member list and remove or downgrade any account that should not have access.",
          "Next, read the audit log for recent changes to schedules, sources or members, and check Backup History for unexpected gaps or failures. Confirm that alert recipients have not been altered. If you believe the issue lies in the platform itself rather than your account, report it privately through the responsible disclosure process."
        ],
        bullets: [
          "Rotate credentials at the source",
          "Review and tighten member access",
          "Inspect the audit log and Backup History",
          "Report platform issues through responsible disclosure"
        ]
      }
    ],
    faqs: [
      { q: "Why does GCM matter compared with other AES modes?", a: "GCM is an authenticated mode, so as well as keeping data confidential it detects if encrypted data has been altered. For backups, which may be stored for long periods, that integrity check helps ensure a restored copy has not been tampered with while stored." },
      { q: "If credentials are write-only, how do I update them?", a: "You enter new credentials, which replace the saved ones; the old values are never displayed. This is why it helps to keep your own secure record of which credential is used where, so you can rotate it at the source and then update it in Data Safeguard." },
      { q: "Are failure alerts part of security?", a: "Yes, in a practical sense. A backup that silently stops running is a risk to availability, which is part of security. Email alerts on failures and storage-quota warnings make sure problems are noticed, so route them to people who can act." }
    ]
  },
  "/trust/privacy-practices": {
    sections: [
      {
        heading: "Mapping personal data in your backups",
        body: [
          "Privacy work on backups starts with knowing what they contain. List each source connected to Data Safeguard and note whether it holds personal data, such as customer records, employee details or user accounts, and roughly what kinds. A repository might contain only code, while a production database may hold contact details and transaction history.",
          "With that map, you can set retention per project to reflect the sensitivity and obligations of each source, decide which roles should be able to access which projects, and answer questions from your own data protection team. Keep the map alongside your records of processing activities, where your organization maintains them."
        ],
        bullets: [
          "List each connected source",
          "Note whether it holds personal data and what kind",
          "Set retention per project accordingly",
          "Restrict access to sensitive projects by role"
        ]
      },
      {
        heading: "Deletion requests and backups",
        body: [
          "A common privacy question is what happens to backups when someone asks for their personal data to be deleted. As general practice, many organizations delete the data from live systems and allow backup copies to expire through their normal retention cycle, while ensuring that if a backup is ever restored, the deletion is reapplied.",
          "Whether that approach is acceptable depends on the law that applies to you and your own policies, so consult your data protection advisers. Retention with automatic pruning in Data Safeguard supports it by ensuring old snapshots do expire on a defined schedule rather than remaining indefinitely."
        ]
      },
      {
        heading: "Privacy questions to ask before you connect a source",
        body: [
          "Before moving production data into any backup service, it helps to have answers to a consistent set of questions. Some are answered by published facts, such as encryption at rest, isolation per organization and role-based access. Others, including hosting regions and sub-processors, have not been published and need a direct answer from sales.",
          "Collect those answers in writing and file them with your data processing agreement request. That gives your privacy team a clear record of what was confirmed and when, and it identifies any open questions before production data is involved rather than afterwards."
        ],
        bullets: [
          "Where will backup data be stored?",
          "Which sub-processors are involved?",
          "Is a data processing agreement available for our plan?",
          "How long will snapshots be retained for each project?"
        ]
      }
    ],
    faqs: [
      { q: "Who is responsible for personal data inside my backups?", a: "In general practice, your organization decides what data is backed up and why, and the backup provider processes it on your behalf. The exact roles depend on applicable law and your agreement, so consult your advisers and request a data processing agreement from sales if you are a business customer." },
      { q: "Can I exclude a sensitive source from backups?", a: "You choose which sources to connect, so a source that is not connected is not backed up. Before excluding a source for privacy reasons, weigh the risk of losing that data entirely, and consider shorter retention or tighter role access as alternatives." },
      { q: "Does the contact form share my details with third parties?", a: "The form sends your name, email, company, plan interest and message to the sales team. Further details on website data handling are in the privacy policy and cookies pages in the legal section, and you can ask through the contact page." }
    ]
  },
  "/trust/compliance": {
    sections: [
      {
        heading: "Writing a backup policy your auditor can test",
        body: [
          "Auditors test against what you say you do, so a clear written backup policy is the foundation. It should state which systems are backed up, how often, how long copies are kept, who can access them, how failures are handled and how often restores are tested. Each statement should be specific enough to check.",
          "Then configure Data Safeguard to match: cron schedules per project, retention per project, roles that reflect your access statements and alert recipients that match your failure process. When policy and configuration agree, evidence from Backup History, the Audit Log and reports directly supports the policy rather than contradicting it."
        ],
        bullets: [
          "Systems in scope",
          "Frequency and retention per system",
          "Who may access and restore backups",
          "Failure handling and alert recipients",
          "Restore testing frequency"
        ]
      },
      {
        heading: "Common gaps found in backup audits",
        body: [
          "Several issues recur in backup reviews. Policies promise daily backups, but some systems were never added. Retention is longer than policy allows, keeping personal data unnecessarily. Former staff still have access. Failure alerts go to an inbox nobody monitors. Restore tests were planned but never recorded.",
          "Each of these can be checked in advance. Compare your system inventory with Projects, compare retention settings with policy, compare Members with your staff list, confirm alert recipients and keep a simple log of restore tests. Fixing gaps before an audit is far easier than explaining them during one."
        ]
      },
      {
        heading: "Preparing for an audit period",
        body: [
          "Many audits look at a period of time rather than a single moment. Several weeks before the period ends, confirm that scheduled reports are being produced and stored somewhere your team can retrieve them, and that Backup History covers the whole period without unexplained gaps.",
          "Prepare a short narrative for any failures: what failed, when the alert was received, what was done and when the job recovered. Auditors generally accept that failures happen; what they look for is evidence that failures were detected and handled. Email alerts and the audit log help you reconstruct that sequence."
        ]
      }
    ],
    faqs: [
      { q: "How often should we test restores for compliance?", a: "Frequency is set by your framework, policy and risk, so agree it with your compliance team. Whatever you choose, record each test with the date, what was restored, the result and how long it took. The Restore Guide in the app helps with the process itself." },
      { q: "Can scheduled reports replace screenshots as evidence?", a: "They can provide a more consistent recurring record than ad hoc screenshots, which auditors often prefer. Whether a specific report satisfies a control is for your auditor to decide, so show them a sample early in the audit." },
      { q: "Do we need a data processing agreement for compliance?", a: "Many privacy frameworks expect one when a supplier processes personal data on your behalf. Business customers can request a DPA from sales. Your compliance team can confirm whether it is required in your situation and what it should cover." }
    ]
  },
  "/trust/certifications": {
    sections: [
      {
        heading: "Evaluating a supplier without certifications",
        body: [
          "Many procurement processes allow suppliers without certifications to be assessed through alternative evidence. The usual approach is a security questionnaire, a review of published controls, a hands-on evaluation and contractual terms that cover data protection. The weight given to each depends on how sensitive the data is.",
          "For Data Safeguard, the published controls provide a starting point: encryption at rest with AES-256-GCM, write-only credentials, a dedicated isolated database per organization, per-role permissions and a complete audit log. Your questionnaire can probe the areas not yet published, such as key management, hosting regions and penetration testing, and the answers can be recorded alongside your risk assessment."
        ],
        bullets: [
          "Review published controls",
          "Send a security questionnaire",
          "Evaluate with non-production data",
          "Record residual risk and its owner"
        ]
      },
      {
        heading: "Reading certification claims carefully",
        body: [
          "When any supplier does hold a certification, the details matter. A certificate may cover one product, one office or one data centre rather than the whole company. Some reports describe controls at a single point in time, while others cover a period. Expired certificates and reports for a different legal entity are common sources of confusion.",
          "As general practice, ask for the scope statement, the issuing body, the dates and how any report may be shared. Compare the scope with the service you actually use. These questions will apply to Data Safeguard if certifications are obtained, and they are worth asking of every supplier in your chain."
        ]
      },
      {
        heading: "Mistakes to avoid in procurement",
        body: [
          "A frequent mistake is assuming that a small or new supplier has a certification because a form has a tick box for it. Another is accepting a vague statement such as aligned with a standard as equivalent to certification. Neither gives reliable assurance.",
          "Equally, rejecting a supplier automatically without considering alternative evidence can remove a suitable option. The balanced approach is to be clear about what your policy requires, ask directly, and document the outcome. Data Safeguard will tell you plainly that no certifications are currently claimed, which lets you decide on accurate information."
        ]
      }
    ],
    faqs: [
      { q: "Is aligned with a standard the same as certified?", a: "No. Alignment is a self-description, while certification involves an independent body assessing defined controls within a stated scope. Data Safeguard does not claim either for any standard. Rely on published controls and direct answers to your questionnaire instead." },
      { q: "Can I accept residual risk instead of requiring a certificate?", a: "That depends on your organization's policy and who has authority to accept risk. Many processes allow it with documented alternative evidence and a named risk owner. Consult your compliance or security team before making that decision." },
      { q: "How will I know if a certification is obtained?", a: "It will be listed on this page with the standard, scope, issuing body and dates. If you are evaluating the product and certification status is decisive, tell sales which standard you need so you can get a direct answer on the current position." }
    ]
  },
  "/trust/responsible-disclosure": {
    sections: [
      {
        heading: "Writing a clear report",
        body: [
          "A good report lets the issue be understood and reproduced without back-and-forth. Give it a short title that names the type of issue and the affected area. Describe the steps to reproduce in numbered order, starting from a clean state, and say what you expected to happen and what happened instead.",
          "Describe the impact in plain terms: what an attacker could do, under what conditions, and what access they would need first. Note the browser, tools or environment you used. Keep proof minimal and avoid including real data; if you accidentally accessed something that is not yours, say so plainly and do not retain it."
        ],
        bullets: [
          "A descriptive title",
          "Numbered reproduction steps",
          "Expected versus actual behaviour",
          "Realistic impact and preconditions",
          "Environment and tools used"
        ]
      },
      {
        heading: "Setting up a safe test environment",
        body: [
          "Testing within your own boundaries protects other customers and keeps your research clearly in good faith. Create your own organization on the Free plan and use it for any testing. Connect only sources you control, such as a throwaway database or a test repository, with no real personal or business data.",
          "Use test credentials that you can revoke after testing, and avoid connecting production systems. Keep your testing low in volume and stop when you have enough to demonstrate the issue. If testing would require touching another organization's data or the shared service in a disruptive way, stop and report what you have instead."
        ]
      },
      {
        heading: "Issues that are usually out of scope",
        body: [
          "In generally accepted disclosure practice, some reports are less useful because they do not show a real security impact. Examples include automated scanner output without a demonstrated issue, missing best-practice headers with no exploit path, and attacks that require a compromised device or physical access to a victim's machine.",
          "A formal scope has not been published for Data Safeguard, so these are general examples rather than rules. If you are unsure whether something is worth reporting, describe it briefly with the impact you believe it has. It is better to send a short, honest report than to escalate testing to prove a point."
        ]
      }
    ],
    faqs: [
      { q: "Can I report a vulnerability anonymously?", a: "The current route is the contact page, and you should include a way to reach you so the issue can be clarified. Anonymous reporting arrangements have not been published. If anonymity matters to you, explain your concern in your first message and keep details minimal until a route is agreed." },
      { q: "What if I accidentally accessed someone else's data?", a: "Stop testing immediately, do not copy, keep or share the data, and report what happened in your message, including what you saw and when. Honest disclosure of accidental access helps the issue be investigated and protects the affected customer." },
      { q: "Will I be credited for my report?", a: "No formal acknowledgement or hall-of-fame programme has been published. If recognition matters to you, mention it in your report, and it can be discussed as part of coordinated disclosure once the issue has been addressed." }
    ]
  }
};
