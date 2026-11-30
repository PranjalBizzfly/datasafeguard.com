import type { Extra } from "../../types";

const LIVE_APP = "https://app.datasafeguard.ullaa.com";

export const extra: Record<string, Extra> = {
  "/ecosystem": {
    sections: [
      {
        heading: "Why a platform spreads across subdomains",
        body: [
          "As a software company grows, a single website stops being the right home for every audience. Engineers want reference material without sales copy, finance teams want invoices without backup controls, and journalists want brand assets without signing in. Splitting these jobs across purpose-built subdomains lets each one have its own navigation, its own access rules and its own pace of change, so updating one area does not risk breaking another.",
          "Separation also helps security. When the place you sign in is clearly distinct from the places that only publish information, it becomes easier to notice when something is out of place. A help article should never ask for your password, and a press page should never ask you to authorise a database connection. Clear boundaries make those warning signs obvious.",
          "The plan on this page follows that reasoning. It groups destinations by audience so that, once they launch, each visitor has a short, predictable path to what they need rather than a single crowded menu."
        ]
      },
      {
        heading: "How to tell a genuine Data Safeguard address from a fake one",
        body: [
          "Because none of the planned subdomains is live, the safest rule today is simple: the only place to sign in is " + LIVE_APP + ". If a link, email or message sends you anywhere else and asks for credentials, database connection strings or payment details, stop and check before you continue.",
          "Phishing pages often borrow plausible names, such as a support or billing subdomain, precisely because people expect those to exist. Look at the full address in your browser bar rather than the link text, be wary of extra words or unusual spellings, and never paste database credentials into a page you reached from an unsolicited message.",
          "Data Safeguard stores credentials as write-only once they are saved in the app, which means they are not shown back to anyone afterwards. A genuine service has no reason to ask you to re-send them by email or through a form."
        ],
        bullets: [
          "Sign in only at " + LIVE_APP + ", typed or bookmarked yourself",
          "Treat any other address claiming to be a Data Safeguard service with caution until it is announced on /news",
          "Never send database passwords or tokens by email or chat",
          "Report anything suspicious through /contact or /trust/responsible-disclosure"
        ]
      },
      {
        heading: "How launches will be handled",
        body: [
          "When a planned destination is ready, the sensible order is to announce it on /news, update the relevant ecosystem page on this site and link to it from the pages that currently stand in for it. That way the first time you see a new address, it arrives through a channel you already trust.",
          "Until then, the routes on this site are not temporary workarounds; they are the supported way to get help, find documentation and reach the right team. Bookmarking /support/contact-support, /guides and /contact today will keep working, and those pages will point onward when anything changes.",
          "If you rely on a particular destination, such as a status page or documentation site, tell the team through /feedback. Hearing which services matter most is useful when deciding what to build first."
        ]
      }
    ],
    faqs: [
      { q: "Why plan subdomains before they exist?", a: "Publishing the map early sets clear expectations. It tells visitors which services are intended, makes it obvious that none of them is live yet, and helps people spot imitation addresses. It also shows where each need is served today, so nobody waits on a service that has not launched." },
      { q: "Will my data move when a new subdomain launches?", a: "The planned destinations are about how information and help are organised, not about where backups live. Your backups are managed in the app at " + LIVE_APP + ". Any change that affects how you sign in or manage your organization would be announced on /news before it happens." },
      { q: "Which page should I bookmark today?", a: "Bookmark the live app for day-to-day work and this ecosystem page for orientation. From here you can reach the customer, business, technology and corporate pages, each of which points to the routes on this site that currently serve each purpose." },
      { q: "Can I suggest a destination that is not on the list?", a: "Yes. If there is a service you would expect a backup platform to offer and it is missing from this map, describe what you need through /feedback. Explaining the problem you want solved is more useful than naming a specific subdomain." }
    ]
  },

  "/ecosystem/customer-ecosystem": {
    sections: [
      {
        heading: "A first week with Data Safeguard, using what exists today",
        body: [
          "You do not need to wait for a dedicated onboarding subdomain to set up well. Start by signing in at " + LIVE_APP + " and creating a Project that reflects how your team thinks about its systems, for example by product or environment. Then connect one source, ideally a non-production database, so you can learn how scheduling and retention behave without pressure.",
          "Once the first backup has run, open Backup History to confirm the result, and walk through the Restore Guide to see what getting data back would involve. A backup you have never restored is an assumption rather than a safeguard, so a first restore drill is worth doing in week one, not after an incident.",
          "Finally, invite the colleagues who need access under Members and give each the narrowest role that lets them do their job through Access Control. Check Plan & Usage to make sure the setup fits within your plan's limits before you add more sources."
        ],
        bullets: [
          "Create a Project and connect one non-production source",
          "Set a schedule and retention policy you can explain to a colleague",
          "Confirm the first run in Backup History",
          "Run a restore drill using the Restore Guide",
          "Invite teammates with appropriate roles",
          "Review Plan & Usage"
        ]
      },
      {
        heading: "Getting a faster answer from support",
        body: [
          "Whatever system eventually sits behind a support subdomain, the quality of a request decides how quickly it can be resolved. Before contacting /support/contact-support, note which organization and Project are involved, which source type is affected, roughly when the problem started and what you expected to happen instead.",
          "If a backup failed, the email alert and the matching entry in Backup History are the most useful starting points. Describe what they say in your own words rather than forwarding credentials or connection strings, which support should never need. If the issue is about access, say which member and which role are involved.",
          "Check /faq and the relevant /guides page first for common problems such as connection settings or retention behaviour. If you find the answer there, you save time; if you do not, mention what you already tried so it is not suggested again."
        ]
      },
      {
        heading: "Keeping account and billing access tidy",
        body: [
          "One reason planned account and billing destinations are separate is that different people need different things. The same principle applies inside the app today. Give administrator access only to those who manage people and permissions, and avoid sharing a single login between colleagues, which makes the audit log less meaningful.",
          "Review Members periodically, especially when someone changes role or leaves. Removing access promptly is one of the simplest and most effective security habits, and Data Safeguard keeps a complete audit log so you can see who did what.",
          "For billing questions, keep a note of who in your organization should receive commercial correspondence and contact /contact/contact-sales from that person. It avoids invoices or plan discussions landing with someone who cannot act on them."
        ]
      }
    ],
    faqs: [
      { q: "Can I sign in with my Google account?", a: "Yes. The app supports Google OAuth SSO for sign-in today. SSO/SAML is listed for the Enterprise plan. If your organization needs a specific identity setup, raise it with /contact/contact-sales so the requirement can be discussed before you commit to a plan." },
      { q: "What should I do before my team's first restore drill?", a: "Pick a non-critical source, decide where the restored data should go so it does not overwrite anything live, and read the Restore Guide in the app first. Agree who will run the drill and who will check the result, then record what you learned for next time." },
      { q: "How do I know if I am close to my plan limits?", a: "Plan & Usage in the app shows where your organization stands against its limits. Checking it before adding new sources or members avoids surprises. If you expect to outgrow your plan, compare options on /pricing or contact /contact/contact-sales." },
      { q: "Where should I send a complaint rather than an idea?", a: "Use /feedback/complaints for complaints so they go through the proper handling process. Ideas and suggestions belong on /feedback. Keeping the two apart helps each one reach the people responsible for it." }
    ]
  },

  "/ecosystem/business-ecosystem": {
    sections: [
      {
        heading: "Choosing the right commercial route",
        body: [
          "Partners, vendors, affiliates and resellers can sound alike, but they describe different relationships. A partner helps customers adopt and run the product, usually through services. A vendor supplies something to Data Safeguard. An affiliate refers customers. A reseller sells the platform onward under its own commercial arrangement. Picking the right route at the start saves a round of redirection.",
          "If you are unsure which describes you, start with the one that matches how money and responsibility flow. Who signs the customer contract, who supports the customer day to day, and who is paying whom are usually enough to decide.",
          "When a relationship genuinely spans more than one category, contact /contact/partnership-enquiries and explain the whole picture rather than applying to several programmes separately."
        ],
        bullets: [
          "You deliver services around the product: /partners",
          "You supply goods or services to Data Safeguard: /vendors",
          "You refer customers: /affiliates",
          "You want to sell the platform to your own clients: /contact/partnership-enquiries"
        ]
      },
      {
        heading: "What to prepare before you get in touch",
        body: [
          "Commercial conversations move faster when the first message answers the obvious questions. Describe your organization, the customers or markets you serve, and what you want the relationship to achieve. If you already manage backups for clients, say which source types they use, since supported sources today are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3.",
          "For reseller or managed-service ideas, explain how you would keep each client separate. Data Safeguard gives each organization a dedicated, isolated database, along with per-role permissions, which suits providers who need clear boundaries between clients. Describing your intended structure helps the team judge fit.",
          "Do not send confidential client data or credentials in an enquiry. Outline the situation in general terms; detail can be shared later through appropriate channels once both sides know the conversation is worth having."
        ]
      },
      {
        heading: "Guidance for buying teams running an evaluation",
        body: [
          "Procurement reviews for a backup platform usually cover three areas: what the service does, how it protects data, and the commercial and legal terms. On this site, /pricing covers plans, /trust/security-practices covers verified security measures and /legal/data-processing-agreement explains how business customers request a DPA.",
          "It is good practice to pair the paperwork with a hands-on check. The Free plan lets a technical colleague connect a non-production source, run a backup and complete a restore drill, which tells you more about suitability than a questionnaire alone.",
          "Keep a short record of open questions as you go. When you contact /contact/contact-sales, sending them in one list, along with any security questionnaire your organization uses, makes it easier to get complete answers."
        ]
      }
    ],
    faqs: [
      { q: "Can a managed service provider keep each client separate?", a: "Each organization in Data Safeguard has its own dedicated, isolated database, with per-role permissions and an audit log. How that maps onto a provider's commercial model is something to discuss through /contact/partnership-enquiries, since no reseller programme terms are published yet." },
      { q: "Are partner or affiliate commission rates published?", a: "No. This site does not publish commission rates or programme payouts. Affiliate terms are issued on acceptance, and partner arrangements are discussed directly. Apply through the relevant programme page or contact /contact/partnership-enquiries to learn more." },
      { q: "What do vendors need to know about security expectations?", a: "/vendors/vendor-requirements and /vendors/vendor-policies explain the general security expectations that apply to suppliers. Reading them before registering helps you judge readiness and prepare any documentation you are likely to be asked for." },
      { q: "Can I list an add-on or integration before the marketplace launches?", a: "There is no marketplace yet and nothing is listed. If you have an offering that complements the platform, describe it through /contact/partnership-enquiries. Integrations beyond the supported sources and storage targets on /integrations are not claimed." }
    ]
  },

  "/ecosystem/technology-ecosystem": {
    sections: [
      {
        heading: "A technical evaluation checklist without a sandbox",
        body: [
          "Engineers evaluating a backup platform usually want to answer a handful of concrete questions: does it connect to our sources, can we control schedule and retention, how are credentials handled, and can we actually restore. All of these can be tested on the Free plan today with a non-production source.",
          "Connect a source such as a staging MySQL, PostgreSQL or MongoDB database, or a GitHub repository. Set a schedule and retention policy, let a few runs complete and check each in Backup History. Then follow the Restore Guide into a separate environment and verify that the restored data is complete and usable.",
          "While you test, note how the product handles credentials: once saved they are write-only. Note also that backups are encrypted at rest with AES-256-GCM and that actions appear in the audit log. These are the verified facts worth confirming against your own requirements."
        ],
        bullets: [
          "Connect one non-production source",
          "Configure schedule and retention",
          "Confirm several runs in Backup History",
          "Trigger or observe a failure to see the email alert",
          "Restore into a separate environment and verify the data",
          "Review roles and the audit log"
        ]
      },
      {
        heading: "Monitoring your backups while no status page exists",
        body: [
          "A public status page tells you about the service as a whole; it never tells you whether your own jobs succeeded. Even after one launches, the most important monitoring is close to your data. In Data Safeguard, that means email alerts on backup failures and the outcome of each run in Backup History.",
          "Make sure alerts go to an address someone actually watches, ideally a shared team inbox rather than one person's mailbox. Decide in advance who responds to a failure and how quickly, and write that down as part of your runbook.",
          "Pair alerts with periodic review. Looking at Backup History on a regular rhythm catches patterns, such as runs that succeed but take longer each time, before they become problems. Scheduled restore drills confirm the backups are usable, which no status indicator can show."
        ]
      },
      {
        heading: "Asking for API access or a missing integration",
        body: [
          "No public API, endpoints or CLI are published, and nothing on this site should be read as documenting one. If your evaluation depends on programmatic access, the most useful thing you can do is describe the workflow you want to automate, rather than asking for an API in general terms.",
          "For example, explain whether you need to trigger backups from a deployment pipeline, export run results to another monitoring tool or manage members from an identity system. Concrete use cases help the team understand demand and judge priorities.",
          "The same approach works for integrations. If you rely on a database or storage target that is not listed on /integrations, say which one, how much data is involved and how often it changes. Send product requirements to /contact/contact-sales and wider ideas to /feedback."
        ]
      }
    ],
    faqs: [
      { q: "Can I automate backups from my CI/CD pipeline?", a: "Not through a published API today; there is no public API or CLI. Backups are scheduled and managed in the app at " + LIVE_APP + ". If pipeline-triggered backups are important to you, describe the workflow to /contact/contact-sales so the requirement is recorded." },
      { q: "How are database credentials protected?", a: "Credentials are write-only once saved, so they are not displayed back after entry. Backups are encrypted at rest with AES-256-GCM, and each organization has a dedicated, isolated database. Good practice is to create a dedicated, least-privilege database user for backups rather than reusing an admin account." },
      { q: "What is the difference between a source and a storage target?", a: "A source is the system being backed up, such as a MySQL database or GitHub repository. A storage target is where backup copies are kept. In the app, Google Drive and DigitalOcean appear as storage targets. /integrations lists both with links to the relevant guides." },
      { q: "How should I test restores during an evaluation?", a: "Restore into a separate environment, never over the source. Check that the expected records, tables or files are present, and note how long the process took. Repeating the drill after changing retention settings shows how those choices affect what you can recover." }
    ]
  },

  "/ecosystem/corporate-ecosystem": {
    sections: [
      {
        heading: "Guidance for security reviewers",
        body: [
          "A trust centre is planned, but a security review can begin today. Start with /trust and /trust/security-practices, which set out the verified measures: AES-256-GCM encryption at rest, write-only credentials, a dedicated isolated database per organization, per-role permissions and a complete audit log.",
          "Be clear about what is not claimed. No compliance certifications are claimed, and no uptime figures are published. If your process requires certifications, record that as a gap and discuss it rather than assuming. /trust/certifications explains how verified certifications would be published.",
          "For anything beyond the published pages, including a security questionnaire, contact /contact/contact-sales. Business customers can request a Data Processing Agreement through /legal/data-processing-agreement. Pairing documentation with a hands-on test on the Free plan gives a fuller picture."
        ],
        bullets: [
          "Read /trust and /trust/security-practices",
          "Note what is verified and what is not claimed",
          "Send questionnaires to /contact/contact-sales",
          "Request a DPA via /legal/data-processing-agreement if you are a business customer",
          "Report vulnerabilities through /trust/responsible-disclosure"
        ]
      },
      {
        heading: "Writing about Data Safeguard accurately",
        body: [
          "Journalists, analysts and bloggers can describe the product using the facts published on this site. Data Safeguard is a multi-tenant backup platform; supported sources are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3; and published plans are Free, Pro, Business and Enterprise as shown on /pricing.",
          "Please avoid describing planned subdomains as live, attributing certifications that are not claimed or quoting uptime or customer numbers, since none are published. If a statement you need is not on this site, ask through /contact/media-enquiries rather than inferring it.",
          "For visuals, follow the brand guidance on /media-and-press, including the teal-to-indigo gradient shield mark. Using the published guidance helps readers recognise genuine material and avoid confusing it with imitations."
        ]
      },
      {
        heading: "Expressing interest in careers or investment",
        body: [
          "No openings are listed and no financial information is published, so the useful step is a clear, short introduction. For careers, explain the kind of work you do, what draws you to backup and data protection, and how you would like to be contacted. /careers explains how to express interest.",
          "For investor enquiries, /investor-information sets out how to request information through the appropriate contact. Keep the first message focused on who you are and what you are looking for; it is not the place for attachments containing confidential material.",
          "In both cases, expect that the planned corporate subdomains will eventually host this information. Until they are announced on /news, the pages on this site are the correct place to start."
        ]
      }
    ],
    faqs: [
      { q: "Is there a security whitepaper I can download?", a: "No downloadable whitepaper is published on this site. The verified practices are described on /trust/security-practices. If your review needs more detail, send your questions or questionnaire to /contact/contact-sales so they can be answered directly." },
      { q: "Can I use the Data Safeguard logo in an article?", a: "Follow the brand guidance on /media-and-press, which describes the teal-to-indigo gradient shield mark. If you need assets or confirmation that a particular use is acceptable, ask through /contact/media-enquiries before publishing." },
      { q: "What sustainability information is available?", a: "/sustainability, /esg-overview and /csr-and-community describe responsible business practice with an honest scope. No metrics or targets are claimed until they can be verified, so any figures you see attributed to Data Safeguard elsewhere should be treated with caution." },
      { q: "How do I report a security issue I found?", a: "Use /trust/responsible-disclosure. Describe the issue, how to reproduce it and its likely impact, and avoid accessing data that is not yours while testing. Do not publish details before the team has had a chance to look into the report." }
    ]
  }
};
