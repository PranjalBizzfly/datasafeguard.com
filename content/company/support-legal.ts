import type { SitePage } from "../types";

export const supportLegalPages: SitePage[] = [
  {
    path: "/feedback",
    slug: "feedback",
    title: "Feedback",
    seoTitle: "Share Feedback and Feature Ideas",
    description: "Tell the Data Safeguard team what works, what does not and what you would like next. How feedback is gathered, read and used to shape the product.",
    h1: "Share feedback and feature ideas",
    intro: "Feedback from people who run backups every day is the most useful input a backup product can get. This page explains what kind of feedback helps most and how to send it.",
    sections: [
      {
        heading: "What this page is for",
        body: [
          "This is the place to tell Data Safeguard what you think of the product and the website. That includes things that work well, things that are confusing, features you expected but could not find, and ideas for how backup and restore could be easier for your team.",
          "Feedback is different from a support request or a complaint. If a backup job is failing or you cannot reach your data, use /support/contact-support so the issue is handled as a problem. If you are unhappy with how something was handled and want a formal response, see /feedback/complaints."
        ]
      },
      {
        heading: "Feedback that helps most",
        body: [
          "The most useful feedback describes a real situation. Instead of saying a feature is missing, explain what you were trying to do, which area of the app you were in (for example Projects, Backups, Backup History or the Restore Guide), and where you got stuck. That context makes it far easier to understand the underlying need.",
          "It also helps to say how often the situation comes up and what you do today as a workaround. A small annoyance that happens on every scheduled run can matter more than a rare edge case."
        ],
        bullets: [
          "What you were trying to achieve",
          "Which app area or page you were using",
          "What happened, and what you expected instead",
          "How often it affects you and your current workaround"
        ]
      },
      {
        heading: "Ideas for sources and features",
        body: [
          "Data Safeguard currently supports MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3 as sources, with Google Drive and DigitalOcean appearing as storage targets in the app. If your team depends on another source or destination, tell us which one and how you use it.",
          "Requests are read and considered, but this page does not promise that any particular idea will be built or on what timeline. Where a suggestion is taken forward, it will be reflected in product updates rather than in individual commitments."
        ]
      },
      {
        heading: "How to send feedback now",
        body: [
          "A dedicated feedback portal is planned. Until it is published, send feedback through the contact form at /contact and choose a subject that makes clear it is product feedback. Please do not include passwords, connection strings or other secrets in your message.",
          "If your feedback relates to a sales conversation or a plan decision, /contact/contact-sales is the better route, and partnership ideas belong at /contact/partnership-enquiries."
        ]
      }
    ],
    faqs: [
      { q: "Will I get a reply to my feedback?", a: "Feedback is read by the team, but not every message receives an individual reply. If you need a response, say so in your message or use /support/contact-support for an issue." },
      { q: "Can I request a new backup source?", a: "Yes. Describe the source, how you use it and why it matters. This page does not promise that any request will be built." },
      { q: "Is feedback the same as a complaint?", a: "No. Feedback shapes the product. A complaint asks for a formal response to something that went wrong, and has its own process at /feedback/complaints." },
      { q: "Should I include technical details?", a: "Include the app area, steps and expected outcome. Never include credentials or connection strings." }
    ],
    related: ["/feedback/complaints", "/support/contact-support", "/contact", "/integrations", "/features"]
  },
  {
    path: "/feedback/complaints",
    slug: "complaints",
    title: "Complaints",
    seoTitle: "How to Make a Formal Complaint",
    description: "How to raise a formal complaint with Data Safeguard, what information to include, and what a fair complaints process normally looks like from start to finish.",
    h1: "Making a formal complaint",
    intro: "If something has gone wrong and you want it formally recorded and answered, this page explains how to raise a complaint and what information makes it easier to resolve.",
    sections: [
      {
        heading: "When to use the complaints process",
        body: [
          "A complaint is appropriate when you are dissatisfied with the service, a decision, billing, or the way an earlier request was handled, and you want a formal response. It is separate from day-to-day support. A failing backup job should go to /support/contact-support first, because that is the fastest way to get it fixed.",
          "If a support request has not resolved the issue, or you are unhappy with how it was handled, that is a good point to escalate into a complaint and reference the earlier conversation."
        ]
      },
      {
        heading: "What to include",
        body: [
          "A clear complaint is easier to investigate. Explain what happened, when it happened, who or what was involved, and what outcome you are asking for. Mention your organization name and the email address on your account so the right records can be found.",
          "If the complaint concerns activity inside the product, such as a changed setting or a removed member, the organization's audit log may help establish what happened and when. Owners and administrators can review it in the Audit Log area of the app."
        ],
        bullets: [
          "Your name, organization and account email",
          "A short timeline of what happened",
          "References to any earlier support conversation",
          "The outcome you are seeking"
        ]
      },
      {
        heading: "What a fair process normally looks like",
        body: [
          "Good complaints handling generally follows a simple pattern: the complaint is acknowledged, someone is made responsible for it, the facts are investigated, and a written response explains the conclusion and any action taken. If the person complaining is not satisfied, there is usually a route to have the matter reviewed again.",
          "This page describes that general practice. Data Safeguard has not yet published formal response timeframes or an escalation ladder, so this page does not commit to specific timescales."
        ]
      },
      {
        heading: "Status and how to complain now",
        body: [
          "A formal complaints policy is being prepared and will be published here. Until then, send your complaint through /contact and start the message with the word Complaint so it is routed and recorded as one.",
          "If your complaint relates to ethics, misconduct or a workplace matter rather than the service, the speak-up pages at /speak-up are the more appropriate route."
        ]
      }
    ],
    faqs: [
      { q: "How long will a response take?", a: "Formal timeframes have not yet been published. Contact us to ask about the expected timescale for your complaint." },
      { q: "Can I complain about billing?", a: "Yes. Include your organization, plan and the details of the charge in question." },
      { q: "Is a complaint the same as a support ticket?", a: "No. Support fixes problems. A complaint asks for a formal, recorded response to dissatisfaction, often after support has been tried." },
      { q: "Where do I report ethical concerns?", a: "Use /speak-up and its sub-pages, which cover ethics, workplace and whistleblower matters." }
    ],
    related: ["/feedback", "/support/contact-support", "/speak-up", "/contact", "/legal"]
  },
  {
    path: "/speak-up",
    slug: "speak-up",
    title: "Speak Up",
    seoTitle: "Speak Up: Confidential Reporting",
    description: "An overview of how to raise concerns about ethics, misconduct, workplace issues or wrongdoing with Data Safeguard, and the principles behind confidential reporting.",
    h1: "Speak up: raising concerns confidentially",
    intro: "Anyone who sees something that seems wrong should be able to say so safely. This page explains the routes for raising concerns and the principles that guide how they should be handled.",
    sections: [
      {
        heading: "What speaking up covers",
        body: [
          "Speak-up channels exist for concerns that are more serious than ordinary feedback: possible misconduct, unethical behaviour, breaches of law or policy, and workplace issues such as harassment or unsafe conditions. They are open to employees, contractors, partners, vendors, customers and anyone else with a genuine concern.",
          "Product bugs and service problems are not speak-up matters. Those belong with /support/contact-support, and dissatisfaction with the service belongs with /feedback/complaints."
        ],
        bullets: [
          "Ethics concerns: /speak-up/ethics-concerns",
          "Workplace concerns: /speak-up/workplace-concerns",
          "Whistleblowing: /speak-up/whistleblower-procedures",
          "Anonymous reporting: /speak-up/anonymous-reporting"
        ]
      },
      {
        heading: "Principles of a good reporting process",
        body: [
          "Well-run reporting processes share a few principles. Reports are treated confidentially and shared only with people who need to know. People who report in good faith are protected from retaliation. Concerns are assessed fairly and promptly, and the people involved are treated with respect while facts are established.",
          "These are widely accepted principles, and they describe what this channel aims to follow. They are not a substitute for a formal policy, and they do not replace any rights you have under the law where you live or work."
        ]
      },
      {
        heading: "Status of the speak-up programme",
        body: [
          "A formal speak-up policy, including any dedicated or third-party reporting channel, is being prepared and will be published here. This page does not claim that such a channel already exists.",
          "Until then, concerns can be raised through /contact. Mark the message as confidential and avoid including more personal data than is needed to describe the concern."
        ]
      },
      {
        heading: "If the matter is urgent",
        body: [
          "If someone is in immediate danger, contact local emergency services first. A company reporting channel is not a substitute for emergency help.",
          "If you believe a crime has been committed, you may also report it to the relevant authorities. Raising a concern internally does not prevent you from doing so."
        ]
      }
    ],
    faqs: [
      { q: "Who can raise a concern?", a: "Anyone with a genuine concern, including staff, contractors, partners, vendors and customers." },
      { q: "Is there an anonymous hotline?", a: "No dedicated anonymous channel has been published yet. See /speak-up/anonymous-reporting for the current position." },
      { q: "Will I face retaliation for reporting?", a: "Good practice is that people who report in good faith are protected from retaliation. The formal policy setting this out is being prepared." },
      { q: "Should I report product bugs here?", a: "No. Use /support/contact-support for product problems." }
    ],
    related: ["/speak-up/ethics-concerns", "/speak-up/workplace-concerns", "/speak-up/whistleblower-procedures", "/speak-up/anonymous-reporting", "/contact"]
  },
  {
    path: "/speak-up/anonymous-reporting",
    slug: "anonymous-reporting",
    title: "Anonymous Reporting",
    seoTitle: "Anonymous Reporting: How It Works",
    description: "How anonymous reporting generally works, its trade-offs, and the current position on raising a concern with Data Safeguard without revealing your identity.",
    h1: "Anonymous reporting",
    intro: "Some people will only raise a concern if they can stay anonymous. This page explains how anonymous reporting usually works, where its limits lie, and what is available today.",
    sections: [
      {
        heading: "How anonymous reporting usually works",
        body: [
          "In many organisations, anonymous reports go through a channel that does not record who sent them, often operated by an independent provider. The reporter typically receives a reference code so they can check for updates or answer follow-up questions without revealing their identity.",
          "Anonymity differs from confidentiality. A confidential report means your identity is known to a small number of people and protected. An anonymous report means it is not known at all."
        ]
      },
      {
        heading: "The trade-offs of staying anonymous",
        body: [
          "Anonymous reports can be harder to investigate. If investigators cannot ask follow-up questions, important details may be missing, and it can be difficult to give the reporter feedback on the outcome.",
          "If you choose to report anonymously, give as much specific detail as you can in the first report: what happened, when, where, who was involved, and how you know. Avoid details that would identify you unless you are comfortable with that."
        ],
        bullets: [
          "Dates, times and places",
          "What was said or done, as specifically as possible",
          "Any documents or records that support the concern",
          "Whether others witnessed it"
        ]
      },
      {
        heading: "Current status",
        body: [
          "Data Safeguard has not yet published a dedicated anonymous reporting channel. When one is in place, details of how to use it will be published on this page.",
          "Until then, you can send a concern through /contact. The form asks for a name and email, so it is not anonymous; you may wish to use the confidential route described on /speak-up instead."
        ]
      },
      {
        heading: "Other options",
        body: [
          "Depending on where you are, external bodies such as regulators may accept reports, sometimes anonymously. The /speak-up/whistleblower-procedures page describes this in general terms.",
          "If you are unsure which route fits your situation, independent legal advice can help you understand your options and protections."
        ]
      }
    ],
    faqs: [
      { q: "Can I report anonymously today?", a: "A dedicated anonymous channel has not been published yet. The contact form requires a name and email." },
      { q: "What is the difference between anonymous and confidential?", a: "Anonymous means nobody knows who reported. Confidential means a few people know and your identity is protected." },
      { q: "Will an anonymous report be investigated?", a: "Good practice is to assess every report, but investigation can be harder without a way to ask follow-up questions." },
      { q: "Where will the channel be announced?", a: "On this page, once it is in place." }
    ],
    related: ["/speak-up", "/speak-up/whistleblower-procedures", "/speak-up/ethics-concerns", "/contact"]
  },
  {
    path: "/speak-up/ethics-concerns",
    slug: "ethics-concerns",
    title: "Ethics Concerns",
    seoTitle: "Raising an Ethics Concern",
    description: "How to raise concerns about unethical behaviour, conflicts of interest, misuse of data or other misconduct involving Data Safeguard, and what details help.",
    h1: "Raising an ethics concern",
    intro: "Ethical concerns are not always clear-cut. This page describes the kinds of matters worth raising and how to raise them, even when you are not sure a rule has been broken.",
    sections: [
      {
        heading: "What counts as an ethics concern",
        body: [
          "Ethics concerns cover conduct that seems dishonest, unfair or harmful, whether or not a specific law is involved. For a company that handles backups of other organisations' data, misuse of data or access is a particularly serious kind of concern.",
          "You do not need proof to raise a concern. A reasonable, good-faith belief that something may be wrong is enough to start a conversation."
        ],
        bullets: [
          "Bribery, gifts or hospitality that could influence decisions",
          "Undisclosed conflicts of interest",
          "Misuse of customer data or system access",
          "Misleading statements to customers, partners or the public",
          "Fraud, falsified records or improper accounting"
        ]
      },
      {
        heading: "Why data ethics matters for a backup platform",
        body: [
          "A backup service holds copies of data that customers consider valuable. The product's published controls reflect that: credentials are write-only, backups are encrypted at rest with AES-256-GCM, each organization has a dedicated isolated database, and an activity log records actions.",
          "Technical controls reduce risk but do not remove the need for ethical behaviour. If you believe anyone is attempting to access or use data in a way they should not, that is exactly the kind of concern this page is for."
        ]
      },
      {
        heading: "How to raise it",
        body: [
          "A formal ethics reporting channel is being prepared and will be published here. Until then, use /contact, mark the message as a confidential ethics concern, and describe the facts as specifically as you can.",
          "If the concern involves wrongdoing you want to report with legal protection, read /speak-up/whistleblower-procedures. If it concerns how people are treated at work, /speak-up/workplace-concerns may be more suitable."
        ]
      },
      {
        heading: "What to expect",
        body: [
          "Under good practice, an ethics concern is acknowledged, reviewed by someone independent of the matter, and investigated in proportion to its seriousness. People named in a report are treated fairly and given a chance to respond.",
          "Formal procedures and timescales have not yet been published, so this page describes general practice rather than a commitment."
        ]
      }
    ],
    faqs: [
      { q: "Do I need evidence before reporting?", a: "No. A good-faith belief that something may be wrong is enough to raise a concern." },
      { q: "Can customers raise ethics concerns?", a: "Yes. Concerns are welcome from anyone, including customers, partners and vendors." },
      { q: "Is there a dedicated ethics hotline?", a: "Not yet. Use /contact until a dedicated channel is published here." },
      { q: "What if the concern is about data access?", a: "Raise it. Owners and administrators can also review their organization's audit log for recorded activity." }
    ],
    related: ["/speak-up", "/speak-up/whistleblower-procedures", "/trust/security-practices", "/features/roles-rbac-and-audit", "/contact"]
  },
  {
    path: "/speak-up/workplace-concerns",
    slug: "workplace-concerns",
    title: "Workplace Concerns",
    seoTitle: "Raising a Workplace Concern",
    description: "How to raise concerns about harassment, discrimination, bullying, safety or unfair treatment at work, and the general principles of handling them fairly.",
    h1: "Raising a workplace concern",
    intro: "Everyone who works with Data Safeguard should be treated with respect. This page explains how to raise concerns about how people are treated and what fair handling looks like.",
    sections: [
      {
        heading: "What workplace concerns include",
        body: [
          "Workplace concerns relate to how people are treated and the conditions they work in. They can be raised by employees, contractors, candidates or anyone working alongside the team.",
          "Some issues can be resolved informally through a conversation with a manager. Others are serious enough to need a formal process from the start. Either is a legitimate route."
        ],
        bullets: [
          "Harassment, including sexual harassment",
          "Discrimination or unequal treatment",
          "Bullying or intimidation",
          "Health and safety risks, including remote-work wellbeing",
          "Retaliation for raising an earlier concern"
        ]
      },
      {
        heading: "Principles of fair handling",
        body: [
          "Fair handling generally means that concerns are taken seriously, reviewed by someone without a conflict, kept confidential as far as possible, and resolved without retaliation against the person who raised them.",
          "It also means fairness to the person a concern is about: they should know what is alleged and have the opportunity to respond before conclusions are reached."
        ]
      },
      {
        heading: "Current status and how to raise a concern",
        body: [
          "Formal workplace policies, including a grievance procedure, are being prepared and will be published here when available. This page does not set out employment terms.",
          "Until then, raise a concern through /contact and mark it confidential. If you are an employee, your employment documents may also describe a route."
        ]
      },
      {
        heading: "Support outside the company",
        body: [
          "Many jurisdictions have public bodies that advise on workplace rights, discrimination and safety. They can explain your options independently of the company.",
          "If you are in immediate danger or feel unsafe, contact local emergency services first."
        ]
      }
    ],
    faqs: [
      { q: "Can contractors raise workplace concerns?", a: "Yes. The channel is open to anyone working with the team, not only employees." },
      { q: "Will my concern be kept confidential?", a: "Good practice is to share it only with those who need to know to handle it. The formal policy is being prepared." },
      { q: "Is there a published grievance procedure?", a: "Not yet. It will be published here when available." },
      { q: "What about concerns that involve wrongdoing?", a: "See /speak-up/whistleblower-procedures for reporting wrongdoing such as fraud or legal breaches." }
    ],
    related: ["/speak-up", "/speak-up/ethics-concerns", "/speak-up/anonymous-reporting", "/careers", "/contact"]
  },
  {
    path: "/speak-up/whistleblower-procedures",
    slug: "whistleblower-procedures",
    title: "Whistleblower Procedures",
    seoTitle: "Whistleblower Procedures and Protections",
    description: "General guidance on whistleblowing: what it covers, the protections commonly offered to reporters, and how to report suspected wrongdoing to Data Safeguard today.",
    h1: "Whistleblower procedures and protections",
    intro: "Whistleblowing means reporting suspected wrongdoing in the public interest. This page explains the general principles and how to raise such a concern with Data Safeguard.",
    sections: [
      {
        heading: "What whistleblowing usually covers",
        body: [
          "Whistleblowing typically concerns wrongdoing that affects others or the public, rather than a personal grievance. Many legal frameworks give specific protection to people who report such matters in good faith.",
          "Whether a particular report qualifies for legal protection depends on the law where you are. This page explains general practice and is not legal advice."
        ],
        bullets: [
          "Criminal offences, including fraud and bribery",
          "Breaches of legal obligations",
          "Risks to health, safety or the environment",
          "Serious data protection or security failures",
          "Attempts to conceal any of the above"
        ]
      },
      {
        heading: "Protections commonly offered",
        body: [
          "Good-practice whistleblowing frameworks protect reporters from dismissal, demotion or other retaliation, keep their identity confidential, and allow reports to be made externally to regulators where appropriate.",
          "Data Safeguard's formal whistleblowing policy has not yet been published. When it is, it will be published here and will set out the protections and procedures that apply."
        ]
      },
      {
        heading: "How a report is normally handled",
        body: [
          "A typical process acknowledges the report, assigns it to someone independent of the matter, assesses whether an investigation is needed, and keeps the reporter informed as far as confidentiality allows.",
          "Records of a report are kept securely and shared only with people who need them. The same principle of limited, logged access underpins the product itself, where roles control who can act and the activity log records what was done."
        ]
      },
      {
        heading: "How to report today",
        body: [
          "Until a dedicated channel is published, send a report through /contact and mark it as a confidential whistleblowing report. Include as much specific detail as you can.",
          "You may also be able to report directly to a relevant regulator or authority. Independent legal advice can help you decide which route suits your situation."
        ]
      }
    ],
    faqs: [
      { q: "Is this page legal advice?", a: "No. It describes general practice. Seek independent legal advice about your rights." },
      { q: "Can I report to a regulator instead?", a: "In many jurisdictions you can. Check the rules where you are." },
      { q: "Is there a published whistleblowing policy?", a: "Not yet. It is being prepared and will be published here." },
      { q: "What if I am not sure it is serious enough?", a: "Raise it anyway. A good-faith concern is worth reporting, and it can be routed appropriately." }
    ],
    related: ["/speak-up", "/speak-up/anonymous-reporting", "/speak-up/ethics-concerns", "/trust/responsible-disclosure", "/contact"]
  },
  {
    path: "/support",
    slug: "support",
    title: "Support",
    seoTitle: "Support Hub: Help with Backups and Restores",
    description: "Find help with Data Safeguard: self-serve guides, FAQs, the restore guide, and how to contact support when a backup job fails or a restore is urgent.",
    h1: "Support",
    intro: "Whether you are setting up your first scheduled backup or need to restore data quickly, this hub points you to the right help.",
    sections: [
      {
        heading: "Start with self-serve help",
        body: [
          "Many questions are answered in the help centre at /support/help-centre, which brings together source-specific guides, FAQ pages, educational articles and the restore guide. It is usually the fastest route for setup and configuration questions.",
          "The FAQ pages cover getting started, pricing, security, sources, scheduling and retention, restores, team access, alerts and organizations. Source guides cover MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3 and Google Drive."
        ],
        bullets: [
          "Help centre: /support/help-centre",
          "FAQs: /faq",
          "Guides by source: /guides",
          "Cron schedule examples: /cron"
        ]
      },
      {
        heading: "Signals the product gives you",
        body: [
          "Data Safeguard sends email alerts when a backup fails, warns when storage is approaching your quota, and sends a weekly digest. Backup History shows the record of past jobs, and Plan & Usage shows where you stand against your plan limits.",
          "Checking these first often explains a problem. A quota warning, for example, may explain why jobs are failing, and Backup History shows when a job last succeeded."
        ]
      },
      {
        heading: "When to contact support",
        body: [
          "Contact support at /support/contact-support when a job keeps failing and the alert does not make the cause clear, when you cannot complete a restore, or when you think something in your account is not behaving as documented.",
          "Include your organization, the project and source affected, when the problem started and what you have already tried. Never send passwords or connection strings; credentials in Data Safeguard are write-only and support should not need them."
        ]
      },
      {
        heading: "Support by plan",
        body: [
          "The Enterprise plan includes an SLA and onboarding as part of a custom agreement. Support arrangements for the Free, Pro and Business plans have not been published in detail; contact sales to confirm what applies to your plan.",
          "For buying questions rather than technical ones, /contact/contact-sales is the right route."
        ]
      }
    ],
    faqs: [
      { q: "Where should I start if a backup fails?", a: "Read the failure alert, check Backup History and Plan & Usage, then contact support with the details if the cause is unclear." },
      { q: "Is there a guide for restoring data?", a: "Yes. The app includes a Restore Guide area, and the help centre links to restore resources." },
      { q: "Does every plan include an SLA?", a: "An SLA is listed for the Enterprise plan. Contact sales to confirm support terms for other plans." },
      { q: "Should I send my database credentials to support?", a: "No. Credentials are write-only in the product and should never be shared in support messages." }
    ],
    related: ["/support/help-centre", "/support/contact-support", "/faq", "/guides", "/features/alerts-and-reports"]
  },
  {
    path: "/support/help-centre",
    slug: "help-centre",
    title: "Help Centre",
    seoTitle: "Help Centre: Guides, FAQs and Restore Help",
    description: "Self-serve help for Data Safeguard: source guides, FAQ pages, learning articles, cron examples and the restore guide, organised by the task you are trying to do.",
    h1: "Help centre",
    intro: "The help centre groups Data Safeguard's self-serve resources by task, so you can find an answer without waiting for a reply.",
    sections: [
      {
        heading: "Getting started",
        body: [
          "If you are new, begin with /how-it-works for an overview of the flow: connect a source, set a cron schedule and retention policy per project, and let jobs run and verify automatically. The getting-started FAQ at /faq/getting-started-faq answers common first questions.",
          "The Free plan covers 3 databases, 10 GB of storage and 3 members, which is enough to try the workflow end to end on a real source."
        ]
      },
      {
        heading: "Setting up a specific source",
        body: [
          "Each supported source has a set of guides covering backup strategy, scheduling and retention, a restore checklist, credential security, and monitoring and alerts. Start at /guides and pick your source.",
          "For choosing a schedule, /cron explains common cron expressions such as hourly, daily at 2am or weekly on Sunday, along with a syntax reference."
        ],
        bullets: [
          "MySQL, PostgreSQL and MongoDB databases",
          "GitHub repositories",
          "DigitalOcean and Amazon S3",
          "Google Drive as a storage target"
        ]
      },
      {
        heading: "Restoring data",
        body: [
          "The Restore Guide area of the app and /product/restore-guide explain how to get data back, and backups can be retrieved from the Downloads area. Each source also has a restore checklist under /guides.",
          "A good habit, regardless of tool, is to rehearse restores before you need them. Restoring into a test environment periodically confirms that backups are usable and that the team knows the steps."
        ]
      },
      {
        heading: "Learning the concepts",
        body: [
          "If a term is unfamiliar, /glossary explains backup vocabulary such as RPO, RTO, retention policy and encryption at rest. /learn has longer articles on backup practice.",
          "If none of these resources answers your question, contact support at /support/contact-support."
        ]
      }
    ],
    faqs: [
      { q: "Where do I find setup steps for my database?", a: "Go to /guides and choose MySQL, PostgreSQL or MongoDB." },
      { q: "How do I choose a backup schedule?", a: "See /cron for common schedules and a cron syntax reference, then match the schedule to how much data loss you can tolerate." },
      { q: "Where is the restore guide?", a: "In the app's Restore Guide area and at /product/restore-guide." },
      { q: "What if the help centre does not answer my question?", a: "Contact support at /support/contact-support with details of your situation." }
    ],
    related: ["/guides", "/faq", "/learn", "/product/restore-guide", "/cron"]
  },
  {
    path: "/support/contact-support",
    slug: "contact-support",
    title: "Contact Support",
    seoTitle: "Contact Support",
    description: "How to contact Data Safeguard support about failing backup jobs, restores or account problems, and what to include so your issue can be resolved quickly.",
    h1: "Contact support",
    intro: "When self-serve help is not enough, contact support. A clear first message is the quickest way to a resolution.",
    sections: [
      {
        heading: "Before you get in touch",
        body: [
          "Check the failure alert email if you received one, then look at Backup History for the affected project to see when the job last succeeded. Plan & Usage will show whether you are near a storage or database limit, which is a common cause of failed jobs.",
          "If you have recently changed a source's credentials, the saved connection in Data Safeguard may need updating. Because credentials are write-only, you re-enter them rather than view the old value."
        ]
      },
      {
        heading: "What to include",
        body: [
          "Give support enough to find the issue without a long exchange. Name your organization, the project and source, the time the problem started, and the exact error text from the alert or app.",
          "Do not send passwords, tokens or connection strings. Support should not need them, and sharing secrets by email creates risk."
        ],
        bullets: [
          "Organization and account email",
          "Project and source type (for example PostgreSQL or GitHub)",
          "When the problem started and how often it occurs",
          "Error messages and steps already tried"
        ]
      },
      {
        heading: "Urgent restores",
        body: [
          "If you need to recover data urgently, say so at the top of your message and describe what you need restored and to where. Meanwhile, the Restore Guide and Downloads areas of the app may let you retrieve a backup yourself.",
          "Published response times apply to Enterprise customers through their SLA. For other plans, contact sales to confirm what response you can expect."
        ]
      },
      {
        heading: "How to reach us",
        body: [
          "Use the contact form at /contact and choose the support topic. A dedicated support portal is planned and will be linked here when it is available.",
          "Security vulnerabilities should be reported via /trust/responsible-disclosure, and billing or plan questions are best sent to /contact/contact-sales."
        ]
      }
    ],
    faqs: [
      { q: "What is the fastest way to get help?", a: "Send a complete first message with your organization, project, source, timing and error text through /contact." },
      { q: "Is there phone support?", a: "No phone support details have been published. Contact sales to confirm the options for your plan." },
      { q: "Can support see my credentials?", a: "Credentials are write-only in the product. Never send them in a support message." },
      { q: "Where do I report a security issue?", a: "Use the process at /trust/responsible-disclosure." }
    ],
    related: ["/support", "/support/help-centre", "/contact", "/features/alerts-and-reports", "/trust/responsible-disclosure"]
  },
  {
    path: "/contact/contact-sales",
    slug: "contact-sales",
    title: "Contact Sales",
    seoTitle: "Contact Sales: Plans, Enterprise and Demos",
    description: "Talk to Data Safeguard sales about choosing a plan, Enterprise agreements with SSO/SAML and an SLA, live demos, and whether any current offer applies.",
    h1: "Contact sales",
    intro: "Sales can help you choose a plan, scope an Enterprise agreement or arrange a demo. This page explains what to ask and what to have ready.",
    sections: [
      {
        heading: "What sales can help with",
        body: [
          "Talk to sales when you are deciding between plans, need limits beyond Business, want to discuss Enterprise features such as SSO/SAML, an SLA and onboarding, or would like a live demo of the app.",
          "Sales can also confirm questions this website cannot answer, such as billing details, procurement paperwork, a data processing agreement, or whether a campaign offer is currently active."
        ]
      },
      {
        heading: "The published plans",
        body: [
          "Free is $0 with 3 databases, 10 GB and 3 members. Pro is $49 per month with 15 databases, 250 GB and 15 members. Business is $199 per month with 30 databases, 500 GB and 50 members. Enterprise is custom, with unlimited usage, SSO/SAML, an SLA and onboarding.",
          "Knowing your rough number of databases, total data size and team size makes the conversation much quicker."
        ],
        bullets: [
          "How many databases and repositories you need to protect",
          "Approximate storage needed, including retention",
          "How many people need access, and in what roles",
          "Any single sign-on or procurement requirements"
        ]
      },
      {
        heading: "Enterprise conversations",
        body: [
          "Enterprise agreements are custom. They typically cover usage needs, SSO/SAML, the SLA and onboarding. Bring the people who will own security review and procurement into the conversation early.",
          "Security reviewers will often ask about encryption and isolation. The verified answers are AES-256-GCM encryption at rest, write-only credentials, a dedicated isolated database per organization, RBAC and a complete audit log. See /trust/security-practices."
        ]
      },
      {
        heading: "How to reach sales",
        body: [
          "Use the form at /contact. It sends your name, email, company, plan interest and message to the sales team so someone can reply.",
          "If you would rather try the product first, /get-started explains how to begin on the Free plan."
        ]
      }
    ],
    faqs: [
      { q: "Can I get a demo?", a: "Yes. Ask for a live demo through the contact form." },
      { q: "Is there a discount available?", a: "Offers are published on /deals when a campaign is active. Ask sales whether one currently applies." },
      { q: "Can I get a data processing agreement?", a: "A DPA is available on request for business customers. See /legal/data-processing-agreement." },
      { q: "What does Enterprise add?", a: "Unlimited usage, SSO/SAML, an SLA and onboarding, under a custom agreement." }
    ],
    related: ["/pricing", "/pricing/enterprise-plan", "/get-started", "/legal/data-processing-agreement", "/trust/security-practices"]
  },
  {
    path: "/contact/media-enquiries",
    slug: "media-enquiries",
    title: "Media Enquiries",
    seoTitle: "Media and Press Enquiries",
    description: "How journalists and analysts can contact Data Safeguard for comment, product information or brand assets, and which published facts can be cited.",
    h1: "Media enquiries",
    intro: "Journalists, analysts and content creators can use this page to request information, comment or brand assets from Data Safeguard.",
    sections: [
      {
        heading: "What we can help with",
        body: [
          "Media enquiries include requests for comment, background information on the product, clarification of published facts and requests for brand assets. Brand guidance is on /media-and-press.",
          "Data Safeguard does not yet publish a press list of spokespeople, customer references or company statistics, so please ask rather than relying on third-party sources."
        ]
      },
      {
        heading: "Facts you can cite",
        body: [
          "The product facts published on this site can be cited as stated. Data Safeguard is a multi-tenant backup platform with scheduled backups, per-project cron and retention, sources including MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, and AES-256-GCM encryption at rest.",
          "Please do not attribute figures, certifications or customer claims that do not appear on the site. If you need something not covered, ask and we will confirm or decline."
        ],
        bullets: [
          "A dedicated, isolated database per organization",
          "Write-only credentials",
          "RBAC, member invites and a complete audit log",
          "Published plans: Free, Pro, Business and Enterprise"
        ]
      },
      {
        heading: "How to send a request",
        body: [
          "Send your enquiry through /contact with Media in the subject. Include your publication, the topic, your deadline and the specific questions you have.",
          "Clear deadlines help prioritise, although response times are not guaranteed."
        ]
      },
      {
        heading: "Status",
        body: [
          "A dedicated press contact and media kit are being prepared and will be published on /media-and-press and here. Company news will appear at /news.",
          "Until then, the contact form is the single route for all media requests."
        ]
      }
    ],
    faqs: [
      { q: "Is there a press kit?", a: "Brand guidance is on /media-and-press. A fuller media kit is being prepared." },
      { q: "Can I interview a spokesperson?", a: "Send a request with your topic and deadline. Spokespeople have not been listed publicly." },
      { q: "Can I quote product facts from the site?", a: "Yes, as published. Please confirm anything not stated on the site." },
      { q: "Where are announcements published?", a: "On /news." }
    ],
    related: ["/media-and-press", "/news", "/about", "/contact", "/product"]
  },
  {
    path: "/contact/partnership-enquiries",
    slug: "partnership-enquiries",
    title: "Partnership Enquiries",
    seoTitle: "Partnership Enquiries",
    description: "How agencies, managed service providers, technology companies and resellers can start a partnership conversation with Data Safeguard, and what to include.",
    h1: "Partnership enquiries",
    intro: "If your organisation wants to work with Data Safeguard, whether to serve clients, integrate or resell, this page explains how to start the conversation.",
    sections: [
      {
        heading: "Who should get in touch",
        body: [
          "Partnership enquiries suit agencies and managed service providers that look after backups for several clients, technology companies whose platforms relate to supported sources, and firms interested in reselling or referring.",
          "The programme itself is described at /partners, and the application route is at /partners/become-a-partner. This page is for the first conversation."
        ]
      },
      {
        heading: "Why the product suits multi-client work",
        body: [
          "Data Safeguard is multi-tenant, with a dedicated isolated database per organization. Within an organization, per-role permissions, member invites and a complete audit log help control and record who does what.",
          "Projects carry their own cron schedules and retention policies, which is useful when different clients need different backup arrangements. See /use-cases/backups-for-agencies and /use-cases/backups-for-managed-service-providers."
        ]
      },
      {
        heading: "What to include",
        body: [
          "Tell us about your organisation, the clients or users you serve, the sources they rely on and the kind of partnership you have in mind.",
          "Partner terms, commission or discount structures have not been published, so the first conversation is exploratory."
        ],
        bullets: [
          "Organisation name and website",
          "Type of partnership: referral, reseller, service or technology",
          "Typical client size and sources used",
          "What you hope to achieve together"
        ]
      },
      {
        heading: "How to reach us",
        body: [
          "Send your enquiry through /contact with Partnership in the subject line. A partner directory is planned; see /partners/find-a-partner.",
          "Vendors wishing to supply Data Safeguard should use /vendors/become-a-vendor, and affiliates should use /affiliates/join-the-affiliate-programme."
        ]
      }
    ],
    faqs: [
      { q: "Is there a formal partner programme?", a: "The programme is described at /partners. Terms are agreed directly." },
      { q: "Can agencies manage several clients?", a: "The product is multi-tenant with an isolated database per organization. Contact sales to confirm the best setup for your clients." },
      { q: "Are partner discounts published?", a: "No. Partner terms are discussed directly." },
      { q: "I want to sell to Data Safeguard. Is this the right page?", a: "No. Use /vendors/become-a-vendor." }
    ],
    related: ["/partners", "/partners/become-a-partner", "/use-cases/backups-for-agencies", "/use-cases/backups-for-managed-service-providers", "/affiliates"]
  },
  {
    path: "/contact/location-contact-information",
    slug: "location-contact-information",
    title: "Location Contact Information",
    seoTitle: "Location Contact Information",
    description: "Data Safeguard office and location contact details are available on request. How to ask, and why location matters less for a cloud backup service.",
    h1: "Location contact information",
    intro: "Office addresses and location-specific contacts have not been published on this site. They are available on request.",
    sections: [
      {
        heading: "Status of this page",
        body: [
          "Data Safeguard has not yet supplied office addresses or regional contact details for publication. Rather than show unverified information, this page explains how to ask.",
          "Once details are confirmed, they will be published here and on /about/locations."
        ]
      },
      {
        heading: "Why you might need location details",
        body: [
          "Common reasons include procurement forms that require a registered address, invoices, legal correspondence and data residency questions during a security review.",
          "For data residency, the important questions concern where backups are stored. In the app, storage targets include Amazon S3, DigitalOcean and Google Drive. Ask sales for details that apply to your setup."
        ]
      },
      {
        heading: "How to request details",
        body: [
          "Send a request through /contact explaining what you need and why, for example a registered address for a vendor onboarding form.",
          "For legal notices, mention that in your request so it reaches the right person."
        ],
        bullets: [
          "Procurement and invoicing: /contact/contact-sales",
          "Media: /contact/media-enquiries",
          "Partnerships: /contact/partnership-enquiries",
          "Support: /support/contact-support"
        ]
      },
      {
        heading: "Working with a cloud service",
        body: [
          "The Data Safeguard app is used online, so you do not need a nearby office to sign up, configure backups or get support. Every enquiry route on this site works from anywhere.",
          "Enterprise onboarding is arranged as part of a custom agreement."
        ]
      }
    ],
    faqs: [
      { q: "Where are your offices?", a: "Office details have not been published. Request them through /contact." },
      { q: "Can I get a registered address for procurement?", a: "Yes, on request. Contact sales with your procurement requirements." },
      { q: "Where is my backup data stored?", a: "Storage targets in the app include Amazon S3, DigitalOcean and Google Drive. Contact sales to confirm specifics." },
      { q: "Can I visit in person?", a: "Ask through /contact. Meetings are arranged on request." }
    ],
    related: ["/about/locations", "/contact", "/contact/contact-sales", "/legal/legal-notices"]
  },
  {
    path: "/legal",
    slug: "legal",
    title: "Legal",
    seoTitle: "Legal Hub: Policies and Notices",
    description: "Index of Data Safeguard legal pages: terms, privacy, cookies, accessibility, notices, disclaimer, licences and the DPA, with the status of each document.",
    h1: "Legal",
    intro: "This hub lists Data Safeguard's legal pages. The authoritative documents are issued by Data Safeguard; these pages summarise published facts only.",
    sections: [
      {
        heading: "How to read these pages",
        body: [
          "Each legal page explains what the document normally covers, states the verified facts that bear on it, and tells you how to request the authoritative text. None of these pages creates binding terms.",
          "Where Data Safeguard has not yet supplied the full text of a document, the page says so plainly rather than filling the gap with generic legal language."
        ]
      },
      {
        heading: "Documents for users and customers",
        body: [
          "Most visitors will want the terms of service, the privacy policy and the cookies page. Business customers evaluating the product will often also need the data processing agreement.",
          "Enterprise customers agree an SLA and onboarding as part of a custom agreement, which sits alongside these documents."
        ],
        bullets: [
          "Terms: /legal/terms-of-service",
          "Privacy: /legal/privacy-policy",
          "Cookies: /legal/cookies",
          "Data Processing Agreement: /legal/data-processing-agreement"
        ]
      },
      {
        heading: "Other notices",
        body: [
          "Accessibility, legal notices, the website disclaimer and third-party licences each have their own page.",
          "Security vulnerability reporting is covered separately at /trust/responsible-disclosure."
        ],
        bullets: [
          "Accessibility: /legal/accessibility",
          "Legal notices and copyright: /legal/legal-notices",
          "Disclaimer: /legal/disclaimer",
          "Licences: /legal/third-party-licences"
        ]
      },
      {
        heading: "Requesting authoritative documents",
        body: [
          "To receive the current version of any legal document, contact us through /contact and name the document you need. Procurement teams can also route requests through /contact/contact-sales.",
          "If you are relying on a document for a contract or a compliance review, always use the authoritative text rather than these summaries."
        ]
      }
    ],
    faqs: [
      { q: "Are these pages the binding legal terms?", a: "No. They summarise published facts. The authoritative documents are issued by Data Safeguard on request." },
      { q: "How do I get the full terms of service?", a: "Request them through /contact." },
      { q: "Is a DPA available?", a: "Yes, on request for business customers. See /legal/data-processing-agreement." },
      { q: "Where do I report a security issue?", a: "At /trust/responsible-disclosure." }
    ],
    related: ["/legal/terms-of-service", "/legal/privacy-policy", "/legal/data-processing-agreement", "/trust", "/contact"]
  },
  {
    path: "/legal/terms-of-service",
    slug: "terms-of-service",
    title: "Terms of Service",
    seoTitle: "Terms of Service: Status and Summary",
    description: "The status of Data Safeguard's terms of service, what such terms normally cover, the published plan facts, and how to request the authoritative terms.",
    h1: "Terms of service",
    intro: "Data Safeguard issues the authoritative terms of service. This page summarises published facts only and does not create contractual terms.",
    sections: [
      {
        heading: "Status of this page",
        body: [
          "Data Safeguard has not yet supplied the full terms of service text for this website. Until it does, this page does not set out legal terms, and nothing here should be read as a binding commitment by either party.",
          "To receive the current terms, contact us through /contact."
        ]
      },
      {
        heading: "What terms of service normally cover",
        body: [
          "As general background, terms of service for a software service usually describe who may use it, acceptable use, account responsibilities, fees and billing, service availability, intellectual property, limitations of liability, termination and how disputes are handled.",
          "Reviewing these topics in the authoritative text is worthwhile before relying on any service for critical data such as backups."
        ],
        bullets: [
          "Eligibility and account responsibilities",
          "Acceptable use",
          "Fees, billing and plan changes",
          "Liability, termination and governing law"
        ]
      },
      {
        heading: "Published plan facts",
        body: [
          "The published plans are Free ($0/mo; 3 databases, 10 GB, 3 members), Pro ($49/mo; 15 databases, 250 GB, 15 members), Business ($199/mo; 30 databases, 500 GB, 50 members) and Enterprise (custom; unlimited, SSO/SAML, SLA and onboarding).",
          "Enterprise customers agree an SLA and onboarding as part of their custom agreement. Full plan details are on /pricing."
        ]
      },
      {
        heading: "Related documents",
        body: [
          "The privacy summary is at /legal/privacy-policy, and business customers can request a data processing agreement via /legal/data-processing-agreement.",
          "If you are completing a procurement or legal review, ask sales for the authoritative documents together."
        ]
      }
    ],
    faqs: [
      { q: "Is this page a contract?", a: "No. It does not create contractual terms. Request the authoritative terms through /contact." },
      { q: "Do Enterprise customers have different terms?", a: "Enterprise customers agree an SLA and onboarding as part of a custom agreement." },
      { q: "Where are the plan limits?", a: "On /pricing." },
      { q: "Is there a published SLA for non-Enterprise plans?", a: "No SLA is published for other plans. Contact sales to confirm." }
    ],
    related: ["/legal", "/legal/privacy-policy", "/pricing", "/legal/data-processing-agreement", "/contact/contact-sales"]
  },
  {
    path: "/legal/privacy-policy",
    slug: "privacy-policy",
    title: "Privacy Policy",
    seoTitle: "Privacy Policy: Status and Published Facts",
    description: "What the Data Safeguard website collects, the product's published data controls, and how to request the authoritative privacy policy from Data Safeguard.",
    h1: "Privacy policy",
    intro: "The authoritative privacy policy is issued by Data Safeguard. This page summarises published facts only and is not a substitute for that policy.",
    sections: [
      {
        heading: "Status of this page",
        body: [
          "Data Safeguard has not yet supplied the full privacy policy text for this website. Until it does, this page does not set out legal terms.",
          "To receive the current policy, contact us through /contact."
        ]
      },
      {
        heading: "What this website collects",
        body: [
          "The contact form sends the name, email, company, plan interest and message you enter to Data Safeguard's sales team so that someone can reply.",
          "The site sets no advertising cookies. A theme preference may be stored in your browser's local storage; see /legal/cookies."
        ]
      },
      {
        heading: "Published product controls",
        body: [
          "Inside the product, several published controls bear on how customer data is protected. These describe the product; they are not policy commitments.",
          "More detail is on /trust/security-practices and /security."
        ],
        bullets: [
          "Backups are encrypted at rest with AES-256-GCM",
          "Source credentials are write-only and never exposed",
          "Each organization has a dedicated, isolated database",
          "Each organization has a complete activity log"
        ]
      },
      {
        heading: "What privacy policies normally cover",
        body: [
          "As general background, a privacy policy typically explains what personal data is collected, why, the legal basis for processing, who it is shared with, how long it is kept, and how individuals can exercise rights such as access or deletion.",
          "For data that customers back up using the product, business customers can request a data processing agreement at /legal/data-processing-agreement."
        ]
      }
    ],
    faqs: [
      { q: "Does the site use advertising cookies?", a: "No. The site sets no advertising cookies." },
      { q: "What happens to contact form data?", a: "Your name, email, company, plan interest and message are sent to the sales team so someone can reply." },
      { q: "How do I get the full privacy policy?", a: "Request it through /contact." },
      { q: "How is backup data protected?", a: "Backups are encrypted at rest with AES-256-GCM, credentials are write-only and each organization has an isolated database." }
    ],
    related: ["/legal", "/legal/cookies", "/legal/data-processing-agreement", "/trust/privacy-practices", "/security"]
  },
  {
    path: "/legal/cookies",
    slug: "cookies",
    title: "Cookies",
    seoTitle: "Cookies and Local Storage",
    description: "How the Data Safeguard website uses browser storage: no advertising cookies, and a theme preference kept in local storage. How to clear it and ask questions.",
    h1: "Cookies and browser storage",
    intro: "This page explains what the Data Safeguard marketing website stores in your browser. It summarises published facts and is not the authoritative policy.",
    sections: [
      {
        heading: "What the site stores",
        body: [
          "The site sets no advertising cookies. If you choose a light or dark theme, that preference is stored in your browser's localStorage so the site can remember it on your next visit.",
          "localStorage stays on your device. It is not a cookie and is not sent to the server with each request."
        ]
      },
      {
        heading: "Cookies versus local storage",
        body: [
          "As general background, cookies are small pieces of data a website can set that are sent back to the server with requests. They are used for sessions, preferences, analytics and advertising.",
          "Local storage is a browser feature for keeping data on the device. Websites commonly use it for preferences such as a theme."
        ]
      },
      {
        heading: "Controlling your settings",
        body: [
          "You can clear the theme preference at any time by clearing site data for this website in your browser settings. The site will then fall back to its default theme, which follows your system setting where supported.",
          "Most browsers also let you block storage for particular sites. The site should remain usable without a stored theme."
        ]
      },
      {
        heading: "The app and the authoritative policy",
        body: [
          "This page covers the marketing website. Signing in to the Data Safeguard app, including through Google OAuth SSO, may involve storage needed for authentication. Ask us for details.",
          "The authoritative cookie and privacy policy is issued by Data Safeguard. To request it, contact us through /contact."
        ]
      }
    ],
    faqs: [
      { q: "Does the site use advertising cookies?", a: "No." },
      { q: "What is stored in my browser?", a: "Your theme preference, in localStorage." },
      { q: "How do I remove it?", a: "Clear site data for this website in your browser settings." },
      { q: "Does this page cover the app?", a: "No. It covers the marketing website. Contact us about the app." }
    ],
    related: ["/legal", "/legal/privacy-policy", "/trust/privacy-practices", "/contact"]
  },
  {
    path: "/legal/accessibility",
    slug: "accessibility",
    title: "Accessibility",
    seoTitle: "Accessibility Commitment",
    description: "How the Data Safeguard website supports accessibility, including keyboard focus styles, reduced motion and light and dark themes, and how to report barriers.",
    h1: "Accessibility",
    intro: "Data Safeguard wants its website to be usable by as many people as possible. This page describes what the site supports today and how to report a barrier.",
    sections: [
      {
        heading: "What the site supports",
        body: [
          "The site provides visible keyboard focus styles, so you can see where you are when navigating with the Tab key. It respects your operating system's reduced motion setting, and it offers light and dark themes.",
          "These features help people who navigate without a mouse, people sensitive to motion, and people who find one contrast mode easier to read."
        ],
        bullets: [
          "Keyboard focus styles",
          "Reduced motion support",
          "Light and dark themes"
        ]
      },
      {
        heading: "Standards and approach",
        body: [
          "As general background, the Web Content Accessibility Guidelines (WCAG) are the widely used reference for web accessibility. This page does not claim formal conformance to any level, because no audit result has been published.",
          "The approach is to build with semantic structure and keyboard access in mind and to fix barriers when they are reported."
        ]
      },
      {
        heading: "Known limitations",
        body: [
          "No formal accessibility audit of the website or the app has been published. Some content, such as code examples or diagrams, may be harder to use with assistive technology.",
          "This page covers the marketing website. Accessibility of the Data Safeguard app may differ; ask us if you have specific needs."
        ]
      },
      {
        heading: "Report a barrier",
        body: [
          "If something on the site is hard to use, tell us through /contact. Include the page address, what you were trying to do, and the browser or assistive technology you were using.",
          "If you need information in a different format, say so and we will try to help."
        ]
      }
    ],
    faqs: [
      { q: "Does the site conform to WCAG?", a: "No formal conformance level is claimed, because no audit has been published." },
      { q: "Can I turn off animations?", a: "Yes. The site respects your system's reduced motion setting." },
      { q: "Is there a dark mode?", a: "Yes. The site offers light and dark themes." },
      { q: "How do I report a problem?", a: "Use /contact with the page, task and technology involved." }
    ],
    related: ["/legal", "/feedback", "/contact", "/legal/cookies"]
  },
  {
    path: "/legal/legal-notices",
    slug: "legal-notices",
    title: "Legal Notices",
    seoTitle: "Legal Notices and Copyright",
    description: "Copyright, trademark and legal notice information for the Data Safeguard website, and how to send formal legal correspondence or a takedown request.",
    h1: "Legal notices and copyright",
    intro: "This page covers copyright and trademark notices for the website and how to send formal legal correspondence to Data Safeguard.",
    sections: [
      {
        heading: "Copyright",
        body: [
          "Unless stated otherwise, the content of this website, including text, graphics and the Data Safeguard shield mark, is the property of Data Safeguard. Reuse beyond fair quotation requires permission.",
          "Third-party software used to build the site is covered by its own licences; see /legal/third-party-licences."
        ]
      },
      {
        heading: "Trademarks and brand use",
        body: [
          "The Data Safeguard name and logo identify the product. Guidance for using the brand in articles or partner materials is on /media-and-press.",
          "Names of other products mentioned on this site, such as MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3 and Google Drive, belong to their respective owners. Mention does not imply endorsement."
        ]
      },
      {
        heading: "Sending legal correspondence",
        body: [
          "A registered address for legal notices has not yet been published. To send formal correspondence, contact us through /contact, state that it is a legal notice, and ask for the correct address for service.",
          "If you believe content on this site infringes your rights, include what the content is, where it appears and the basis of your claim."
        ],
        bullets: [
          "Your name and contact details",
          "The page address and content concerned",
          "The rights you believe are affected"
        ]
      },
      {
        heading: "Status",
        body: [
          "Full company registration details will be published here when supplied. Until then, they are available on request.",
          "This page is informational and does not create legal terms."
        ]
      }
    ],
    faqs: [
      { q: "Can I use the Data Safeguard logo?", a: "See /media-and-press for brand guidance, and ask through /contact for anything not covered." },
      { q: "Where do I send a legal notice?", a: "Contact us through /contact and request the address for service." },
      { q: "Are company registration details available?", a: "On request until they are published here." },
      { q: "Does mentioning a third-party product mean a partnership?", a: "No. Product names belong to their owners and mention does not imply endorsement." }
    ],
    related: ["/legal", "/legal/third-party-licences", "/media-and-press", "/contact/location-contact-information"]
  },
  {
    path: "/legal/disclaimer",
    slug: "disclaimer",
    title: "Disclaimer",
    seoTitle: "Website Disclaimer",
    description: "The status of information on the Data Safeguard website, including educational guides, and why you should verify backup practices for your own environment.",
    h1: "Disclaimer",
    intro: "This page explains how to read the information on the Data Safeguard website. It summarises the site's approach and is not the authoritative legal text.",
    sections: [
      {
        heading: "General information only",
        body: [
          "The website, including /learn, /guides, /glossary and /cron, provides general information about backup practice. It is not professional, legal or compliance advice for your situation.",
          "Backup and restore needs vary between environments. Test any approach, including restores, in your own setting before relying on it."
        ]
      },
      {
        heading: "Product information",
        body: [
          "Product descriptions on this site are limited to published facts. Features, plans and limits may change; /pricing and the app show the current position.",
          "Where the site does not know an answer, it says so and points you to sales or support rather than guessing."
        ]
      },
      {
        heading: "Compliance and industry pages",
        body: [
          "Pages about industries or audit preparation explain how product features may support your work. They do not claim that using the product makes you compliant with any law or standard.",
          "Consult your compliance team or advisers about your obligations."
        ]
      },
      {
        heading: "Authoritative text",
        body: [
          "The authoritative disclaimer and any limitations of liability are set out in documents issued by Data Safeguard. Request them through /contact.",
          "If you spot an error on the site, please tell us at /feedback."
        ]
      }
    ],
    faqs: [
      { q: "Are the guides professional advice?", a: "No. They are general information. Verify approaches in your own environment." },
      { q: "Does using the product make us compliant?", a: "No such claim is made. Consult your compliance team." },
      { q: "Can product details change?", a: "Yes. Check /pricing and the app for the current position." },
      { q: "How do I report an error?", a: "Use /feedback." }
    ],
    related: ["/legal", "/legal/terms-of-service", "/learn", "/guides", "/feedback"]
  },
  {
    path: "/legal/third-party-licences",
    slug: "third-party-licences",
    title: "Third-Party Licences",
    seoTitle: "Third-Party and Open-Source Licences",
    description: "The open-source software used to build the Data Safeguard website, including Next.js, React, Tailwind CSS and lucide icons, and how to request licence details.",
    h1: "Third-party and open-source licences",
    intro: "The Data Safeguard website is built with open-source software. This page acknowledges those projects and explains how to obtain licence details.",
    sections: [
      {
        heading: "Software used to build this site",
        body: [
          "The website is built with Next.js, React, Tailwind CSS and lucide icons. Each project is distributed under its own open-source licence, and their authors retain their copyrights.",
          "Packages these projects depend on carry their own licences too."
        ],
        bullets: [
          "Next.js",
          "React",
          "Tailwind CSS",
          "lucide icons"
        ]
      },
      {
        heading: "About open-source licences",
        body: [
          "As general background, permissive licences such as MIT and ISC allow reuse provided the copyright and licence notice are kept. The exact licence for each package is published in its repository and package metadata.",
          "This page does not restate those licences; the text in each project's repository is authoritative."
        ]
      },
      {
        heading: "Scope of this page",
        body: [
          "This page covers the marketing website. Software used within the Data Safeguard app has not been listed here.",
          "If you need a software bill of materials or licence list for the app as part of a procurement review, ask sales."
        ]
      },
      {
        heading: "Requesting licence details",
        body: [
          "To request a full list of third-party components and their licences, contact us through /contact.",
          "If you believe a licence obligation has not been met, tell us and include the component and the obligation concerned."
        ]
      }
    ],
    faqs: [
      { q: "What is the site built with?", a: "Next.js, React, Tailwind CSS and lucide icons." },
      { q: "Does this cover the app?", a: "No. It covers the marketing website. Ask sales about the app." },
      { q: "Where is the licence text?", a: "In each project's repository and package metadata." },
      { q: "Can I get a full component list?", a: "Yes, on request through /contact." }
    ],
    related: ["/legal", "/legal/legal-notices", "/contact/contact-sales", "/contact"]
  },
  {
    path: "/legal/data-processing-agreement",
    slug: "data-processing-agreement",
    title: "Data Processing Agreement",
    seoTitle: "Data Processing Agreement (DPA)",
    description: "A data processing agreement is available on request for Data Safeguard business customers. What a DPA normally covers and the product facts that relate to it.",
    h1: "Data Processing Agreement",
    intro: "Business customers can request a Data Processing Agreement from Data Safeguard. This page explains what a DPA normally covers and does not itself set out any terms.",
    sections: [
      {
        heading: "Status and how to request",
        body: [
          "A DPA is available on request for business customers. The authoritative document is issued by Data Safeguard; this page summarises published facts only.",
          "To request it, contact sales through /contact/contact-sales with your organization name and plan."
        ]
      },
      {
        heading: "What a DPA normally covers",
        body: [
          "As general background, a DPA sets out how a service provider processes personal data on a customer's behalf. It usually describes the subject matter and duration of processing, the categories of data, security measures, use of sub-processors, assistance with data subject requests, breach notification, and deletion or return of data at the end of the service.",
          "Your legal or privacy team should review the authoritative text against your own obligations."
        ],
        bullets: [
          "Scope, nature and purpose of processing",
          "Technical and organisational security measures",
          "Sub-processors",
          "Breach notification and data deletion"
        ]
      },
      {
        heading: "Product facts relevant to a DPA review",
        body: [
          "Backups are encrypted at rest with AES-256-GCM. Source credentials are write-only. Each organization has a dedicated, isolated database. Access is controlled by per-role permissions, and a complete audit log records activity.",
          "Storage targets in the app include Amazon S3, DigitalOcean and Google Drive. Ask sales which apply to your setup and how retention policies affect when backups are removed."
        ]
      },
      {
        heading: "Next steps",
        body: [
          "Bring your security questionnaire together with the DPA request so both can be handled in one conversation. /trust/security-practices summarises the published controls.",
          "Enterprise customers can cover these points within their custom agreement."
        ]
      }
    ],
    faqs: [
      { q: "Who can request a DPA?", a: "Business customers, through /contact/contact-sales." },
      { q: "Does this page contain the DPA terms?", a: "No. The authoritative DPA is issued by Data Safeguard on request." },
      { q: "Is a sub-processor list available?", a: "Not published on the site. Ask sales when requesting the DPA." },
      { q: "How is backup data protected?", a: "AES-256-GCM encryption at rest, write-only credentials, an isolated database per organization, RBAC and a complete audit log." }
    ],
    related: ["/legal", "/legal/privacy-policy", "/trust/security-practices", "/contact/contact-sales", "/pricing/business-plan"]
  },
];
