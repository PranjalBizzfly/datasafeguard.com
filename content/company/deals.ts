import type { SitePage } from "../types";

const OFFER_NOTE =
  "When this campaign is active, offer details are published here; ask sales whether an offer currently applies.";

/** Status section shared in shape, with campaign-specific context. */
function status(name: string, context: string): { heading: string; body: string[] } {
  return {
    heading: "Campaign status and how to act now",
    body: [
      `${OFFER_NOTE} This page does not list a discount, a start date or an end date for ${name}, because none has been published. Anything you read elsewhere that claims otherwise should be confirmed with sales before you rely on it.`,
      context,
    ],
  };
}

function offerFaq(name: string): { q: string; a: string } {
  return {
    q: `Is there a ${name} discount right now?`,
    a: `No offer details are published on this page at the moment. ${OFFER_NOTE} You can reach sales through /contact/contact-sales.`,
  };
}

export const dealPages: SitePage[] = [
  {
    path: "/deals",
    slug: "deals",
    title: "Deals",
    seoTitle: "Deals and Campaigns: How Offers Work",
    description:
      "How Data Safeguard campaign pages work, which verified plan suits each situation, and how to confirm with sales whether any offer currently applies.",
    h1: "Deals and campaigns, explained honestly",
    intro:
      "This hub collects Data Safeguard's seasonal and themed campaign pages. Each one explains who the campaign is for and which plan fits, and none of them invents a discount, deadline or countdown.",
    sections: [
      {
        heading: "What a campaign page is for",
        body: [
          "Campaign pages give a seasonal or themed reason to review your backup setup: a budget cycle closing, a team returning from a break, a product launch, or simply a quiet week. Each page focuses on one situation and explains which published plan suits it.",
          "They are not countdown timers. A campaign page only shows offer terms when an offer has actually been issued by Data Safeguard. Until then, the page stays useful as a planning guide, and the published plan prices apply.",
        ],
      },
      {
        heading: "The published plans every campaign refers to",
        body: [
          "Every campaign maps onto the same four verified plans. Prices and limits below are the published figures; campaigns do not change them unless an offer is published on the campaign page itself.",
        ],
        bullets: [
          "Free: $0, 3 databases, 10 GB storage, 3 members",
          "Pro: $49/mo, 15 databases, 250 GB storage, 15 members",
          "Business: $199/mo, 30 databases, 500 GB storage, 50 members",
          "Enterprise: custom pricing, unlimited, SSO/SAML, SLA and onboarding",
        ],
      },
      {
        heading: "How to pick the right campaign page",
        body: [
          "Pick the page that matches your situation rather than the calendar. A startup watching its runway will get more from the startup and small business page than from a holiday page, and a team closing its financial year will find the year-end pages more relevant.",
          "Whichever page you read, the practical steps are similar: list your data sources, check your size against plan limits in Plan & Usage, decide on schedules and retention, and run a restore drill using the Restore Guide.",
        ],
      },
      {
        heading: "Our rules for campaigns",
        body: [
          "We do not publish invented percentages, fake deadlines or claims of scarcity. If an offer exists, its terms, eligibility and dates are stated on the relevant page. If a page shows no offer, the standard published prices apply.",
          `${OFFER_NOTE} Sales can also tell you whether a campaign applies to an existing subscription or only to new sign-ups.`,
        ],
      },
    ],
    faqs: [
      { q: "Are any discounts live today?", a: "Only offers published on a campaign page are real. If a page shows no offer, standard prices apply. Ask sales through /contact/contact-sales to confirm." },
      { q: "Do campaign pages change plan limits?", a: "No. Limits are the published ones: Free 3 databases/10 GB/3 members, Pro 15/250 GB/15, Business 30/500 GB/50, Enterprise unlimited." },
      { q: "Can I start without waiting for a campaign?", a: "Yes. The Free plan is $0, so you can set up scheduled, encrypted backups now and upgrade later." },
      { q: "Will an offer apply to my existing subscription?", a: "That depends on the terms of any published offer. Contact sales to confirm." },
    ],
    related: ["/pricing", "/pricing/free-plan", "/contact/contact-sales", "/get-started", "/features"],
  },

  {
    path: "/deals/black-friday",
    slug: "black-friday",
    title: "Black Friday",
    seoTitle: "Black Friday: Back Up Before Peak Traffic",
    description:
      "Black Friday framed around peak-season risk: protect order and customer databases before your busiest days, and see which Data Safeguard plan fits.",
    h1: "Black Friday: protect your data before the peak",
    intro:
      "For many online businesses, the busiest days of the year are also the riskiest for data. This page uses Black Friday as a prompt to harden backups before traffic spikes.",
    sections: [
      {
        heading: "Why peak season raises data risk",
        body: [
          "High-traffic periods bring last-minute deploys, schema changes for promotions, and pressure to skip checks. Those are the conditions in which a bad migration or an accidental delete is most likely, and most expensive.",
          "The cost of losing data also rises: an hour of lost orders during a peak weekend affects revenue, fulfilment and customer support all at once. A known-good, recent backup is what limits that damage.",
        ],
      },
      {
        heading: "A pre-peak backup checklist",
        body: [
          "Do the work a week or two before traffic rises, not on the day. Data Safeguard lets you set cron schedules per project, so you can tighten frequency for the busy period and relax it afterwards.",
        ],
        bullets: [
          "Confirm every order, inventory and customer database is connected (MySQL, PostgreSQL or MongoDB)",
          "Shorten the backup interval for the peak window, for example hourly instead of nightly",
          "Check that email alerts on failures reach someone who is on call",
          "Run one restore drill using the Restore Guide before the freeze",
        ],
      },
      {
        heading: "Which plan fits a peak-season store",
        body: [
          "A small shop with one database may fit the Free plan ($0, 3 databases, 10 GB). More frequent schedules mean more backups to store, so check your projected size against limits in Plan & Usage.",
          "Stores with several environments or a larger team often fit Pro ($49/mo, 15 databases, 250 GB, 15 members). Retention policies help keep peak-period backups from filling storage permanently.",
        ],
      },
      status(
        "Black Friday",
        "You do not need to wait for an offer to prepare. Start on the Free plan, tighten schedules for your busy weeks, and ask sales about upgrade timing if you expect to outgrow its limits."
      ),
    ],
    faqs: [
      offerFaq("Black Friday"),
      { q: "Should I back up more often during peak sales?", a: "As general practice, backup frequency should match how much data you can afford to lose. Many teams shorten intervals during high-traffic periods. Data Safeguard schedules are set with cron per project." },
      { q: "Will I know if a backup fails during the rush?", a: "Data Safeguard sends email alerts on failures, so make sure they go to an address someone watches during the peak." },
      { q: "Can I reduce frequency again afterwards?", a: "Yes. Schedules and retention are set per project, so you can change them back when traffic normalises." },
    ],
    related: ["/industries/backups-in-ecommerce", "/features/scheduled-hands-free-backups", "/cron/hourly-cron-schedule-for-backups", "/pricing/pro-plan", "/deals"],
  },

  {
    path: "/deals/cyber-monday",
    slug: "cyber-monday",
    title: "Cyber Monday",
    seoTitle: "Cyber Monday: Security Review for Backups",
    description:
      "Cyber Monday as a security checkpoint: review encryption, write-only credentials and access roles for your backups, and match a Data Safeguard plan.",
    h1: "Cyber Monday: a security review for your backups",
    intro:
      "The name says cyber, so this page treats the day as a reason to review backup security rather than just price. Backups hold full copies of your data and deserve the same care as production.",
    sections: [
      {
        heading: "Backups are a security asset and a target",
        body: [
          "A backup contains everything an attacker would want from your database, often in one file. If it is stored unencrypted, or the credentials used to create it are widely shared, it becomes the easiest path to your data.",
          "Reviewing backup security once a year is a sensible habit, and a fixed date in the calendar makes it more likely to happen.",
        ],
      },
      {
        heading: "What Data Safeguard provides",
        body: [
          "Backups are encrypted at rest with AES-256-GCM. Source credentials are write-only: once saved, they are not displayed back. Each organization has a dedicated, isolated database.",
          "Per-role permissions (RBAC) control who can do what, and a complete activity and audit log records changes. Together these let you answer who has access and what they did.",
        ],
      },
      {
        heading: "A one-hour review",
        body: ["Use this list as a short annual security pass over your backup setup."],
        bullets: [
          "Remove members who no longer need access in Members",
          "Check roles in Access Control follow least privilege",
          "Rotate database credentials and re-enter them as write-only secrets",
          "Scan the Audit Log for unexpected changes to schedules or retention",
        ],
      },
      status(
        "Cyber Monday",
        "If your security review shows you need SSO/SAML or contractual SLAs, those are part of the Enterprise plan, which is custom-priced. Pro ($49/mo) and Business ($199/mo) suit teams that need more members and storage."
      ),
    ],
    faqs: [
      offerFaq("Cyber Monday"),
      { q: "What encryption does Data Safeguard use?", a: "Backups are encrypted at rest with AES-256-GCM." },
      { q: "Can team members see saved database passwords?", a: "No. Credentials are write-only, so they are not shown back after being saved." },
      { q: "Which plan includes SSO/SAML?", a: "SSO/SAML is listed on the Enterprise plan. Google OAuth SSO is an area of the app; contact sales to confirm availability per plan." },
    ],
    related: ["/security", "/features/encrypted-vaults", "/features/roles-rbac-and-audit", "/glossary/write-only-credentials", "/deals"],
  },

  {
    path: "/deals/11-11-singles-day",
    slug: "11-11-singles-day",
    title: "11.11 Singles Day",
    seoTitle: "11.11 Singles Day: End Single Points of Failure",
    description:
      "A Singles Day campaign about removing single points of failure: one copy, one admin, one location. See how Data Safeguard plans help you add redundancy.",
    h1: "11.11 Singles Day: no more single points of failure",
    intro:
      "Singles Day celebrates being single, but your backups should not be. This page uses the theme to look for places where you rely on one copy, one person or one location.",
    sections: [
      {
        heading: "The single points that cause data loss",
        body: [
          "Data loss rarely comes from one dramatic event alone. It usually comes from relying on a single thing that fails: the only copy sits on the same server, only one engineer knows how restore works, or the only credential lives in one person's password manager.",
          "The widely used 3-2-1 rule, three copies on two media with one offsite, exists to remove exactly these single points.",
        ],
        bullets: [
          "One copy, stored next to the original",
          "One person who understands the backup setup",
          "One storage location or provider",
          "One untested restore procedure",
        ],
      },
      {
        heading: "Adding redundancy with Data Safeguard",
        body: [
          "Data Safeguard runs scheduled backups from MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, and the app lists storage targets including Google Drive and DigitalOcean. That gives you a copy outside the system it came from.",
          "Member invites and per-role permissions let you add a second and third person with appropriate access, so knowledge is not held by one administrator.",
        ],
      },
      {
        heading: "Which plan fits",
        body: [
          "The Free plan allows 3 members, which is enough to remove the one-admin problem for a small team. Pro raises that to 15 members and 250 GB for teams with more sources.",
          "Business ($199/mo) suits organizations that want 50 members and 30 databases under one roof with a shared audit log.",
        ],
      },
      status(
        "11.11 Singles Day",
        "A good first step that costs nothing: invite a second member today and have them run through the Restore Guide on their own."
      ),
    ],
    faqs: [
      offerFaq("11.11 Singles Day"),
      { q: "What is the 3-2-1 backup rule?", a: "It is a general guideline: keep three copies of data, on two different types of storage, with one copy offsite." },
      { q: "How many people can access my account on Free?", a: "The Free plan includes 3 members." },
      { q: "Can I control what each member can do?", a: "Yes. Data Safeguard has per-role permissions (RBAC) and an activity log of changes." },
    ],
    related: ["/learn", "/glossary/offsite-backup", "/features/roles-rbac-and-audit", "/pricing/free-plan", "/deals"],
  },

  {
    path: "/deals/christmas",
    slug: "christmas",
    title: "Christmas",
    seoTitle: "Christmas: Backups That Run While You're Away",
    description:
      "A Christmas campaign for teams heading into the holidays: make sure backups run, verify and alert while people are away, and choose the right plan.",
    h1: "Christmas: backups that keep running while the team is away",
    intro:
      "Over the holidays, fewer people watch systems. This page focuses on making sure backups run, verify and alert on their own while the office is quiet.",
    sections: [
      {
        heading: "The holiday coverage gap",
        body: [
          "During a holiday break, monitoring often falls to one person on call, or to nobody. A backup job that fails on the 23rd may not be noticed until the new year, leaving a long gap with no recoverable copy.",
          "The fix is not more effort over the break. It is making sure jobs are automated, verified and loud when they fail, before everyone logs off.",
        ],
      },
      {
        heading: "Set it up to run unattended",
        body: [
          "Data Safeguard jobs run on cron schedules and verify automatically. Email alerts on failures and storage-quota warnings tell you when something needs attention, and the weekly digest gives a summary without anyone opening the app.",
        ],
        bullets: [
          "Point failure alerts at a shared or on-call mailbox",
          "Check storage headroom in Plan & Usage so quota is not hit mid-break",
          "Confirm retention keeps enough history to cover the whole holiday",
          "Write down who restores what, and where the Restore Guide is",
        ],
      },
      {
        heading: "Which plan fits",
        body: [
          "If a holiday-length retention period pushes you past 10 GB, the Free plan will be tight; Pro offers 250 GB. Business ($199/mo) gives 500 GB and room for 50 members across teams.",
          "Enterprise is custom-priced and includes an SLA and onboarding, which matters if your organization needs contractual support commitments over holiday periods.",
        ],
      },
      status(
        "Christmas",
        "Set things up before the break rather than waiting for an offer. If you are unsure whether your storage will hold the holiday period, ask sales to talk through the published limits."
      ),
    ],
    faqs: [
      offerFaq("Christmas"),
      { q: "Will I be told if a backup fails over the holidays?", a: "Yes, Data Safeguard sends email alerts on failures. Route them to an address someone checks." },
      { q: "What is the weekly digest?", a: "It is a weekly email summary of backup activity, useful for a quick check without logging in." },
      { q: "Is support covered by an SLA?", a: "An SLA is listed on the Enterprise plan. Contact sales to confirm details." },
    ],
    related: ["/features/alerts-and-reports", "/glossary/weekly-digest", "/features/retention-control", "/pricing/enterprise-plan", "/deals"],
  },

  {
    path: "/deals/new-year",
    slug: "new-year",
    title: "New Year",
    seoTitle: "New Year: Backup Resolutions That Stick",
    description:
      "A New Year campaign about backup resolutions that last: set RPO and RTO targets, schedule restore drills, and pick a Data Safeguard plan to match.",
    h1: "New Year: backup resolutions that actually stick",
    intro:
      "Most resolutions fail because they rely on willpower. This page turns backup intentions for the year into targets and automation that do not.",
    sections: [
      {
        heading: "Turn intentions into targets",
        body: [
          "\"Back up more\" is not a goal. Recovery point objective (RPO), how much data you can afford to lose, and recovery time objective (RTO), how long you can be down, are measurable targets you can plan around.",
          "Write one RPO and one RTO for each important system. The RPO tells you how often backups should run; the RTO tells you how practised your restore needs to be.",
        ],
      },
      {
        heading: "Automate the parts people forget",
        body: [
          "Data Safeguard turns an RPO into a cron schedule per project, with retention policies and automatic verification. Once configured, the habit no longer depends on someone remembering.",
          "Scheduled reports and the weekly digest keep the year's backup activity visible, so you can check progress against your targets at each quarter.",
        ],
      },
      {
        heading: "A year of restore drills",
        body: ["A restore you have never practised will be slow when you need it. Plan drills across the year."],
        bullets: [
          "Q1: restore one database into a test environment",
          "Q2: restore a GitHub repository",
          "Q3: have a different team member follow the Restore Guide",
          "Q4: review Audit Log entries and retention against your targets",
        ],
      },
      status(
        "New Year",
        "Start the year on the Free plan ($0) and move to Pro ($49/mo) or Business ($199/mo) when your sources or team outgrow it."
      ),
    ],
    faqs: [
      offerFaq("New Year"),
      { q: "What is the difference between RPO and RTO?", a: "RPO is the maximum acceptable data loss measured in time; RTO is the maximum acceptable downtime before service is restored." },
      { q: "Can Data Safeguard send me regular reports?", a: "Yes. It supports reports, scheduled reports and a weekly digest." },
      { q: "How often should I test restores?", a: "There is no single rule, but regular drills, at least a few times a year, are common practice." },
    ],
    related: ["/glossary/recovery-point-objective-rpo", "/glossary/recovery-time-objective-rto", "/glossary/restore-testing", "/features/scheduled-hands-free-backups", "/deals"],
  },

  {
    path: "/deals/boxing-day",
    slug: "boxing-day",
    title: "Boxing Day",
    seoTitle: "Boxing Day: Unbox Your Backup Inventory",
    description:
      "A Boxing Day campaign about taking stock: inventory every database, repository and bucket you need to protect, then size a Data Safeguard plan to fit.",
    h1: "Boxing Day: take stock of what you need to protect",
    intro:
      "Boxing Day is a natural time to sort through what you have. This page applies that to data: an inventory of every source worth backing up.",
    sections: [
      {
        heading: "Why an inventory comes first",
        body: [
          "Teams often protect the main production database and forget everything else: a reporting database, a staging copy that has become critical, a GitHub organization, or an S3 bucket of uploads.",
          "You cannot choose a plan, schedule or retention period until you know what exists and how large it is. An inventory takes an afternoon and prevents surprises later.",
        ],
      },
      {
        heading: "What to list",
        body: ["For each item, note where it lives, who owns it and roughly how large it is."],
        bullets: [
          "Relational databases: MySQL and PostgreSQL",
          "Document databases: MongoDB",
          "Code: GitHub repositories",
          "Infrastructure and storage: DigitalOcean and Amazon S3",
        ],
      },
      {
        heading: "Sizing a plan from your inventory",
        body: [
          "Count your databases and estimate total backup storage including retention. Three or fewer databases under 10 GB fits Free. Up to 15 databases and 250 GB fits Pro ($49/mo). Up to 30 and 500 GB fits Business ($199/mo).",
          "If the list is larger, or includes sources not listed above, talk to sales about Enterprise, which is custom-priced and unlimited.",
        ],
      },
      status(
        "Boxing Day",
        "Bring your inventory to a sales conversation and you will get a much clearer answer about plan fit than from a calendar-based offer."
      ),
    ],
    faqs: [
      offerFaq("Boxing Day"),
      { q: "What sources does Data Safeguard support?", a: "MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3." },
      { q: "Do retention periods count toward storage?", a: "As a general rule, every backup kept counts toward storage, so longer retention needs more space. Plan & Usage shows your usage." },
      { q: "What if a source isn't listed?", a: "Only the listed sources are published. Contact sales to confirm anything else." },
    ],
    related: ["/integrations", "/pricing", "/features/retention-control", "/glossary/storage-quota", "/deals"],
  },

  {
    path: "/deals/year-end-clearance",
    slug: "year-end-clearance",
    title: "Year-End Clearance",
    seoTitle: "Year-End: Plan Next Year's Backup Budget",
    description:
      "A year-end campaign for budget planning: use published Data Safeguard prices to forecast next year's backup spend and decide when to upgrade plans.",
    h1: "Year-end: plan next year's backup budget",
    intro:
      "Clearance season is also budget season. This page helps you use published prices to plan backup spend for the coming year, without guessing.",
    sections: [
      {
        heading: "Budgeting with published prices",
        body: [
          "Data Safeguard's plan prices are published: Free $0, Pro $49 per month, Business $199 per month, and Enterprise custom. That makes annual forecasting straightforward for the first three tiers.",
          "Twelve months of Pro is $588 and twelve months of Business is $2,388 at the published monthly rates. Enterprise needs a quote from sales.",
        ],
      },
      {
        heading: "Forecast growth as well as today's size",
        body: [
          "Budget for where you expect to be at the end of next year. Estimate growth in databases, storage and team members, since each plan has limits on all three.",
        ],
        bullets: [
          "Databases: Free 3, Pro 15, Business 30, Enterprise unlimited",
          "Storage: 10 GB, 250 GB, 500 GB, unlimited",
          "Members: 3, 15, 50, unlimited",
        ],
      },
      {
        heading: "Use reports to justify the line item",
        body: [
          "Finance teams ask what a budget line buys. Data Safeguard's reports, scheduled reports and Backup History give you a record of jobs run and verified, and the Audit Log shows who changed what.",
          "Pair that with your RPO and RTO targets to explain the risk the spend reduces.",
        ],
      },
      status(
        "year-end",
        "If your budget process needs a formal quote or procurement paperwork, contact sales; we will not publish terms on this page that have not been issued."
      ),
    ],
    faqs: [
      offerFaq("year-end"),
      { q: "Is annual billing available?", a: "Only monthly prices are published. Contact sales to confirm billing options." },
      { q: "How do I see current usage?", a: "Plan & Usage in the app shows usage against your plan limits." },
      { q: "Can I get a quote for Enterprise?", a: "Yes. Enterprise is custom-priced; contact sales." },
    ],
    related: ["/pricing", "/pricing/business-plan", "/features/alerts-and-reports", "/use-cases/backups-for-engineering-leaders", "/deals"],
  },

  {
    path: "/deals/easter",
    slug: "easter",
    title: "Easter",
    seoTitle: "Easter: Hunt Down Your Hidden Data",
    description:
      "An Easter campaign about finding hidden data: forgotten databases, side repositories and orphaned buckets. Bring them under scheduled, encrypted backup.",
    h1: "Easter: hunt down the data you forgot about",
    intro:
      "Every organization has data hidden in places nobody remembers. This page turns the Easter egg hunt into a search for unprotected sources.",
    sections: [
      {
        heading: "Where hidden data tends to live",
        body: [
          "Shadow data builds up quietly: a database spun up for a prototype that became a customer feature, a repository forked by a contractor, or a bucket created for a one-off export that still holds live files.",
          "None of it appears in the official backup plan, which means none of it is recoverable if lost.",
        ],
        bullets: [
          "Prototype or staging databases now used by real users",
          "Repositories outside your main GitHub organization",
          "Object storage buckets created by scripts",
          "Droplets running a database nobody documented",
        ],
      },
      {
        heading: "Bring found data under management",
        body: [
          "Once found, connect each source to a Data Safeguard project with its own schedule and retention. Projects keep unrelated data separate and make ownership clear.",
          "Write-only credentials mean you can add a source without circulating its password, and the Audit Log records who connected it.",
        ],
      },
      {
        heading: "Which plan fits",
        body: [
          "If the hunt turns up more than three databases, you will need more than the Free plan. Pro covers 15 databases and Business covers 30.",
          "Check total size too: forgotten data is often larger than expected.",
        ],
      },
      status(
        "Easter",
        "Run the hunt first. Knowing how many sources you found makes it easy to tell whether Free is enough or whether to ask sales about an upgrade."
      ),
    ],
    faqs: [
      offerFaq("Easter"),
      { q: "Can I back up DigitalOcean resources?", a: "Yes, DigitalOcean is a listed source, and also appears as a storage target in the app." },
      { q: "How do I keep found data separate?", a: "Use separate projects, each with its own cron schedule and retention policy." },
      { q: "Will connecting a source expose its password to my team?", a: "No. Credentials are write-only and are not shown back after saving." },
    ],
    related: ["/integrations/digitalocean", "/integrations/amazon-s3", "/glossary/project-workspace", "/integrations/github", "/deals"],
  },

  {
    path: "/deals/valentines-day",
    slug: "valentines-day",
    title: "Valentine's Day",
    seoTitle: "Valentine's Day: Build Trust With Customers",
    description:
      "A Valentine's Day campaign about customer trust: show the people who rely on you that their data is backed up, encrypted and recoverable.",
    h1: "Valentine's Day: show customers you care about their data",
    intro:
      "The people who use your product trust you with their data. This page looks at backups as part of that relationship, and how to talk about them honestly.",
    sections: [
      {
        heading: "Data protection is part of the relationship",
        body: [
          "Customers rarely ask about backups until something goes wrong. When it does, how quickly and completely you recover shapes whether they stay.",
          "Being able to say clearly how their data is protected, before they ask, builds confidence in a way marketing copy cannot.",
        ],
      },
      {
        heading: "Facts you can share",
        body: [
          "If you use Data Safeguard, you can describe verified facts accurately: scheduled, automatically verified backups; AES-256-GCM encryption at rest; write-only credentials; and a dedicated, isolated database per organization.",
          "Avoid overstating. Describe your own recovery targets and practices, and do not claim certifications or guarantees you do not hold.",
        ],
      },
      {
        heading: "Answering security questionnaires",
        body: ["Larger customers often send questionnaires. Data Safeguard features help with common questions."],
        bullets: [
          "Who can access backups: per-role permissions and Members",
          "What changed and when: the activity and audit log",
          "How backups are protected: encryption at rest",
          "How restores work: the Restore Guide and Downloads",
        ],
      },
      status(
        "Valentine's Day",
        "Teams answering enterprise customer reviews often fit Business ($199/mo) or Enterprise (custom, with SSO/SAML and SLA). Ask sales which fits your customers' requirements."
      ),
    ],
    faqs: [
      offerFaq("Valentine's Day"),
      { q: "Can I tell customers Data Safeguard is certified?", a: "No certifications are claimed. Describe only the verified features and your own practices." },
      { q: "Is each organization's data kept separate?", a: "Yes. Each organization has a dedicated, isolated database." },
      { q: "What should I say about recovery times?", a: "State your own tested recovery targets, based on restore drills, rather than general promises." },
    ],
    related: ["/trust", "/security", "/features/tenant-isolation", "/use-cases/backups-for-saas-platforms", "/deals"],
  },

  {
    path: "/deals/summer-sale",
    slug: "summer-sale",
    title: "Summer Sale",
    seoTitle: "Summer: Backups for Small, Stretched Teams",
    description:
      "A summer campaign for stretched teams: keep backups covered through holiday rotas and staff absences, with alerts, digests and shared access.",
    h1: "Summer: keep backups covered when the team is thin",
    intro:
      "Summer holidays spread a team across rotas and time zones. This page focuses on keeping backup responsibility covered when the usual owner is away.",
    sections: [
      {
        heading: "When the owner is on holiday",
        body: [
          "In many teams, one person quietly owns backups. When they take two weeks off, nobody else knows where alerts go, how retention is set, or how to restore.",
          "Summer is a good time to fix that, because the risk is visible on the leave calendar.",
        ],
      },
      {
        heading: "Spreading responsibility safely",
        body: [
          "Invite cover staff as members and give them a role that matches what they need to do. RBAC lets you grant restore-related access without handing over full administration.",
          "The Audit Log records actions taken while the owner was away, so they can catch up on return.",
        ],
        bullets: [
          "Add at least one backup deputy",
          "Route failure alerts to a shared address",
          "Share the Restore Guide link in your handover notes",
        ],
      },
      {
        heading: "Which plan fits",
        body: [
          "Free covers 3 members, which may be enough for a primary owner and two deputies. Pro allows 15 members for larger rotas.",
          "Business allows 50 members, which suits organizations with several teams sharing one account.",
        ],
      },
      status(
        "summer",
        "Before the first holiday starts, invite a deputy and test that alerts reach them. That costs nothing on any plan."
      ),
    ],
    faqs: [
      offerFaq("summer"),
      { q: "Can I give someone restore access without admin rights?", a: "Data Safeguard has per-role permissions. Contact sales to confirm exactly which actions each role covers." },
      { q: "How do I see what happened while I was away?", a: "Check the activity and audit log, and Backup History." },
      { q: "How many members does each plan allow?", a: "Free 3, Pro 15, Business 50, Enterprise unlimited." },
    ],
    related: ["/features/roles-rbac-and-audit", "/glossary/member-invite", "/features/alerts-and-reports", "/use-cases/backups-for-devops-teams", "/deals"],
  },

  {
    path: "/deals/back-to-business",
    slug: "back-to-business",
    title: "Back to Business",
    seoTitle: "Back to Business: Restart With a Restore Drill",
    description:
      "A back-to-business campaign for teams returning after a break: check what changed, review backup history and run a restore drill before new work begins.",
    h1: "Back to business: restart with a restore drill",
    intro:
      "When a team returns after a quiet period, it is easy to assume everything kept working. This page offers a short return-to-work check for backups.",
    sections: [
      {
        heading: "Things drift while you are away",
        body: [
          "Schemas change, new services launch, credentials rotate and storage fills. A backup setup that was correct before a break can be incomplete after it.",
          "A structured check on the first days back catches drift before the busy season makes it harder.",
        ],
      },
      {
        heading: "A return-to-work check",
        body: ["Work through these in order."],
        bullets: [
          "Read Backup History for failed or skipped jobs",
          "Review alert emails and storage-quota warnings you missed",
          "Confirm new databases or repositories were added to projects",
          "Run a restore drill using the Restore Guide",
        ],
      },
      {
        heading: "Why the restore drill matters most",
        body: [
          "Backup verification confirms a job completed. A restore drill confirms your team can actually get data back, in a usable state, in the time you expect.",
          "Use the Downloads area or the Restore Guide to restore into a test environment, and record how long it took against your RTO.",
        ],
      },
      status(
        "back-to-business",
        "If the check shows you need more databases, storage or members than your current plan allows, compare Pro ($49/mo) and Business ($199/mo) and ask sales about timing."
      ),
    ],
    faqs: [
      offerFaq("back-to-business"),
      { q: "Are backups verified automatically?", a: "Yes. Data Safeguard jobs run and verify automatically." },
      { q: "Where can I see failed jobs?", a: "In Backup History, and through email alerts on failures." },
      { q: "What is a restore drill?", a: "A practice restore into a non-production environment to confirm data can be recovered and to measure how long it takes." },
    ],
    related: ["/glossary/restore-testing", "/glossary/backup-verification", "/product", "/how-it-works", "/deals"],
  },

  {
    path: "/deals/spring-sale",
    slug: "spring-sale",
    title: "Spring Sale",
    seoTitle: "Spring Clean Your Backups and Retention",
    description:
      "A spring campaign for a backup spring clean: prune old copies, tidy retention policies, remove stale members and right-size your Data Safeguard plan.",
    h1: "Spring: give your backups a spring clean",
    intro:
      "Backups accumulate clutter: copies nobody needs, projects for retired services and members who left. This page is a spring clean for all of it.",
    sections: [
      {
        heading: "What clutter costs you",
        body: [
          "Keeping every backup forever uses storage and can push you toward plan limits sooner than necessary. Retaining data longer than needed can also create privacy obligations.",
          "Stale projects and members add noise to reports and widen access without benefit.",
        ],
      },
      {
        heading: "Tidy retention",
        body: [
          "Retention policies in Data Safeguard are set per project. Review each one: keep what your recovery and record-keeping needs require, and let older copies age out.",
          "Many teams use a rotation pattern such as grandfather-father-son: frequent recent copies, fewer weekly ones and a small number of monthly ones.",
        ],
      },
      {
        heading: "Tidy access and projects",
        body: ["A short list for the rest of the clean-up."],
        bullets: [
          "Remove members who have left or changed roles",
          "Archive or delete projects for retired services",
          "Check roles in Access Control still match responsibilities",
          "Review Plan & Usage after pruning: you may need a smaller plan than you thought",
        ],
      },
      status(
        "spring",
        "A spring clean can show you are on a larger plan than you need, or that you are about to outgrow your current one. Either way, Plan & Usage gives you the numbers to discuss with sales."
      ),
    ],
    faqs: [
      offerFaq("spring"),
      { q: "Can I set different retention per project?", a: "Yes. Retention policies are set per project." },
      { q: "What is GFS rotation?", a: "Grandfather-father-son is a common rotation scheme that keeps daily, weekly and monthly backups for different lengths of time." },
      { q: "Will I be warned before reaching storage limits?", a: "Yes. Data Safeguard sends storage-quota warnings by email." },
    ],
    related: ["/features/retention-control", "/glossary/gfs-rotation", "/glossary/pruning", "/glossary/retention-policy", "/deals"],
  },

  {
    path: "/deals/anniversary",
    slug: "anniversary",
    title: "Anniversary",
    seoTitle: "Anniversary: Review a Year of Backup History",
    description:
      "An anniversary campaign for an annual review: use backup history, audit logs and reports to look back on a year of data protection and plan the next.",
    h1: "Anniversary: look back on a year of backups",
    intro:
      "Anniversaries invite reflection. This page uses that to run an annual review of your backup history and decide what to change.",
    sections: [
      {
        heading: "Why an annual review helps",
        body: [
          "Day to day, backups are judged by whether last night's job succeeded. Once a year it is worth asking bigger questions: did we meet our recovery targets, did we restore when needed, and did the setup keep pace with the business?",
          "The answers usually point to one or two changes that matter more than any routine tweak.",
        ],
      },
      {
        heading: "Data you can review",
        body: ["Data Safeguard records several things that support an annual look back."],
        bullets: [
          "Backup History: jobs run and their outcomes",
          "Audit Log: who changed schedules, retention, members and access",
          "Reports and scheduled reports",
          "Plan & Usage: storage and database growth",
        ],
      },
      {
        heading: "Questions to answer",
        body: [
          "How many failures were there, and how fast were they fixed? Did any restores happen, and how long did they take? Which sources were added, and are any still missing?",
          "Write down the answers and set two or three goals for the next year.",
        ],
      },
      status(
        "anniversary",
        "If the review shows growth beyond your plan, compare published limits for Pro, Business and Enterprise and talk to sales before you hit them."
      ),
    ],
    faqs: [
      offerFaq("anniversary"),
      { q: "Does Data Safeguard keep an audit trail?", a: "Yes. It keeps a complete activity and audit log." },
      { q: "Can I schedule reports?", a: "Yes. Reports and scheduled reports are supported." },
      { q: "Is this about Data Safeguard's own anniversary?", a: "No company dates are published here. The page is about reviewing your own year of backups." },
    ],
    related: ["/features/alerts-and-reports", "/glossary/audit-log", "/use-cases/backups-and-audit-preparation", "/glossary/mean-time-to-recovery-mttr", "/deals"],
  },

  {
    path: "/deals/founders-day",
    slug: "founders-day",
    title: "Founders' Day",
    seoTitle: "Founders' Day: Backup Basics for Founders",
    description:
      "A Founders' Day campaign for non-specialist founders: the backup decisions you own, the questions to ask your team and the plan that fits your stage.",
    h1: "Founders' Day: the backup decisions founders own",
    intro:
      "Founders do not need to configure backups themselves, but they do own the risk. This page sets out the decisions and questions that sit with the person in charge.",
    sections: [
      {
        heading: "Decisions that are yours",
        body: [
          "Your engineers can choose tools and schedules. What they cannot decide alone is how much data loss and downtime the business can tolerate. Those are business decisions.",
          "Set recovery targets in plain terms, such as 'we can lose at most an hour of orders', and let the team turn them into schedules.",
        ],
      },
      {
        heading: "Questions to ask your team",
        body: ["Ask these once, and again whenever the product changes significantly."],
        bullets: [
          "Which data sources are backed up, and which are not?",
          "When did we last restore successfully?",
          "Who gets told if a backup fails?",
          "Who can access backups, and how is that recorded?",
        ],
      },
      {
        heading: "Where Data Safeguard fits",
        body: [
          "Data Safeguard gives those answers a home: projects with schedules and retention, Backup History, email alerts, RBAC and an audit log. You can read the state of things without a technical deep dive.",
          "Most early companies start on Free ($0) and move to Pro ($49/mo) as the team and data grow.",
        ],
      },
      status(
        "Founders' Day",
        "If you are planning around a funding round or a large customer deal, ask sales which plan suits the commitments you expect to make."
      ),
    ],
    faqs: [
      offerFaq("Founders' Day"),
      { q: "Do I need technical skills to use Data Safeguard?", a: "Someone needs the connection details for your sources. After that, schedules, retention and history are managed in the app." },
      { q: "Is this tied to a founding date?", a: "No. The page is for founders of any company, not a company anniversary." },
      { q: "What is the cheapest way to start?", a: "The Free plan costs $0 and includes 3 databases, 10 GB and 3 members." },
    ],
    related: ["/use-cases/backups-for-startups", "/use-cases/backups-for-engineering-leaders", "/glossary/recovery-point-objective-rpo", "/pricing/free-plan", "/deals"],
  },

  {
    path: "/deals/flash-sale",
    slug: "flash-sale",
    title: "Flash Sale",
    seoTitle: "Flash Sale: Get Protected in an Afternoon",
    description:
      "A flash campaign about speed of setup, not pressure to buy: connect a first source, schedule a backup and verify a restore in a single afternoon.",
    h1: "Flash: get your first backup running in an afternoon",
    intro:
      "Flash sales are about speed. We apply that to setup rather than pressure: how to go from nothing to a verified backup quickly.",
    sections: [
      {
        heading: "A note on urgency",
        body: [
          "We do not use countdown timers or claims that an offer is about to vanish. A backup decision made under pressure is rarely a good one.",
          "The urgency that matters is your own exposure: every day without a tested backup is a day you cannot recover from a mistake.",
        ],
      },
      {
        heading: "An afternoon plan",
        body: ["This is a realistic sequence for one source."],
        bullets: [
          "Create an organization and a project",
          "Connect your most important database or repository; credentials are saved write-only",
          "Set a cron schedule and retention policy",
          "Let the first job run and verify, then check Backup History",
          "Follow the Restore Guide once into a test environment",
        ],
      },
      {
        heading: "Which plan to start on",
        body: [
          "For a first source, Free ($0) is usually the right start. You can add the next sources once the first is working.",
          "If you already know you need more than 3 databases or 10 GB, Pro ($49/mo) avoids an upgrade later the same week.",
        ],
      },
      status(
        "flash",
        "If an offer appears here, it will show its terms and dates plainly. Until then, start your afternoon on the Free plan."
      ),
    ],
    faqs: [
      offerFaq("flash"),
      { q: "How long does setup take?", a: "It depends on your sources, but connecting one source and setting a schedule is a short task for someone who has the connection details." },
      { q: "Do I need a credit card for Free?", a: "The site states no credit card is required for the Free plan." },
      { q: "Will you pressure me with deadlines?", a: "No. We do not publish invented deadlines or countdowns." },
    ],
    related: ["/get-started", "/how-it-works", "/features/scheduled-hands-free-backups", "/cron/daily-backup-at-2-am-cron", "/deals"],
  },

  {
    path: "/deals/lifetime-deal",
    slug: "lifetime-deal",
    title: "Lifetime Deal",
    seoTitle: "Lifetime Deal: What Long-Term Value Means",
    description:
      "A lifetime-deal page that explains what long-term value in backups really means: retention, restorability and a plan you can grow into over time.",
    h1: "Lifetime deal: thinking about backups for the long term",
    intro:
      "No lifetime deal is published for Data Safeguard. This page explains what long-term value in a backup service actually depends on, and how to plan for it.",
    sections: [
      {
        heading: "What we can and cannot say",
        body: [
          "Data Safeguard's published pricing is monthly: Free $0, Pro $49, Business $199, and Enterprise custom. No one-time lifetime price has been published.",
          `${OFFER_NOTE} If you have seen a lifetime offer elsewhere, confirm it with sales before acting on it.`,
        ],
      },
      {
        heading: "Long-term value in backups",
        body: [
          "The value of a backup service over years comes from whether you can restore when needed, not from the purchase price. That depends on retention, verification and practised restores.",
          "Long retention lets you recover from problems discovered late, such as silent data corruption noticed months after it began.",
        ],
      },
      {
        heading: "Planning for growth",
        body: ["A long-term plan should expect change."],
        bullets: [
          "Data grows, so watch storage in Plan & Usage",
          "Teams grow, so plan member counts and roles",
          "Sources change, so review projects regularly",
          "Requirements change, such as SSO/SAML on Enterprise",
        ],
      },
      {
        heading: "How to act now",
        body: [
          "Start on the plan that fits today and move up when limits require it. The published tiers give you a clear path from Free to Enterprise.",
          "For long-term commitments or procurement questions, contact sales.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a lifetime deal?", a: `No lifetime deal is published. ${OFFER_NOTE}` },
      { q: "Why does long retention matter?", a: "Some problems, such as data corruption, are found long after they start. Longer retention increases the chance a clean copy exists." },
      { q: "Can I change plans later?", a: "Plans are tiered by limits. Contact sales to confirm how upgrades and downgrades work." },
      { q: "Are longer contracts available?", a: "Only monthly prices and custom Enterprise pricing are published. Contact sales to confirm." },
    ],
    related: ["/pricing", "/glossary/data-corruption", "/features/retention-control", "/pricing/enterprise-plan", "/deals"],
  },

  {
    path: "/deals/startup-and-small-business",
    slug: "startup-and-small-business",
    title: "Startup and Small Business",
    seoTitle: "Startup Backups That Protect Your Runway",
    description:
      "A startup and small business campaign about runway: protect your data on a $0 plan first, then step up to paid limits only when the business needs it.",
    h1: "Startups and small businesses: protect data, protect runway",
    intro:
      "Every dollar of runway counts, and so does every row of customer data. This page shows how to cover both without overspending.",
    sections: [
      {
        heading: "The runway trade-off",
        body: [
          "Small companies often delay backup spending because it does not ship features. But a serious data loss can cost far more runway than any subscription, in rebuild time and lost customers.",
          "The answer is to start protection at zero cost and pay only when limits are actually reached.",
        ],
      },
      {
        heading: "Start at $0",
        body: [
          "The Free plan includes 3 databases, 10 GB storage and 3 members, with scheduled backups, encryption at rest and failure alerts. The site states no credit card is required.",
          "For many early teams that covers a production database, a staging database and a key repository.",
        ],
      },
      {
        heading: "When to pay",
        body: ["Upgrade when a real limit is reached, not before."],
        bullets: [
          "More than 3 databases or 10 GB: Pro at $49/mo",
          "More than 15 people need access: Business at $199/mo",
          "Customers require SSO/SAML or an SLA: Enterprise, custom",
        ],
      },
      status(
        "startup and small business",
        "If you are in an accelerator or startup programme and expect special terms, ask sales directly; no programme terms are published here."
      ),
    ],
    faqs: [
      offerFaq("startup"),
      { q: "What does the Free plan include?", a: "3 databases, 10 GB of storage and 3 members at $0 per month." },
      { q: "How do I know when I'm near a limit?", a: "Plan & Usage shows usage, and storage-quota warnings arrive by email." },
      { q: "Is there a startup programme?", a: "None is published. Contact sales to confirm." },
    ],
    related: ["/use-cases/backups-for-startups", "/use-cases/backups-for-side-projects", "/pricing/free-plan", "/pricing/pro-plan", "/deals"],
  },

  {
    path: "/deals/world-productivity-day",
    slug: "world-productivity-day",
    title: "World Productivity Day",
    seoTitle: "Productivity Day: Hand Off Backup Busywork",
    description:
      "A productivity campaign about removing backup busywork: replace manual scripts and checks with scheduled, verified jobs, alerts and a weekly digest.",
    h1: "World Productivity Day: stop doing backups by hand",
    intro:
      "Manual backup work is repetitive and easy to forget. This page looks at the busywork you can hand to automation and the time it frees.",
    sections: [
      {
        heading: "The hidden cost of manual backups",
        body: [
          "Running dumps by hand, copying files to storage, checking logs and deleting old copies take small amounts of time that add up. They also depend on someone remembering, which is where gaps appear.",
          "Engineers' time is better spent on the product, with backups running in the background.",
        ],
      },
      {
        heading: "What to automate",
        body: ["Data Safeguard covers the repetitive parts."],
        bullets: [
          "Running jobs: cron schedules per project",
          "Checking jobs: automatic verification",
          "Cleaning up: retention policies",
          "Watching: email alerts on failures and a weekly digest",
        ],
      },
      {
        heading: "What to keep human",
        body: [
          "Automation does not replace judgement. Setting recovery targets, choosing retention and practising restores still need people.",
          "Spend the time you save on a quarterly restore drill rather than daily log checks.",
        ],
      },
      status(
        "World Productivity Day",
        "Replacing one manual script with a scheduled project is a good first step and works on the Free plan."
      ),
    ],
    faqs: [
      offerFaq("World Productivity Day"),
      { q: "Can I replace my cron-based backup scripts?", a: "Data Safeguard uses cron expressions for schedules per project, so existing timings can usually be carried over." },
      { q: "Do I still need to check logs?", a: "Jobs verify automatically and failures trigger email alerts, so routine log checks are less necessary. Review Backup History periodically." },
      { q: "What is still manual?", a: "Choosing targets and retention, and practising restores." },
    ],
    related: ["/cron/cron-syntax-reference-for-backups", "/glossary/cron-expression", "/features/scheduled-hands-free-backups", "/use-cases/backups-for-database-administrators", "/deals"],
  },

  {
    path: "/deals/halloween",
    slug: "halloween",
    title: "Halloween",
    seoTitle: "Halloween: Data Loss Horror Stories to Avoid",
    description:
      "A Halloween campaign on common data loss scenarios such as ransomware, dropped tables and silent corruption, and the backup habits that defend against each.",
    h1: "Halloween: the data loss scenarios worth fearing",
    intro:
      "Halloween is about facing fears. This page walks through common data loss scenarios, described in general terms, and the habits that limit their damage.",
    sections: [
      {
        heading: "The dropped table",
        body: [
          "A command meant for staging runs against production. It is one of the most common causes of data loss and takes seconds.",
          "Defence: frequent scheduled backups, so the most recent copy is close in time, and a practised restore so recovery is quick.",
        ],
      },
      {
        heading: "Ransomware",
        body: [
          "Ransomware encrypts data and often targets backups too. Backups reachable with the same credentials as production can be affected.",
          "Defence: keep copies offsite and separated from production access. Data Safeguard's write-only credentials and RBAC limit who can reach backup configuration, and the audit log records changes.",
        ],
      },
      {
        heading: "Silent corruption",
        body: [
          "Sometimes data is damaged slowly and nobody notices for weeks. If retention is short, every remaining backup contains the damage.",
          "Defence: retention long enough to reach back before problems are typically found, plus verification and periodic restore tests.",
        ],
        bullets: [
          "Keep some older copies through a rotation scheme",
          "Restore and check data, as well as job status",
        ],
      },
      status(
        "Halloween",
        "None of these defences require waiting for an offer. Free covers a small setup; Pro and Business add room for longer retention and more sources."
      ),
    ],
    faqs: [
      offerFaq("Halloween"),
      { q: "Does Data Safeguard prevent ransomware?", a: "No product claim of ransomware prevention is made. Encrypted, access-controlled backups stored separately from production are a general defence that helps recovery." },
      { q: "How do I recover from a dropped table?", a: "Restore from the most recent backup using the Restore Guide. How much is lost depends on your backup frequency." },
      { q: "How long should I keep backups?", a: "Long enough to cover how late problems are typically discovered, balanced against storage and data-retention obligations." },
    ],
    related: ["/glossary/ransomware", "/glossary/data-corruption", "/glossary/data-loss", "/glossary/offsite-backup", "/deals"],
  },

  {
    path: "/deals/secret-deal",
    slug: "secret-deal",
    title: "Secret Deal",
    seoTitle: "Secret Deal: Tailored Terms, Asked Openly",
    description:
      "There is no hidden discount behind this page. Learn how to ask sales openly about tailored terms for larger or unusual backup needs and Enterprise plans.",
    h1: "The secret deal: ask, and we will answer openly",
    intro:
      "The only secret here is that there is no secret. This page explains how to ask about tailored terms when your needs do not fit the published plans.",
    sections: [
      {
        heading: "No hidden prices",
        body: [
          "Data Safeguard publishes its standard prices: Free $0, Pro $49/mo, Business $199/mo and Enterprise custom. We do not hide lower prices behind codes on this page.",
          `${OFFER_NOTE}`,
        ],
      },
      {
        heading: "When tailored terms make sense",
        body: ["Custom conversations are normal when needs fall outside the published tiers."],
        bullets: [
          "More than 30 databases or 500 GB of storage",
          "More than 50 members",
          "SSO/SAML, an SLA or onboarding support",
          "Procurement requirements such as specific paperwork",
        ],
      },
      {
        heading: "How to ask",
        body: [
          "Contact sales with your inventory of sources, current and expected storage, number of members and any security or procurement requirements.",
          "The clearer your numbers, the more precise the answer. Sales will tell you what applies, including whether any active campaign is relevant.",
        ],
      },
      {
        heading: "What you will not get from us",
        body: [
          "We will not give you a price that expires in an hour, a code that only works if you sign today, or a claim that others are about to take your place.",
          "If an offer exists, it will be stated in writing with its terms.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a secret discount code?", a: `No. ${OFFER_NOTE}` },
      { q: "Can pricing be customised?", a: "Enterprise is custom-priced. For other plans, contact sales to confirm." },
      { q: "What should I send sales?", a: "Your sources, storage size, member count and any SSO, SLA or procurement requirements." },
      { q: "Where do I contact sales?", a: "Use /contact/contact-sales." },
    ],
    related: ["/contact/contact-sales", "/pricing/enterprise-plan", "/pricing/business-plan", "/pricing", "/deals"],
  },
];
