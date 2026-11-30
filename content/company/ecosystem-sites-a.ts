import type { SitePage } from "../types";

const APP = "https://app.datasafeguard.ullaa.com";

export const ecosystemSitesA: SitePage[] = [
  {
    path: "/ecosystem/customer-ecosystem/account",
    slug: "account",
    title: "Account",
    seoTitle: "Planned Account Centre",
    description: "account.datasafeguard is a planned home for sign-in, profile and account security. It is not live yet; here is what you can manage in the app today.",
    h1: "a planned home for your identity and access",
    intro: "account.datasafeguard is a planned destination for account management, sign-in, profile and security settings. It is not live. Everything it will cover can be handled today inside the live application at " + APP + ".",
    sections: [
      {
        heading: "Status: planned, not live",
        body: [
          "account.datasafeguard does not exist as a working site yet. The name appears on the master list of planned subdomains, and its intended purpose is account management: signing in, keeping a profile up to date and controlling the security of the account. No launch date has been set, and this page will not guess at one. If you find an address using this name before it is announced on this site, treat it with suspicion and do not enter credentials there.",
          "The only place to sign in to Data Safeguard today is the live application at " + APP + ". That is where your organization, its projects and its backups live. Bookmarking that address directly, rather than following links from email or search results, is a simple habit that protects you against lookalike pages.",
          "This page explains what the planned account site is meant to do, why identity deserves its own destination in a backup product, and which parts of the live app already give you the controls you need."
        ]
      },
      {
        heading: "Why account security matters more in a backup product",
        body: [
          "A backup platform holds copies of the data you would least like to lose and least like to leak. Whoever controls an account can see which databases and repositories are protected, change schedules, adjust retention and reach stored backups. That makes the account itself a high-value target, and it is why account management deserves deliberate attention rather than being an afterthought tucked into a settings menu.",
          "General good practice treats identity as the first layer of a backup security model. Encryption protects the stored data, but the person who signs in is trusted to direct what happens to it. Weak or shared logins, forgotten accounts belonging to people who have left, and broad permissions given for convenience all undermine strong encryption underneath.",
          "The planned account destination is intended to bring these identity concerns into one clear place. Until it exists, the same concerns are handled in the app, and the sections below show where."
        ]
      },
      {
        heading: "What you can manage in the live app today",
        body: [
          "The live application already contains the account and access controls that matter for day-to-day security. Members lets an organization invite people and see who belongs to it. Access Control lets administrators assign per-role permissions (RBAC), so each person gets the access their job needs and no more. The Audit Log keeps a complete record of activity, so changes can be traced to the account that made them.",
          "For sign-in, the app supports Google OAuth SSO, which lets people use an existing Google identity instead of creating another password. On the Enterprise plan, SSO/SAML is listed among the plan features for organizations that need to connect their own identity provider. If SAML is a requirement, speak to sales before planning a rollout.",
          "Credentials you store for data sources are write-only: once saved, they cannot be read back out through the interface. That design limits what a compromised session can expose, and it is worth remembering when you plan how to rotate source credentials."
        ],
        bullets: [
          "Members: invite people and review who belongs to the organization",
          "Access Control: assign per-role permissions",
          "Audit Log: trace activity back to the account responsible",
          "Google OAuth SSO: sign in with an existing Google identity"
        ]
      },
      {
        heading: "A practical account hygiene routine",
        body: [
          "You do not need to wait for a dedicated account site to run good account hygiene. A short, regular review in the live app covers most of the risk. Look at the member list and remove anyone who no longer needs access. Check that the people with the broadest roles still need them. Read recent Audit Log entries for anything unexpected, such as retention changes nobody remembers making.",
          "When someone leaves a team, remove them from Members the same day and review any source credentials they set up. Because stored credentials are write-only, rotating them means issuing new credentials at the source and saving the new values in Data Safeguard.",
          "Keep the number of people with administrative roles small. Least privilege is general good practice for any system, and it matters especially here because administrators can change what is backed up and for how long."
        ],
        bullets: [
          "Review the member list on a regular schedule",
          "Confirm that broad roles are still justified",
          "Scan the Audit Log for unexpected changes",
          "Prefer SSO over separate passwords where your team can use it"
        ]
      },
      {
        heading: "Where to get help with your account now",
        body: [
          "If you cannot sign in or need help with organization membership, use the support routes on this site. The contact support page explains how to reach the team, and the help centre gathers self-service material. When you write in, describe the problem without including passwords or source credentials; nobody legitimate will ask for them.",
          "For questions about plan-level identity features such as SSO/SAML on Enterprise, contact sales. For a broader view of how access, roles and audit logging fit together, read the RBAC and audit feature page and the team and access FAQ.",
          "When account.datasafeguard launches, it will be announced on this site and this page will be updated to point to it. Until then, the live app and the routes listed here are the authoritative places to manage and get help with your account."
        ]
      }
    ],
    faqs: [
      { q: "Can I sign in at account.datasafeguard today?", a: "No. account.datasafeguard is a planned destination and is not live. Sign in at " + APP + ", which is the only live Data Safeguard application. Do not enter credentials on any other address claiming to be the account site." },
      { q: "How do I add or remove team members right now?", a: "Use Members in the live app to invite people and review who belongs to your organization. Access Control sets per-role permissions, and the Audit Log records the changes, so you can confirm later who made each one." },
      { q: "Does Data Safeguard support single sign-on?", a: "The live app supports Google OAuth SSO. SSO/SAML is listed as an Enterprise plan feature. If your organization depends on a specific identity provider, contact sales to confirm fit before planning a rollout." },
      { q: "Can I view a database password I saved earlier?", a: "No. Credentials are write-only by design, so they cannot be read back through the interface. To change one, issue a new credential at the source system and save it in Data Safeguard." },
      { q: "Who do I contact if I am locked out?", a: "Use the contact support route on this site and describe the problem. Never send passwords or source credentials in a support message; the team will not ask for them." }
    ],
    related: ["/features/roles-rbac-audit", "/faq/team-and-access", "/support/contact-support", "/security", "/ecosystem/customer-ecosystem"]
  },
  {
    path: "/ecosystem/customer-ecosystem/portal",
    slug: "portal",
    title: "Portal",
    seoTitle: "Planned Customer Dashboard",
    description: "portal.datasafeguard is a planned customer dashboard. It is not live yet. See how the live app's Projects, Backups and Reports serve that role today.",
    h1: "a planned customer dashboard",
    intro: "portal.datasafeguard is planned as a customer dashboard, a single starting point for everything a customer needs. It is not live. Today, the live application at " + APP + " is your dashboard.",
    sections: [
      {
        heading: "Status and intended purpose",
        body: [
          "portal.datasafeguard is on the list of planned subdomains with the purpose of a customer dashboard. It is not running, and no launch timing has been published. This page describes the idea honestly and shows how to get the same overview today without waiting for anything.",
          "A customer portal, in general, is a front door. Rather than remembering separate places for the product, help material, plan details and account settings, a customer opens one page that shows status at a glance and links onward. The value comes from orientation: knowing within seconds whether things are healthy and where to go if they are not.",
          "For a backup product, the most important thing such a dashboard can answer is simple: are my backups running, and could I restore if I had to? Everything else is secondary to that question."
        ]
      },
      {
        heading: "The live app already answers the main question",
        body: [
          "The live application is organized around the work of protecting data. Projects group your sources. Databases and Repositories list what is being protected, whether that is MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean or Amazon S3. Backups shows the configured jobs, and Backup History shows what actually ran. Jobs run on cron schedules with retention policies set per project, and they verify automatically.",
          "Alongside that, the Restore Guide and Downloads help when you need data back, the Audit Log records activity, and Plan & Usage shows where you stand against your plan's limits. Taken together, these areas already work as a customer dashboard for the product itself.",
          "What a separate portal might add is a layer above the product: links to support, learning and account resources in one place. Until that exists, this marketing site plays that role, and the links on this page are a reasonable substitute."
        ]
      },
      {
        heading: "Building your own dashboard habit",
        body: [
          "A dashboard is only useful if someone looks at it. Many teams find a short weekly check more reliable than waiting for something to go wrong. Data Safeguard sends a weekly digest by email, which is a natural prompt: read the digest, then open Backup History for any project that looks unusual.",
          "Email alerts on failures and storage-quota warnings cover the urgent cases between those weekly checks. Reports and scheduled reports let you share a regular summary with people who do not sign in to the app, such as managers or auditors who want evidence that protection is in place.",
          "The point of a routine is to turn passive data into a decision. If a job failed, decide whether to fix credentials, change a schedule or adjust retention. If storage is approaching quota, decide whether to prune, change retention or move to a plan with more room."
        ],
        bullets: [
          "Weekly: read the digest and scan Backup History",
          "On alert: investigate the failed job the same day",
          "Monthly: review Plan & Usage against growth",
          "Quarterly: practise a restore using the Restore Guide"
        ]
      },
      {
        heading: "Where the rest of a portal's content lives today",
        body: [
          "Customer portals often gather help, learning and account information. On this site those are already available as separate sections. The help centre and contact support pages cover getting help. The guides library covers source-specific backup strategy, scheduling, restore checklists, credential security and monitoring. The FAQ covers common questions by topic.",
          "Plan information sits on the pricing pages, which list the verified plans: Free at $0, Pro at $49 per month, Business at $199 per month and Enterprise on custom terms. Features are explained on the features pages, and the product pages describe the platform as a whole.",
          "Using these pages alongside the live app gives you everything a portal would show, in two places rather than one. That is less tidy, but it is accurate and available now."
        ]
      },
      {
        heading: "What will change when the portal launches",
        body: [
          "When portal.datasafeguard is ready, it will be announced on this site, and this page will be updated with the real address and a description of what it contains. Until then, no feature list for it is promised here, because promising features that do not exist yet would not help you plan.",
          "Your data, projects and settings live in the live application, and nothing described on this page suggests they will move. If that ever changes, expect clear notice through official channels rather than a surprise.",
          "If there is something you would want a customer dashboard to show, the feedback route on this site is the right place to say so. Specific requests, such as a particular summary you currently build by hand, are the most useful kind."
        ]
      },
      {
        heading: "Questions a good dashboard should answer",
        body: [
          "Whatever form a future portal takes, it is worth knowing which questions you want answered at a glance, because you can answer them in the live app now. Is every important source covered by a scheduled job? Did the latest runs succeed and verify? Is storage trending towards the plan limit? Has anyone changed retention or roles recently?",
          "Each question maps to an existing area: Databases and Repositories for coverage, Backup History for results, Plan & Usage for storage, and the Audit Log for changes. Writing these four checks into a short team checklist gives you most of the value of a dashboard with no new tooling, and it makes responsibility explicit rather than assumed."
        ]
      }
    ],
    faqs: [
      { q: "Is portal.datasafeguard available now?", a: "No. It is a planned destination for a customer dashboard and is not live. Use the live application at " + APP + " to see your projects, backups and history today." },
      { q: "Where can I see whether my backups succeeded?", a: "Open Backup History in the live app. Email alerts notify you of failures, and the weekly digest summarizes activity, so you do not need to check manually every day." },
      { q: "Can I share backup status with people who do not use the app?", a: "Yes. Reports and scheduled reports are verified features of the live app, and they suit managers or reviewers who want regular evidence without signing in themselves." },
      { q: "Where do I check my plan limits?", a: "Plan & Usage in the live app shows usage against your plan. The pricing pages on this site list each plan's databases, storage and member limits." },
      { q: "How can I suggest what the portal should include?", a: "Use the feedback page on this site. Concrete examples, such as a report you currently assemble by hand, help the team understand what would actually save you time." }
    ],
    related: ["/how-it-works", "/features/alerts-reports", "/product", "/feedback", "/ecosystem/customer-ecosystem"]
  },
  {
    path: "/ecosystem/customer-ecosystem/support",
    slug: "support",
    title: "Support",
    seoTitle: "Planned Ticket Desk",
    description: "support.datasafeguard is a planned home for support tickets. It is not live yet. Learn how to get help today and how to write a request that gets resolved.",
    h1: "a planned ticket desk",
    intro: "support.datasafeguard is planned as the home for support tickets. It is not live. You can get help today through the support routes on this site.",
    sections: [
      {
        heading: "Status: planned, with support available now",
        body: [
          "support.datasafeguard is a planned destination for raising and tracking support tickets. It is not yet live, and no launch date is given here. Its absence does not mean support is unavailable: the support and contact pages on this site are working routes today.",
          "A dedicated ticket desk usually offers a way to submit a request, follow its progress and keep a history of past conversations. Those are useful conveniences, but the essential part of support is reaching someone who can help and giving them enough information to do it. That part works now.",
          "This page focuses on that essential part: where to go, what to include and how to solve many problems yourself before you need to write in."
        ]
      },
      {
        heading: "How to reach support today",
        body: [
          "Start with the help centre, which gathers self-service material. If it does not answer your question, use the contact support page to reach the team. Sales questions, such as plan fit or Enterprise terms, belong on the contact sales page instead, which keeps support requests focused on problems with the product.",
          "No response-time commitments are published on this site, so none are promised here. If your organization needs a defined service level, the Enterprise plan lists SLA and onboarding among its features; contact sales to discuss what that would cover for you.",
          "Whatever route you use, never include passwords, tokens or connection strings in a message. Credentials in Data Safeguard are write-only for a reason, and the same caution should apply to email and forms."
        ]
      },
      {
        heading: "Write a request that can be resolved quickly",
        body: [
          "Most delays in support come from missing information. A good request states what you were trying to do, what happened instead and what you have already tried. For backup problems, the most useful details are the project, the source type, the time of the failed run as shown in Backup History, and the wording of any alert email you received.",
          "If the problem involves permissions, say which role the affected person has under Access Control. If it involves something that changed unexpectedly, check the Audit Log first; it may show who made the change and when, which often answers the question outright.",
          "Keep one issue per request. Combining an unrelated billing question with a failed restore makes both harder to track."
        ],
        bullets: [
          "Project and source type (for example PostgreSQL or GitHub)",
          "Time of the failed run, from Backup History",
          "Exact text of any alert or error message",
          "Steps already tried, and their results",
          "No passwords, tokens or connection strings"
        ]
      },
      {
        heading: "Problems you can often solve yourself",
        body: [
          "Many backup failures trace back to the source rather than the backup system. A rotated password, a revoked token, a changed firewall rule or a renamed database will stop a job that used to run. Because stored credentials are write-only, the fix is to issue a fresh credential at the source and save it again in the app.",
          "Storage-quota warnings are another common prompt. They mean stored backups are approaching your plan's storage limit. Options include adjusting retention so older backups are pruned sooner, or moving to a plan with more storage. Plan & Usage shows where you stand.",
          "The guides library has a monitoring-and-alerts guide and a credential-security guide for each supported source. They are written as general good practice and are a sensible first stop before writing in."
        ]
      },
      {
        heading: "Restores deserve special handling",
        body: [
          "If you need data back urgently, say so clearly at the start of your support request. A restore under pressure is the moment a backup system exists for, and it is worth stating the urgency rather than hoping it is inferred.",
          "Before contacting support, open the Restore Guide in the live app and check Downloads; the steps you need may already be there. Reading the restore checklist guide for your source type ahead of time, rather than during an incident, makes a real emergency much calmer.",
          "General good practice is to rehearse restores on a schedule, into a non-production environment. A rehearsal reveals missing steps while nothing is at stake, and gives you confidence that support will rarely be the only thing standing between you and your data."
        ]
      },
      {
        heading: "Before you write in: a short checklist",
        body: [
          "A few minutes of checking often turns a support request into a solved problem, or at least a much sharper question. Confirm the source is reachable and that its credential has not been rotated or revoked. Look at Backup History to see whether the failure is new or has repeated over several runs. Check the Audit Log for recent changes to schedules, retention or roles.",
          "If several projects fail at once, the cause is more likely shared, such as a network change or a storage-quota limit, than a separate problem in each source. Mentioning that pattern helps support narrow things down. If only one source fails, the issue is usually specific to that source's credential or configuration, and the credential-security guide for that source is worth reading first."
        ],
        bullets: [
          "Is the credential still valid at the source?",
          "Is the failure new or repeated?",
          "Did anything change in the Audit Log?",
          "Is one project affected, or several?"
        ]
      }
    ],
    faqs: [
      { q: "Can I open a ticket at support.datasafeguard?", a: "Not yet. support.datasafeguard is a planned destination and is not live. Use the contact support page on this site to reach the team today." },
      { q: "What are the support response times?", a: "No response times are published on this site, so none are promised here. The Enterprise plan lists SLA and onboarding as features; contact sales to discuss what that would mean for your organization." },
      { q: "What should I include when reporting a failed backup?", a: "Include the project, the source type, the time of the failed run from Backup History and the exact alert or error text. Describe what you already tried, and never include credentials." },
      { q: "Is there self-service help?", a: "Yes. The help centre, the FAQ and the guides library cover common questions and source-specific practice. The Restore Guide inside the live app covers getting data back." },
      { q: "Where do billing questions go?", a: "Check Plan & Usage in the live app and the pricing pages first. For questions about plan choice or Enterprise terms, use the contact sales page." }
    ],
    related: ["/support/help-centre", "/support/contact-support", "/faq/restores", "/guides/postgresql/monitoring-and-alerts", "/ecosystem/customer-ecosystem"]
  },
  {
    path: "/ecosystem/customer-ecosystem/community",
    slug: "community",
    title: "Community",
    seoTitle: "Planned User Forums",
    description: "community.datasafeguard is a planned forum for Data Safeguard users. It is not live yet. Learn what it is for and where to learn and share today.",
    h1: "planned forums for people who protect data",
    intro: "community.datasafeguard is planned as a forum where users can ask questions and share practice. It is not live, and no forum is running under this name today.",
    sections: [
      {
        heading: "Status: no forum is live yet",
        body: [
          "community.datasafeguard is a planned destination whose purpose is forums. It has not launched, there is no member list, and no discussions exist yet. This page will not describe activity that is not happening or quote members who do not exist.",
          "If you see a group elsewhere presenting itself as the official Data Safeguard community before an announcement on this site, treat it as unofficial. Advice in unofficial spaces may be helpful, but it is not reviewed, and you should never share credentials or details of your environment there.",
          "In the meantime, the material on this site covers much of what users typically ask each other, and the support and feedback routes connect you directly with the team."
        ]
      },
      {
        heading: "What a backup community is good for",
        body: [
          "Forums work best for questions that sit between documentation and support: how others structure retention for a fast-growing database, how teams split projects across environments, or what a sensible restore rehearsal looks like for a small team. These are matters of judgment more than product mechanics, and hearing several approaches helps.",
          "Peer discussion also surfaces patterns. When several people describe the same friction, it becomes clearer what deserves a guide, an FAQ entry or a product change. A healthy forum feeds the rest of the ecosystem rather than replacing it.",
          "What forums are not good for is urgent, account-specific problems. Anything involving your data, credentials or a failing restore belongs with support, where it can be handled privately."
        ]
      },
      {
        heading: "Principles a backup forum should keep",
        body: [
          "A community around a security-sensitive product needs firm habits. Posts should never include connection strings, tokens or passwords, even partially redacted ones. Screenshots should be checked for hostnames, bucket names and organization details before sharing. Moderation would need to remove such material quickly.",
          "Advice should be clearly marked as experience rather than official guidance. Statements about what the product does should match the verified features, and anything uncertain should be confirmed with support rather than repeated.",
          "Respect matters too. People usually arrive at a backup forum after something has gone wrong. A culture that answers calmly and without blame is more useful than one that scores points."
        ],
        bullets: [
          "Never post credentials, even partly redacted",
          "Check screenshots for hostnames and bucket names",
          "Label personal experience as experience",
          "Send account-specific problems to support"
        ]
      },
      {
        heading: "Learn and share today without a forum",
        body: [
          "The learn articles, glossary and guides cover a wide range of the questions that often come up in forums: what retention policies are, how RPO and RTO shape a schedule, how logical and physical backups differ, and how to approach credential security for each supported source. They are written as accurate general practice.",
          "The cron pages are useful when you are deciding how often jobs should run. They explain common schedules such as nightly, hourly or weekdays only, with the reasoning behind each, which is exactly the kind of judgment people often seek from peers.",
          "If you have learned something you think others would benefit from, the feedback route is a good place to send it. A clear suggestion for a new guide or FAQ entry can help many users at once."
        ]
      },
      {
        heading: "When the community launches",
        body: [
          "Its launch will be announced on this site, and this page will be updated with the address and any participation guidelines. Until then, no membership process, rules or moderation team is described here, because none has been published.",
          "Your account in the live app at " + APP + " is separate from any future forum. Nothing about using the product requires joining a community, and the support routes will remain the right place for private problems.",
          "If you would like to take part when the forum opens, keep an eye on this page and the ecosystem overview."
        ]
      },
      {
        heading: "Questions that suit peer discussion",
        body: [
          "Some of the most useful conversations between backup practitioners are about trade-offs rather than facts. How often should a small team rehearse restores? How should retention differ between production and staging? When does it make sense to split one large project into several? Is a busy database better backed up hourly with short retention, or every few hours with a longer window?",
          "These questions have no single right answer. They depend on how much data a team can afford to lose, how quickly it must recover and how much storage it can justify. Until a forum exists, the glossary entries on RPO, RTO and retention policy, together with the scheduling-and-retention guides, give a sound framework for answering them inside your own team.",
          "Bringing that framework to a team meeting works as a small internal community: share how each project is configured, explain the reasoning and invite challenge. Backup History and the Audit Log give everyone the same facts to discuss, which keeps the conversation grounded in what actually happened rather than in memory."
        ]
      }
    ],
    faqs: [
      { q: "Will my forum account be the same as my app account?", a: "Nothing about a future forum's sign-in has been published, so this page cannot say. Your account in the live app is what controls your organization, projects and backups, and it is unaffected by community plans. Keep account problems with support." },
      { q: "Is there an official Data Safeguard forum?", a: "Not yet. community.datasafeguard is a planned destination and is not live. Treat any group claiming to be the official community before an announcement on this site as unofficial." },
      { q: "Where can I ask how other teams set retention?", a: "Start with the learn articles, glossary entries and the scheduling-and-retention guides for your source. For questions about your own setup, the support routes are the right place." },
      { q: "Is it safe to share my configuration publicly?", a: "Share only general patterns. Never post credentials, hostnames, bucket names or organization details. Specific troubleshooting belongs with support, where it stays private." },
      { q: "How can I suggest a topic for a new guide?", a: "Use the feedback page on this site. Explain the question you could not answer and where you looked, which helps the team see where content is missing." }
    ],
    related: ["/learn", "/glossary", "/cron", "/feedback", "/ecosystem/customer-ecosystem"]
  },
  {
    path: "/ecosystem/customer-ecosystem/academy",
    slug: "academy",
    title: "Academy",
    seoTitle: "Planned Courses",
    description: "academy.datasafeguard is a planned home for courses and certifications. It is not live and no certification exists. Here is a self-study path for today.",
    h1: "planned courses and certifications",
    intro: "academy.datasafeguard is planned as a place for courses and certifications. It is not live, and no Data Safeguard course or certification exists today. This page offers a self-study path using material already on this site.",
    sections: [
      {
        heading: "Status: no courses or certificates yet",
        body: [
          "academy.datasafeguard appears on the list of planned subdomains with the purpose of courses and certifications. It has not launched. There is no catalogue, no exam and no credential to earn, and nobody can currently claim a Data Safeguard certification. If you see one advertised, it is not official.",
          "Being explicit about this matters. Certifications carry weight in hiring and procurement, and an invented one would mislead both the holder and the people who rely on it. When the academy launches, what it offers will be stated on this site.",
          "What does exist today is a substantial body of educational content. Organized well, it can serve as a structured course you run for yourself or your team."
        ]
      },
      {
        heading: "A self-study path through existing material",
        body: [
          "Start with foundations. The glossary defines the terms you will meet repeatedly: backup, restore, retention policy, RPO, RTO, logical and physical backups, encryption at rest and multi-tenancy. Reading a cluster of related entries gives you a shared vocabulary that makes everything after it easier.",
          "Next, move to the learn articles for context on why practices exist, then to the guides library for applied work. The guides are organized by source and topic, so a PostgreSQL administrator can read the backup strategy, scheduling and retention, restore checklist, credential security and monitoring guides for PostgreSQL in sequence.",
          "Finish with the product. The how-it-works page and the features pages explain how Data Safeguard applies these practices, so you can connect general knowledge with the controls in the live app."
        ],
        bullets: [
          "Module 1: glossary foundations",
          "Module 2: learn articles for context",
          "Module 3: source-specific guides",
          "Module 4: cron schedule pages",
          "Module 5: product walkthrough and features"
        ]
      },
      {
        heading: "Learn by doing in the live app",
        body: [
          "Reading only goes so far. The Free plan, at $0 with 3 databases, 10 GB of storage and 3 members, is enough to practise the main workflow in the live app: create a project, connect a source, set a cron schedule and retention policy, and watch jobs appear in Backup History.",
          "The most valuable exercise is a restore rehearsal. Use the Restore Guide and Downloads to bring a backup back into a test environment, and time how long it takes. That single exercise teaches more about your real recovery capability than any amount of reading.",
          "Use a test or non-production source for practice. That keeps learning separate from the systems you depend on, and lets you make mistakes safely."
        ]
      },
      {
        heading: "Training a team without a formal course",
        body: [
          "Teams can turn the self-study path into lightweight internal training. Assign a module each week, discuss it in a short session and finish with a practical task in a shared practice project. Access Control lets you give trainees roles suited to learning, so they can explore without being able to alter production projects.",
          "The Audit Log is a helpful teaching tool. After a practice session, review the log together to see exactly what each person did. It shows new team members how traceable actions are and reinforces careful habits.",
          "Record what your team learns in your own runbooks. General guides describe good practice; your runbook describes your environment, your sources and your restore steps."
        ]
      },
      {
        heading: "What to expect from the academy later",
        body: [
          "When academy.datasafeguard launches, it will be announced on this site. This page does not list course titles, formats, prices or certification levels, because none has been published, and guessing would set expectations that may turn out wrong.",
          "If structured training would help your organization, tell the team through the feedback page. If you are evaluating the Enterprise plan, it lists onboarding among its features; contact sales to discuss what that includes.",
          "Until then, the material on this site and hands-on practice in the live app make up the most reliable curriculum available."
        ]
      },
      {
        heading: "Measuring whether learning has worked",
        body: [
          "Without a certificate, it helps to define your own evidence of competence. A practical test is whether a person can, without help, connect a new source with a dedicated credential, choose and justify a cron schedule and retention policy, find a failed run in Backup History, explain its likely cause and complete a restore rehearsal using the Restore Guide.",
          "Another test is whether people can explain the reasoning behind a configuration, not just the clicks. Ask them to describe the RPO and RTO a project is set up for, and why its retention is the length it is. If they can answer clearly, the learning has stuck.",
          "Repeat the restore exercise periodically. Skills fade, and a rehearsal every so often keeps them fresh while also confirming that the backups you rely on remain usable."
        ]
      }
    ],
    faqs: [
      { q: "How long does the self-study path take?", a: "That depends on your starting point and how many sources you work with. A practical approach is one module a week, ending with a restore rehearsal in a practice project. The point is understanding and a proven restore, not speed, so take the time each step needs." },
      { q: "Can I get a Data Safeguard certification?", a: "No. No certification exists today. academy.datasafeguard is a planned destination for courses and certifications and is not live. Any certificate advertised before an announcement on this site is not official." },
      { q: "Where should a beginner start?", a: "Start with the glossary for core terms, then the learn articles, then the guides for the source you use. The how-it-works page connects those ideas to the product." },
      { q: "Can I practise without paying?", a: "Yes. The Free plan is $0 and includes 3 databases, 10 GB of storage and 3 members, which is enough to practise scheduling, retention and restore rehearsals on a test source." },
      { q: "Is there training for Enterprise customers?", a: "The Enterprise plan lists onboarding among its features. Contact sales to discuss what onboarding would cover for your organization." },
      { q: "How do I request a particular course topic?", a: "Use the feedback page on this site. Describe the role of the people you want to train and the skills they need, which helps shape future material." }
    ],
    related: ["/learn", "/guides", "/glossary", "/how-it-works", "/pricing/free"]
  },
  {
    path: "/ecosystem/customer-ecosystem/billing",
    slug: "billing",
    title: "Billing",
    seoTitle: "Planned Billing Centre",
    description: "billing.datasafeguard is a planned home for subscriptions and invoices. It is not live yet. See the verified plan prices and Plan & Usage in the app today.",
    h1: "planned subscriptions and invoices",
    intro: "billing.datasafeguard is planned as the place for subscriptions and invoices. It is not live. Plan details are on the pricing pages, and usage is visible in Plan & Usage in the live app at " + APP + ".",
    sections: [
      {
        heading: "Status: planned, not live",
        body: [
          "billing.datasafeguard is a planned destination for managing subscriptions and invoices. It has not launched and no timing is given here. Do not enter payment details on any site using this name until it is announced on this site.",
          "Payment pages are a favourite target for impersonation, because people expect to type card numbers into them. A simple rule protects you: reach billing only by navigating from the live app or from links on this site, never from an unexpected email.",
          "The rest of this page explains the verified plans, how to read your usage, and how to decide when a plan change makes sense."
        ]
      },
      {
        heading: "The verified plans",
        body: [
          "Data Safeguard publishes four plans. Free costs $0 and includes 3 databases, 10 GB of storage and 3 members. Pro costs $49 per month and includes 15 databases, 250 GB and 15 members. Business costs $199 per month and includes 30 databases, 500 GB and 50 members. Enterprise is priced on custom terms and includes unlimited usage, SSO/SAML, and SLA and onboarding.",
          "Those figures are the only pricing facts stated on this site. Questions about taxes, currencies, payment methods, annual terms or discounts are not answered here, because they have not been published. Contact sales to confirm anything beyond the listed plans.",
          "Every plan uses the same core protection: scheduled backups with retention per project, automatic verification, a dedicated isolated database per organization, AES-256-GCM encryption at rest and write-only credentials. The plans differ mainly in capacity and in Enterprise identity and service features."
        ],
        bullets: [
          "Free: $0, 3 databases, 10 GB, 3 members",
          "Pro: $49/mo, 15 databases, 250 GB, 15 members",
          "Business: $199/mo, 30 databases, 500 GB, 50 members",
          "Enterprise: custom, unlimited, SSO/SAML, SLA and onboarding"
        ]
      },
      {
        heading: "Reading Plan & Usage",
        body: [
          "Plan & Usage in the live app shows how your organization is using its plan. The three limits to watch are the number of databases, total storage and the number of members. Each grows for different reasons, and each calls for a different response.",
          "Database count grows when you protect new systems. Member count grows when you invite people. Storage grows more quietly, as each scheduled run adds data and retention determines how long it stays. Storage-quota warnings by email alert you before you reach the limit.",
          "Review Plan & Usage on a regular schedule rather than only when a warning arrives. A monthly look lets you see the trend and act early."
        ]
      },
      {
        heading: "Deciding between a plan change and a retention change",
        body: [
          "When storage runs short, there are two broad choices. One is to keep fewer backups for less time by adjusting retention policies per project. The other is to move to a plan with more storage. Neither is always right; the decision depends on how far back you genuinely need to restore.",
          "General good practice is to set retention from recovery requirements first. Ask how old the oldest backup you might realistically need is, and whether any business or legal reason requires keeping copies longer. Consult your compliance team about retention obligations rather than guessing. If the honest answer needs more storage than your plan allows, a plan change is the right move.",
          "Member and database limits are usually simpler. If more people genuinely need access, or more systems need protection, the plan with the right capacity is the answer, and trimming would only weaken protection."
        ]
      },
      {
        heading: "Getting billing help today",
        body: [
          "For questions about plan choice, Enterprise terms or anything not covered by the published plans, use the contact sales page. For problems with your account or usage display, use the contact support page. The account and billing FAQ and the pricing and plans FAQ answer common questions.",
          "When writing about billing, never send full card numbers by email or form. Describe the issue and let the team guide you to a secure method.",
          "When billing.datasafeguard launches, it will be announced here. Until then, the pricing pages, Plan & Usage and the contact routes are the authoritative sources."
        ]
      },
      {
        heading: "Billing and access: who should manage what",
        body: [
          "In many organizations the people who pay for software are not the people who configure it. Decide early who watches Plan & Usage, who approves a plan change and who may change retention, because retention choices directly affect storage and therefore which plan you need.",
          "Access Control lets you assign roles so that only the right people can make those changes, and the Audit Log records them, giving finance and engineering a shared record when a usage jump needs explaining. Scheduled reports can carry a regular summary to people who track spending but do not use the app day to day.",
          "Agreeing these responsibilities in advance avoids two common problems: surprise plan changes nobody approved, and retention cut too short by someone trying to save money without understanding the recovery impact."
        ]
      }
    ],
    faqs: [
      { q: "Can I download invoices from billing.datasafeguard?", a: "Not yet. billing.datasafeguard is planned and not live. For invoice questions today, use the contact support or contact sales pages on this site." },
      { q: "What do the plans cost?", a: "Free is $0, Pro is $49 per month, Business is $199 per month and Enterprise is priced on custom terms. These are the only published prices. Contact sales to confirm anything else." },
      { q: "Where can I see how much storage I am using?", a: "Open Plan & Usage in the live app. Storage-quota warnings are also sent by email before you reach your plan's storage limit." },
      { q: "Are discounts or annual plans available?", a: "None is published on this site. Contact sales to ask whether any offer or alternative term currently applies to your organization." },
      { q: "Does a cheaper plan mean weaker security?", a: "No. Encryption at rest, isolated per-organization databases, write-only credentials and automatic verification apply across plans. Plans differ in capacity, and Enterprise adds SSO/SAML and SLA and onboarding." }
    ],
    related: ["/pricing", "/pricing/pro", "/pricing/business", "/faq/account-and-billing", "/contact/contact-sales"]
  },
  {
    path: "/ecosystem/customer-ecosystem/onboarding",
    slug: "onboarding",
    title: "Onboarding",
    seoTitle: "Planned Guided Setup",
    description: "onboarding.datasafeguard is a planned guided setup for new organizations. It is not live yet. Follow this first-week setup plan in the live app today.",
    h1: "planned guided setup",
    intro: "onboarding.datasafeguard is planned as a guided setup experience for new customers. It is not live. This page gives you a first-week plan you can follow in the live app at " + APP + " today.",
    sections: [
      {
        heading: "Status and purpose",
        body: [
          "onboarding.datasafeguard is a planned destination for guided setup. It has not launched, and no description of its steps has been published. Rather than imagine its contents, this page sets out a practical first-week plan based on the verified features of the live app.",
          "Guided setup exists because the first week with a backup product decides whether it ends up trusted. Teams that connect one source, see a verified backup and rehearse a restore early tend to build on that success. Teams that connect everything at once without testing often discover gaps later, at the worst moment.",
          "The Enterprise plan lists onboarding among its features. If you are evaluating Enterprise, contact sales to discuss what that would involve for your organization."
        ]
      },
      {
        heading: "Day one: structure before sources",
        body: [
          "Before connecting anything, decide how to organize projects. Projects group sources, and retention policies are set per project, so grouping by environment (production, staging) or by application usually works better than one large project. A little structure now saves reorganizing later.",
          "Next, invite the people who need access through Members, and assign roles in Access Control. Give administrative rights to as few people as practical. If your team uses Google accounts, Google OAuth SSO lets people sign in without another password.",
          "Finally, confirm who should receive email alerts. Failure alerts and storage-quota warnings are only useful if they reach someone who will act."
        ],
        bullets: [
          "Plan projects by environment or application",
          "Invite members and assign least-privilege roles",
          "Confirm who receives alerts"
        ]
      },
      {
        heading: "Days two and three: connect and schedule",
        body: [
          "Connect one important source first: MySQL, PostgreSQL, MongoDB, a GitHub repository, DigitalOcean or Amazon S3. Use a dedicated credential with only the permissions backups need, rather than a personal or administrative login. Credentials are write-only once saved, so keep a record of where the credential was issued so you can rotate it later.",
          "Set a cron schedule that matches how much data you can afford to lose, your recovery point objective. The cron pages on this site explain common schedules. Then set retention for the project based on how far back you might need to go.",
          "Let the first scheduled run complete and check Backup History. Jobs verify automatically, so a successful entry tells you more than a file simply existing."
        ]
      },
      {
        heading: "Days four and five: rehearse a restore",
        body: [
          "A backup is only proven when it has been restored. Use the Restore Guide and Downloads to bring the backup into a non-production environment, and check that the data looks as expected. Note how long it took; that is a first measure of your recovery time.",
          "Write down the steps as you go. Those notes become the start of your own runbook, which will be far more useful in a real incident than remembering what you did once.",
          "If anything was confusing, read the restore checklist guide for your source type, and contact support with specific questions."
        ]
      },
      {
        heading: "End of week one: expand and review",
        body: [
          "With one source proven, add the rest, following the same pattern: dedicated credential, sensible schedule, appropriate retention, first run checked. Watch Plan & Usage as you go; the Free plan allows 3 databases, Pro 15 and Business 30, with storage of 10 GB, 250 GB and 500 GB respectively.",
          "Set up reports or scheduled reports for anyone who needs regular evidence that protection is working, and make sure the weekly digest reaches the right inbox.",
          "Finish by reviewing the Audit Log for the week. It shows every setup action and is a good check that roles and changes match what you intended."
        ]
      },
      {
        heading: "Common first-week mistakes to avoid",
        body: [
          "The most frequent mistake is connecting sources with powerful personal credentials because they are convenient. If that person leaves, or the credential is rotated, backups stop. A dedicated credential with the narrowest permissions backups need is safer and easier to manage. Because saved credentials are write-only, record where each one was issued so it can be rotated later.",
          "A second mistake is setting retention without thinking about storage. Long retention on a large, frequently backed-up database can consume a plan's storage quickly. Watch Plan & Usage during the first week and adjust before storage-quota warnings arrive.",
          "The third is skipping the restore rehearsal because the first backups look fine. A verified backup is a good sign, but only a restore proves that your team can actually recover. Schedule the rehearsal before the week ends, and repeat it after any major change to a source or project."
        ],
        bullets: [
          "Avoid personal or administrative credentials",
          "Watch storage while setting retention",
          "Never skip the restore rehearsal"
        ]
      }
    ],
    faqs: [
      { q: "Who in my team should do the first setup?", a: "Ideally someone who understands the sources being protected and has authority to issue dedicated credentials for them. Give that person an administrative role for setup, then review roles in Access Control once setup is complete, so broad rights do not linger longer than needed." },
      { q: "Is onboarding.datasafeguard available?", a: "No. It is a planned destination for guided setup and is not live. Follow the first-week plan on this page in the live app at " + APP + "." },
      { q: "Does any plan include onboarding help?", a: "The Enterprise plan lists SLA and onboarding among its features. Contact sales to discuss what onboarding would include for your organization." },
      { q: "Which source should I connect first?", a: "Connect the one whose loss would hurt most, prove it with a verified backup and a restore rehearsal, then add the rest using the same pattern." },
      { q: "How do I choose a schedule?", a: "Start from how much data you can afford to lose and pick a cron schedule to match. The cron pages explain common schedules, and the scheduling-and-retention guides cover each source." },
      { q: "What if I hit plan limits during setup?", a: "Check Plan & Usage. You can adjust retention to reduce storage, or move to a plan with more capacity. The pricing pages list each plan's limits." }
    ],
    related: ["/get-started", "/how-it-works", "/cron", "/features/scheduled-backups", "/faq/getting-started"]
  },
  {
    path: "/ecosystem/customer-ecosystem/feedback",
    slug: "feedback",
    title: "Feedback",
    seoTitle: "Planned Feature Requests",
    description: "feedback.datasafeguard is a planned home for feature requests. It is not live yet. Learn how to send useful product feedback through this site today.",
    h1: "planned feature requests",
    intro: "feedback.datasafeguard is planned as a place to submit and follow feature requests. It is not live. You can send feedback today through the feedback page on this site.",
    sections: [
      {
        heading: "Status: planned, with a route open now",
        body: [
          "feedback.datasafeguard is a planned destination for feature requests. It has not launched. There is no public board, no voting and no published roadmap, and this page does not suggest otherwise.",
          "The feedback page on this site is working today. It is the right place to suggest improvements, describe friction and tell the team what would make the product more useful. Complaints have their own route on this site, which keeps problems that need a response separate from ideas.",
          "This page explains how to write feedback that is easy to act on, and how to tell a feature request apart from a support issue."
        ]
      },
      {
        heading: "Feature request or support issue?",
        body: [
          "A support issue is something that should work but does not: a job that fails, a restore that will not complete, a member who cannot sign in. Those need help now and belong with support.",
          "A feature request is something the product does not do yet, or does in a way that does not fit your workflow. Examples might be a source you would like protected that is not among the supported ones, or a report layout that would save you time.",
          "Sorting your message correctly helps it reach the right people faster. If unsure, send it to support; a request that turns out to be an idea can always be passed along."
        ]
      },
      {
        heading: "How to write feedback that gets used",
        body: [
          "The most useful feedback describes a problem rather than prescribing a solution. \"We need to show our auditor monthly evidence that every production database was backed up, and building it takes an afternoon\" tells the team far more than \"add a button\". The problem statement leaves room for a better answer than the one you first imagined.",
          "Include context: your plan, roughly how many sources and members you manage, which source types you use and how often the problem occurs. Describe what you do today as a workaround, because that shows how much the problem costs.",
          "Keep each request to one idea. Several unrelated ideas in one message are harder to track."
        ],
        bullets: [
          "Describe the problem, not just a solution",
          "Say who is affected and how often",
          "Explain your current workaround",
          "One idea per message",
          "No credentials or sensitive environment details"
        ]
      },
      {
        heading: "Check what already exists first",
        body: [
          "Before requesting a feature, check whether the product already covers it. The verified features include scheduled backups with cron and per-project retention, automatic verification, isolated per-organization databases, AES-256-GCM encryption at rest, write-only credentials, RBAC, member invites, an audit log, failure alerts, storage-quota warnings, a weekly digest, and reports and scheduled reports.",
          "The features pages and the FAQ explain these in more detail. Sometimes what looks like a missing feature is an existing one under a different name, such as scheduled reports meeting a need for regular status emails.",
          "If an existing feature almost fits but not quite, that is valuable feedback too. Explain the gap precisely."
        ]
      },
      {
        heading: "What happens after you send feedback",
        body: [
          "No commitments about how feedback is triaged or how quickly ideas are considered are published on this site, so none are made here. Sending a request does not guarantee it will be built, and this page will not suggest a timeline.",
          "What you can count on is that clear, specific feedback is more likely to be understood. When feedback.datasafeguard launches, it will be announced on this site, along with how requests are handled there.",
          "If a feature is a deciding factor for buying, for example on an Enterprise evaluation, raise it with sales directly so it is part of that conversation."
        ]
      },
      {
        heading: "Examples of well-formed feedback",
        body: [
          "Good feedback tends to follow a pattern: who you are in relation to the product, what you were trying to achieve, what got in the way and what you do instead. For example, an administrator of a Business plan organization might explain that they review member roles every month, that comparing roles against a staff list takes time, and that they currently keep notes by hand.",
          "Another example might come from a developer who protects several GitHub repositories and wants to see at a glance which ones have not had a successful backup recently. Describing how they check Backup History today, and how long it takes, shows the real cost of the gap.",
          "Neither example demands a particular design. Both give the team enough context to understand the need and to judge whether an existing feature, such as reports or scheduled reports, already helps. That judgment is easier when the problem is described in your own words, with real frequency and real consequences, rather than as a request for a specific button."
        ]
      },
      {
        heading: "Feedback about content, not just the product",
        body: [
          "Feedback is not limited to the application. If a guide left you with an unanswered question, if a glossary definition was unclear, or if a FAQ answer did not match what you saw in the live app, that is worth reporting too. Accurate educational content is a large part of what this site offers.",
          "When reporting a content issue, include the page address and quote the sentence that caused confusion. That makes a correction quick and precise."
        ]
      }
    ],
    faqs: [
      { q: "Will I hear back about my suggestion?", a: "No commitment about replies to feedback is published on this site, so none is promised here. Clear, specific suggestions with real context are the most likely to be understood and considered, whether or not an individual reply follows." },
      { q: "Can I vote on feature requests?", a: "Not today. feedback.datasafeguard is a planned destination and is not live, and there is no public voting board. Send ideas through the feedback page on this site." },
      { q: "Is there a public roadmap?", a: "No roadmap is published on this site, and this page does not promise when any request will be considered or built." },
      { q: "Where should I report a bug?", a: "Bugs and failures belong with support. Use the contact support page and include the project, source type and time of the problem from Backup History." },
      { q: "Can I request support for a new data source?", a: "Yes. The supported sources today are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3. Describe the source you need and why, using the feedback page." },
      { q: "Where do complaints go?", a: "The complaints page on this site is the route for problems that need a response. Feedback is for ideas and suggestions." }
    ],
    related: ["/feedback", "/feedback/complaints", "/features", "/support/contact-support", "/ecosystem/customer-ecosystem"]
  },
  {
    path: "/ecosystem/corporate-ecosystem/careers",
    slug: "careers",
    title: "Careers",
    seoTitle: "Planned Jobs Site",
    description: "careers.datasafeguard is a planned jobs site. It is not live and no openings are listed. Learn what the work involves and how to register interest today.",
    h1: "a planned home for jobs",
    intro: "careers.datasafeguard is planned as the place to find jobs at Data Safeguard. It is not live, and no openings are published on this site today.",
    sections: [
      {
        heading: "Status: no jobs site and no listed openings",
        body: [
          "careers.datasafeguard is a planned destination for job listings. It has not launched. No roles are advertised on this site, and this page does not invent any. If you see a Data Safeguard job advertised elsewhere, confirm it through the careers page on this site before sharing personal information.",
          "Recruitment scams commonly borrow the names of real companies, offering roles that do not exist and asking applicants for fees or identity documents. A legitimate employer will not ask you to pay to apply. Until careers.datasafeguard launches, the careers page on this site is the reference point.",
          "This page explains what kind of work goes into a backup platform and how to register interest now."
        ]
      },
      {
        heading: "The kind of work a backup platform needs",
        body: [
          "A multi-tenant backup platform touches many disciplines. Scheduled jobs run against MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, each with its own behaviour. Every organization has a dedicated, isolated database. Stored data is encrypted at rest with AES-256-GCM, and credentials are write-only. Building and running that safely takes careful engineering.",
          "Beyond engineering, a product like this needs people who explain it clearly, support customers when something has gone wrong, and help organizations choose between plans. Educational writing matters too, because much of the value of a backup product comes from customers understanding good practice.",
          "These are descriptions of the work the product implies, not a list of open positions."
        ]
      },
      {
        heading: "Qualities that suit this kind of work",
        body: [
          "Work on data protection rewards a particular temperament. People who are careful, who check assumptions and who would rather verify a backup than assume it succeeded tend to fit well. The product itself reflects that habit: jobs verify automatically, and every action is recorded in an audit log.",
          "Security-mindedness is equally important. Treating credentials as sensitive, giving people only the access they need and thinking about how a feature could be misused are part of everyday work rather than a specialist's concern.",
          "Clear communication matters because customers often arrive under pressure. Explaining calmly, without blame, is a skill as valuable as technical depth."
        ],
        bullets: [
          "Careful, verification-first habits",
          "Respect for least privilege and credential safety",
          "Calm, clear communication",
          "Comfort with written explanation"
        ]
      },
      {
        heading: "How to register interest today",
        body: [
          "The careers page on this site explains how to register interest while no openings are listed. Use that route rather than guessing email addresses or messaging individuals. Describe the kind of work you do and what draws you to data protection.",
          "Do not send sensitive documents unprompted. A short introduction and a link to public work, such as writing or open-source contributions, is enough to start a conversation.",
          "If you are a student or early in your career, the learn articles and guides on this site are a good way to understand the domain and show informed interest."
        ]
      },
      {
        heading: "When the careers site launches",
        body: [
          "Its launch will be announced on this site, and this page will be updated to point to it. No details about locations, working arrangements, benefits or hiring processes are given here, because none has been published.",
          "Until then, the careers page remains the only official source for job information. If an opening ever appears there, the same verified, honest approach used across this site will apply to how it is described.",
          "For any other enquiry about the company, the general contact page is the right route."
        ]
      },
      {
        heading: "Preparing yourself while no roles are open",
        body: [
          "If data protection interests you as a career, you can build relevant skills without waiting for a listing. Learn how the major databases handle backups in general terms: logical dumps, physical copies and the trade-offs between them. The glossary and learn articles on this site cover those ideas accurately and without product spin.",
          "Practical experience counts. The Free plan, at $0, lets you set up a project, connect a test source, schedule backups and rehearse a restore in the live app. Writing up what you learned, including the mistakes, is good evidence of the careful habits that backup work demands.",
          "Security fundamentals help in almost any role here: least privilege, credential rotation, encryption at rest and why audit logs matter. Those topics are explained in the glossary and on the security pages. Whatever your background, the ability to explain a technical subject plainly is valuable, because customers of a backup product are often under pressure when they need help most."
        ]
      },
      {
        heading: "Understanding the product before you apply",
        body: [
          "Anyone considering future work with a company should understand what it makes. The how-it-works page walks through the workflow, the features pages explain each capability, and the security page describes the protections. Reading them gives you an accurate picture rather than one assembled from third-party descriptions.",
          "It also helps you ask better questions if a conversation ever starts. Knowing that the product protects MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3 sources, for example, lets you speak concretely about the experience you would bring."
        ]
      }
    ],
    faqs: [
      { q: "What skills are most useful for backup work?", a: "In general, an understanding of how databases and repositories store data, security fundamentals such as least privilege and credential handling, careful verification habits and clear writing. The glossary, learn articles and guides on this site are a good place to build that foundation." },
      { q: "Are there open jobs at Data Safeguard?", a: "No openings are listed on this site today. careers.datasafeguard is a planned destination and is not live. Check the careers page on this site for official information." },
      { q: "How can I tell if a job advert is genuine?", a: "Confirm it through the careers page on this site. Be wary of any advert that asks for payment or identity documents early; legitimate employers do not charge applicants." },
      { q: "Can I apply speculatively?", a: "The careers page explains how to register interest while no roles are listed. Send a short introduction and links to public work rather than sensitive documents." },
      { q: "Where are the offices?", a: "No office locations are published. The locations page on this site explains how to request contact details." }
    ],
    related: ["/careers", "/about/our-values", "/about/our-team", "/contact", "/ecosystem/corporate-ecosystem"]
  },
  {
    path: "/ecosystem/corporate-ecosystem/trust",
    slug: "trust",
    title: "Trust",
    seoTitle: "Planned Trust Centre",
    description: "trust.datasafeguard is a planned security, privacy and compliance centre. It is not live yet. Use the /trust pages on this site for verified facts today.",
    h1: "a planned security, privacy and compliance centre",
    intro: "trust.datasafeguard is planned as a standalone security, privacy and compliance centre. It is not live. The trust pages on this site already gather the verified facts.",
    sections: [
      {
        heading: "Status: planned, with the trust centre on this site",
        body: [
          "trust.datasafeguard is a planned destination. It has not launched, and no date is given. The trust section of this site, starting at /trust, is the current trust centre and covers security practices, privacy practices, compliance, certifications and responsible disclosure.",
          "A dedicated trust subdomain is a common pattern for software companies, often used to publish security documentation and answer reviewer questions in one place. Whether the content sits on a subdomain or on this site matters less than whether it is accurate. This page explains how to use what exists now.",
          "If you are completing a vendor review, start with the trust pages and the security page, then contact sales for anything they do not answer."
        ]
      },
      {
        heading: "The verified security facts",
        body: [
          "These are the facts you can rely on today. Each organization has a dedicated, isolated database. Stored data is encrypted at rest with AES-256-GCM. Credentials for data sources are write-only and cannot be read back through the interface. Access is governed by per-role permissions (RBAC), and a complete activity and audit log records actions.",
          "Sign-in can use Google OAuth SSO, and the Enterprise plan lists SSO/SAML. Backups run on schedules and verify automatically, and email alerts report failures.",
          "Those are the claims this site makes. Anything not on that list, such as specific hosting regions or uptime figures, is not stated here."
        ],
        bullets: [
          "Dedicated, isolated database per organization",
          "AES-256-GCM encryption at rest",
          "Write-only credentials",
          "RBAC, member invites and a complete audit log",
          "Google OAuth SSO; SSO/SAML on Enterprise"
        ]
      },
      {
        heading: "What is deliberately not claimed",
        body: [
          "A trust centre is only useful if it is honest about its limits. This site does not claim compliance certifications. The certifications page explains that position, and the compliance page explains how the verified controls can support your own compliance work without replacing an auditor's judgement.",
          "Reviewers sometimes prefer a confident list of badges. A shorter, accurate list is more useful, because every claim on it can be relied upon. If your review needs a specific attestation, ask sales whether it is available rather than assuming.",
          "For regulated industries, consult your compliance team about how a backup provider fits your obligations."
        ]
      },
      {
        heading: "Using the trust pages in a vendor review",
        body: [
          "Security questionnaires usually ask about encryption, access control, logging, tenant separation, credential handling and incident reporting. The verified facts answer several of these directly. Map each question to a fact on the security practices page, and mark anything not covered as a question for sales.",
          "Privacy questions usually distinguish between data you send to be backed up and data about your users and account. The privacy practices page addresses that distinction. Legal documents such as the privacy policy and the data processing agreement page explain how to request authoritative texts.",
          "If you find a security issue, follow the responsible disclosure page rather than reporting it publicly."
        ]
      },
      {
        heading: "When trust.datasafeguard launches",
        body: [
          "It will be announced on this site, and this page will point to it. No content for it is promised here. Until then, the /trust pages are authoritative, and they will be kept consistent with the verified facts above.",
          "Your organization's own audit evidence lives in the live app at " + APP + ". The Audit Log and reports are often the most persuasive material in an internal review, because they show what actually happened in your account.",
          "For questions the trust pages do not answer, contact sales."
        ]
      },
      {
        heading: "Building trust inside your own organization",
        body: [
          "External trust documents only go so far. The strongest evidence that backups are trustworthy is what happens in your own account. Verified jobs in Backup History, a restore rehearsal with a recorded duration and an Audit Log showing who changed what are concrete proof that a reviewer can examine for themselves.",
          "Pair that evidence with clear internal ownership. Decide who reviews member access, who responds to failure alerts and who confirms that retention matches your recovery and compliance needs. Write those responsibilities down so they survive staff changes.",
          "When an auditor or security reviewer asks how backups are protected, you can then answer with both the provider's verified controls from the trust pages and your own operating record. Review that evidence regularly rather than only before an audit; scheduled reports deliver a summary to the people responsible without anyone having to remember to produce it."
        ]
      },
      {
        heading: "Questions to ask any backup provider",
        body: [
          "Whether you are reviewing Data Safeguard or another service, a few questions reveal a great deal. How is one customer's data separated from another's? How are stored backups encrypted? Can source credentials be read back after they are saved? Who in my organization can delete backups or shorten retention, and is that recorded? How will I know when a job fails?",
          "For Data Safeguard, the trust pages answer each of these with verified facts: a dedicated isolated database per organization, AES-256-GCM at rest, write-only credentials, RBAC with a complete audit log, and email alerts on failures. Questions beyond those, such as hosting location or contractual terms, should go to sales."
        ]
      }
    ],
    faqs: [
      { q: "Is trust.datasafeguard live?", a: "No. It is a planned destination. The trust centre today is the /trust section of this site, covering security, privacy, compliance, certifications and responsible disclosure." },
      { q: "Does Data Safeguard hold compliance certifications?", a: "None is claimed on this site. The certifications and compliance pages explain the position. Ask sales if your review requires a specific attestation." },
      { q: "How is stored data protected?", a: "Stored data is encrypted at rest with AES-256-GCM, each organization has a dedicated isolated database, and credentials are write-only." },
      { q: "How do I report a vulnerability?", a: "Follow the responsible disclosure page on this site. Do not publish details before the issue has been reported through that route." },
      { q: "Can I get evidence for my own audit?", a: "The Audit Log, reports and scheduled reports in the live app provide a record of activity in your organization that you can share with reviewers." }
    ],
    related: ["/trust", "/trust/security-practices", "/trust/privacy-practices", "/trust/compliance", "/security"]
  },
  {
    path: "/ecosystem/corporate-ecosystem/media",
    slug: "media",
    title: "Media",
    seoTitle: "Planned Press Resources",
    description: "media.datasafeguard is a planned home for press resources. It is not live yet. See the verified facts journalists can cite and how to make enquiries today.",
    h1: "planned press resources",
    intro: "media.datasafeguard is planned as a home for press resources. It is not live. Journalists can use the media and press page and the media enquiries route on this site today.",
    sections: [
      {
        heading: "Status: planned, not live",
        body: [
          "media.datasafeguard is a planned destination for press resources. It has not launched. No press releases, spokespeople or press kits are published on this site, and this page does not invent any.",
          "The media and press page on this site sets out what can be cited and how to use the brand mark. The media enquiries page is the route for questions. Use those rather than contacting individuals or relying on third-party descriptions of the company.",
          "This page is written for journalists, analysts and writers who need accurate material now."
        ]
      },
      {
        heading: "What you can accurately say about Data Safeguard",
        body: [
          "Data Safeguard is a multi-tenant backup platform. It runs scheduled backups using cron with retention policies set per project, and jobs run and verify automatically. Supported sources are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, and Google Drive and DigitalOcean appear as storage targets in the app.",
          "Each organization has a dedicated, isolated database. Data is encrypted at rest with AES-256-GCM, credentials are write-only, and access is controlled through RBAC with a complete audit log. Published plans are Free at $0, Pro at $49 per month, Business at $199 per month and Enterprise on custom terms.",
          "These facts are verified. Customer counts, funding, headcount, founding dates and growth figures are not published, so please do not report them as fact."
        ]
      },
      {
        heading: "Common reporting mistakes to avoid",
        body: [
          "Backup products are often described with borrowed language. Please avoid attributing features the product does not claim, such as point-in-time recovery or specific compliance certifications. If a claim is not on the verified list, ask through the media enquiries route rather than inferring it.",
          "Avoid naming customers or quoting users unless they have been confirmed through official channels. This site publishes no testimonials and no customer names.",
          "When describing the live product, use the address " + APP + ". Planned subdomains such as media.datasafeguard should be described as planned."
        ],
        bullets: [
          "Do not attribute unlisted features",
          "Do not report customer names or statistics",
          "Describe planned subdomains as planned",
          "Use the live app address for the product"
        ]
      },
      {
        heading: "Making a media enquiry",
        body: [
          "Use the media enquiries page. State your publication, your deadline, the angle of your piece and the specific questions you need answered. Precise questions get more useful answers than requests for a general interview.",
          "If you need visual material, explain what you need and where it will appear. The media and press page covers use of the brand mark; ask before using anything beyond that guidance.",
          "No response times are published, so plan your deadline with that in mind."
        ]
      },
      {
        heading: "Background reading for writers",
        body: [
          "If you are writing about backup practice generally, the learn articles and glossary on this site explain concepts such as RPO, RTO, retention, encryption at rest and multi-tenancy in accurate, general terms. The how-it-works and features pages connect those ideas to the product.",
          "The news page on this site will carry announcements when there are any. Today it states that none has been published.",
          "When media.datasafeguard launches, it will be announced on this site and this page will be updated."
        ]
      },
      {
        heading: "Covering backup and data protection responsibly",
        body: [
          "Stories about data loss and ransomware often lead to coverage of backup products. When writing about them, it helps to distinguish between general practice and what a particular product does. Ideas such as keeping copies separate from the systems they protect, testing restores regularly and limiting who can delete backups are widely accepted good practice, and they can be explained without attributing them to any vendor.",
          "When you mention Data Safeguard specifically, tie each statement to a verified fact: scheduled, automatically verified backups; per-project retention; isolated per-organization databases; AES-256-GCM encryption at rest; write-only credentials; RBAC and a complete audit log. That keeps coverage accurate and fair to readers.",
          "If a story concerns a specific incident, do not suggest that a product would have prevented it unless that has been confirmed. Backup tools reduce the impact of loss; they do not guarantee outcomes. The glossary on this site is a quick way to check terminology, so that terms such as RPO, RTO, immutable backup and air-gapped backup are used correctly."
        ]
      },
      {
        heading: "Describing the ecosystem accurately",
        body: [
          "The ecosystem pages on this site list planned subdomains for customers, partners, developers and corporate visitors. If you write about them, describe them as planned destinations. None is live, and no launch timing has been published. The live application is the only working product address.",
          "Planned names indicate intended purposes, not commitments. Reporting a planned subdomain as a launched service, or inferring features from its name, would mislead readers. When in doubt, quote this site directly or ask through the media enquiries route."
        ]
      }
    ],
    faqs: [
      { q: "Can I describe planned subdomains in an article?", a: "Yes, as long as you describe them as planned destinations. None is live and no launch timing has been published. Do not infer features from a subdomain's name, and use " + APP + " when referring to the working product." },
      { q: "Which plans and prices can I report?", a: "Free at $0, Pro at $49 per month, Business at $199 per month and Enterprise on custom terms. Those are the only published prices. Anything about discounts or special terms should be confirmed through the media enquiries route before publication." },
      { q: "Is there a press kit?", a: "No press kit is published today, and media.datasafeguard is not live. The media and press page explains brand mark use and how to request material." },
      { q: "Can I quote customer numbers?", a: "No customer numbers are published, so please do not report any. Stick to the verified product facts listed on this page and the media and press page." },
      { q: "Who should I contact for an interview?", a: "Use the media enquiries page with your publication, deadline and questions. No named spokespeople are published on this site." },
      { q: "Where can I find announcements?", a: "The news page on this site is the place for announcements. It currently states that none has been published." }
    ],
    related: ["/media-and-press", "/contact/media-enquiries", "/news", "/product", "/ecosystem/corporate-ecosystem"]
  },
  {
    path: "/ecosystem/corporate-ecosystem/investors",
    slug: "investors",
    title: "Investors",
    seoTitle: "Planned Investor Site",
    description: "investors.datasafeguard is a planned home for investor information. It is not live and no financial data is published. Here is what can be said today.",
    h1: "planned investor information",
    intro: "investors.datasafeguard is planned as a home for investor information. It is not live, and no financial information is published on this site.",
    sections: [
      {
        heading: "Status: planned, with no financial disclosures",
        body: [
          "investors.datasafeguard is a planned destination for investor information. It has not launched. This site publishes no revenue, funding, valuation, ownership or investor names, and this page does not hint at any.",
          "Investor pages carry a special responsibility. Statements about a company's finances can influence decisions involving real money, so accuracy matters more here than almost anywhere else. The honest position is simple: no financial information has been published.",
          "The investor information page on this site explains how to make an enquiry. This page explains what can be said about the business from verified product facts."
        ]
      },
      {
        heading: "The business, described from verified facts",
        body: [
          "Data Safeguard is a multi-tenant backup platform. It protects MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3 sources with scheduled, automatically verified backups, using per-project retention. Each organization has a dedicated, isolated database, and data is encrypted at rest with AES-256-GCM.",
          "The product is available today at " + APP + ". It includes Projects, Repositories, Databases, Backups, Backup History, a Restore Guide, Downloads, an Audit Log, Members, Access Control, Plan & Usage and Google OAuth SSO.",
          "That is a description of the product, not a performance claim."
        ]
      },
      {
        heading: "The published plan structure",
        body: [
          "The plan structure is public. Free costs $0 with 3 databases, 10 GB and 3 members. Pro costs $49 per month with 15 databases, 250 GB and 15 members. Business costs $199 per month with 30 databases, 500 GB and 50 members. Enterprise is custom, with unlimited usage, SSO/SAML, and SLA and onboarding.",
          "A tiered structure like this lets small teams start for free and grow into paid capacity as they protect more systems, add more people or keep more history. That is a general observation about tiered pricing, not a statement about how customers actually move between plans, which is not published.",
          "Usage-based limits on databases, storage and members are visible to customers in Plan & Usage."
        ],
        bullets: [
          "Free: $0",
          "Pro: $49/mo",
          "Business: $199/mo",
          "Enterprise: custom"
        ]
      },
      {
        heading: "Treat unofficial claims with care",
        body: [
          "If you see figures about Data Safeguard's finances, funding or customers in third-party sources, they have not been confirmed on this site. Do not rely on them for decisions.",
          "Be cautious of unsolicited investment offers that use the company's name. A planned subdomain name does not mean an investment programme exists, and nothing on this site invites investment.",
          "Any official investor information will be announced through this site. If a claim cannot be traced back to a page here, assume it has not been confirmed, and ask through the enquiry route before relying on it."
        ]
      },
      {
        heading: "How to make an investor enquiry",
        body: [
          "Use the investor information page and its enquiry route. Explain who you are, which organization you represent and what you are asking about. Keep the first message brief.",
          "No commitment is made here about what information can be shared or when. Responses depend on matters this site does not publish.",
          "When investors.datasafeguard launches, it will be announced on this site and this page will point to it."
        ]
      },
      {
        heading: "Why honesty matters on an investor page",
        body: [
          "Many company websites fill investor pages with confident statements about markets, growth and momentum. Without published figures behind them, such statements would be marketing rather than information, and they could mislead people making financial decisions. This page avoids that deliberately and will continue to until real information is published.",
          "What can be assessed from public material is the product itself. Anyone can read the feature descriptions, the security facts and the plan structure on this site, and anyone can try the Free plan in the live app. Those are verifiable, and they show what has been built and how it is priced.",
          "General context about data protection, such as why software teams need tested backups, is covered in the learn articles as education. It is not presented as a forecast or as evidence of the company's performance, and it should not be read that way. If you need more than what is public, the enquiry route on the investor information page is the only appropriate channel."
        ]
      },
      {
        heading: "Operational discipline visible in the product",
        body: [
          "Reviewers often look for signs of operational discipline. Within the product, several verified features reflect it: an isolated database for each organization, AES-256-GCM encryption at rest, write-only credentials, role-based permissions, automatic verification of backup jobs and a complete audit log. These are design decisions that limit risk for customers.",
          "The governance page on this site discusses accountability in more depth, including how the audit log supports oversight inside customer organizations. It does not describe the company's corporate structure, board or ownership, because none of that is published.",
          "The trust pages set out the security and privacy position in more detail, including what is deliberately not claimed. Reading them alongside this page gives an accurate, if necessarily limited, picture of how the business approaches risk."
        ]
      }
    ],
    faqs: [
      { q: "Can I evaluate the product myself?", a: "Yes. The Free plan costs $0 and lets you use the live app with 3 databases, 10 GB of storage and 3 members. That gives a first-hand view of the workflow, from connecting a source to rehearsing a restore." },
      { q: "I received an investment offer using the company name. Is it real?", a: "Nothing on this site invites investment. Treat unsolicited offers with caution, do not send money or personal details, and confirm anything through the enquiry route on the investor information page." },
      { q: "Is investors.datasafeguard live?", a: "No. It is a planned destination for investor information and is not live. The investor information page on this site explains how to make an enquiry." },
      { q: "Does Data Safeguard publish financial results?", a: "No financial information is published on this site. Treat any figures from third-party sources as unconfirmed." },
      { q: "Who are the investors?", a: "No investor names are published, and this page does not state any." },
      { q: "What can I say about the business accurately?", a: "You can describe the product's verified features and the published plans: Free $0, Pro $49 per month, Business $199 per month and Enterprise custom." }
    ],
    related: ["/investor-information", "/governance", "/pricing", "/about", "/ecosystem/corporate-ecosystem"]
  },
  {
    path: "/ecosystem/corporate-ecosystem/sustainability",
    slug: "sustainability",
    title: "Sustainability",
    seoTitle: "Planned Initiatives",
    description: "sustainability.datasafeguard is a planned home for sustainability initiatives. It is not live yet. Learn how retention discipline reduces storage waste today.",
    h1: "planned initiatives",
    intro: "sustainability.datasafeguard is planned as a home for sustainability initiatives. It is not live, and no sustainability targets or reports are published.",
    sections: [
      {
        heading: "Status: planned, with no published targets",
        body: [
          "sustainability.datasafeguard is a planned destination for sustainability initiatives. It has not launched. No emissions figures, targets, energy sourcing details or certifications are published on this site, and this page does not invent them.",
          "Sustainability claims are increasingly scrutinized, and vague or unsupported claims do more harm than saying nothing. The sustainability and ESG overview pages on this site set out what can honestly be said today.",
          "This page takes a practical angle: how the way you configure backups affects the storage you use."
        ]
      },
      {
        heading: "Backups and storage growth",
        body: [
          "Backups accumulate. Every scheduled run produces a new copy, and unless old copies are removed, storage grows without limit. Storage has a cost in money and, in general terms, in the resources needed to keep data available.",
          "Data Safeguard sets retention policies per project, so older backups can be pruned once they are no longer needed. Storage-quota warnings show when usage approaches your plan's limit, and Plan & Usage shows the trend.",
          "These features exist for operational reasons, but they also support storage discipline."
        ]
      },
      {
        heading: "Practical steps to reduce waste",
        body: [
          "Set retention from real recovery needs. Keeping every backup forever is rarely necessary. Decide how far back you might genuinely need to restore, confirm any obligations with your compliance team, and set retention to match.",
          "Match schedules to change rates. A database that changes slowly may not need hourly backups. The cron pages explain common schedules.",
          "Remove sources you no longer need, and review projects for test systems that were never cleaned up."
        ],
        bullets: [
          "Retention set from recovery needs",
          "Schedules matched to change rates",
          "Retired sources removed",
          "Plan & Usage reviewed monthly"
        ]
      },
      {
        heading: "Balancing discipline with safety",
        body: [
          "Reducing storage must never come at the expense of recoverability. Pruning too aggressively can remove the only backup that predates a problem, such as corruption discovered weeks after it happened. Retention should be generous enough to cover how long problems can go unnoticed.",
          "Verification helps here. Because jobs verify automatically, you can keep fewer copies with more confidence than you could with unverified backups.",
          "Restore rehearsals confirm that what you keep is usable. A smaller set of copies that you know you can restore is worth more than a large archive nobody has tested, both for recovery and for the storage it occupies.",
          "When you shorten retention, record why in your own runbook and let the Audit Log capture the change itself. If a later incident raises the question of why an older copy was not available, the decision and its reasoning are then easy to find and review."
        ]
      },
      {
        heading: "Where to learn more today",
        body: [
          "The sustainability page and ESG overview explain the company's current position. The CSR and community page covers knowledge-sharing. The retention control feature page explains how retention works in the product.",
          "If your organization needs supplier sustainability information, use the contact routes on this site and state what your review requires.",
          "When sustainability.datasafeguard launches, it will be announced on this site."
        ]
      },
      {
        heading: "A storage review you can run each quarter",
        body: [
          "A regular storage review keeps backup growth deliberate. Start in Plan & Usage and note total storage against your plan's limit: 10 GB on Free, 250 GB on Pro and 500 GB on Business. Compare it with the previous review to see the trend, and note which projects account for most of the growth.",
          "Next, list each project with its schedule and retention. For each, ask whether the schedule still matches how often the data changes and whether retention still matches how far back you would realistically need to restore. Projects for retired systems or old experiments are often the easiest savings, and removing them reduces clutter as well as storage.",
          "Then check the Audit Log for retention changes since the last review, to confirm that any reductions were intentional and approved. Finally, run a restore rehearsal on at least one project to confirm that the copies you keep remain usable. Recording the results each quarter turns storage discipline into a habit rather than a reaction to quota warnings."
        ],
        bullets: [
          "Compare storage with the last review",
          "Recheck schedules against change rates",
          "Recheck retention against recovery needs",
          "Retire unused projects",
          "Confirm recoverability with a rehearsal"
        ]
      },
      {
        heading: "What a sustainability site would normally contain",
        body: [
          "Dedicated sustainability sites at software companies typically present initiatives, policies and progress reports. None of those has been published for Data Safeguard, so this page cannot describe them, and it will not substitute aspirational language for missing facts. When information is available, it will appear on this site first.",
          "If you have suggestions about the information that would help your own supplier reviews, the feedback page is the right place to send them. Specific requirements, such as the questions your procurement team asks, are the most useful kind.",
          "Until then, the clearest contribution any backup user can make is practical: store what recovery genuinely requires, verify it, and let retention remove the rest."
        ]
      }
    ],
    faqs: [
      { q: "Does choosing a bigger plan mean using more storage?", a: "Not by itself. A plan sets limits; your schedules and retention determine how much is actually stored. A larger plan gives room for genuine recovery needs, but good retention discipline keeps usage proportionate on any plan." },
      { q: "Where can I answer a supplier sustainability questionnaire?", a: "No sustainability data is published, so use the contact routes on this site and state exactly what your questionnaire asks. The sustainability and ESG overview pages explain the current position." },
      { q: "Is sustainability.datasafeguard live?", a: "No. It is a planned destination for sustainability initiatives and is not live. The sustainability and ESG overview pages on this site set out the current position." },
      { q: "Does Data Safeguard publish emissions data?", a: "No emissions data or targets are published on this site." },
      { q: "How can I reduce the storage my backups use?", a: "Set retention from real recovery needs, match schedules to how often data changes, remove retired sources and review Plan & Usage regularly." },
      { q: "Can shorter retention be risky?", a: "Yes. Pruning too much can remove the backup you need after a problem that went unnoticed. Set retention to cover how long problems might stay hidden." }
    ],
    related: ["/sustainability", "/esg-overview", "/features/retention-control", "/cron", "/ecosystem/corporate-ecosystem"]
  }
];
