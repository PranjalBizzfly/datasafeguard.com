import type { SitePage } from "../types";

export const aboutPages: SitePage[] = [
  {
    path: "/about",
    slug: "about",
    title: "About",
    seoTitle: "About Us: Automated, Encrypted, Multi-Tenant Backups",
    description: "Who Data Safeguard is, why the platform exists and what it is built to do: scheduled, encrypted, isolated backups for databases, repositories and cloud.",
    h1: "About Data Safeguard",
    intro: "Data Safeguard is a multi-tenant backup platform for teams that need their databases, repositories and cloud data copied on schedule, encrypted, and recoverable. This page explains what we do, why, and where to go next.",
    sections: [
      {
        heading: "What Data Safeguard is",
        body: [
          "Data Safeguard is a hosted backup platform. Teams connect their sources, set a cron schedule and a retention policy per project, and the platform runs each job and verifies it automatically. The tagline on our product site sums up the intent: back up everything, secure it all.",
          "Supported sources are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3. Google Drive and DigitalOcean appear as storage targets in the app. Everything is organised into Projects, with dedicated areas for Repositories, Databases, Backups, Backup History, Downloads and a Restore Guide."
        ],
        bullets: [
          "Scheduled backups with per-project cron and retention",
          "AES-256-GCM encryption at rest and write-only credentials",
          "A dedicated, isolated database per organization",
          "Per-role permissions, member invites and a complete audit log"
        ]
      },
      {
        heading: "Why it exists",
        body: [
          "Most data loss is not dramatic. It is a backup script that quietly stopped running, a dump that was never tested, or a credential pasted into a chat channel. Data Safeguard exists to replace those fragile arrangements with something scheduled, visible and accountable.",
          "The platform is designed so that the safe option is the default one. Credentials are encrypted on entry and never shown back. Each organization's data is walled off in its own database. Failures trigger an email instead of staying silent."
        ]
      },
      {
        heading: "How we think about direction",
        body: [
          "Our direction follows the problems teams bring to us: more confidence that backups ran, clearer evidence of who did what, and less effort to keep storage under control. Features such as retention pruning, storage-quota warnings, weekly digests and scheduled reports all serve that goal.",
          "We publish roadmap and company news only when it is confirmed. If you want to know whether something is planned, the most reliable route is to ask our team directly through the contact page."
        ]
      },
      {
        heading: "Where our expertise sits",
        body: [
          "Our focus is the unglamorous core of backup: scheduling, retention, encryption, tenant isolation, access control and alerting. These are the areas where small gaps cause large losses, and they are where the product concentrates its effort.",
          "We also publish educational material on general backup practice, such as the 3-2-1 rule, RPO and RTO, and cron syntax, in our learning, guides and glossary sections. That material describes industry practice in general, separately from what the product itself does."
        ]
      },
      {
        heading: "Explore the rest of this section",
        body: [
          "The About section covers our story, mission and vision, values, leadership, teams, locations and recognition. Some of those pages are still being prepared, and each one says so plainly rather than filling the gap with placeholders.",
          "If you are evaluating the product, the features, security and pricing pages are the fastest place to start. If you have a specific question, contact us and a person will reply."
        ]
      }
    ],
    faqs: [
      { q: "What does Data Safeguard do?", a: "It runs scheduled, automatically verified backups of MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3 sources, encrypts them at rest with AES-256-GCM, and keeps each organization isolated in its own database." },
      { q: "Who is it for?", a: "Teams of any size that run databases or repositories and want backups that are scheduled, encrypted and auditable. The Free plan covers 3 databases, 10 GB and 3 members; paid plans scale up from there." },
      { q: "Can I try it without paying?", a: "Yes. The Free plan costs $0 and no credit card is required to start." },
      { q: "Where can I find company details such as leadership or offices?", a: "Those pages are being prepared. Until they are published, contact us and we will answer directly." },
      { q: "How do I contact the company?", a: "Use the contact page for general questions, or the sales contact page for plan and Enterprise enquiries." }
    ],
    related: ["/about/our-story", "/about/mission-and-vision", "/features", "/security", "/contact"]
  },
  {
    path: "/about/our-story",
    slug: "our-story",
    title: "Our Story",
    seoTitle: "Our Story: Why We Built a Backup Platform",
    description: "The problem behind Data Safeguard: fragile backup scripts, exposed credentials and silent failures, and how the platform evolved to address each of them.",
    h1: "Our story",
    intro: "Data Safeguard started from a simple observation: most teams believe they have backups until the day they need one. This page tells the story through the problem we set out to solve rather than through dates and milestones.",
    sections: [
      {
        heading: "The problem we kept seeing",
        body: [
          "Backups in many teams grow by accident. A cron job is added to a server, a dump is copied to a bucket, a repository is assumed safe because it lives on a hosted service. Each piece works on the day it is set up, and nobody is assigned to notice when it stops.",
          "The result is a familiar pattern: no clear retention, credentials scattered across scripts and chat, no record of who changed what, and failures that only surface when someone tries to restore."
        ],
        bullets: [
          "Scripts with no owner and no monitoring",
          "Storage that grows without limit or copies that disappear early",
          "Secrets copied into places they should not be",
          "No audit trail when something goes wrong"
        ]
      },
      {
        heading: "The idea: make the safe path the default",
        body: [
          "The founding idea was that good backup hygiene should not depend on discipline. If schedules, retention and verification are built into the product, teams get them without having to remember them.",
          "That is why every project in Data Safeguard has its own cron schedule and retention policy, why jobs verify automatically, and why old snapshots prune on their own to keep storage lean."
        ]
      },
      {
        heading: "Designing for many teams at once",
        body: [
          "A backup platform holds some of the most sensitive data a company has, so isolation had to be part of the foundation rather than an add-on. Each organization gets a dedicated, isolated database, so one tenant's data is walled off from another's.",
          "The same thinking shaped credential handling. Connection details are encrypted on entry and are write-only: once saved, they are never shown back. Backups are encrypted at rest with AES-256-GCM."
        ]
      },
      {
        heading: "How the product has grown",
        body: [
          "Over time the platform has grown around the questions teams ask after a backup runs. Did it succeed? Who changed the schedule? Are we close to our storage limit? Alerts on failures, storage-quota warnings, a weekly digest, reports and scheduled reports, and a complete audit log each answer one of those questions.",
          "Team features followed the same path: per-role permissions, member invites and Google OAuth SSO, with SSO/SAML available on Enterprise."
        ]
      },
      {
        heading: "Status of this page",
        body: [
          "A fuller history, including the people involved and key milestones, will be published here once it has been confirmed for public release. We would rather leave it out than publish details that are not accurate.",
          "If you need background on the company for a procurement review or a press enquiry, contact us and we will answer directly."
        ]
      }
    ],
    faqs: [
      { q: "When was Data Safeguard founded?", a: "We have not yet published a founding timeline. Contact us if you need this for a vendor review." },
      { q: "What problem was the product built to solve?", a: "Fragile, unmonitored backup arrangements: scripts with no owner, scattered credentials, unclear retention and failures nobody sees until a restore is needed." },
      { q: "Why is tenant isolation so central?", a: "Backups hold sensitive data, so each organization gets its own dedicated, isolated database to keep tenants separated." },
      { q: "Where can I read about the people behind the company?", a: "Leadership profiles are being prepared and will appear on the leadership page." }
    ],
    related: ["/about", "/about/mission-and-vision", "/about/our-values", "/how-it-works", "/features/tenant-isolation"]
  },
  {
    path: "/about/mission-and-vision",
    slug: "mission-and-vision",
    title: "Mission and Vision",
    seoTitle: "Mission and Vision: Backups Teams Can Trust",
    description: "Data Safeguard's mission, vision and long-term objectives: dependable scheduled backups, security by default and clear accountability for every team.",
    h1: "Mission and vision",
    intro: "Our mission is to make reliable, secure backups the normal state for every team that runs data. Our vision describes what that looks like when it works.",
    sections: [
      {
        heading: "Our mission",
        body: [
          "We want every team that depends on a database or repository to have backups that run on schedule, are verified, are encrypted, and can be found when needed. Not as a project someone has to champion, but as a baseline that is simply in place.",
          "In practice that means turning backup from a collection of scripts into a managed process: cron and retention set per project, automatic verification, alerts on failure and a full record of activity."
        ]
      },
      {
        heading: "Our vision",
        body: [
          "We picture a world where a failed backup is noticed within a day, not discovered during an incident. Where credentials are never shown back once saved. Where an auditor's question about who changed a backup policy has a precise answer.",
          "Above all, we picture teams being able to sleep through anything, because the copy they need exists and they know where it is."
        ]
      },
      {
        heading: "Long-term objectives",
        body: [
          "Our objectives are deliberately practical. They describe outcomes the product should keep delivering better, rather than announcements or dates.",
          "We will publish specific roadmap items only once they are confirmed. Until then, these objectives guide how we prioritise work."
        ],
        bullets: [
          "Reliability: jobs that run and verify automatically, with failures surfaced quickly",
          "Security by default: encryption at rest, write-only credentials, isolated tenants",
          "Accountability: per-role permissions and a complete audit log",
          "Efficiency: retention and pruning that keep storage lean",
          "Accessibility: a free plan so small teams can start without a budget"
        ]
      },
      {
        heading: "How you can hold us to it",
        body: [
          "A mission is only useful if it can be checked. The features that support ours are documented on the features and security pages, and the product's own audit log and reports let you verify what happened in your organization.",
          "If you think we are falling short, we want to hear it. Feedback and complaints can be sent through our contact channels."
        ]
      }
    ],
    faqs: [
      { q: "What is Data Safeguard's mission?", a: "To make reliable, secure, verified backups the default for every team that runs data." },
      { q: "Is there a public roadmap?", a: "Not yet. Confirmed roadmap items will be published when they are ready. Contact sales to ask about a specific need." },
      { q: "How does the free plan relate to the mission?", a: "The Free plan ($0, 3 databases, 10 GB, 3 members) lets small teams adopt good backup practice without a budget." },
      { q: "How can I check the platform lives up to these goals?", a: "Use the audit log, Backup History and reports in the app to see exactly what ran and who changed what." }
    ],
    related: ["/about", "/about/our-values", "/features", "/pricing/free-plan", "/security"]
  },
  {
    path: "/about/our-values",
    slug: "our-values",
    title: "Our Values",
    seoTitle: "Our Values: Security, Isolation and Transparency",
    description: "The principles behind Data Safeguard: security by default, strict isolation, transparency through audit logs, honesty in claims and respect for your time.",
    h1: "Our values",
    intro: "Our values are easiest to understand through the product, because each one shows up as a concrete design decision. Here is what we believe and where you can see it.",
    sections: [
      {
        heading: "Security by default",
        body: [
          "We believe protection should not depend on someone remembering to switch it on. Backups are encrypted at rest with AES-256-GCM, and credentials are encrypted on entry.",
          "Credentials are also write-only. Once saved, they are not displayed back to anyone, which removes a whole class of accidental exposure."
        ]
      },
      {
        heading: "Isolation as a principle",
        body: [
          "Each organization gets a dedicated, isolated database. We treat the boundary between customers as something to be enforced by structure, and not only by convention.",
          "Inside an organization, the same principle applies to people. Per-role permissions let teams follow least privilege, so members see and change only what their role allows."
        ]
      },
      {
        heading: "Transparency through records",
        body: [
          "Trust comes from being able to check. A complete activity and audit log records what happened in an organization, so questions about who changed a schedule or invited a member have a clear answer.",
          "We apply the same standard to how we talk about ourselves. We do not publish statistics, customers or certifications we cannot verify, and pages that depend on unpublished facts say so."
        ]
      },
      {
        heading: "Respect for people's time",
        body: [
          "Backups should be quiet when they work and loud when they do not. Email alerts on failures, storage-quota warnings and a weekly digest are designed to surface what matters without demanding constant attention.",
          "Retention with automatic pruning follows the same idea: decide once how long snapshots should live, and let the platform handle the rest."
        ]
      },
      {
        heading: "How values shape our culture",
        body: [
          "Internally these principles translate into habits: question defaults, prefer the safer option, write things down, and be candid about what is and is not ready.",
          "A fuller description of our working culture will be published alongside our careers information. Until then, the product is the best evidence of what we value."
        ]
      }
    ],
    faqs: [
      { q: "What does security by default mean in practice?", a: "Encryption at rest with AES-256-GCM, credentials encrypted on entry and write-only, with no option needed to enable them." },
      { q: "How is isolation enforced?", a: "Every organization has a dedicated, isolated database, and per-role permissions control access inside it." },
      { q: "Why do some company pages say information is coming?", a: "Because we only publish facts we can stand behind. Pages say plainly when details are still being prepared." },
      { q: "How do audit logs support transparency?", a: "They give a complete record of activity in your organization, so changes can be traced to a person and time." }
    ],
    related: ["/about", "/features/encrypted-vaults", "/features/tenant-isolation", "/features/roles-rbac-and-audit", "/trust"]
  },
  {
    path: "/about/leadership",
    slug: "leadership",
    title: "Leadership",
    seoTitle: "Leadership at Data Safeguard",
    description: "Leadership profiles for Data Safeguard are being prepared. Learn what this page will cover and how to reach the company for vendor or press enquiries.",
    h1: "Leadership",
    intro: "This page will introduce the people who lead Data Safeguard. Profiles are still being prepared, so for now it explains what will appear here and how to get answers in the meantime.",
    sections: [
      {
        heading: "Status: profiles to be published",
        body: [
          "Leadership profiles are being prepared and will be published here. We have chosen not to post names, titles or biographies until they are confirmed for public release.",
          "We would rather leave this page short and accurate than fill it with placeholder people or invented histories."
        ]
      },
      {
        heading: "What this page will include",
        body: [
          "When published, each profile will cover the person's role and the areas of the company they are responsible for, such as product, engineering, security, customer success and commercial operations.",
          "We also intend to explain how decisions about security and data handling are owned, since that is often what customers most want to know."
        ],
        bullets: [
          "Name and role",
          "Areas of responsibility",
          "Relevant background",
          "How to direct enquiries to the right team"
        ]
      },
      {
        heading: "Accountability without a profile page",
        body: [
          "If you are assessing Data Safeguard as a vendor, the questions that matter most can be answered now: how data is encrypted, how tenants are isolated, how access is controlled and how activity is logged. Those are covered on the security and trust pages.",
          "For named contacts, escalation paths or Enterprise onboarding details, ask sales. Enterprise plans include SLA and onboarding."
        ]
      },
      {
        heading: "How to reach the company today",
        body: [
          "General questions go through the contact page. Plan and Enterprise questions go to sales, and product help goes to support.",
          "Media enquiries about the company and its leadership can be sent through the media contact route."
        ]
      }
    ],
    faqs: [
      { q: "Who runs Data Safeguard?", a: "Leadership profiles are being prepared and will be published on this page. Contact us if you need a named contact now." },
      { q: "Why are there no names yet?", a: "We publish only confirmed details. Profiles will appear once they are approved for release." },
      { q: "Who can I speak to about an Enterprise agreement?", a: "Contact sales. Enterprise plans include SSO/SAML, SLA and onboarding." },
      { q: "How do I request a leadership interview?", a: "Use the media contact page and describe your request." }
    ],
    related: ["/about", "/about/our-team", "/contact/contact-sales", "/contact/media-enquiries", "/trust"]
  },
  {
    path: "/about/our-team",
    slug: "our-team",
    title: "Our Team",
    seoTitle: "Our Team: The Functions Behind the Platform",
    description: "The functions that build and run Data Safeguard: product, engineering, security, support and sales, and what each contributes to reliable, encrypted backups.",
    h1: "Our team",
    intro: "A backup platform is only as good as the work behind it. This page describes the functions that make up Data Safeguard and what each one is responsible for, rather than individual people.",
    sections: [
      {
        heading: "Product and engineering",
        body: [
          "Product and engineering build the parts you use every day: scheduling with cron and retention per project, automatic verification, and the app areas for Projects, Repositories, Databases, Backups, Backup History, Downloads and the Restore Guide.",
          "They also maintain the connections to supported sources: MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, plus the storage targets listed in the app."
        ]
      },
      {
        heading: "Security",
        body: [
          "Security work underpins the platform's core promises: AES-256-GCM encryption at rest, write-only credentials and a dedicated, isolated database per organization.",
          "It also covers access control and accountability features: per-role permissions, member invites, Google OAuth SSO, and the complete audit log."
        ]
      },
      {
        heading: "Support and customer success",
        body: [
          "Support helps teams connect sources, set schedules and understand alerts. The Restore Guide in the app and our public guides and FAQ are part of the same effort to make answers easy to find.",
          "For Enterprise customers, onboarding is part of the plan, so a team works with you to get set up."
        ]
      },
      {
        heading: "Sales and partnerships",
        body: [
          "Sales helps organizations pick the right plan, from Free ($0) through Pro ($49/mo) and Business ($199/mo) to Enterprise with custom terms, SSO/SAML and SLA.",
          "The same team handles partnership and procurement questions, including requests for documentation during vendor reviews."
        ]
      },
      {
        heading: "Status and how to join",
        body: [
          "Individual team profiles are not published yet. When they are, they will appear on the leadership page and alongside careers information.",
          "If you are interested in working with us, the careers page explains how to express interest. We do not list openings that do not exist."
        ]
      }
    ],
    faqs: [
      { q: "How big is the team?", a: "We have not published headcount. Contact us if you need this for a vendor review." },
      { q: "Who do I contact for technical help?", a: "Use the support contact page. The Restore Guide, guides and FAQ cover common questions." },
      { q: "Is onboarding help available?", a: "Onboarding is included with Enterprise plans. Ask sales about your needs on other plans." },
      { q: "Are you hiring?", a: "See the careers page for how to express interest. No specific openings are listed at present." }
    ],
    related: ["/about", "/about/leadership", "/careers", "/support/contact-support", "/contact/contact-sales"]
  },
  {
    path: "/about/locations",
    slug: "locations",
    title: "Locations",
    seoTitle: "Offices and Locations",
    description: "Office and location details for Data Safeguard are available on request. Find out what to ask, why location matters for backups and how to get in touch.",
    h1: "Offices and locations",
    intro: "Data Safeguard is a hosted platform you use through the web app. Company office and location details are available on request rather than published here.",
    sections: [
      {
        heading: "Status: details on request",
        body: [
          "We have not published office addresses or a list of locations. If you need them, for example for a contract, an invoice or a vendor assessment, contact us and we will provide the appropriate details.",
          "We will add confirmed location information to this page once it is ready for publication."
        ]
      },
      {
        heading: "Company location versus data location",
        body: [
          "It is worth separating two questions. Where a company has offices is a matter of corporate details. Where your backup data is stored is a technical question about storage and hosting, and it is often the one that matters more for data sovereignty.",
          "As general practice, organizations with residency requirements should confirm storage location with any backup vendor in writing. For Data Safeguard, ask sales to confirm the details that apply to your account."
        ]
      },
      {
        heading: "What you can do from anywhere",
        body: [
          "Because the platform is web-based, teams can sign up, connect sources and manage backups without visiting an office. Google OAuth SSO is supported, with SSO/SAML on Enterprise.",
          "Members can be invited from any location, and per-role permissions control what each person can do."
        ]
      },
      {
        heading: "How to request location details",
        body: [
          "Send a request through the contact page or the location contact page. Tell us what you need the information for, so we can send the right details.",
          "Procurement and legal teams can also ask sales for supporting documentation as part of an evaluation."
        ]
      }
    ],
    faqs: [
      { q: "Where is Data Safeguard based?", a: "Location details are available on request. Contact us and we will provide them." },
      { q: "Where is my backup data stored?", a: "Contact sales to confirm the storage details that apply to your account and plan." },
      { q: "Can I visit an office?", a: "Contact us to ask. We do not publish office addresses at present." },
      { q: "Do I need to be in a particular country to use the platform?", a: "The platform is web-based. Contact sales if you have specific regional requirements." }
    ],
    related: ["/about", "/contact/location-contact-information", "/contact", "/glossary/data-sovereignty", "/contact/contact-sales"]
  },
  {
    path: "/about/awards-and-recognition",
    slug: "awards-and-recognition",
    title: "Awards and Recognition",
    seoTitle: "Awards and Recognition",
    description: "Data Safeguard claims no awards or recognition at present. Learn how we will publish verified recognition and how to judge a backup vendor without badges.",
    h1: "Awards and recognition",
    intro: "We do not currently claim any awards or industry recognition. This page explains why, how verified recognition will be published, and what to look at instead.",
    sections: [
      {
        heading: "Status: none claimed",
        body: [
          "Data Safeguard does not list any awards, rankings or recognition at this time. We will not display badges or logos unless they are earned, current and verifiable.",
          "If that changes, this page will be updated with each item and a reference you can check."
        ]
      },
      {
        heading: "How we will publish recognition",
        body: [
          "Any recognition published here will follow a simple standard. It must come from a named, independent source, be confirmed in writing, and be presented with the year and scope it applies to.",
          "We will remove items that expire or no longer apply, rather than leaving them up indefinitely."
        ],
        bullets: [
          "Named, independent source",
          "Written confirmation",
          "Date and scope stated clearly",
          "Removed when no longer current"
        ]
      },
      {
        heading: "What to evaluate instead",
        body: [
          "Awards say little about whether your backups will be there when needed. More useful questions are whether jobs run on schedule and verify, how data is encrypted, how tenants are isolated, and whether access is logged.",
          "For Data Safeguard those answers are concrete: per-project cron and retention, automatic verification, AES-256-GCM at rest, write-only credentials, an isolated database per organization, RBAC and a complete audit log."
        ]
      },
      {
        heading: "Try it and judge for yourself",
        body: [
          "The Free plan includes 3 databases, 10 GB of storage and 3 members, with no credit card needed. That is often a better test than any badge.",
          "Run a few scheduled backups, check Backup History, practise a restore with the Restore Guide, and review the audit log."
        ]
      }
    ],
    faqs: [
      { q: "Has Data Safeguard won any awards?", a: "We do not claim any awards at present. Verified recognition will be published here if it is received." },
      { q: "Do you hold security certifications?", a: "No certifications are claimed. See the trust pages for the security features that are verified." },
      { q: "How can I evaluate the product without third-party badges?", a: "Start on the Free plan, schedule backups, check Backup History and practise a restore." },
      { q: "Can I nominate Data Safeguard for an award?", a: "Contact our media team through the media contact page." }
    ],
    related: ["/about", "/trust/certifications", "/security", "/pricing/free-plan", "/contact/media-enquiries"]
  },
  {
    path: "/products",
    slug: "products",
    title: "Products",
    seoTitle: "Products: The Data Safeguard Backup Platform",
    description: "The Data Safeguard platform explained: its modules for scheduling, retention, isolation, encryption, access control and alerts, and the plans that include them.",
    h1: "The Data Safeguard platform",
    intro: "Data Safeguard is one platform rather than a bundle of separate products. This page breaks it into the modules you will use and shows which plan fits which team.",
    sections: [
      {
        heading: "One platform, six capabilities",
        body: [
          "Every plan runs on the same platform. The capabilities below are what you get, with plan limits deciding how many databases, how much storage and how many members you can use.",
          "Each capability has its own page with more detail on the features section of the site."
        ],
        bullets: [
          "Scheduled backups: cron and retention per project, with automatic verification",
          "Retention control: old snapshots prune automatically",
          "Tenant isolation: a dedicated database per organization",
          "Encrypted vaults: AES-256-GCM at rest, write-only credentials",
          "Roles, RBAC and audit: per-role permissions, invites, complete activity log",
          "Alerts and reports: failure emails, storage-quota warnings, weekly digest, scheduled reports"
        ]
      },
      {
        heading: "Sources and storage",
        body: [
          "The platform backs up MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3. Google Drive and DigitalOcean appear as storage targets in the app.",
          "Credentials for each source are encrypted on entry, so connecting a source does not mean exposing it."
        ]
      },
      {
        heading: "Inside the app",
        body: [
          "The app is organised into Projects, Repositories, Databases, Backups, Backup History, Restore Guide, Downloads, Audit Log, Members, Access Control and Plan & Usage.",
          "Sign-in supports Google OAuth SSO. Enterprise customers can use SSO/SAML."
        ]
      },
      {
        heading: "Plans",
        body: [
          "Plans differ by capacity and by the level of support and identity integration included.",
          "If you are unsure which plan suits you, start on Free and upgrade as you grow, or ask sales."
        ],
        bullets: [
          "Free, $0: 3 databases, 10 GB, 3 members",
          "Pro, $49/mo: 15 databases, 250 GB, 15 members",
          "Business, $199/mo: 30 databases, 500 GB, 50 members",
          "Enterprise, custom: unlimited, SSO/SAML, SLA and onboarding"
        ]
      }
    ],
    faqs: [
      { q: "Is Data Safeguard sold as separate products?", a: "No. It is one platform; plans differ by capacity, SSO/SAML, SLA and onboarding." },
      { q: "Which sources are supported?", a: "MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3." },
      { q: "Is encryption included on every plan?", a: "AES-256-GCM encryption at rest and write-only credentials are core platform features. Contact sales to confirm any plan-specific detail." },
      { q: "Can I change plans later?", a: "Plan & Usage is an area in the app. Contact sales for specifics on upgrades and billing." }
    ],
    related: ["/features", "/pricing", "/integrations", "/product", "/how-it-works"]
  },
  {
    path: "/services",
    slug: "services",
    title: "Services",
    seoTitle: "Services: Onboarding, Implementation and Support",
    description: "How Data Safeguard helps beyond the software: Enterprise onboarding, help implementing backup schedules and retention, and support for every plan.",
    h1: "Services",
    intro: "Data Safeguard is software you run yourself through the web app, but help is available when you need it. This page describes the kinds of assistance on offer without inventing packaged service tiers.",
    sections: [
      {
        heading: "Enterprise onboarding",
        body: [
          "The Enterprise plan includes onboarding and an SLA, alongside unlimited capacity and SSO/SAML. Onboarding is the point where your team and ours agree how sources, projects, roles and retention should be set up.",
          "The exact scope is agreed with sales as part of the Enterprise contract."
        ]
      },
      {
        heading: "Implementation help",
        body: [
          "Most teams can connect sources and set schedules themselves. Where help is useful is in the decisions around the setup: which databases belong in which project, how often each should run, and how long copies should be kept.",
          "As general practice, those choices should follow your recovery objectives. Your RPO tells you how much data you can afford to lose, which sets backup frequency; your restore needs inform retention."
        ],
        bullets: [
          "Mapping sources to projects",
          "Choosing cron schedules",
          "Setting retention policies",
          "Designing roles and member access",
          "Configuring alerts and reports"
        ]
      },
      {
        heading: "Support",
        body: [
          "Support is available through the support contact page. Self-serve material includes guides for each supported source, an FAQ, a glossary and the Restore Guide inside the app.",
          "Email alerts on failures and a weekly digest help you notice problems early, so a support conversation starts with useful detail."
        ]
      },
      {
        heading: "What we do not offer as standard",
        body: [
          "We do not list fixed-price service packages on this site. If you need something beyond the help described here, describe it to sales and we will tell you honestly whether we can help.",
          "We will not commit to service terms on this page; any formal commitment is set out in your agreement."
        ]
      }
    ],
    faqs: [
      { q: "Is onboarding included?", a: "Onboarding is included in the Enterprise plan. Ask sales about help on other plans." },
      { q: "Do you offer managed backup services?", a: "Data Safeguard is a platform you operate. Contact sales to discuss any additional help you need." },
      { q: "Where do I get support?", a: "Use the support contact page, or start with the guides, FAQ and Restore Guide." },
      { q: "Is there an SLA?", a: "SLA is part of the Enterprise plan. Contact sales for terms." }
    ],
    related: ["/pricing/enterprise-plan", "/support/contact-support", "/guides", "/contact/contact-sales", "/get-started"]
  },
  {
    path: "/solutions",
    slug: "solutions",
    title: "Solutions",
    seoTitle: "Solutions by Problem: Databases, Repos, Isolation, Audit",
    description: "Find the Data Safeguard solution for your problem: database backup, repository backup, multi-tenant isolation or audit preparation, with links to use cases.",
    h1: "Solutions by problem",
    intro: "Teams usually arrive with a specific problem rather than a feature list. Start from the problem that matches yours and follow the links to the relevant use case.",
    sections: [
      {
        heading: "Database backup",
        body: [
          "If your MySQL, PostgreSQL or MongoDB backups rely on a hand-written script, the risks are familiar: no monitoring, unclear retention and credentials in plain text. Data Safeguard replaces that with per-project cron schedules, automatic verification and encrypted, write-only credentials.",
          "Database administrators and DevOps teams are the usual owners of this problem; their use-case pages go into detail."
        ]
      },
      {
        heading: "Repository backup",
        body: [
          "Code hosted on GitHub is easy to assume safe. As general practice, though, an independent copy protects against accidental deletion, account problems and mistakes that propagate.",
          "Data Safeguard backs up GitHub repositories on the same schedules and retention as your databases, with copies visible under Repositories and Backup History. Open-source maintainers and agencies often care most about this."
        ]
      },
      {
        heading: "Multi-tenant isolation",
        body: [
          "If you serve many clients or business units, you need their backups separated. Each organization in Data Safeguard has a dedicated, isolated database, and per-role permissions control access within it.",
          "This matters most to SaaS platforms, agencies and managed service providers."
        ]
      },
      {
        heading: "Audit preparation",
        body: [
          "Auditors typically want evidence: that backups run, that access is controlled and that changes are recorded. Backup History, reports and scheduled reports, and a complete audit log provide that evidence.",
          "Data Safeguard does not claim compliance certifications. Consult your compliance team about how these records map to your obligations."
        ]
      },
      {
        heading: "Not sure where you fit?",
        body: [
          "Browse all use cases and industries, or start on the Free plan to try the workflow with up to 3 databases.",
          "If your situation is more complex, sales can help you map it to the right plan."
        ]
      }
    ],
    faqs: [
      { q: "Can one account cover both databases and repositories?", a: "Yes. Projects can include databases and repositories from the supported sources." },
      { q: "How are clients kept separate?", a: "Each organization has its own isolated database, with RBAC controlling access inside it." },
      { q: "Will Data Safeguard make us compliant?", a: "No product makes you compliant on its own. It provides audit logs and reports as evidence; consult your compliance team." },
      { q: "Which plan suits an agency?", a: "It depends on how many databases, how much storage and how many members you need. Compare plans or ask sales." }
    ],
    related: ["/use-cases", "/use-cases/backups-for-database-administrators", "/use-cases/backups-and-audit-preparation", "/use-cases/backups-for-managed-service-providers", "/industries"]
  },
  {
    path: "/customers",
    slug: "customers",
    title: "Customers",
    seoTitle: "Who We Serve: Customer Segments",
    description: "The kinds of teams Data Safeguard is built for, from startups and side projects to SaaS platforms, agencies and MSPs, and how each uses the platform.",
    h1: "Who we serve",
    intro: "We do not publish customer names without permission. Instead, this page describes the kinds of teams the platform is designed for and what each tends to need.",
    sections: [
      {
        heading: "Small teams and early-stage companies",
        body: [
          "Startups and side projects usually need backups that work without a dedicated operations hire. The Free plan, with 3 databases, 10 GB and 3 members, is designed to make that possible at no cost.",
          "As usage grows, Pro at $49/mo raises the limits to 15 databases, 250 GB and 15 members."
        ]
      },
      {
        heading: "Software and SaaS teams",
        body: [
          "SaaS platforms and engineering teams tend to run several databases and repositories across projects. Per-project schedules and retention keep each one on its own policy.",
          "Engineering leaders also value visibility: weekly digests, reports and the audit log show what is happening without logging in to each server."
        ]
      },
      {
        heading: "Agencies and managed service providers",
        body: [
          "Teams responsible for other people's data need clear separation and accountability. Isolated organizations, member invites, RBAC and an audit trail support that.",
          "Business at $199/mo covers 30 databases, 500 GB and 50 members; Enterprise offers unlimited capacity and SSO/SAML."
        ]
      },
      {
        heading: "Industries",
        body: [
          "Our industry pages discuss general backup risks in sectors such as e-commerce, fintech, healthcare IT, education technology, media, logistics, nonprofits, professional services and public sector IT.",
          "Those pages make no regulatory compliance claims. Where regulation applies, consult your compliance team."
        ]
      },
      {
        heading: "Status: named customers",
        body: [
          "Customer names, logos and quotes will only be shown with written permission. None are published at present.",
          "If you would like to share your experience, see the case studies programme."
        ]
      }
    ],
    faqs: [
      { q: "Who uses Data Safeguard?", a: "The platform is built for startups, SaaS teams, agencies, MSPs, DevOps teams, DBAs and others. We do not publish names without permission." },
      { q: "Is it suitable for a single developer?", a: "Yes. The Free plan covers 3 databases, 10 GB and 3 members." },
      { q: "Can large organizations use it?", a: "Enterprise offers unlimited capacity, SSO/SAML, SLA and onboarding. Contact sales." },
      { q: "Can I see a customer reference?", a: "References are not published yet. Ask sales whether one can be arranged." }
    ],
    related: ["/use-cases", "/industries", "/case-studies", "/pricing", "/use-cases/backups-for-startups"]
  },
  {
    path: "/case-studies",
    slug: "case-studies",
    title: "Case Studies",
    seoTitle: "Case Studies: Programme and How to Take Part",
    description: "Data Safeguard's case study programme: what each study will document, how we verify claims, and how your team can take part. No studies are published yet.",
    h1: "Case studies",
    intro: "Case studies will show how real teams set up and run their backups on Data Safeguard. None are published yet; this page explains what they will cover and how to participate.",
    sections: [
      {
        heading: "Status: programme starting",
        body: [
          "No case studies have been published. We will add them only when a customer has reviewed and approved every detail.",
          "Until then, our use-case and industry pages describe typical scenarios in general terms."
        ]
      },
      {
        heading: "What each study will document",
        body: [
          "A useful case study is specific about the starting point and honest about the work involved. Ours will follow a consistent structure so they can be compared.",
          "Figures will be included only where the customer has measured them and agreed to share them."
        ],
        bullets: [
          "The backup setup before Data Safeguard",
          "Sources connected and how projects were organised",
          "Schedules, retention and roles chosen, and why",
          "How alerts, reports and the audit log are used",
          "Restore practice and lessons learned"
        ]
      },
      {
        heading: "How we verify claims",
        body: [
          "Each study will be drafted with the customer and approved in writing before publication. We will not round up results or attribute quotes that were not given.",
          "Where a customer prefers anonymity, we will describe the organization by segment only and say so."
        ]
      },
      {
        heading: "How to take part",
        body: [
          "If your team uses Data Safeguard and would like to be featured, contact us. Tell us your use case and what you would be comfortable sharing.",
          "Taking part is optional, and you can withdraw approval before publication."
        ]
      }
    ],
    faqs: [
      { q: "Are there any published case studies?", a: "Not yet. They will appear here once approved by the customers involved." },
      { q: "Can my company be anonymous?", a: "Yes. Anonymous studies will describe the organization by segment only." },
      { q: "What do participants need to provide?", a: "An interview about your setup and outcomes, and a final review of the draft." },
      { q: "How do I apply?", a: "Contact us through the contact page with a short description of your use case." }
    ],
    related: ["/customers", "/success-stories", "/testimonials", "/use-cases", "/contact"]
  },
  {
    path: "/testimonials",
    slug: "testimonials",
    title: "Testimonials",
    seoTitle: "Testimonials Policy",
    description: "Data Safeguard shows only authorised testimonials from real customers. None are published yet. Read our policy and how to share your own feedback.",
    h1: "Testimonials",
    intro: "We will only display testimonials that real customers have authorised. None are published yet, and this page sets out the rules we follow.",
    sections: [
      {
        heading: "Status: none published",
        body: [
          "There are no testimonials on this site at present. We have chosen not to use sample quotes, stock personas or paraphrased praise.",
          "When authorised testimonials are available, they will appear here."
        ]
      },
      {
        heading: "Our testimonial policy",
        body: [
          "Every testimonial must be given by a real user, in their own words, and approved in writing for publication. We will name the person and organization only with explicit consent.",
          "We will not edit a quote in a way that changes its meaning, and we will remove a testimonial if the person withdraws consent."
        ],
        bullets: [
          "Real customers only",
          "Written approval before publication",
          "No changes to meaning",
          "Removed on request"
        ]
      },
      {
        heading: "What to rely on meanwhile",
        body: [
          "Without testimonials, the clearest evidence is the product itself. The features and security pages describe exactly what the platform does, and the Free plan lets you test it.",
          "Inside the app, Backup History, reports and the audit log show what ran and who did what."
        ]
      },
      {
        heading: "Share your experience",
        body: [
          "If you use Data Safeguard and want to give a testimonial, or simply share feedback, contact us. Critical feedback is as welcome as praise.",
          "Longer accounts may become case studies, with your approval."
        ]
      }
    ],
    faqs: [
      { q: "Why are there no testimonials?", a: "We only publish authorised testimonials from real customers, and none have been approved for publication yet." },
      { q: "Can I give a testimonial anonymously?", a: "Contact us to discuss. We will only publish what you approve." },
      { q: "Will you edit my words?", a: "Only for length or clarity, never in a way that changes meaning, and only with your approval." },
      { q: "How do I withdraw a testimonial?", a: "Contact us and we will remove it." }
    ],
    related: ["/case-studies", "/success-stories", "/customers", "/feedback", "/contact"]
  },
  {
    path: "/success-stories",
    slug: "success-stories",
    title: "Success Stories",
    seoTitle: "Success Stories: What Backup Success Looks Like",
    description: "What success with Data Safeguard looks like: verified backups, clear retention, alerts acted on and restore readiness. Customer stories to follow once approved.",
    h1: "Success stories",
    intro: "In backup, success is mostly quiet: jobs run, copies verify, and a restore works the day it is needed. This page defines those outcomes. Customer stories will be added once approved.",
    sections: [
      {
        heading: "Success is verified backups",
        body: [
          "The first measure of success is that scheduled jobs run and verify automatically. In Data Safeguard, each project has its own cron schedule, and Backup History shows what ran.",
          "A good sign is a Backup History that is boring: consistent runs, few failures, and failures that were noticed and fixed quickly."
        ]
      },
      {
        heading: "Success is restore readiness",
        body: [
          "A backup is only as good as the restore. As general practice, teams should test restores regularly rather than waiting for an incident.",
          "The Restore Guide and Downloads areas in the app support that practice, so restoring is a rehearsed step rather than an improvisation."
        ]
      },
      {
        heading: "Success is control and accountability",
        body: [
          "Retention policies that prune old snapshots keep storage within plan limits, and storage-quota warnings flag problems early.",
          "Per-role permissions and a complete audit log mean that, when someone asks who changed a policy, the answer takes seconds."
        ],
        bullets: [
          "Failures surfaced by email alerts",
          "Storage kept lean by automatic pruning",
          "Weekly digest and scheduled reports reviewed",
          "Access reviewed through Members and Access Control"
        ]
      },
      {
        heading: "Status: stories to come",
        body: [
          "Customer success stories will be published here once the customers involved have approved them. We will not publish invented or composite stories.",
          "If your team has a story to share, contact us. You can also measure your own success against the outcomes above from day one on the Free plan."
        ]
      }
    ],
    faqs: [
      { q: "Are there customer success stories?", a: "Not yet. Approved stories will be published here." },
      { q: "How do I know my backups are working?", a: "Check Backup History, act on failure alerts and review the weekly digest." },
      { q: "How often should I test restores?", a: "As general practice, regularly and after significant changes. The Restore Guide in the app helps." },
      { q: "Can I share my own story?", a: "Yes. Contact us and we will discuss the case study process." }
    ],
    related: ["/case-studies", "/testimonials", "/features/alerts-and-reports", "/glossary/restore-testing", "/get-started"]
  }
];
