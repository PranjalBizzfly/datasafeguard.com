import type { SitePage } from "../types";

export const resourcesBusinessPages: SitePage[] = [
  {
    path: "/resources",
    slug: "resources",
    title: "Resources",
    seoTitle: "Backup Resources: Guides, Glossary and Learning",
    description: "Find Data Safeguard's learning articles, source-by-source guides, backup glossary, cron schedule references and FAQs, all organised in one resource library.",
    h1: "The Data Safeguard resource library",
    intro: "This hub gathers everything on the site that helps you plan, run and restore backups. Start with the section that matches the question you have today.",
    sections: [
      {
        heading: "What the library is for",
        body: [
          "Backups are easy to set up badly and hard to get right without a little background. The resource library exists so that anyone on your team, from a founder setting up a first schedule to a database administrator reviewing retention, can find plain explanations without needing to search the wider web.",
          "Everything here is written to two rules. General backup practice, such as the 3-2-1 rule or the meaning of RPO and RTO, is explained as industry practice. Statements about Data Safeguard itself are limited to verified product facts: scheduled backups with cron and per-project retention, AES-256-GCM encryption at rest, write-only credentials, an isolated database per organization, RBAC and a complete audit log."
        ]
      },
      {
        heading: "Where to start",
        body: [
          "If you are new to backup planning, the learning articles give the conceptual grounding. If you already know which system you are protecting, the guides are organised by source, with one guide per topic such as backup strategy, scheduling and retention, restore checklists, credential security and monitoring.",
          "When you meet an unfamiliar term, the glossary defines it in a few paragraphs. When you need to translate a schedule into a cron expression, the cron library has worked examples from every 15 minutes to quarterly."
        ],
        bullets: [
          "Learn: concepts and practices, at /learn",
          "Guides: MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3 and Google Drive, at /guides",
          "Glossary: backup terms explained, at /glossary",
          "Cron: ready-made schedule expressions, at /cron",
          "FAQ: answers grouped by topic, at /faq"
        ]
      },
      {
        heading: "How the library connects to the product",
        body: [
          "Many articles end by showing how a practice maps onto the app. For example, a guide on retention will point to the per-project retention policy, and a guide on monitoring will point to email alerts on failures, storage-quota warnings and the weekly digest.",
          "The product pages, such as /features and /how-it-works, describe the platform directly. The resource library is the place for the reasoning behind those features, so that you can decide how to configure them for your own data."
        ]
      },
      {
        heading: "Other resource types",
        body: [
          "The site also has pages for the blog, insights, reports, whitepapers, webinars and events. Some of those programmes are still being prepared, and each page says plainly what is available today and what is planned.",
          "If you cannot find what you need, ask. Questions sent through the contact page help decide which topics are written next."
        ]
      }
    ],
    faqs: [
      { q: "Are the resources free to read?", a: "Yes. Every page in the library is public and needs no account." },
      { q: "Do the guides describe exactly how Data Safeguard works internally?", a: "No. Guides explain general practice for each source and describe the product only through its verified, published features. For implementation details, contact sales to confirm." },
      { q: "Which sources have guides?", a: "MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3 and Google Drive, each with five topics." },
      { q: "How do I suggest a topic?", a: "Use the contact page and describe the question you were trying to answer. Topic requests help shape future articles." }
    ],
    related: ["/learn", "/guides", "/glossary", "/cron", "/faq"]
  },
  {
    path: "/blog",
    slug: "blog",
    title: "Blog",
    seoTitle: "Data Safeguard Blog: Articles and Tutorials",
    description: "The Data Safeguard blog covers backup tutorials, practical articles and product updates. Until posts are dated, our learning articles hold the core material.",
    h1: "Articles, tutorials and product updates",
    intro: "The blog is where dated posts, tutorials and product updates will appear. Today, the bulk of our written material lives in the learning articles and guides.",
    sections: [
      {
        heading: "What the blog will cover",
        body: [
          "The blog is intended for three kinds of writing. Tutorials walk through a task from start to finish, such as connecting a database and choosing a schedule. Articles take a position on a practical question, such as how long to keep nightly backups. Product updates describe changes to the platform once they are released.",
          "Each kind has a different shelf life. Tutorials and articles should stay useful for a long time, while product updates are tied to a date. Keeping them distinct makes it easier to tell what is timeless advice and what describes the product at a point in time."
        ]
      },
      {
        heading: "Read the learning articles now",
        body: [
          "Rather than wait for dated posts, start with the learning library at /learn. It covers backup fundamentals such as full, incremental and differential backups, retention, verification, restore testing and disaster recovery, written as general practice.",
          "For hands-on material, the guides at /guides are the closest thing to tutorials. Each one focuses on a single source and topic, for example a restore checklist for PostgreSQL or credential security for Amazon S3."
        ]
      },
      {
        heading: "How product updates will be handled",
        body: [
          "Product updates will only describe features that have shipped. We will not announce roadmap items as if they exist. When an update changes how a feature behaves, the relevant feature page will be updated too, so the blog is never the only place a fact is recorded.",
          "Until then, the authoritative description of the product is on /features, /how-it-works, /security and /pricing."
        ]
      },
      {
        heading: "Status",
        body: [
          "No dated blog posts have been published yet. When they are, they will appear on this page in reverse date order.",
          "If there is a tutorial you would find useful, send the request through /contact. Requests from people actually running backups are the best guide to what to write first."
        ]
      }
    ],
    faqs: [
      { q: "Is there an RSS feed?", a: "Not yet. Posts have not been published, so there is no feed to subscribe to. Contact us if a feed matters to you." },
      { q: "Where can I read tutorials today?", a: "The source-specific guides at /guides are the most hands-on material currently available." },
      { q: "Will product updates include a roadmap?", a: "Updates will describe released features only. For questions about future plans, contact sales." },
      { q: "Can I write a guest post?", a: "There is no guest post programme at present. You can still suggest topics through /contact." }
    ],
    related: ["/learn", "/guides", "/resources", "/features", "/contact"]
  },
  {
    path: "/insights",
    slug: "insights",
    title: "Insights",
    seoTitle: "Backup Strategy Insights and Perspectives",
    description: "Practical perspectives on backup strategy: why untested backups fail, how to set recovery objectives, and how access control shapes backup risk.",
    h1: "Perspectives on backup strategy",
    intro: "These are working perspectives on backup strategy, drawn from widely accepted practice. They are opinions about how to think, not statistics or studies.",
    sections: [
      {
        heading: "A backup is only as good as its last restore",
        body: [
          "The most common gap in backup programmes is not a missing backup but an untested one. Jobs report success because a file was written, yet the file may be incomplete, the credentials to decrypt it may be lost, or nobody may know the steps to bring it back. The only reliable proof is a restore into a real environment.",
          "That is why it helps to treat restore testing as part of the schedule rather than an occasional project. Data Safeguard runs and verifies jobs automatically and provides a Restore Guide in the app, but deciding how often your team rehearses a full restore is still an organisational choice worth writing down."
        ]
      },
      {
        heading: "Start from recovery objectives, not tools",
        body: [
          "Recovery point objective (RPO) is how much data you can afford to lose, measured in time. Recovery time objective (RTO) is how long you can afford to be down. Agreeing on both, per system, turns vague worry into a requirement that a schedule can meet.",
          "Once RPO is known, the backup frequency mostly follows. A system that can lose a day of changes can be backed up nightly, while one that can lose only an hour needs a far tighter cadence or a different technique altogether. Retention follows from a separate question: how far back might you need to go to find a clean copy?"
        ],
        bullets: [
          "Set RPO and RTO per system, not once for the whole company",
          "Match backup frequency to RPO",
          "Match retention to how late you might discover a problem",
          "Rehearse restores against RTO"
        ]
      },
      {
        heading: "Access to backups is a security boundary",
        body: [
          "Backups contain the same sensitive data as production, often in a more portable form. Anyone who can download or delete them holds real power. Good practice is to give each person the narrowest role they need and to keep a record of who did what.",
          "This is the reasoning behind per-role permissions and a complete activity log. Write-only credentials apply the same idea to secrets: once a connection string is saved, nobody needs to see it again, so the system does not show it."
        ]
      },
      {
        heading: "Keep backups boring",
        body: [
          "A healthy backup system is one nobody thinks about day to day. Failures surface by email, storage approaches its quota with a warning rather than a surprise, and a weekly digest confirms things are working. Attention is spent on exceptions, not on routine checking.",
          "Getting there is mostly about consistency: the same schedule conventions across projects, clear ownership, and retention that is decided on purpose. Novel techniques matter less than doing the basics every time."
        ]
      }
    ],
    faqs: [
      { q: "Are these insights based on research data?", a: "No. They summarise widely accepted backup practice. We do not cite statistics we cannot verify." },
      { q: "How do I choose an RPO?", a: "Ask how much recent work the business could re-create or tolerate losing for each system, and express it as a time window. That window sets the minimum backup frequency." },
      { q: "Does Data Safeguard offer point-in-time recovery?", a: "That is not a published feature. Scheduled backups with cron and retention are. Contact sales to confirm anything beyond the published features." },
      { q: "How often should we test restores?", a: "There is no universal answer. Many teams rehearse on a regular calendar and after major changes. Choose a cadence your team will actually keep." }
    ],
    related: ["/glossary/recovery-point-objective-rpo", "/glossary/recovery-time-objective-rto", "/glossary/restore-testing", "/features/roles-rbac-and-audit", "/learn"]
  },
  {
    path: "/research-reports",
    slug: "research-reports",
    title: "Research Reports",
    seoTitle: "Backup Research Reports: Status and Plans",
    description: "Data Safeguard has not published research reports yet. See what topics are planned, how reports will be sourced, and how to be notified on release.",
    h1: "Research reports",
    intro: "No research reports have been published yet. This page explains what we intend to publish, the standards they will meet, and what you can use in the meantime.",
    sections: [
      {
        heading: "What this page is for",
        body: [
          "Research reports are longer documents that examine a question in depth, such as how teams set retention policies or how they organise backup ownership. When published, they will be listed here with a summary, scope and method for each.",
          "Note that this page is about published research. It is different from the Reports and Scheduled Reports area inside the app, which produces reports on your own organization's backup activity."
        ]
      },
      {
        heading: "Standards reports will meet",
        body: [
          "Any report we publish will state where its data came from, how large the sample was and what its limits are. We will not publish headline figures that cannot be traced to a method, and we will not present product usage figures unless they are verified.",
          "Where a report draws only on general practice rather than original data, it will say so clearly, so readers can weigh it appropriately."
        ],
        bullets: [
          "Clear source and method for every figure",
          "Stated limitations",
          "No unverified product metrics",
          "A distinction between original research and summaries of practice"
        ]
      },
      {
        heading: "In-app reporting you can use today",
        body: [
          "If what you need is reporting on your own backups, the app already provides it. Reports and Scheduled Reports summarise activity, Backup History records each job, and the Audit Log shows who changed what.",
          "Email alerts on failures, storage-quota warnings and a weekly digest round this out, so stakeholders who never log in can still see that backups are running."
        ]
      },
      {
        heading: "Status",
        body: [
          "Research reports are planned but none are available. No titles or release dates have been set, and we will not list any until they are ready.",
          "For general background now, the learning library and glossary cover the core concepts. To ask about upcoming research, use /contact."
        ]
      }
    ],
    faqs: [
      { q: "Can I download a report today?", a: "No. None have been published yet." },
      { q: "Are the in-app reports the same thing?", a: "No. In-app Reports and Scheduled Reports cover your own organization's backups. This page is about published research." },
      { q: "Will reports require a sign-up?", a: "That has not been decided. Contact us if you want to hear when the first report is available." },
      { q: "Can my team contribute to research?", a: "Possibly in future. Express interest through /contact and describe what you could share." }
    ],
    related: ["/features/alerts-and-reports", "/learn", "/resources", "/glossary", "/contact"]
  },
  {
    path: "/whitepapers",
    slug: "whitepapers",
    title: "Whitepapers",
    seoTitle: "Technical Whitepapers on Backup Architecture",
    description: "Technical topics we cover in depth, including multi-tenant backup architecture and encryption at rest. Whitepapers are available on request through sales.",
    h1: "Technical whitepapers",
    intro: "Whitepapers go deeper than a product page on specific technical topics. They are provided on request so we can make sure the right material reaches the right reviewer.",
    sections: [
      {
        heading: "Who whitepapers are for",
        body: [
          "Security reviewers, architects and procurement teams often need more than a feature list before approving a backup platform. A whitepaper explains how a design choice works, what risk it addresses and what remains the customer's responsibility.",
          "Requests are handled through sales so we can understand your review context and answer follow-up questions directly, rather than leaving a document to be read in isolation."
        ]
      },
      {
        heading: "Topic: multi-tenant backup architecture",
        body: [
          "Data Safeguard is a multi-tenant platform in which each organization gets a dedicated, isolated database. The architectural question this addresses is simple to state: how do you serve many customers from one platform without one customer's data ever being visible to another?",
          "A whitepaper on this topic discusses tenant isolation as a design principle, how it relates to role-based permissions inside an organization, and what an auditor might ask when evaluating it. Detail beyond the published facts is supplied by sales on request."
        ]
      },
      {
        heading: "Topic: encryption at rest and credential handling",
        body: [
          "Backups are encrypted at rest with AES-256-GCM, an authenticated encryption mode that protects both confidentiality and integrity. Credentials are write-only: once saved they are never shown again.",
          "Material on this topic explains, in general terms, why authenticated encryption matters for stored backups and why write-only credentials reduce exposure. Questions about key management specifics should go to sales, since those details are not part of the public site."
        ],
        bullets: [
          "AES-256-GCM encryption at rest",
          "Write-only credentials, encrypted on entry",
          "RBAC and a complete activity log",
          "Isolated database per organization"
        ]
      },
      {
        heading: "How to request a whitepaper",
        body: [
          "Contact sales at /contact/contact-sales and name the topic, your role and what you are evaluating. If you have a security questionnaire, mention it, as it may be more efficient to answer it directly.",
          "There is no gated download form on this site. Material is shared directly so that its scope and accuracy can be discussed."
        ]
      }
    ],
    faqs: [
      { q: "Can I download whitepapers directly?", a: "No. They are provided on request through sales." },
      { q: "Do whitepapers include compliance certifications?", a: "No certifications are claimed. Whitepapers describe how features can support your own compliance work; consult your compliance team." },
      { q: "Is there a whitepaper on key management?", a: "Key management specifics are not published on the site. Ask sales what can be shared." },
      { q: "Can you complete our security questionnaire instead?", a: "Ask sales. Enterprise plans include onboarding, and questionnaires are a common part of evaluation." }
    ],
    related: ["/security", "/features/tenant-isolation", "/features/encrypted-vaults", "/glossary/aes-256-gcm", "/contact/contact-sales"]
  },
  {
    path: "/webinars-and-demos",
    slug: "webinars-and-demos",
    title: "Webinars and Demos",
    seoTitle: "Webinars and Live Product Demos",
    description: "Request a live Data Safeguard demo with sales. See what a demo covers, how to prepare, and how it differs from trying the Free plan yourself.",
    h1: "Webinars and live demos",
    intro: "No scheduled webinars are listed. You can request a live demo with sales, tailored to the sources and team you actually have.",
    sections: [
      {
        heading: "What a live demo covers",
        body: [
          "A demo walks through the core workflow: connect sources, set a cron schedule and retention policy per project, then monitor jobs. It is a chance to see the app areas, including Projects, Databases, Repositories, Backups, Backup History and the Restore Guide, in context.",
          "Because it is live, you can steer it. If your main concern is access control, spend the time on Members, Access Control and the Audit Log. If it is cost, spend it on Plan & Usage and the limits of each plan."
        ]
      },
      {
        heading: "How to prepare",
        body: [
          "Demos are most useful when you bring your real situation. A short list of the data stores you need to protect and the people who need access will make the conversation concrete.",
          "It also helps to know your rough recovery objectives. If you can say how much data each system could lose and how long it could be down, the demo can focus on whether the schedule options fit."
        ],
        bullets: [
          "Which sources: MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3",
          "Approximate data volume per source",
          "Number of team members and their roles",
          "Any SSO or SAML requirement"
        ]
      },
      {
        heading: "Demo or Free plan?",
        body: [
          "If you prefer to explore alone, the Free plan costs $0, includes 3 databases, 10 GB of storage and 3 members, and does not need a credit card. Many evaluators start there and request a demo later with specific questions.",
          "A demo is the better route if you need to evaluate Business or Enterprise features, such as SSO/SAML, SLA and onboarding on Enterprise, or if several stakeholders need to see the product together."
        ]
      },
      {
        heading: "Status of webinars",
        body: [
          "No group webinars are scheduled at present, and none are listed here. If that changes, sessions will be announced on this page with a date and topic.",
          "To request a demo now, go to /contact/contact-sales."
        ]
      }
    ],
    faqs: [
      { q: "How do I book a demo?", a: "Submit a request at /contact/contact-sales with your sources, team size and any questions." },
      { q: "Are webinars recorded?", a: "No webinars have been held yet, so there are no recordings." },
      { q: "Is a demo required before signing up?", a: "No. The Free plan can be started without a credit card." },
      { q: "Can several colleagues join a demo?", a: "Mention it in your request and sales can arrange it." },
      { q: "Is there a cost for a demo?", a: "The site does not list any charge for demos. Contact sales to confirm." }
    ],
    related: ["/contact/contact-sales", "/how-it-works", "/pricing/free-plan", "/pricing/enterprise-plan", "/get-started"]
  },
  {
    path: "/events",
    slug: "events",
    title: "Events",
    seoTitle: "Events: Status and How to Invite Us",
    description: "Data Safeguard has no upcoming events listed. Learn how events will be announced and how to request a speaker, a session or a meeting with the team.",
    h1: "Events",
    intro: "There are no events listed at the moment. This page explains how events will be announced and how you can reach the team if you are organising one.",
    sections: [
      {
        heading: "What will appear here",
        body: [
          "When Data Safeguard takes part in an event, such as a meetup, conference session or customer workshop, it will be listed here with a date, location or online link, and a short description of the topic.",
          "Only confirmed events will be listed. We will not list placeholders or events we are merely considering."
        ]
      },
      {
        heading: "Topics we can speak about",
        body: [
          "If you organise an event for engineers, operations or security people, there are practical backup topics that tend to resonate: setting recovery objectives, designing retention, testing restores, and controlling access to backup data.",
          "Sessions focus on general practice first, with product examples drawn only from verified features such as scheduled backups, per-project retention, encryption at rest and audit logging."
        ],
        bullets: [
          "Backup fundamentals for small teams",
          "Retention policy design",
          "Restore testing in practice",
          "Access control and audit trails for backup data"
        ]
      },
      {
        heading: "How to request a speaker or meeting",
        body: [
          "Send details through /contact: the event name, audience, format, date and what you hope the session will cover. For partnership-type events, /contact/partnership-enquiries is the right route.",
          "If you simply want to meet the team at an event you are attending, mention it via /contact/contact-sales and they will reply directly."
        ]
      },
      {
        heading: "Status",
        body: [
          "No events are currently scheduled. This page will be updated when one is confirmed.",
          "In the meantime, a live demo can be requested at any time via /contact/contact-sales."
        ]
      }
    ],
    faqs: [
      { q: "Are there upcoming events?", a: "None are listed at the moment." },
      { q: "Can Data Safeguard speak at our meetup?", a: "Send a request with details through /contact and the team will respond." },
      { q: "Do you sponsor events?", a: "No sponsorship programme is published. Ask via /contact/partnership-enquiries." },
      { q: "Is there an online alternative?", a: "Yes. You can request a live demo through /contact/contact-sales." }
    ],
    related: ["/webinars-and-demos", "/contact", "/contact/partnership-enquiries", "/contact/contact-sales", "/resources"]
  },
  {
    path: "/partners",
    slug: "partners",
    title: "Partners",
    seoTitle: "Partner Ecosystem and Programme",
    description: "How Data Safeguard works with partners such as agencies and managed service providers, the kinds of partnership in scope, and how the programme is developing.",
    h1: "The Data Safeguard partner ecosystem",
    intro: "Partners help more teams protect their data well. This page describes the kinds of partnership that fit the platform and how the programme is taking shape.",
    sections: [
      {
        heading: "Why partners fit a multi-tenant backup platform",
        body: [
          "Data Safeguard gives each organization a dedicated, isolated database, along with per-role permissions, member invites and a complete activity log. Those properties suit firms that look after systems for several clients, because each client's backups can sit in its own organization with clearly controlled access.",
          "Agencies, managed service providers and consultants are the natural fit. They already know their clients' databases and repositories, and a consistent backup platform helps them deliver the same standard across every engagement."
        ]
      },
      {
        heading: "Kinds of partnership in scope",
        body: [
          "Partnerships broadly fall into two groups. Service partners implement and run backups for their clients. Referral partners introduce clients who then work with Data Safeguard directly.",
          "Technology integrations are a separate matter. The platform's published sources are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, with Google Drive listed as a storage target. Integration partnerships beyond those are not announced."
        ],
        bullets: [
          "Service partners: agencies, MSPs, consultants",
          "Referral partners: firms that recommend the platform",
          "Affiliates: see the separate affiliate programme"
        ]
      },
      {
        heading: "What partners can rely on",
        body: [
          "Partners can rely on the published product facts and plans: Free at $0, Pro at $49 per month, Business at $199 per month and Enterprise on custom terms. Partner-specific terms, if any, are agreed directly and are not published here.",
          "We do not publish partner tiers, margins or badges that do not yet exist. When programme details are formalised, they will be stated on this page."
        ]
      },
      {
        heading: "Status and next steps",
        body: [
          "The partner programme is being developed and no partners are listed. If you are interested, apply through /partners/become-a-partner or write to /contact/partnership-enquiries.",
          "If you are a client looking for help, see /partners/find-a-partner."
        ]
      }
    ],
    faqs: [
      { q: "Is there a formal partner programme?", a: "It is being developed. Interested firms can apply now and terms are discussed directly." },
      { q: "Can an MSP manage backups for several clients?", a: "The platform gives each organization an isolated database with role-based access, which suits that model. Contact sales to confirm how multi-client arrangements are set up." },
      { q: "Are partner discounts published?", a: "No. Any partner terms are agreed directly." },
      { q: "How is a partner different from an affiliate?", a: "Partners typically deliver services or refer clients in depth. Affiliates promote the product. See /affiliates." }
    ],
    related: ["/partners/become-a-partner", "/partners/find-a-partner", "/use-cases/backups-for-managed-service-providers", "/use-cases/backups-for-agencies", "/contact/partnership-enquiries"]
  },
  {
    path: "/partners/become-a-partner",
    slug: "become-a-partner",
    title: "Become a Partner",
    seoTitle: "Become a Data Safeguard Partner",
    description: "How to apply to become a Data Safeguard partner: who should apply, what to include in your enquiry, and what happens after you get in touch.",
    h1: "Become a partner",
    intro: "If your firm builds, runs or advises on systems that hold important data, a partnership may suit you. Here is how to apply and what to expect.",
    sections: [
      {
        heading: "Who should apply",
        body: [
          "The strongest fit is a firm that already looks after databases or repositories for clients: development agencies, managed service providers, DevOps consultancies and independent database specialists.",
          "You do not need to be large. What matters is that you have clients who need dependable, scheduled backups and that you can help them configure schedules, retention and access sensibly."
        ]
      },
      {
        heading: "What to include in your enquiry",
        body: [
          "A clear enquiry saves time on both sides. Describe your firm, the clients you serve and the systems they run. Say whether you want to deliver services, refer clients, or both.",
          "It also helps to say which plans your clients are likely to need, based on the published limits, so the conversation starts from real numbers."
        ],
        bullets: [
          "Firm name, website and services",
          "Typical client size and sector",
          "Sources in use: MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3",
          "Preferred partnership type: service, referral or both"
        ]
      },
      {
        heading: "What happens next",
        body: [
          "Enquiries are reviewed by the team, who will reply to discuss fit. There is no published timeline or automatic approval, and no partnership terms exist until they are agreed in writing.",
          "A good way to prepare is to try the product. The Free plan has 3 databases, 10 GB and 3 members at $0, which is enough to evaluate the workflow with an internal project."
        ]
      },
      {
        heading: "How to apply",
        body: [
          "Send your enquiry through /contact/partnership-enquiries. If you also have an immediate client requirement, mention it so sales can be involved.",
          "If you only want to promote the product rather than deliver services, the affiliate programme at /affiliates may be a better match."
        ]
      }
    ],
    faqs: [
      { q: "Is there an application fee?", a: "None is published. Contact us to confirm." },
      { q: "Do I need certification to become a partner?", a: "No certification programme is published." },
      { q: "How long does review take?", a: "There is no published timeline. The team will reply to discuss fit." },
      { q: "Can I start using the product while I apply?", a: "Yes. The Free plan needs no credit card." }
    ],
    related: ["/partners", "/contact/partnership-enquiries", "/affiliates", "/pricing/free-plan", "/use-cases/backups-for-agencies"]
  },
  {
    path: "/partners/find-a-partner",
    slug: "find-a-partner",
    title: "Find a Partner",
    seoTitle: "Find a Data Safeguard Partner",
    description: "A partner directory is coming. Until it is published, sales can help you get set up or point you toward suitable help for your backup project.",
    h1: "Find a partner",
    intro: "A public partner directory is planned but not yet available. Here is how to get help today and how to choose an implementation partner well.",
    sections: [
      {
        heading: "When a partner helps",
        body: [
          "Many teams can set up Data Safeguard themselves: connect sources, choose a cron schedule and retention per project, and invite members. A partner adds value when you lack in-house time, run many systems, or want someone to own backup operations for you.",
          "Partners can also help with the parts that are about your organization rather than the tool, such as agreeing recovery objectives, writing a restore runbook and deciding who should hold which role."
        ]
      },
      {
        heading: "How to choose a partner",
        body: [
          "Whichever firm you work with, ask how they will handle access to your backups. They should use their own member accounts with appropriate roles, not shared logins, so the audit log shows who did what.",
          "Ask too how they test restores, and what they hand over if the engagement ends. You should always remain the owner of your organization and its data."
        ],
        bullets: [
          "Individual member accounts, not shared logins",
          "Least-privilege roles",
          "A documented restore test",
          "A clear exit and handover plan"
        ]
      },
      {
        heading: "Help available today",
        body: [
          "Until the directory is published, contact sales at /contact/contact-sales. Describe your systems and what kind of help you need, and they can advise on next steps.",
          "Enterprise plans include SLA and onboarding, which may cover what you would otherwise seek from a partner."
        ]
      },
      {
        heading: "Status",
        body: [
          "No partners are listed yet. Partners will only appear here once a relationship is agreed.",
          "If you are a firm that would like to be listed, see /partners/become-a-partner."
        ]
      }
    ],
    faqs: [
      { q: "Is there a partner directory?", a: "Not yet. It is planned." },
      { q: "Can Data Safeguard help with setup directly?", a: "Enterprise includes onboarding. For other plans, contact sales to discuss options." },
      { q: "Should a partner have admin access?", a: "Give the narrowest role that lets them do the work. Access Control and the Audit Log help you manage and review this." },
      { q: "Can I remove a partner's access later?", a: "Members and Access Control are managed in the app. Contact support for specific steps." }
    ],
    related: ["/partners", "/contact/contact-sales", "/pricing/enterprise-plan", "/features/roles-rbac-and-audit", "/glossary/least-privilege"]
  },
  {
    path: "/vendors",
    slug: "vendors",
    title: "Vendors",
    seoTitle: "Vendor Ecosystem and Supplier Information",
    description: "Information for suppliers who want to work with Data Safeguard: how vendor relationships are approached, what we look for, and where to start.",
    h1: "Vendors and suppliers",
    intro: "This section is for companies that want to supply goods or services to Data Safeguard. It sets out how we think about suppliers and where to find the details.",
    sections: [
      {
        heading: "Why vendor standards matter for a backup company",
        body: [
          "Customers trust a backup platform with copies of their most important data. That trust extends to every supplier who touches the systems, people or processes behind the product.",
          "For that reason, the same principles that shape the product, such as least-privilege access, encrypted storage and a clear audit trail, also shape what we expect from suppliers."
        ]
      },
      {
        heading: "What this section contains",
        body: [
          "The vendor pages explain how to register interest, what documentation a supplier would normally be asked for, and the standards relationships are expected to follow. They describe general good practice; binding terms are agreed in individual contracts.",
          "Pages in this section:"
        ],
        bullets: [
          "Become a vendor: how to register interest, at /vendors/become-a-vendor",
          "Requirements: eligibility, documents and security expectations, at /vendors/vendor-requirements",
          "Policies: standards for working together, at /vendors/vendor-policies"
        ]
      },
      {
        heading: "Vendors versus partners",
        body: [
          "A vendor supplies something to Data Safeguard. A partner works alongside Data Safeguard to serve customers. If you want to resell, refer or implement the product, see /partners instead.",
          "Some firms are both, and that is fine. Raise both interests in your first message."
        ]
      },
      {
        heading: "Status",
        body: [
          "There is no open procurement or tender listed at present. Supplier enquiries are welcome and are reviewed as needs arise.",
          "Start with /vendors/become-a-vendor or send a message through /contact."
        ]
      }
    ],
    faqs: [
      { q: "Are there open tenders?", a: "None are listed at present." },
      { q: "Is there a supplier portal?", a: "Not yet. Use /contact to register interest." },
      { q: "Are the vendor policies binding?", a: "No. These pages describe general standards. Binding terms are set in individual contracts." },
      { q: "I want to resell the product. Is this the right section?", a: "No. See /partners or /affiliates." }
    ],
    related: ["/vendors/become-a-vendor", "/vendors/vendor-requirements", "/vendors/vendor-policies", "/partners", "/contact"]
  },
  {
    path: "/vendors/become-a-vendor",
    slug: "become-a-vendor",
    title: "Become a Vendor",
    seoTitle: "Become a Vendor: Registration Process",
    description: "How suppliers register interest with Data Safeguard, what to include in a first enquiry, and the typical stages from introduction to agreement.",
    h1: "Become a vendor",
    intro: "Registering interest is straightforward. This page explains what to send and the stages a supplier relationship usually passes through.",
    sections: [
      {
        heading: "Step one: register interest",
        body: [
          "Send a short introduction through /contact. Say what you supply, who you already supply, and why you think it is relevant to a backup platform.",
          "Keep it specific. A clear description of one relevant service is more useful than a full catalogue."
        ],
        bullets: [
          "Company name and website",
          "What you supply and how it is delivered",
          "A contact name and email for follow-up",
          "Any relevant security or quality documentation you already hold"
        ]
      },
      {
        heading: "Step two: assessment",
        body: [
          "If there is a potential need, you may be asked for further information. For any supplier that would handle data or access systems, this normally includes security questions, as described on /vendors/vendor-requirements.",
          "The depth of assessment generally matches the risk. A supplier of office goods needs little review, while one with system access needs much more."
        ]
      },
      {
        heading: "Step three: agreement",
        body: [
          "Relationships are formalised in a written agreement. Terms are negotiated case by case, and nothing on this website forms part of any contract.",
          "Where a supplier will process personal data, a data processing agreement is common good practice, and access should be limited to what the work requires."
        ]
      },
      {
        heading: "What to expect",
        body: [
          "There is no published timeline and no guarantee that an enquiry leads to work. Enquiries are reviewed as needs arise.",
          "If you do not hear back immediately, your details are not lost. Sending repeated messages does not speed up review."
        ]
      }
    ],
    faqs: [
      { q: "Is there a registration form?", a: "Use the contact page for now. A dedicated vendor portal is not available." },
      { q: "Do I need security certifications?", a: "Requirements depend on what you supply. See /vendors/vendor-requirements for what is usually requested." },
      { q: "How long does assessment take?", a: "There is no published timeline." },
      { q: "Will I be told if my enquiry is unsuccessful?", a: "We aim to respond, but cannot guarantee a reply to every unsolicited enquiry." }
    ],
    related: ["/vendors", "/vendors/vendor-requirements", "/vendors/vendor-policies", "/contact", "/security"]
  },
  {
    path: "/vendors/vendor-requirements",
    slug: "vendor-requirements",
    title: "Vendor Requirements",
    seoTitle: "Vendor Requirements and Security Expectations",
    description: "The eligibility, documentation and security expectations a supplier to a data-protection company should be ready to meet, explained as general good practice.",
    h1: "Vendor requirements",
    intro: "These are the expectations a supplier to a data-protection company should be ready to meet. They describe general good practice; contract-specific requirements are confirmed during assessment.",
    sections: [
      {
        heading: "Eligibility",
        body: [
          "A supplier should be a properly registered business able to enter contracts and issue invoices. It should be able to name an accountable contact for the relationship.",
          "Suppliers that will handle data, systems or credentials face a higher bar than those that do not. The rest of this page focuses on that higher-risk group."
        ]
      },
      {
        heading: "Documentation commonly requested",
        body: [
          "Expect to be asked for basic company information and, for higher-risk services, a description of your security practices. Independent certifications or audit reports are useful where you hold them, but the questions matter more than the badge.",
          "You may also be asked how you handle subcontractors, since your suppliers become part of the chain."
        ],
        bullets: [
          "Company registration and contact details",
          "A summary of security practices or a completed questionnaire",
          "Any independent certifications or audit reports you hold",
          "A list of relevant subcontractors",
          "Incident notification commitments"
        ]
      },
      {
        heading: "Security expectations",
        body: [
          "The product itself follows certain principles: encryption at rest with AES-256-GCM, write-only credentials, isolated data per organization, role-based access and a complete audit log. It is reasonable to expect suppliers with access to sensitive systems to follow comparable principles in their own work.",
          "In practice that means individual accounts rather than shared ones, access limited to what the task requires, encryption of sensitive data in transit and at rest, prompt removal of access when work ends, and timely notice of any security incident."
        ]
      },
      {
        heading: "How requirements are applied",
        body: [
          "Requirements are proportionate. A supplier with no data access will not be asked for the same evidence as one handling credentials.",
          "Final requirements for any relationship are set in the written agreement. Questions can be raised through /contact before you start."
        ]
      }
    ],
    faqs: [
      { q: "Must vendors hold a specific certification?", a: "No single certification is published as mandatory. Requirements depend on the service and are confirmed during assessment." },
      { q: "Will you send a security questionnaire?", a: "Suppliers with access to data or systems should expect one." },
      { q: "Do subcontractors need review?", a: "Often, if they will touch data or systems. You may be asked to list them." },
      { q: "Are these requirements contractual?", a: "No. This page is guidance. Binding requirements are set in the agreement." }
    ],
    related: ["/vendors", "/vendors/vendor-policies", "/security", "/glossary/least-privilege", "/glossary/encryption-at-rest"]
  },
  {
    path: "/vendors/vendor-policies",
    slug: "vendor-policies",
    title: "Vendor Policies",
    seoTitle: "Vendor Policies and Working Standards",
    description: "The standards Data Safeguard expects in supplier relationships: confidentiality, data handling, conduct, incident reporting and how concerns are raised.",
    h1: "Vendor policies and standards",
    intro: "This page summarises the standards that guide supplier relationships. The authoritative policies are issued by Data Safeguard during contracting; this page summarises their intent only.",
    sections: [
      {
        heading: "Confidentiality and data handling",
        body: [
          "Suppliers should treat any information they receive as confidential unless told otherwise, and use it only for the agreed work. Where personal or customer data is involved, it should be handled under a written agreement that sets out its purpose and limits.",
          "Data should not be copied to personal devices or unmanaged services, and it should be returned or securely deleted when the work ends."
        ]
      },
      {
        heading: "Access and accountability",
        body: [
          "Any access granted to a supplier should be tied to a named individual, limited to what the task needs, and removed promptly when no longer required. This mirrors how the product itself handles access through per-role permissions and an audit log.",
          "Credentials should never be shared by email or chat, and should be stored securely."
        ],
        bullets: [
          "Named individual accounts",
          "Least-privilege access",
          "Prompt removal at end of work",
          "No sharing of credentials over insecure channels"
        ]
      },
      {
        heading: "Conduct and fairness",
        body: [
          "Suppliers are expected to act honestly and lawfully, avoid conflicts of interest, and not offer gifts or inducements intended to influence decisions.",
          "Fair dealing runs both ways. Selection should be based on suitability, quality and value, and concerns about a process can be raised openly."
        ]
      },
      {
        heading: "Incidents and concerns",
        body: [
          "If a supplier suspects a security incident affecting work for Data Safeguard, it should report it without delay through the contact agreed in its contract, or via /contact if none exists.",
          "Concerns about conduct can also be raised through the speak-up channels at /speak-up."
        ]
      }
    ],
    faqs: [
      { q: "Are these the full vendor policies?", a: "No. They summarise intent. Authoritative policies are provided during contracting." },
      { q: "How should a vendor report a security incident?", a: "Promptly, through the contact in your contract, or /contact if none has been set." },
      { q: "Can vendors raise concerns confidentially?", a: "See /speak-up for confidential reporting options." },
      { q: "Do these policies apply to partners too?", a: "Partner relationships are agreed separately, though the same principles generally apply." }
    ],
    related: ["/vendors", "/vendors/vendor-requirements", "/speak-up", "/security", "/contact"]
  },
  {
    path: "/affiliates",
    slug: "affiliates",
    title: "Affiliates",
    seoTitle: "Affiliate Programme Overview",
    description: "An overview of the Data Safeguard affiliate programme: who it suits, how to describe the product accurately, and how terms are issued on acceptance.",
    h1: "The affiliate programme",
    intro: "The affiliate programme is for creators, writers and communities who want to recommend Data Safeguard to their audience. Here is how it is intended to work.",
    sections: [
      {
        heading: "Who it suits",
        body: [
          "Affiliates are typically people with a technical audience: authors of developer tutorials, newsletter writers, course creators, and maintainers of developer communities. Their readers run databases and repositories and need dependable backups.",
          "The best affiliates already understand backups and can explain why scheduled, encrypted, verified backups matter. Recommendations work when they are honest and relevant."
        ]
      },
      {
        heading: "Describing the product accurately",
        body: [
          "Affiliates must describe Data Safeguard using published facts only. That includes scheduled backups with cron and per-project retention, AES-256-GCM encryption at rest, write-only credentials, an isolated database per organization, RBAC with a complete audit log, and email alerts.",
          "Do not attribute features that are not published, quote unverified statistics, or claim compliance certifications. Inaccurate claims hurt your readers and the programme alike."
        ],
        bullets: [
          "Sources: MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3",
          "Plans: Free $0, Pro $49/mo, Business $199/mo, Enterprise custom",
          "Free plan: 3 databases, 10 GB, 3 members, no credit card"
        ]
      },
      {
        heading: "How the programme works",
        body: [
          "Applicants apply through /affiliates/join-the-affiliate-programme. If accepted, the authoritative affiliate terms are issued at that point, including how referrals are tracked and any commission. No commission rates are published on this site.",
          "Affiliates should disclose the relationship clearly to their audience, as advertising rules in many places require."
        ]
      },
      {
        heading: "Status",
        body: [
          "The affiliate programme is being prepared. Applications are welcome, and terms are issued on acceptance.",
          "If you are a firm that delivers services rather than content, see /partners."
        ]
      }
    ],
    faqs: [
      { q: "What commission do affiliates earn?", a: "No rates are published. Terms are issued on acceptance." },
      { q: "Do I need to be a customer?", a: "It is not stated as a requirement, but trying the Free plan helps you describe the product accurately." },
      { q: "Must I disclose that I am an affiliate?", a: "Yes. Clear disclosure is expected and is often a legal requirement." },
      { q: "Can I offer my audience a discount?", a: "No affiliate discounts are published. Ask when you apply." }
    ],
    related: ["/affiliates/join-the-affiliate-programme", "/affiliates/affiliate-terms", "/partners", "/pricing", "/features"]
  },
  {
    path: "/affiliates/join-the-affiliate-programme",
    slug: "join-the-affiliate-programme",
    title: "Join the Affiliate Programme",
    seoTitle: "Apply to Join the Affiliate Programme",
    description: "How to apply to the Data Safeguard affiliate programme: what to include, how applications are reviewed, and what happens if you are accepted.",
    h1: "Apply as an affiliate",
    intro: "Applying takes one message. Tell us about your audience and how you would recommend the product, and we will review it.",
    sections: [
      {
        heading: "What to include",
        body: [
          "Describe where you publish and who reads it. Links to a few representative pieces of your work are more useful than audience numbers alone.",
          "Explain how you would present Data Safeguard. A tutorial on scheduling database backups, for example, is a natural fit; a generic banner placement is less so."
        ],
        bullets: [
          "Your name and the channels you publish on",
          "Links to representative work",
          "A description of your audience",
          "How you plan to feature the product"
        ]
      },
      {
        heading: "How applications are reviewed",
        body: [
          "Applications are considered for relevance to a technical audience and for a record of accurate, honest content. Channels that rely on misleading claims or spam are not a fit.",
          "There is no published timeline. Being reviewed does not imply acceptance."
        ]
      },
      {
        heading: "If you are accepted",
        body: [
          "You will receive the authoritative affiliate terms, which cover tracking, any commission, payment and conduct. Read them carefully before promoting anything.",
          "Until you have accepted those terms, please do not present yourself as an affiliate or use referral links."
        ]
      },
      {
        heading: "How to apply",
        body: [
          "Send your application through /contact/partnership-enquiries and mention the affiliate programme in your message.",
          "While you wait, you can explore the product on the Free plan, which costs $0 and needs no credit card, so your content reflects real use."
        ]
      }
    ],
    faqs: [
      { q: "Where do I apply?", a: "Through /contact/partnership-enquiries, mentioning the affiliate programme." },
      { q: "Is there a minimum audience size?", a: "None is published. Relevance and quality matter most." },
      { q: "When will I hear back?", a: "There is no published timeline." },
      { q: "Can I promote the product before acceptance?", a: "You can mention it honestly as anyone could, but do not present yourself as an affiliate until terms are accepted." }
    ],
    related: ["/affiliates", "/affiliates/affiliate-terms", "/contact/partnership-enquiries", "/pricing/free-plan", "/partners"]
  },
  {
    path: "/affiliates/affiliate-terms",
    slug: "affiliate-terms",
    title: "Affiliate Terms",
    seoTitle: "Affiliate Terms: How They Are Issued",
    description: "The authoritative affiliate terms are issued by Data Safeguard on acceptance. This page explains what such terms normally cover and how to request them.",
    h1: "Affiliate terms",
    intro: "The authoritative affiliate terms are issued by Data Safeguard. This page summarises published facts only and does not form any agreement.",
    sections: [
      {
        heading: "How terms are issued",
        body: [
          "Affiliate terms are provided to applicants when they are accepted into the programme. They are the only binding statement of the relationship.",
          "Nothing on this page creates rights or obligations. If anything here appears to conflict with the terms you receive, the issued terms apply."
        ]
      },
      {
        heading: "What affiliate terms normally cover",
        body: [
          "As general background, affiliate agreements across the industry typically address a common set of topics. Reading for these will help you review the terms when you receive them.",
          "Pay particular attention to how a referral is attributed and when it is considered valid, since that is where most disagreements arise."
        ],
        bullets: [
          "Eligibility and acceptance",
          "How referrals are tracked and attributed",
          "Commission, if any, and when it is paid",
          "Permitted and prohibited promotion methods",
          "Use of brand names and logos",
          "Disclosure obligations",
          "Termination and changes to the terms"
        ]
      },
      {
        heading: "Published facts that bear on the terms",
        body: [
          "The published plans are Free at $0, Pro at $49 per month, Business at $199 per month, and Enterprise on custom terms. Any affiliate commission would be described in the issued terms; none is published here.",
          "Affiliates must describe the product using verified features only, and should not make compliance, uptime or usage claims that are not published."
        ]
      },
      {
        heading: "How to request the terms",
        body: [
          "Apply through /affiliates/join-the-affiliate-programme. If you have questions about the terms before applying, ask through /contact/partnership-enquiries.",
          "Keep a copy of the terms you accept, and check for updates if you are notified of changes."
        ]
      }
    ],
    faqs: [
      { q: "Is this page the affiliate agreement?", a: "No. The authoritative terms are issued on acceptance." },
      { q: "Can I see the terms before applying?", a: "Ask through /contact/partnership-enquiries." },
      { q: "What commission is offered?", a: "None is published. It would be set out in the issued terms." },
      { q: "Which plans can I refer customers to?", a: "Any published plan: Free, Pro, Business or Enterprise. Attribution rules are set in the terms." }
    ],
    related: ["/affiliates", "/affiliates/join-the-affiliate-programme", "/contact/partnership-enquiries", "/pricing", "/legal/terms-of-service"]
  }
];
