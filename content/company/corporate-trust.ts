import type { SitePage } from "../types";

export const corporateTrustPages: SitePage[] = [
  {
    path: "/careers",
    slug: "careers",
    title: "Careers",
    seoTitle: "Careers: Working on Backup and Data Protection",
    description: "What working on Data Safeguard involves, the principles behind the product, and how to register interest while no open roles are published.",
    h1: "Careers at Data Safeguard",
    intro: "This page explains the kind of work behind Data Safeguard and how to register your interest. No open roles are published at the moment, and we will not list positions that do not exist.",
    sections: [
      {
        heading: "The work behind the product",
        body: [
          "Data Safeguard is a multi-tenant backup platform. It runs scheduled backups with cron and retention policies set per project, and it covers MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3. Building and running a product like this involves work across database engineering, security, infrastructure, interface design and customer support.",
          "The product's published design choices show what matters day to day: a dedicated, isolated database for each organization, AES-256-GCM encryption at rest, write-only credentials, per-role permissions and a complete activity log. Anyone who works on the platform works within those commitments."
        ],
        bullets: [
          "Reliability of scheduled jobs and their automatic verification",
          "Security of stored credentials and encrypted backups",
          "Clear interfaces for Projects, Backups, Backup History and the Restore Guide",
          "Helping customers set schedules, retention and alerts that fit their data"
        ]
      },
      {
        heading: "Principles we expect people to share",
        body: [
          "Backup software is judged on the day something goes wrong. That rewards people who care about correctness, who test restores rather than assuming they work, and who would rather raise a problem early than hide it.",
          "The product treats transparency as a feature: every significant action is recorded in an audit log, and failures trigger email alerts rather than failing silently. We look for the same habit in how people work: say what happened, record decisions, and make problems visible."
        ]
      },
      {
        heading: "Status: open roles",
        body: [
          "No job openings are published on this site at present. When roles open, each will be listed here with its responsibilities, requirements and the application route. We do not post placeholder listings to collect applications for roles that are not real.",
          "Details such as team size, office locations, working arrangements and benefits have not been published, so this page does not describe them. They will be stated with each listing when roles are announced."
        ]
      },
      {
        heading: "How to register interest now",
        body: [
          "If you would like to be considered for future roles, send a short note through the contact page. Say what kind of work you do, what interests you about backup and data protection, and where your public work can be seen, if anywhere.",
          "Please do not send sensitive personal documents through the general contact form. If a suitable role opens, you will be told how to apply formally and how your information will be handled."
        ]
      }
    ],
    faqs: [
      { q: "Are there open positions right now?", a: "No roles are published on this site at present. Openings will be listed on this page when they exist." },
      { q: "Can I send a speculative application?", a: "You can register interest through the contact page with a short note about your work. Avoid attaching sensitive documents until a formal application process is in place." },
      { q: "Is remote work possible?", a: "Working arrangements have not been published. They will be stated in each role listing when roles open." },
      { q: "What skills are relevant to the product?", a: "The platform involves database backups, repository and cloud sources, encryption, access control, alerting and interface design, so experience in those areas is relevant." },
      { q: "Where will new roles be announced?", a: "On this careers page, and company announcements generally appear on the news page." }
    ],
    related: ["/about", "/about/our-values", "/news", "/contact"]
  },
  {
    path: "/news",
    slug: "news",
    title: "News",
    seoTitle: "Company News and Product Announcements",
    description: "Where Data Safeguard publishes company announcements and product updates, what you can expect to find here, and where to look for current information.",
    h1: "News and announcements",
    intro: "This is where Data Safeguard will publish company announcements and product updates. Nothing has been posted yet, so this page explains what will appear and where to find current information in the meantime.",
    sections: [
      {
        heading: "What this page is for",
        body: [
          "Company news gives customers and prospective customers one dependable place to check for changes that affect them. For a backup platform, that matters: a new supported source, a change to plan limits or a change to how alerts work can affect how you plan your own data protection.",
          "Announcements here will be factual and dated. They will describe what changed, who it affects and whether you need to do anything."
        ],
        bullets: [
          "Product updates, such as new sources or storage targets",
          "Changes to plans or plan limits",
          "Changes to security practices or policies",
          "Company announcements"
        ]
      },
      {
        heading: "Status: no announcements yet",
        body: [
          "No news items have been published on this site. We will not backfill this page with invented milestones or press coverage. The first entries will appear when there is something real to report.",
          "Until then, the most accurate description of the product is on the features, security and pricing pages, which reflect the platform as it is today."
        ]
      },
      {
        heading: "What the product offers today",
        body: [
          "Data Safeguard runs scheduled backups with cron and retention policies per project, and jobs run and verify automatically. Supported sources are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, and Google Drive and DigitalOcean appear as storage targets in the app.",
          "Each organization gets a dedicated, isolated database. Backups are encrypted at rest with AES-256-GCM, credentials are write-only, and teams have per-role permissions, member invites and a complete audit log. Email alerts cover failures and storage-quota warnings, with a weekly digest."
        ]
      },
      {
        heading: "Staying informed",
        body: [
          "Inside the app, the weekly digest and email alerts keep you informed about your own backups. Those cover your jobs, not company news, but they are the fastest signal if something needs your attention.",
          "For press enquiries, use the media enquiries page. For questions about upcoming changes to the product or your plan, contact sales or support directly."
        ]
      }
    ],
    faqs: [
      { q: "Why is there no news yet?", a: "Nothing has been announced on this site so far. We publish only real, dated announcements and will not fill the page with placeholders." },
      { q: "Is there a changelog?", a: "A separate changelog has not been published. Product changes will be announced on this page." },
      { q: "Where can I see current features?", a: "The features, security, integrations and pricing pages describe the product as it is today." },
      { q: "Who do I contact for press questions?", a: "Use the media enquiries page, which routes press requests to the right people." }
    ],
    related: ["/features", "/media-and-press", "/contact/media-enquiries", "/pricing"]
  },
  {
    path: "/media-and-press",
    slug: "media-and-press",
    title: "Media and Press",
    seoTitle: "Media Resources, Press Facts and Brand Usage",
    description: "Press resources for Data Safeguard: verified product facts you can cite, guidance on using the shield mark, and how to request brand assets or interviews.",
    h1: "Media and press resources",
    intro: "This page gives journalists, analysts and partners verified facts about Data Safeguard and basic guidance on using the brand. For anything not covered here, use the media enquiries route.",
    sections: [
      {
        heading: "Verified facts you can cite",
        body: [
          "Data Safeguard describes itself as automated, encrypted, multi-tenant backups for databases, repositories and cloud. The facts below are the ones published by the company and safe to quote. Please do not attribute usage figures, customer names or certifications to Data Safeguard, because none have been published.",
          "If you need a fact that is not on this list, ask through the media enquiries page rather than inferring it."
        ],
        bullets: [
          "Scheduled backups with cron and retention policies per project; jobs run and verify automatically",
          "Sources: MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3",
          "A dedicated, isolated database per organization",
          "AES-256-GCM encryption at rest; write-only credentials",
          "Per-role permissions, member invites and a complete audit log",
          "Plans: Free $0, Pro $49/mo, Business $199/mo, Enterprise custom"
        ]
      },
      {
        heading: "Using the brand mark",
        body: [
          "The Data Safeguard mark is a shield with a teal-to-indigo gradient. Use it as supplied, without recolouring, stretching, rotating or adding effects, and leave clear space around it so it is not crowded by other elements.",
          "Place the mark on backgrounds with enough contrast that the shield stays legible. Do not combine it with other logos in a way that suggests a partnership or endorsement unless one has been confirmed in writing."
        ],
        bullets: [
          "Do not alter the gradient or the shield shape",
          "Keep the mark proportional",
          "Write the name as \"Data Safeguard\", two words"
        ]
      },
      {
        heading: "Status: press kit and assets",
        body: [
          "A downloadable press kit has not been published yet. Logo files, product screenshots and approved descriptions are available on request, so that you receive current, correct versions.",
          "Spokesperson profiles and executive photos are not published. Interview requests are handled case by case through the media enquiries route."
        ]
      },
      {
        heading: "How to make a request",
        body: [
          "Send media requests through the media enquiries page. Include your publication, your deadline, the topic and the specific assets or facts you need. That helps us respond with accurate material.",
          "For general product questions that are not press related, the contact page or sales contact is the faster route."
        ]
      }
    ],
    faqs: [
      { q: "Can I download the logo here?", a: "A public press kit has not been published yet. Request logo files through the media enquiries page and we will send current versions." },
      { q: "What does the logo look like?", a: "It is a shield mark with a teal-to-indigo gradient. Use it unaltered, with clear space and good contrast." },
      { q: "Can I quote usage statistics?", a: "No usage statistics have been published, so please do not attribute any to Data Safeguard. Stick to the verified facts listed on this page." },
      { q: "How do I arrange an interview?", a: "Send a request through the media enquiries page with your publication, deadline and topic." }
    ],
    related: ["/contact/media-enquiries", "/news", "/about", "/security"]
  },
  {
    path: "/investor-information",
    slug: "investor-information",
    title: "Investor Information",
    seoTitle: "Investor Information and Enquiries",
    description: "Investor information for Data Safeguard is available on request. Learn what the product does, how its plans are structured, and how to make an enquiry.",
    h1: "Investor information",
    intro: "Data Safeguard does not publish financial or ownership information on this site. This page summarises the public product facts and explains how to make an investor enquiry.",
    sections: [
      {
        heading: "What this page covers",
        body: [
          "Investor relations pages typically carry financial reports, governance documents and shareholder communications. Data Safeguard has not published any of these, and this page does not describe the company's funding, investors, revenue or valuation.",
          "What we can describe is the product and its published business model, which are the facts available to everyone."
        ]
      },
      {
        heading: "The product in brief",
        body: [
          "Data Safeguard is a multi-tenant backup platform for databases, repositories and cloud sources. It supports MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, runs scheduled backups with cron and retention policies per project, and verifies jobs automatically.",
          "Its architecture gives each organization a dedicated, isolated database. Backups are encrypted at rest with AES-256-GCM, credentials are write-only, and teams get per-role permissions, a complete audit log, email alerts and reports."
        ]
      },
      {
        heading: "The published plan structure",
        body: [
          "The product is sold as a subscription with four published tiers. The tiers scale by the number of databases, storage and team members, with Enterprise adding SSO/SAML, an SLA and onboarding.",
          "These are list prices from the public pricing page. They are not financial disclosures and say nothing about revenue or customer numbers."
        ],
        bullets: [
          "Free: $0, 3 databases, 10 GB, 3 members",
          "Pro: $49/mo, 15 databases, 250 GB, 15 members",
          "Business: $199/mo, 30 databases, 500 GB, 50 members",
          "Enterprise: custom, unlimited, SSO/SAML, SLA and onboarding"
        ]
      },
      {
        heading: "Making an enquiry",
        body: [
          "Investor information is provided on request. Use the contact page and state that your enquiry concerns investment, with your organization and the nature of your interest.",
          "Any information shared in response will come directly from the company and may be subject to confidentiality terms. Nothing on this website is an offer of securities or investment advice."
        ]
      }
    ],
    faqs: [
      { q: "Does Data Safeguard publish financial reports?", a: "No financial reports are published on this site. Investor information is available on request." },
      { q: "Who are the company's investors?", a: "Ownership and funding information has not been published. Make an enquiry through the contact page." },
      { q: "Is this page an offer to invest?", a: "No. Nothing on this site is an offer of securities or investment advice." },
      { q: "How do I contact the company about investment?", a: "Use the contact page and state that your enquiry concerns investment." }
    ],
    related: ["/about", "/pricing", "/governance", "/contact"]
  },
  {
    path: "/sustainability",
    slug: "sustainability",
    title: "Sustainability",
    seoTitle: "Sustainability and Responsible Data Storage",
    description: "An honest look at sustainability for a backup platform: how retention and pruning limit stored data, what we can claim, and what we have not yet measured.",
    h1: "Sustainability",
    intro: "Backups consume storage and compute, so sustainability for a backup platform starts with storing only what you need. This page describes the practices the product supports and is clear about what has not been measured or published.",
    sections: [
      {
        heading: "Why storage discipline matters",
        body: [
          "Every backup copy occupies disk somewhere, and every scheduled job uses compute to run. Without a retention policy, backup storage tends to grow indefinitely, which raises costs and the energy used to keep data stored and replicated.",
          "Good practice is to keep as many copies as your recovery needs justify, and no more. That is a cost decision and an environmental one at the same time."
        ]
      },
      {
        heading: "Product features that limit waste",
        body: [
          "Data Safeguard lets you define retention per project. You decide how long snapshots live, and old ones prune automatically, which the product describes as keeping storage lean.",
          "Storage-quota warnings tell you when usage approaches your plan limit, and Plan & Usage shows current consumption. Reports and the weekly digest give a regular view of what is running, so unnecessary jobs are easier to spot."
        ],
        bullets: [
          "Per-project retention with automatic pruning",
          "Cron schedules matched to how often data actually changes",
          "Storage-quota warnings and Plan & Usage visibility"
        ]
      },
      {
        heading: "Practical steps you can take",
        body: [
          "Match backup frequency to change frequency. A database that changes hourly may need frequent backups, while a rarely updated repository may only need a daily or weekly one. Fewer redundant runs means less compute and less storage.",
          "Review retention at least once a year. Many teams keep long histories by default without a reason; shortening retention where it is safe to do so reduces stored data directly."
        ]
      },
      {
        heading: "Status: what we have not published",
        body: [
          "Data Safeguard has not published emissions figures, energy data, renewable energy commitments or environmental certifications, and this page makes no such claims. Measurement and reporting will be published here only when they are real and verifiable.",
          "If your procurement process requires sustainability information about suppliers, contact sales and describe what you need."
        ]
      }
    ],
    faqs: [
      { q: "Does Data Safeguard publish carbon figures?", a: "No. No emissions or energy figures have been published. Contact sales if your procurement process needs this information." },
      { q: "How does retention help sustainability?", a: "Retention policies prune old snapshots automatically, so you store only the copies you need rather than an ever-growing history." },
      { q: "Should I back up less often to save energy?", a: "Back up as often as your recovery needs require. The aim is to avoid redundant runs, not to accept more data loss." },
      { q: "Are the data centres renewable-powered?", a: "Hosting and energy details have not been published. Contact sales to ask." }
    ],
    related: ["/features/retention-control", "/esg-overview", "/glossary/retention-policy", "/glossary/pruning"]
  },
  {
    path: "/esg-overview",
    slug: "esg-overview",
    title: "ESG Overview",
    seoTitle: "ESG Overview: Environment, Social and Governance",
    description: "How Data Safeguard approaches environmental, social and governance topics, what is grounded in the product today, and how to request ESG information.",
    h1: "Environmental, social and governance overview",
    intro: "ESG questions increasingly appear in supplier reviews. This page sets out what Data Safeguard can say today under each heading and where formal information must be requested.",
    sections: [
      {
        heading: "Environmental",
        body: [
          "For a software platform, the main environmental footprint is the infrastructure that runs jobs and stores data. The product's main lever is retention control: snapshots are kept for the period you define and older ones prune automatically.",
          "No environmental metrics or targets have been published. The sustainability page explains the storage practices the product supports and what remains unmeasured."
        ]
      },
      {
        heading: "Social",
        body: [
          "The most direct social responsibility of a backup provider is protecting the data entrusted to it. Data Safeguard encrypts backups at rest with AES-256-GCM, keeps credentials write-only, and isolates each organization in its own database.",
          "Other social topics, such as workforce policies and community programmes, have not been documented publicly. The CSR page covers what is planned and how to raise questions."
        ]
      },
      {
        heading: "Governance",
        body: [
          "Inside the product, governance means control over who can do what, and a record of what was done. Data Safeguard provides per-role permissions, member invites, access control and a complete audit log.",
          "Corporate governance documents, such as board structure or policies, have not been published and are available on request. See the governance page for more detail."
        ],
        bullets: [
          "Role-based access control and member management",
          "Complete activity and audit log",
          "Google OAuth SSO, with SSO/SAML on Enterprise"
        ]
      },
      {
        heading: "Status and requests",
        body: [
          "There is no published ESG report or rating, and this page should not be read as one. Formal disclosures will be published here only when they exist.",
          "If you are completing a supplier questionnaire, contact sales with the questionnaire and deadline. Questions we cannot answer from verified facts will be answered directly by the company or marked as not available."
        ]
      }
    ],
    faqs: [
      { q: "Is there an ESG report?", a: "No ESG report has been published. Contact sales with any supplier questionnaire you need completed." },
      { q: "Does Data Safeguard have an ESG rating?", a: "No rating has been published or claimed." },
      { q: "What governance features does the product have?", a: "Per-role permissions, member invites, access control and a complete audit log, plus Google OAuth SSO and SSO/SAML on Enterprise." },
      { q: "How does the product support data protection?", a: "Backups are encrypted at rest with AES-256-GCM, credentials are write-only, and each organization has a dedicated, isolated database." }
    ],
    related: ["/sustainability", "/csr-and-community", "/governance", "/trust"]
  },
  {
    path: "/csr-and-community",
    slug: "csr-and-community",
    title: "CSR and Community",
    seoTitle: "Corporate Social Responsibility and Community",
    description: "Data Safeguard's approach to social responsibility: making backup protection accessible through a free plan, sharing knowledge, and future community plans.",
    h1: "Corporate social responsibility and community",
    intro: "Social responsibility for a backup company starts with treating customer data carefully and making good practice easy to adopt. This page covers what exists today and what has not yet been established.",
    sections: [
      {
        heading: "Making protection accessible",
        body: [
          "Data loss hurts small teams the most, because they rarely have someone dedicated to backups. Data Safeguard offers a Free plan at $0 covering 3 databases, 10 GB of storage and 3 members, and the site states that no credit card is required.",
          "That gives side projects, open-source maintainers, nonprofits and early-stage teams a way to put scheduled, encrypted backups in place without a budget decision."
        ]
      },
      {
        heading: "Sharing knowledge openly",
        body: [
          "Much of the value in backup practice is knowing what to do: how often to back up, how long to keep copies, and how to test restores. The learn articles, guides, glossary and cron reference on this site are free to read and written as general, accurate practice.",
          "These resources do not require an account. They are meant to help anyone improve their backups, whichever tool they use."
        ],
        bullets: [
          "Guides for each supported source",
          "A glossary of backup and security terms",
          "A cron schedule reference"
        ]
      },
      {
        heading: "Status: community programmes",
        body: [
          "Data Safeguard has not announced charitable partnerships, volunteering schemes, donations or nonprofit discount programmes, and this page does not claim any. If such programmes are established, they will be described here with their terms.",
          "Organizations with a specific need, such as a nonprofit with limited budget, can contact sales to discuss which plan fits."
        ]
      },
      {
        heading: "Raising a concern or idea",
        body: [
          "If you have a suggestion for how Data Safeguard could contribute to the community, use the contact page. Ideas are welcome, and so are concerns about how the company behaves.",
          "Concerns about ethics or conduct can also be raised through the speak-up pages, which explain confidential reporting options."
        ]
      }
    ],
    faqs: [
      { q: "Is there a nonprofit discount?", a: "No nonprofit programme has been announced. The Free plan is available to everyone, and you can contact sales to discuss your needs." },
      { q: "Are the learning resources free?", a: "Yes. The guides, learn articles, glossary and cron reference on this site are free to read without an account." },
      { q: "Does Data Safeguard support charities?", a: "No charitable partnerships or donations have been announced, and none are claimed here." },
      { q: "How can I suggest a community initiative?", a: "Send your idea through the contact page." }
    ],
    related: ["/pricing/free-plan", "/industries/backups-for-nonprofits", "/learn", "/speak-up"]
  },
  {
    path: "/governance",
    slug: "governance",
    title: "Governance",
    seoTitle: "Governance: Access Control, Audit and Oversight",
    description: "How Data Safeguard supports governance in your organization through RBAC, member invites and audit logs, and how to request corporate governance details.",
    h1: "Governance",
    intro: "Governance has two sides here: the controls the product gives your organization over its own backups, and the corporate governance of Data Safeguard itself. The first is documented below; the second is available on request.",
    sections: [
      {
        heading: "Governance inside your organization",
        body: [
          "Backup systems hold copies of your most sensitive data, so who can change schedules, view backups or download them is a governance question. Data Safeguard provides per-role permissions so that access can follow responsibility rather than being shared by everyone.",
          "Members join through invites, and Access Control and Members are dedicated areas of the app. That makes it possible to add and remove people deliberately and to review who has access."
        ],
        bullets: [
          "Per-role permissions (RBAC)",
          "Member invites and member management",
          "Google OAuth SSO; SSO/SAML on Enterprise"
        ]
      },
      {
        heading: "Accountability through the audit log",
        body: [
          "Oversight depends on a record. Data Safeguard keeps a complete activity log, available in the Audit Log area, so changes to backup configuration and access can be traced afterwards.",
          "Good practice is to review the log on a regular schedule, not only after incidents, and to check that access changes match approved requests. Reports and scheduled reports can support that routine."
        ]
      },
      {
        heading: "Structural safeguards",
        body: [
          "Each organization has a dedicated, isolated database, which separates one customer's data from another's at the architecture level. Credentials are write-only, so even people with access to the app cannot read saved secrets back.",
          "These controls reduce the number of decisions that depend on individual trust, which is the aim of governance in technical systems."
        ]
      },
      {
        heading: "Corporate governance of Data Safeguard",
        body: [
          "Data Safeguard has not published information about its board, ownership, committees or corporate policies, and this page does not describe them. That information is available on request.",
          "If you need it for due diligence or vendor assessment, contact sales and describe the documents or answers you require."
        ]
      }
    ],
    faqs: [
      { q: "Can I restrict who downloads backups?", a: "Data Safeguard provides per-role permissions. Confirm the exact permission set for your plan with sales." },
      { q: "Is there an audit log?", a: "Yes. The product keeps a complete activity log, available in the Audit Log area of the app." },
      { q: "Does the product support SSO?", a: "Google OAuth SSO is available, and SSO/SAML is included in the Enterprise plan." },
      { q: "Where can I find the company's board information?", a: "Corporate governance information has not been published. It is available on request through sales." },
      { q: "How does tenant isolation relate to governance?", a: "Each organization has a dedicated, isolated database, which separates customer data structurally rather than relying only on access rules." }
    ],
    related: ["/features/roles-rbac-and-audit", "/glossary/audit-log", "/glossary/role-based-access-control-rbac", "/trust", "/contact/contact-sales"]
  },
  {
    path: "/trust",
    slug: "trust",
    title: "Trust",
    seoTitle: "Trust Centre: Security, Privacy and Compliance",
    description: "The Data Safeguard trust centre: one place for security practices, privacy, compliance support, certifications status and how to report vulnerabilities.",
    h1: "Trust centre",
    intro: "Choosing a backup provider means trusting it with copies of your data. The trust centre collects what Data Safeguard publishes about security, privacy and compliance, and is explicit about what has not been claimed.",
    sections: [
      {
        heading: "How to use the trust centre",
        body: [
          "Each page in the trust centre covers one topic. Security describes the verified technical controls. Privacy explains how data is handled. Compliance explains how product features can support your own compliance work. Certifications states what has and has not been certified. Responsible disclosure explains how to report a vulnerability.",
          "Every statement in these pages is drawn from facts Data Safeguard has published. Where information is not published, the page says so and explains how to request it."
        ],
        bullets: [
          "Security practices",
          "Privacy practices",
          "Compliance support",
          "Certifications status",
          "Responsible disclosure"
        ]
      },
      {
        heading: "The core commitments",
        body: [
          "Data Safeguard summarises its security model as encrypted, isolated and audited. Backups are encrypted at rest with AES-256-GCM. Credentials are write-only and never exposed. Every organization is walled off in its own dedicated database.",
          "On top of that, teams get per-role permissions, member invites and a complete activity log, plus email alerts when jobs fail."
        ]
      },
      {
        heading: "What we do not claim",
        body: [
          "Trust is damaged by overstated claims. Data Safeguard has not published compliance certifications, audit reports, uptime figures or a list of hosting regions, and the trust centre does not claim them.",
          "If your evaluation depends on any of those, ask directly. You will get an answer from the company rather than an assumption from this website."
        ]
      },
      {
        heading: "Requests and questions",
        body: [
          "For security questionnaires, data processing terms or due diligence requests, contact sales with your requirements and timeline. Business customers can request a data processing agreement.",
          "To report a suspected vulnerability, follow the responsible disclosure page rather than posting details publicly."
        ]
      }
    ],
    faqs: [
      { q: "What encryption does Data Safeguard use?", a: "Backups are encrypted at rest with AES-256-GCM." },
      { q: "Is Data Safeguard certified to a security standard?", a: "No certifications have been published or claimed. See the certifications page for status." },
      { q: "Can I send a security questionnaire?", a: "Yes. Contact sales with the questionnaire and your deadline." },
      { q: "How do I report a vulnerability?", a: "Follow the responsible disclosure page and report privately through the contact page." }
    ],
    related: ["/trust/security-practices", "/trust/privacy-practices", "/trust/compliance", "/trust/certifications", "/trust/responsible-disclosure"]
  },
  {
    path: "/trust/security-practices",
    slug: "security-practices",
    title: "Security Practices",
    seoTitle: "Security Practices: Encryption, Isolation, Access",
    description: "Data Safeguard's verified security controls: AES-256-GCM at rest, write-only credentials, an isolated database per organization, RBAC and a full audit log.",
    h1: "Security practices",
    intro: "This page sets out the security controls Data Safeguard has published and explains why each one matters for backup data. It covers only verified controls.",
    sections: [
      {
        heading: "Encryption at rest with AES-256-GCM",
        body: [
          "Backups are encrypted at rest using AES-256-GCM. AES-256 is a widely used symmetric cipher with a 256-bit key, and GCM is an authenticated mode, which means it detects tampering with the encrypted data as well as keeping it confidential.",
          "For backups this matters because copies often outlive the systems they came from and may be stored in places with different access controls. Encryption keeps a stored copy unreadable without the key."
        ]
      },
      {
        heading: "Write-only credentials",
        body: [
          "To back up a database or repository, a backup service needs credentials. Data Safeguard encrypts credentials on entry and treats them as write-only: once saved, they are never shown back, including to members of your own organization.",
          "This reduces the risk of credentials leaking through screenshots, shared screens or compromised accounts. As general good practice, create dedicated credentials for backups with only the permissions the backup needs, so they can be rotated without affecting applications."
        ]
      },
      {
        heading: "A dedicated, isolated database per organization",
        body: [
          "In a multi-tenant platform, the main risk is one customer's data becoming visible to another. Data Safeguard gives every organization its own dedicated, isolated database rather than mixing tenants in shared tables.",
          "Isolation at the database level means separation does not depend only on every query filtering correctly. It is a structural boundary."
        ]
      },
      {
        heading: "Access control and audit",
        body: [
          "Per-role permissions let you limit who can configure sources, change schedules or access backups. Members join by invite, and Google OAuth SSO is available, with SSO/SAML on the Enterprise plan.",
          "A complete activity log records actions in the account, so changes can be reviewed and traced. Email alerts on failures mean a broken job does not go unnoticed."
        ],
        bullets: [
          "Per-role permissions (RBAC) and member invites",
          "Complete activity and audit log",
          "Email alerts on failures and storage-quota warnings"
        ]
      },
      {
        heading: "What is not covered here",
        body: [
          "Data Safeguard has not published details of key management, hosting regions, penetration testing or certifications, and this page does not describe them. Ask sales if your assessment requires that information.",
          "To report a vulnerability, use the responsible disclosure process."
        ]
      }
    ],
    faqs: [
      { q: "Can my team see saved database passwords?", a: "No. Credentials are write-only: they are encrypted on entry and never shown back after saving." },
      { q: "Are backups encrypted?", a: "Yes. Backups are encrypted at rest with AES-256-GCM." },
      { q: "Is my data stored alongside other customers' data?", a: "Each organization has a dedicated, isolated database." },
      { q: "Who manages encryption keys?", a: "Key management details have not been published. Contact sales to confirm." },
      { q: "Can I see who changed a backup schedule?", a: "The product keeps a complete activity log, which records actions in your account." }
    ],
    related: ["/security", "/features/encrypted-vaults", "/features/tenant-isolation", "/glossary/aes-256-gcm", "/trust/responsible-disclosure"]
  },
  {
    path: "/trust/privacy-practices",
    slug: "privacy-practices",
    title: "Privacy Practices",
    seoTitle: "Privacy Practices for Backup Data and Accounts",
    description: "How privacy applies to a backup platform: the data Data Safeguard handles, the controls that protect it, and how to request the authoritative privacy policy.",
    h1: "Privacy practices",
    intro: "The authoritative privacy policy is issued by Data Safeguard. This page summarises published facts only and explains how privacy applies to backup data.",
    sections: [
      {
        heading: "Two kinds of data",
        body: [
          "A backup platform handles two broad kinds of data. The first is account data: who your members are and how they use the service. The second is the content of your backups, which may contain anything your databases and repositories hold, including personal data about your own customers.",
          "In general practice, a backup provider acts on the second kind on your behalf. That is why data processing agreements exist, and why controls over backup content matter so much."
        ]
      },
      {
        heading: "Controls that protect backup content",
        body: [
          "Backups are encrypted at rest with AES-256-GCM, and each organization has a dedicated, isolated database. Access is governed by per-role permissions, and a complete activity log records what happens in the account.",
          "Retention policies set per project determine how long snapshots are kept, and older snapshots prune automatically. That helps you avoid keeping personal data in backups longer than your own policies allow."
        ],
        bullets: [
          "Encryption at rest",
          "Isolation per organization",
          "Role-based access and audit log",
          "Retention with automatic pruning"
        ]
      },
      {
        heading: "This website",
        body: [
          "The website's contact form sends your name, email, company, plan interest and message to the sales team. The site does not set advertising cookies; a theme preference may be stored in your browser's local storage.",
          "The cookies and privacy policy pages under the legal section give the website details."
        ]
      },
      {
        heading: "Requests and agreements",
        body: [
          "To request the authoritative privacy policy, ask about how your data is handled, or exercise rights you may have under applicable law, use the contact page.",
          "Business customers can request a data processing agreement. Hosting regions and sub-processors have not been published, so ask sales if those affect your decision."
        ]
      }
    ],
    faqs: [
      { q: "Is this the full privacy policy?", a: "No. The authoritative policy is issued by Data Safeguard. This page summarises published facts only." },
      { q: "Does the website use advertising cookies?", a: "No. The site sets no advertising cookies. A theme preference may be stored in local storage." },
      { q: "Can I get a data processing agreement?", a: "A DPA is available on request for business customers. Contact sales." },
      { q: "Where is my backup data stored?", a: "Hosting regions have not been published. Contact sales to confirm." },
      { q: "How can I limit how long personal data stays in backups?", a: "Set a retention policy per project; older snapshots prune automatically." }
    ],
    related: ["/legal/privacy-policy", "/legal/cookies", "/legal/data-processing-agreement", "/features/retention-control"]
  },
  {
    path: "/trust/compliance",
    slug: "compliance",
    title: "Compliance",
    seoTitle: "Compliance Support: How Features Help Your Audits",
    description: "Data Safeguard claims no certifications. Learn how its encryption, access control, audit logs and retention can support your own compliance programme.",
    h1: "Compliance",
    intro: "Data Safeguard does not claim compliance certifications. What it does offer are controls that can support your own compliance work, and this page explains how they map to common requirements.",
    sections: [
      {
        heading: "Our position",
        body: [
          "Compliance with a framework or regulation is something an organization achieves through its own policies, processes and evidence. No backup tool makes a customer compliant by itself, and Data Safeguard does not claim to.",
          "Data Safeguard has not published certifications or audit reports. Consult your compliance team about how a backup provider fits into your obligations."
        ]
      },
      {
        heading: "Controls that commonly matter",
        body: [
          "Many frameworks ask for similar things from backups: that they exist on a schedule, that they are protected, that access is limited, and that activity is recorded. Data Safeguard's verified features address each of these areas.",
          "Whether they satisfy a specific control depends on your framework and your auditor."
        ],
        bullets: [
          "Scheduled backups with cron, verified automatically",
          "Retention policies per project",
          "AES-256-GCM encryption at rest and write-only credentials",
          "Per-role permissions and a complete audit log",
          "Email alerts on failures and reports, including scheduled reports"
        ]
      },
      {
        heading: "Gathering evidence",
        body: [
          "Auditors usually want evidence over time. A description alone is not enough. Backup History shows what ran, the Audit Log shows who changed what, and reports and scheduled reports can provide a recurring record.",
          "General good practice is to also document restore tests: when you tested, what you restored and how long it took. The Restore Guide in the app helps with the restore process itself."
        ]
      },
      {
        heading: "Getting answers",
        body: [
          "If you need a completed security questionnaire, a data processing agreement or information on hosting, contact sales. Questions that cannot be answered from published facts will be answered by the company directly.",
          "The compliance and audit prep use case page goes into more detail on preparing backup evidence."
        ]
      }
    ],
    faqs: [
      { q: "Is Data Safeguard compliant with a specific regulation?", a: "Data Safeguard does not claim compliance certifications. Consult your compliance team, and contact sales for specific questions." },
      { q: "Can the audit log be used as audit evidence?", a: "It records activity in your account and can form part of your evidence. Whether it meets a specific control is for your auditor to decide." },
      { q: "Does the product help with retention requirements?", a: "Yes. You set retention per project, and old snapshots prune automatically." },
      { q: "Can you complete our security questionnaire?", a: "Contact sales with the questionnaire and deadline." }
    ],
    related: ["/use-cases/backups-and-audit-preparation", "/trust/certifications", "/features/roles-rbac-and-audit", "/features/alerts-and-reports"]
  },
  {
    path: "/trust/certifications",
    slug: "certifications",
    title: "Certifications",
    seoTitle: "Certifications Status and Verification Policy",
    description: "Data Safeguard currently claims no security or compliance certifications. Read how verified certifications will be published and how to check claims.",
    h1: "Certifications",
    intro: "Data Safeguard does not currently claim any security or compliance certifications. This page explains that position and how verified certifications will be published if obtained.",
    sections: [
      {
        heading: "Current status",
        body: [
          "No certifications, attestations or third-party audit reports have been published by Data Safeguard. This page lists none because there are none to list.",
          "If you see a certification attributed to Data Safeguard elsewhere, treat it as unverified unless it appears on this page."
        ]
      },
      {
        heading: "How certifications will be published",
        body: [
          "If Data Safeguard obtains a certification or completes an independent audit, it will be listed here with the standard, the scope, the issuing body and the period covered. Scope matters: a certification may apply to part of a company rather than all of it.",
          "Where a report can be shared, the page will explain how to request it and under what conditions, such as a non-disclosure agreement."
        ],
        bullets: [
          "Name of the standard or framework",
          "Scope of systems covered",
          "Certifying or auditing body",
          "Dates of validity"
        ]
      },
      {
        heading: "What you can evaluate today",
        body: [
          "Without a certification, you can still assess the published controls: AES-256-GCM encryption at rest, write-only credentials, a dedicated isolated database per organization, per-role permissions and a complete audit log.",
          "Many teams also run a trial on the Free plan to evaluate how the product works, then send a security questionnaire before moving production data."
        ]
      },
      {
        heading: "How to ask",
        body: [
          "If your procurement requires a specific certification, contact sales and name it. You will get a direct answer on status rather than a vague assurance.",
          "Consult your compliance team about whether alternative evidence is acceptable while certifications are not available."
        ]
      }
    ],
    faqs: [
      { q: "Is Data Safeguard SOC 2 or ISO 27001 certified?", a: "No certifications are claimed. Contact sales if your procurement requires a specific one." },
      { q: "Will certifications be pursued?", a: "No plans have been published. Any certification obtained will be listed here with its scope and dates." },
      { q: "How can I assess security without a certification?", a: "Review the published controls on the security page and send a questionnaire to sales." },
      { q: "What if another site says Data Safeguard is certified?", a: "Treat it as unverified unless it appears on this page." }
    ],
    related: ["/trust", "/trust/security-practices", "/trust/compliance", "/contact/contact-sales"]
  },
  {
    path: "/trust/responsible-disclosure",
    slug: "responsible-disclosure",
    title: "Responsible Disclosure",
    seoTitle: "Responsible Disclosure: Report a Vulnerability",
    description: "How to report a suspected security vulnerability in Data Safeguard responsibly: what to include, what to avoid while testing, and how reports are handled.",
    h1: "Responsible disclosure",
    intro: "If you believe you have found a security vulnerability in Data Safeguard, please report it privately so it can be investigated and fixed before details become public.",
    sections: [
      {
        heading: "How to report",
        body: [
          "Send your report through the contact page and mark it clearly as a security vulnerability report. A dedicated security address has not been published, so the contact page is the current route.",
          "Do not include working exploit code or sensitive data in the first message. Describe the issue in enough detail to be understood, and you will be asked for more if needed."
        ],
        bullets: [
          "The affected area, such as a page or app feature",
          "Steps to reproduce",
          "The potential impact as you understand it",
          "How to contact you"
        ]
      },
      {
        heading: "Testing guidelines",
        body: [
          "Generally accepted practice in responsible disclosure is to test only against accounts you own, and to stop as soon as you have confirmed the issue. Data Safeguard isolates each organization in its own database, and attempts to access other organizations' data are outside acceptable testing.",
          "Avoid actions that could disrupt the service or other customers."
        ],
        bullets: [
          "Do not access, modify or delete data that is not yours",
          "Do not run denial-of-service or high-volume automated tests",
          "Do not use social engineering against staff or customers",
          "Do not disclose the issue publicly before it has been addressed"
        ]
      },
      {
        heading: "What happens next",
        body: [
          "Reports are reviewed by the company, and you may be contacted for clarification. Response times and a formal programme have not been published, so this page does not promise specific timelines.",
          "Data Safeguard does not currently publish a bug bounty or reward programme. If one is introduced, its terms will be stated here."
        ]
      },
      {
        heading: "Coordinated disclosure",
        body: [
          "Coordinated disclosure means the reporter and the vendor agree when details become public, usually after a fix is available. That protects users while still giving the reporter recognition for their work.",
          "If you intend to publish your findings, say so in your report so timing can be discussed."
        ]
      }
    ],
    faqs: [
      { q: "Where do I send a vulnerability report?", a: "Use the contact page and mark the message as a security vulnerability report." },
      { q: "Is there a bug bounty?", a: "No bug bounty programme has been published." },
      { q: "Can I test against another customer's account?", a: "No. Test only against accounts you own, and never attempt to access other organizations' data." },
      { q: "How quickly will I get a response?", a: "Response timelines have not been published. Reports are reviewed by the company, which may contact you for details." },
      { q: "Can I publish my findings?", a: "Please coordinate first. Mention your intention in the report so timing can be agreed after a fix." }
    ],
    related: ["/trust/security-practices", "/trust", "/contact", "/security"]
  }
];
