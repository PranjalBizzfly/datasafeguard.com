import type { SitePage } from "../types";

const LIVE_APP = "https://app.datasafeguard.ullaa.com";

export const ecosystemPages: SitePage[] = [
  {
    path: "/ecosystem",
    slug: "ecosystem",
    title: "Ecosystem",
    seoTitle: "Ecosystem: Planned Subdomains and Destinations",
    description: "A map of the planned Data Safeguard subdomains for customers, partners, developers and corporate visitors, and where to go today while they are built.",
    h1: "The Data Safeguard ecosystem, mapped",
    intro: "This page lists the subdomains Data Safeguard plans to run, grouped by who they serve. None of them is live yet: the only live application today is " + LIVE_APP + ", and this marketing site covers everything else in the meantime.",
    sections: [
      {
        heading: "What is live today, and what is planned",
        body: [
          "Data Safeguard is a multi-tenant backup platform. The working product, with Projects, Databases, Repositories, Backups, Backup History, the Restore Guide, Members, Access Control and Plan & Usage, is available at " + LIVE_APP + ". That is the only application address you should use to sign in or manage backups.",
          "Every subdomain named below is a planned destination. The names describe intended purposes, and final hostnames will be confirmed when each one launches. Until then, treat any address you see elsewhere claiming to be one of these services with caution, and use the routes on this site instead."
        ]
      },
      {
        heading: "Customer destinations",
        body: [
          "These are planned for people who use the product day to day: managing their account, getting help, learning and sharing feedback. Details for each are on the customer ecosystem page."
        ],
        bullets: [
          "account.datasafeguard: profile, sign-in and organization settings",
          "portal.datasafeguard: a customer portal bringing account resources together",
          "support.datasafeguard: tickets and help requests",
          "community.datasafeguard: discussion between users",
          "academy.datasafeguard: structured training on backup practice and the product",
          "billing.datasafeguard: invoices, payment methods and plan changes",
          "onboarding.datasafeguard: guided setup for new organizations",
          "feedback.datasafeguard: feature ideas and product feedback"
        ]
      },
      {
        heading: "Business destinations",
        body: [
          "These are planned for organizations that work with Data Safeguard commercially rather than as end users: partners, suppliers, affiliates and resellers. See the business ecosystem page for what is available now."
        ],
        bullets: [
          "partners.datasafeguard: the partner programme and partner resources",
          "vendors.datasafeguard: supplier registration and documentation",
          "affiliates.datasafeguard: affiliate sign-up and tracking",
          "resellers.datasafeguard: resources for organizations that resell the platform",
          "marketplace.datasafeguard: a catalogue of add-ons and partner offerings",
          "procurement.datasafeguard: purchasing information for buying teams"
        ]
      },
      {
        heading: "Technology destinations",
        body: [
          "These are planned for engineers and technical evaluators. The technology ecosystem page explains each one and points to the guides, integration pages and contact routes that serve the same need today."
        ],
        bullets: [
          "developers.datasafeguard: a hub for technical users",
          "docs.datasafeguard: product documentation",
          "api.datasafeguard: a programmatic interface (not published today)",
          "status.datasafeguard: service status and incident history",
          "integrations.datasafeguard: detail on supported sources and storage targets",
          "sandbox.datasafeguard: a safe environment for trying the product",
          "labs.datasafeguard: early and experimental work",
          "changelog.datasafeguard: a record of product changes"
        ]
      },
      {
        heading: "Corporate destinations",
        body: [
          "These are planned for people interested in the company itself: job seekers, security reviewers, journalists, investors and those asking about responsible practice. The corporate ecosystem page covers each one."
        ],
        bullets: [
          "careers.datasafeguard: working at Data Safeguard",
          "trust.datasafeguard: security, privacy and compliance information",
          "media.datasafeguard: press resources and brand assets",
          "investors.datasafeguard: investor information",
          "sustainability.datasafeguard: responsible business practice"
        ]
      }
    ],
    faqs: [
      { q: "Are these subdomains live?", a: "No. They are planned destinations. The only live application today is " + LIVE_APP + "." },
      { q: "Where do I sign in to Data Safeguard?", a: "Use " + LIVE_APP + ". Account, billing and plan settings are handled inside the app today, including Members, Access Control and Plan & Usage." },
      { q: "Will the subdomain names change?", a: "They may. The names here describe intended purposes. Final hostnames will be confirmed when each service launches." },
      { q: "How do I get help before support and docs subdomains exist?", a: "Use /support/contact-support for help, /guides and /faq for self-serve answers, and /contact/contact-sales for commercial questions." },
      { q: "Someone sent me a link to one of these subdomains. Is it genuine?", a: "Since none has launched yet, be cautious. Contact us through /contact to confirm before entering any credentials." }
    ],
    related: ["/ecosystem/customer-ecosystem", "/ecosystem/business-ecosystem", "/ecosystem/technology-ecosystem", "/ecosystem/corporate-ecosystem", "/contact"]
  },
  {
    path: "/ecosystem/customer-ecosystem",
    slug: "customer-ecosystem",
    title: "Customer Ecosystem",
    seoTitle: "Customer Ecosystem: Account, Support and Learning",
    description: "Planned customer subdomains for accounts, support, community, training, billing, onboarding and feedback, and what to use on the live app and site today.",
    h1: "Customer destinations: what is planned and what to use now",
    intro: "Eight customer-facing subdomains are planned. None is live yet. Most of what they will offer is already reachable inside the app at " + LIVE_APP + " or through pages on this site.",
    sections: [
      {
        heading: "account.datasafeguard",
        body: [
          "The planned account destination is meant to be the place where a person manages their own sign-in and profile and reaches their organization's settings. Keeping identity separate from day-to-day backup work is a common pattern that makes it easier to find security-sensitive settings.",
          "Today, account functions live in the app at " + LIVE_APP + ". Sign-in supports Google OAuth SSO, and organization administrators manage people under Members and Access Control. SSO/SAML is listed for the Enterprise plan."
        ]
      },
      {
        heading: "portal.datasafeguard",
        body: [
          "A customer portal is planned as a single landing point that gathers account resources, plan information and links to help. It is intended to save customers from jumping between separate tools to find what they need.",
          "Until it exists, the app itself acts as the portal. Plan & Usage shows where your organization stands against its limits, and Backup History, Downloads and the Restore Guide cover the operational side. This site's /product pages describe each area."
        ]
      },
      {
        heading: "support.datasafeguard",
        body: [
          "The support subdomain is planned for raising and tracking help requests. A dedicated support system usually gives each request a reference, a history and a clear owner.",
          "For now, contact the team through /support/contact-support. Self-serve help is on /support/help-centre, /faq and /guides. Including your organization name and the project or source involved will help whoever picks up the request."
        ]
      },
      {
        heading: "community.datasafeguard",
        body: [
          "A community space is planned so users can compare approaches to scheduling, retention and restore testing, and learn from each other's setups.",
          "No community forum is running yet. In the meantime, the /learn articles and /guides cover common questions, and you can send ideas you would want discussed through /feedback."
        ]
      },
      {
        heading: "academy.datasafeguard",
        body: [
          "The academy is planned as structured training: courses that take someone from backup fundamentals to running the product confidently for their team.",
          "The closest equivalents today are the /learn library, the /glossary for terms such as RPO, RTO and retention policy, and the per-source /guides, which cover backup strategy, scheduling and retention, restore checklists, credential security and monitoring."
        ]
      },
      {
        heading: "billing.datasafeguard",
        body: [
          "A billing destination is planned for invoices, payment details and plan changes. Separating billing makes it easier to give finance staff the access they need without granting them backup permissions.",
          "Today, plan limits and usage appear under Plan & Usage in the app. Published plans are Free ($0), Pro ($49/mo), Business ($199/mo) and Enterprise (custom); see /pricing. For invoices or billing questions, contact /contact/contact-sales."
        ]
      },
      {
        heading: "onboarding.datasafeguard",
        body: [
          "Onboarding is planned as a guided path for new organizations: connect a first source, set a schedule and retention policy, invite teammates and run a first restore drill.",
          "You can follow the same path today with /get-started and /how-it-works. Enterprise plans list SLA and onboarding support; ask /contact/contact-sales about what that includes for your organization."
        ]
      },
      {
        heading: "feedback.datasafeguard",
        body: [
          "A feedback destination is planned for collecting feature ideas and product suggestions in one place, so they can be grouped and reviewed.",
          "Use /feedback today. For a formal complaint rather than a suggestion, use /feedback/complaints so it is handled through the right process."
        ]
      }
    ],
    faqs: [
      { q: "Where do I manage my account today?", a: "Inside the app at " + LIVE_APP + ". Members and Access Control handle people and permissions, and Plan & Usage shows your limits." },
      { q: "How do I get support?", a: "Use /support/contact-support. Self-serve answers are on /support/help-centre, /faq and /guides." },
      { q: "Is there training available?", a: "A structured academy is planned. For now, use /learn, /glossary and the per-source /guides." },
      { q: "Where can I see invoices?", a: "A billing subdomain is planned. Until then, contact /contact/contact-sales for billing questions." },
      { q: "When will these customer subdomains launch?", a: "No launch dates have been published. Launches will be announced on /news." }
    ],
    related: ["/ecosystem", "/support/contact-support", "/get-started", "/learn", "/pricing"]
  },
  {
    path: "/ecosystem/business-ecosystem",
    slug: "business-ecosystem",
    title: "Business Ecosystem",
    seoTitle: "Business Ecosystem: Partners, Vendors and Resellers",
    description: "Planned subdomains for partners, vendors, affiliates, resellers, a marketplace and procurement teams, and the pages and contacts that serve them today.",
    h1: "Business destinations for partners, suppliers and buyers",
    intro: "Six business subdomains are planned for organizations that work with Data Safeguard commercially. None is live yet; the pages and contact routes below handle these relationships today.",
    sections: [
      {
        heading: "partners.datasafeguard",
        body: [
          "The partner destination is planned to hold programme information and resources for organizations that help customers adopt and run Data Safeguard, such as consultancies and managed service providers.",
          "Today, programme information is on /partners, with /partners/become-a-partner for applying and /partners/find-a-partner for customers looking for help. A partner directory has not been published. Partnership enquiries go to /contact/partnership-enquiries."
        ]
      },
      {
        heading: "vendors.datasafeguard",
        body: [
          "A vendor destination is planned for suppliers: registration, documentation and the standards Data Safeguard expects from organizations it buys from.",
          "Use /vendors now, along with /vendors/become-a-vendor, /vendors/vendor-requirements and /vendors/vendor-policies. These explain the process and the general security expectations that apply to suppliers."
        ]
      },
      {
        heading: "affiliates.datasafeguard",
        body: [
          "An affiliate destination is planned for people and publishers who refer customers, typically including sign-up, referral tracking and payout information.",
          "Programme details are on /affiliates, and you can apply through /affiliates/join-the-affiliate-programme. Authoritative affiliate terms are issued on acceptance; /affiliates/affiliate-terms explains what they cover. No commission rates are published on this site."
        ]
      },
      {
        heading: "resellers.datasafeguard",
        body: [
          "A reseller destination is planned for organizations that want to sell Data Safeguard to their own customers. Because the platform gives each organization a dedicated, isolated database, it is a natural fit for providers who manage several clients separately.",
          "There is no reseller programme page yet. If you are interested in reselling, contact /contact/partnership-enquiries or /contact/contact-sales and describe how you would package the service."
        ]
      },
      {
        heading: "marketplace.datasafeguard",
        body: [
          "A marketplace is planned as a catalogue of add-ons and partner offerings around the core platform.",
          "Nothing is listed yet. Supported sources today are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, with Google Drive and DigitalOcean appearing as storage targets in the app; see /integrations. Integrations beyond these are not claimed."
        ]
      },
      {
        heading: "procurement.datasafeguard",
        body: [
          "A procurement destination is planned for buying teams that need standard information in one place: plan details, security documentation and purchasing contacts.",
          "Today, plan details are on /pricing, security practices on /trust/security-practices, and a Data Processing Agreement is available on request for business customers via /legal/data-processing-agreement. For quotes, Enterprise terms or security questionnaires, contact /contact/contact-sales."
        ]
      }
    ],
    faqs: [
      { q: "Is there a partner programme today?", a: "Programme information is on /partners and you can apply via /partners/become-a-partner. The dedicated partner subdomain is planned, not live." },
      { q: "Can I resell Data Safeguard?", a: "A reseller destination is planned. Contact /contact/partnership-enquiries or /contact/contact-sales to discuss it." },
      { q: "Is there a marketplace of add-ons?", a: "Not yet. Supported sources and storage targets are listed on /integrations." },
      { q: "Where should procurement teams start?", a: "With /pricing, /trust/security-practices and /legal/data-processing-agreement, then /contact/contact-sales for anything else." }
    ],
    related: ["/ecosystem", "/partners", "/vendors", "/affiliates", "/contact/contact-sales"]
  },
  {
    path: "/ecosystem/technology-ecosystem",
    slug: "technology-ecosystem",
    title: "Technology Ecosystem",
    seoTitle: "Technology Ecosystem: Docs, Status and Developers",
    description: "Planned developer, docs, API, status, integrations, sandbox, labs and changelog subdomains, and the guides and pages that cover those needs on this site today.",
    h1: "Technology destinations for engineers and evaluators",
    intro: "Eight technical subdomains are planned. None is live yet, and no public API or status page is published today. Here is what each is for and where to go instead.",
    sections: [
      {
        heading: "developers.datasafeguard",
        body: [
          "The developer hub is planned as the starting point for technical users, linking documentation, integration detail and product changes.",
          "Today, /product describes the app areas, /how-it-works explains the flow from source to verified backup, and /guides covers each supported source in depth."
        ]
      },
      {
        heading: "docs.datasafeguard",
        body: [
          "A documentation site is planned for reference material on every part of the product.",
          "Until it launches, use /guides for source-by-source documentation, /product/restore-guide for getting data back, /faq for short answers and /glossary for terminology."
        ]
      },
      {
        heading: "api.datasafeguard",
        body: [
          "An API destination is planned. No public API, endpoints or CLI are published today, and this site does not describe any.",
          "Everything is done through the app at " + LIVE_APP + ". If programmatic access matters to your evaluation, raise it with /contact/contact-sales so the requirement is recorded."
        ]
      },
      {
        heading: "status.datasafeguard",
        body: [
          "A status page is planned to show service health and incident history. No status page is published yet, and no uptime figures are claimed.",
          "If you think the service is affected, contact /support/contact-support. For your own jobs, the app sends email alerts on backup failures, and Backup History shows the outcome of each run."
        ]
      },
      {
        heading: "integrations.datasafeguard",
        body: [
          "An integrations destination is planned for deeper technical detail on each supported source and storage target.",
          "Today, /integrations lists them: MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3 as sources, with Google Drive and DigitalOcean appearing as storage targets. Each has its own page and set of guides."
        ]
      },
      {
        heading: "sandbox.datasafeguard",
        body: [
          "A sandbox is planned as a safe place to try the product without touching production data.",
          "The Free plan ($0, 3 databases, 10 GB, 3 members) serves a similar purpose today. Connecting a non-production database first is a sensible way to test schedules, retention and a restore drill. Start at /get-started."
        ]
      },
      {
        heading: "labs.datasafeguard",
        body: [
          "A labs destination is planned for early and experimental work that is not yet part of the product.",
          "Nothing is published there yet. To suggest an idea you would like explored, use /feedback."
        ]
      },
      {
        heading: "changelog.datasafeguard",
        body: [
          "A changelog is planned as a dated record of product changes.",
          "Until it exists, product announcements will be posted on /news. The /features pages describe current capabilities."
        ]
      }
    ],
    faqs: [
      { q: "Does Data Safeguard have a public API?", a: "No public API is published today. An API destination is planned. Contact /contact/contact-sales if you need programmatic access." },
      { q: "Is there a status page?", a: "Not yet. Contact /support/contact-support if you suspect a service issue. Email alerts cover failures in your own backup jobs." },
      { q: "Where is the documentation?", a: "Use /guides, /product/restore-guide, /faq and /glossary until the docs subdomain launches." },
      { q: "How can I try the product safely?", a: "Start on the Free plan and connect a non-production source first. A dedicated sandbox is planned." },
      { q: "Where are product updates announced?", a: "On /news, until a changelog subdomain launches." }
    ],
    related: ["/ecosystem", "/guides", "/integrations", "/how-it-works", "/get-started"]
  },
  {
    path: "/ecosystem/corporate-ecosystem",
    slug: "corporate-ecosystem",
    title: "Corporate Ecosystem",
    seoTitle: "Corporate Ecosystem: Careers, Trust and Media",
    description: "Planned corporate subdomains for careers, trust, media, investors and sustainability, and the pages on this site that cover each of them in the meantime.",
    h1: "Corporate destinations: careers, trust, media and more",
    intro: "Five corporate subdomains are planned for people interested in the company rather than the product. None is live yet; each has a matching page on this site today.",
    sections: [
      {
        heading: "careers.datasafeguard",
        body: [
          "A careers destination is planned for working at Data Safeguard: culture, how teams work and open roles.",
          "No openings are listed on this site. /careers explains how to express interest, and you can reach the team through /contact."
        ]
      },
      {
        heading: "trust.datasafeguard",
        body: [
          "A trust centre is planned to gather security, privacy and compliance information for reviewers and customers.",
          "Today, /trust covers this. Verified practices include AES-256-GCM encryption at rest, write-only credentials, a dedicated isolated database per organization, per-role permissions and a complete audit log; see /trust/security-practices. No compliance certifications are claimed. To report a vulnerability, use /trust/responsible-disclosure."
        ]
      },
      {
        heading: "media.datasafeguard",
        body: [
          "A media destination is planned for journalists and writers: press resources, brand assets and a press contact.",
          "Use /media-and-press for brand guidance, including the teal-to-indigo gradient shield mark, and /contact/media-enquiries for press enquiries."
        ]
      },
      {
        heading: "investors.datasafeguard",
        body: [
          "An investor destination is planned for investor information.",
          "No financial information is published on this site. /investor-information explains how to request information through the appropriate contact."
        ]
      },
      {
        heading: "sustainability.datasafeguard",
        body: [
          "A sustainability destination is planned to describe responsible business practice.",
          "Today, /sustainability, /esg-overview and /csr-and-community cover this with an honest scope: no metrics or targets are claimed until they can be verified."
        ]
      }
    ],
    faqs: [
      { q: "Are there open jobs?", a: "None are listed. See /careers for how to express interest." },
      { q: "Where can a security reviewer start?", a: "With /trust and /trust/security-practices. For questionnaires, contact /contact/contact-sales." },
      { q: "Does Data Safeguard hold compliance certifications?", a: "None are claimed. /trust/certifications explains how verified ones will be published." },
      { q: "How do journalists get in touch?", a: "Through /contact/media-enquiries. Brand guidance is on /media-and-press." }
    ],
    related: ["/ecosystem", "/trust", "/careers", "/media-and-press", "/investor-information"]
  }
];
