import type { SitePage } from "../types";

const LIVE_APP = "https://app.datasafeguard.ullaa.com";
const SOURCES = "MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3 and Google Drive";

const basePages: SitePage[] = [
  // ───────────────────────────── BUSINESS ─────────────────────────────
  {
    path: "/ecosystem/business-ecosystem/partners",
    slug: "partners",
    title: "Partners",
    seoTitle: "Planned Partner Hub",
    description: "partners.datasafeguard is a planned partner management site, not live yet. Learn what it will hold and how to start a partnership conversation today.",
    h1: "a planned home for partner management",
    intro: "partners.datasafeguard is a planned destination and is not live. It is intended to become the place where organizations that work alongside Data Safeguard manage that relationship. Until it launches, the partner pages on this site and a direct conversation with the team cover the same ground, and the working product remains at " + LIVE_APP + ".",
    sections: [
      {
        heading: "Status: planned, not live",
        body: [
          "There is no partner portal running at partners.datasafeguard today. The name appears on the ecosystem map because Data Safeguard expects partner work to grow to the point where a dedicated site makes sense, but nothing behind that hostname is available, and no partner logins, dashboards or downloads exist there. If you see a page claiming to be the Data Safeguard partner portal at that address, treat it with caution and confirm through the contact routes on this site.",
          "We are deliberately not publishing a launch date. A date would be a promise we cannot yet support, and partners plan their own work around such promises. When the site goes live, this page will be updated to say so, and the existing /partners pages will link to it directly rather than describing it in the future tense."
        ]
      },
      {
        heading: "What partner management is meant to cover",
        body: [
          "Partner management, in the sense this site is planned for, means the ongoing administration of a working relationship rather than the first conversation. Typical contents of such a site are a record of the partnership itself, shared materials that describe the product accurately, a way to raise questions with a named contact, and a place to see changes that affect partners before they reach customers.",
          "For Data Safeguard specifically, the material partners need is mostly product truth: what the platform backs up, how tenant isolation works, what each plan includes and where the limits sit. Those facts already exist in public form on this site, which is why the gap left by the missing portal is smaller than it might appear.",
          "What a portal would add is continuity: one signed-in place where a partner does not have to rediscover the same pages each time. That convenience is the reason for the plan, and it is also why we would rather wait than launch an empty shell."
        ],
        bullets: [
          "A single reference point for each partnership",
          "Accurate, current product descriptions for partner use",
          "A clear route to a named contact at Data Safeguard",
          "Advance notice of changes that affect partners"
        ]
      },
      {
        heading: "What partners can use today",
        body: [
          "The /partners section of this site explains the partner programme as it stands. /partners/become-a-partner describes how to start, and /partners/find-a-partner explains how customers can be connected with someone who can help. For a direct conversation, /contact/partnership-enquiries is the route that reaches the right people, and it should be your first stop rather than any unofficial address.",
          "Product facts partners commonly need are already public. /integrations lists the verified sources and destinations: " + SOURCES + ". /pricing sets out the four plans: Free at $0, Pro at $49 a month, Business at $199 a month and Enterprise on custom terms. /security explains encryption, isolation and access control in plain terms that can be repeated to a customer without embellishment."
        ]
      },
      {
        heading: "How the product shapes partner work",
        body: [
          "Data Safeguard is multi-tenant: each customer organization has its own projects, members, access control and audit log in the application at " + LIVE_APP + ". That structure matters to partners because it means a customer's data and settings stay inside that customer's organization. A partner advising a customer works with them, not around them, and the customer remains in control of who is invited as a member.",
          "The Restore Guide, Backup History and Audit Log in the app are the areas a partner is most likely to walk a customer through. They show what has been backed up, when, and who did what. A partner who understands those three screens can answer most of the questions a new customer asks in the first week, without needing anything from a portal.",
          "This is also why we emphasise honest description. A partner who promises features the product does not have, such as point-in-time recovery or regions, creates problems for the customer and for us. The public pages are the source to quote."
        ]
      },
      {
        heading: "What will change when the site launches",
        body: [
          "When partners.datasafeguard goes live, the intent is that partners who are already working with Data Safeguard will be told directly how to access it, rather than having to find it. The contact you already have through /contact/partnership-enquiries is the relationship that carries over, so starting that conversation now is not wasted effort.",
          "The public pages under /partners will remain. A portal complements public information; it does not replace it. Customers should still be able to read what the partner programme is without signing in to anything, and anyone evaluating Data Safeguard should see the same product facts a partner sees."
        ]
      }
    ],
    faqs: [
      { q: "Is partners.datasafeguard live?", a: "No. It is a planned destination for partner management and nothing is running at that address yet. Use the /partners pages and /contact/partnership-enquiries on this site, and sign in to the product only at " + LIVE_APP + "." },
      { q: "How do I become a partner now?", a: "Start at /partners/become-a-partner, which explains the current process, then use /contact/partnership-enquiries to open a conversation. You do not need the planned portal to begin working with Data Safeguard." },
      { q: "Will there be partner pricing or discounts on the portal?", a: "No partner discounts are published, and we will not describe any here. The only published prices are the four plans on /pricing. Ask through the partnership enquiry route if you want to discuss commercial terms." },
      { q: "Which product facts can partners quote to customers?", a: "Anything on the public pages: the verified integrations (" + SOURCES + "), the plan limits on /pricing, and the controls described on /security. Please do not describe features those pages do not list." },
      { q: "Will I be told when the portal launches?", a: "That is the intent. Partners already in contact will hear directly, and this page will be updated to show the site is live and link to it." }
    ],
    related: ["/partners", "/partners/become-a-partner", "/contact/partnership-enquiries", "/ecosystem/business-ecosystem", "/integrations"]
  },
  {
    path: "/ecosystem/business-ecosystem/vendors",
    slug: "vendors",
    title: "Vendors",
    seoTitle: "Planned Vendor Registration",
    description: "vendors.datasafeguard is a planned supplier registration site and is not live. See what it is meant for and how suppliers can engage with Data Safeguard now.",
    h1: "planned vendor registration",
    intro: "vendors.datasafeguard is a planned destination, not a live site. It is intended to give suppliers a structured way to register with Data Safeguard. Until it exists, suppliers should use the vendor pages on this site, which describe the requirements and policies that registration would ask about.",
    sections: [
      {
        heading: "This is the supplier side, not the customer side",
        body: [
          "It is easy to confuse a vendor site with a customer site, so it is worth being precise. vendors.datasafeguard is meant for organizations that supply goods or services to Data Safeguard. It is not for customers buying the backup platform, and it is not where you sign in to manage backups. Customers use the application at " + LIVE_APP + " and the commercial routes such as /contact/contact-sales.",
          "Being clear about this boundary also helps with safety. A supplier registration form typically asks for company and payment details. Because the planned site is not live, any request for such details claiming to come from vendors.datasafeguard should be verified through /contact before you respond."
        ]
      },
      {
        heading: "Status of the registration site",
        body: [
          "Nothing is running at vendors.datasafeguard. There is no registration form, supplier login or document upload behind that name today. The entry on the ecosystem map records an intention, and the purpose given for it is vendor registration: collecting the information a company needs before it can work with a new supplier.",
          "No launch date is published. When the site is ready, this page will say so and link to it. Until then, the honest answer to \"where do I register as a vendor?\" is that registration starts with a conversation, using the routes below."
        ]
      },
      {
        heading: "What vendor registration usually involves",
        body: [
          "In most organizations, registering a supplier means collecting a predictable set of facts: who the supplier is, what it provides, how it handles data and security, and how it expects to be paid. The point is to make sure the buying organization knows who it is dealing with before any work or money changes hands.",
          "For a company whose product is data protection, the security part of that list carries extra weight. A supplier that will touch systems or data is assessed against the same principles Data Safeguard applies to its own platform: least privilege, encrypted storage and transport, and a record of who accessed what. Those principles are explained on /security and are not new requirements invented for suppliers.",
          "A planned registration site would collect this once, keep it current, and spare both sides repeated email exchanges. That is its whole job; it does not change what is asked."
        ],
        bullets: [
          "Organization identity and contact details",
          "Description of the goods or services offered",
          "How the supplier handles data and access",
          "Agreement to the vendor policies"
        ]
      },
      {
        heading: "Where suppliers go today",
        body: [
          "/vendors gives an overview of how Data Safeguard works with suppliers. /vendors/become-a-vendor explains how to express interest. /vendors/vendor-requirements sets out what a supplier is expected to provide, and /vendors/vendor-policies describes the policies that apply. Reading those three pages first will answer most of the questions a registration form would have asked.",
          "When you are ready to make contact, use /contact. Mention that you are a prospective supplier so the enquiry reaches the right people. If your enquiry is really about buying the product rather than supplying to it, /contact/contact-sales is the better route."
        ]
      },
      {
        heading: "What we will not publish here",
        body: [
          "This page does not list approved suppliers, preferred vendors or open tenders, because none are published. It does not state payment terms, because those are agreed case by case. It does not make binding commitments; the vendor policy pages summarise published facts and say how to request authoritative text.",
          "We would rather leave a gap visible than fill it with guesses. A supplier relying on an invented payment term or an imagined tender would be worse off than one who simply asks. The routes on this site exist so that you can ask."
        ]
      }
    ],
    faqs: [
      { q: "Can I register as a vendor at vendors.datasafeguard?", a: "Not yet. The site is planned and not live. Read /vendors/become-a-vendor and /vendors/vendor-requirements, then contact Data Safeguard through /contact to start the process." },
      { q: "Is this where customers buy Data Safeguard?", a: "No. vendors.datasafeguard is for suppliers. Customers can start on the Free plan in the app at " + LIVE_APP + " or speak to sales through /contact/contact-sales." },
      { q: "Someone asked for my bank details on behalf of vendors.datasafeguard. Is that genuine?", a: "Treat it with suspicion. The site is not live, so verify any such request through /contact before sharing payment or company details." },
      { q: "Are there open tenders or requests for proposals?", a: "None are published on this site. If you want to know whether Data Safeguard is buying something you supply, ask through /contact." },
      { q: "Do suppliers have to meet security requirements?", a: "Suppliers that touch systems or data are expected to follow principles such as least privilege and encrypted storage. /vendors/vendor-requirements and /security describe the basis for this." }
    ],
    related: ["/vendors", "/vendors/become-a-vendor", "/vendors/vendor-requirements", "/vendors/vendor-policies", "/ecosystem/business-ecosystem"]
  },
  {
    path: "/ecosystem/business-ecosystem/affiliates",
    slug: "affiliates",
    title: "Affiliates",
    seoTitle: "Planned Referral Tracking",
    description: "affiliates.datasafeguard is a planned referral tracking site and not live yet. Read how referral tracking will work and how to join the affiliate programme now.",
    h1: "planned referral tracking",
    intro: "affiliates.datasafeguard is a planned destination and is not live. Its intended purpose is referral tracking: showing affiliates which referrals they have sent and what became of them. Today, the affiliate pages on this site explain the programme, and joining starts there rather than on a separate dashboard.",
    sections: [
      {
        heading: "The planned site in one paragraph",
        body: [
          "A referral tracking site does one main job. It lets an affiliate see the referrals attributed to them, so that both sides agree on who introduced whom. affiliates.datasafeguard is meant to provide that view. It is not live, it has no login, and no tracking dashboard exists at that address today.",
          "Because the site is not running, there is no self-service report of referrals you can consult. If you are an affiliate and need to know the status of a referral, ask directly through the routes on this site. That is slower than a dashboard, but it is accurate, and it is how the programme works until the site launches."
        ]
      },
      {
        heading: "Why tracking matters more than the sign-up form",
        body: [
          "Joining an affiliate programme takes a few minutes. The relationship that follows depends almost entirely on attribution: whether a referral is recognised, and whether both sides see the same record. Disputes in affiliate programmes are nearly always attribution disputes, which is why the master plan names referral tracking, not recruitment, as this site's purpose.",
          "Good tracking is transparent and boring. It shows what was recorded and when, in a form the affiliate can check. That is the same principle Data Safeguard applies to its own product, where the Audit Log records actions inside each organization so that members can see who did what. A tracking site would apply that habit to referrals.",
          "Until then, the substitute is a clear written record kept through direct correspondence. Keep your own notes of introductions you make, and raise questions early rather than at the end of a period."
        ]
      },
      {
        heading: "Joining the programme today",
        body: [
          "/affiliates explains what the affiliate programme is and who it suits. /affiliates/join-the-affiliate-programme describes how to apply. /affiliates/affiliate-terms summarises the terms that apply; as with every legal summary on this site, the authoritative text is issued by Data Safeguard and can be requested.",
          "No commission rates are published on this page, and we will not quote any here. If the terms page does not answer your question about how referrals are rewarded, ask through /contact rather than relying on figures from elsewhere."
        ]
      },
      {
        heading: "Referring people honestly",
        body: [
          "Affiliates do best when the people they refer find exactly what they were told to expect. The product's verified scope is specific: backups of " + SOURCES + " as listed on /integrations, a multi-tenant application with projects, members, access control, audit log and a restore guide, and four plans from Free at $0 to Enterprise on custom terms.",
          "Avoid claims the public pages do not make. Data Safeguard does not advertise point-in-time recovery, regional hosting choices, uptime percentages or compliance certifications, and a referral built on such a claim is likely to end badly. Linking to /pricing, /security and /how-it-works lets prospects read the facts themselves.",
          "The Free plan is a useful starting point for referrals because there is nothing to buy: a prospect can create an organization in the app and see the product before deciding anything."
        ]
      },
      {
        heading: "When the tracking site launches",
        body: [
          "When affiliates.datasafeguard is ready, this page will change from describing a plan to linking to a working site. Existing affiliates should expect to be told how to access it through the contact they already have.",
          "The public affiliate pages will stay. A tracking dashboard is for affiliates who are already in the programme; the explanation of what the programme is belongs on the open site where anyone can read it."
        ]
      }
    ],
    faqs: [
      { q: "Can I log in to affiliates.datasafeguard to see my referrals?", a: "No. The site is planned and not live, and no tracking dashboard exists yet. Ask about referral status through /contact." },
      { q: "How do I join the affiliate programme?", a: "Read /affiliates and then follow /affiliates/join-the-affiliate-programme. The terms are summarised at /affiliates/affiliate-terms." },
      { q: "What commission does the programme pay?", a: "No rates are published on this page. Check /affiliates/affiliate-terms and ask through /contact if it does not answer your question." },
      { q: "What should I tell people I refer?", a: "Stick to the public facts: the verified integrations, the four plans on /pricing and the security controls on /security. Point them to the Free plan at " + LIVE_APP + " to try the product." },
      { q: "Is affiliates.datasafeguard the same as the partner programme?", a: "No. Affiliates refer people; partners work with customers more directly. See /partners for the partner programme." }
    ],
    related: ["/affiliates", "/affiliates/join-the-affiliate-programme", "/affiliates/affiliate-terms", "/pricing", "/ecosystem/business-ecosystem"]
  },
  {
    path: "/ecosystem/business-ecosystem/resellers",
    slug: "resellers",
    title: "Resellers",
    seoTitle: "Planned Reseller Management",
    description: "resellers.datasafeguard is a planned reseller management site and is not live. Learn what resellers should know about tenancy and plans and who to contact now.",
    h1: "planned reseller management",
    intro: "resellers.datasafeguard is a planned destination and is not live. It is intended for reseller management: supporting organizations that offer Data Safeguard to their own customers. No reseller programme details, pricing or portal are published, so this page explains the product facts a reseller would rely on and the routes to start a conversation.",
    sections: [
      {
        heading: "Status and scope",
        body: [
          "There is no site at resellers.datasafeguard today. There is also no published reseller programme on this website: no reseller price list, no margin structure and no reseller agreement text. We say this plainly because resellers make commitments to their own customers, and those commitments should rest on facts rather than on a hostname that suggests something exists.",
          "The purpose recorded for the planned site is reseller management. In practice that would mean helping resellers keep track of the customer organizations they look after, the plans those organizations are on, and the materials they need to describe the product accurately."
        ]
      },
      {
        heading: "The product structure a reseller works with",
        body: [
          "Data Safeguard is multi-tenant. Each customer gets an organization in the app at " + LIVE_APP + ", with its own projects, databases, repositories, backups, members and access control. One organization cannot see another's data. For a reseller, that is the key fact: each end customer is a separate tenant, not a sub-account of the reseller.",
          "Access is granted by invitation. A customer organization can invite people as members and decide their access, and the Audit Log records what members do. A reseller helping a customer would normally be invited as a member of that customer's organization, which keeps the customer in control and leaves a clear record of the reseller's actions.",
          "Plan limits apply per organization. Free allows 3 databases, 10 GB and 3 members; Pro at $49 a month allows 15, 250 GB and 15; Business at $199 a month allows 30, 500 GB and 50; Enterprise is custom, with unlimited usage, SSO/SAML, an SLA and onboarding."
        ]
      },
      {
        heading: "What reseller management would add",
        body: [
          "Managing many customer organizations through individual invitations works, but it is manual. A reseller management site would be expected to make that work easier to oversee: seeing the customers you support in one view, knowing which plan each one is on, and having a single place to find accurate product material.",
          "None of that exists yet, and we are not describing features of a site that has not been built. The list below is what reseller management generally covers, offered so that a prospective reseller can judge whether the current manual approach is workable for them in the meantime."
        ],
        bullets: [
          "An overview of customer organizations a reseller supports",
          "Plan and usage visibility per customer",
          "Approved product descriptions and documentation links",
          "A direct line to Data Safeguard for escalations"
        ]
      },
      {
        heading: "How to start a reseller conversation now",
        body: [
          "Because no reseller programme is published, the starting point is a conversation. /contact/contact-sales is the right route if you want to discuss offering Data Safeguard to your customers. /contact/partnership-enquiries is the better route if you see the relationship as a broader partnership rather than resale. Either way, describe the customers you serve and the sources they need backed up.",
          "It helps to check the verified integrations first. Data Safeguard backs up and stores data across " + SOURCES + ", as listed on /integrations. If your customers rely on systems outside that list, say so early; we will not suggest the product covers them."
        ]
      },
      {
        heading: "Responsibilities a reseller keeps",
        body: [
          "Whatever commercial structure is eventually agreed, a reseller remains responsible for what it tells its customers. The safest approach is to quote the public pages: /pricing for plan limits, /security for controls, /how-it-works for the backup flow. Avoid describing capabilities that those pages do not list, such as regions, point-in-time recovery or uptime figures.",
          "Restore readiness is the part customers value most and check least. Encourage each customer to read the Restore Guide in the app and to test restores, and point them to /guides for source-specific restore checklists. A reseller who helps customers practise restores adds real value without needing any new tooling.",
          "Support routes also matter. Customers can reach Data Safeguard through /support/contact-support, and a reseller should make sure customers know that route exists."
        ]
      }
    ],
    faqs: [
      { q: "Is there a reseller programme I can join online?", a: "Not at present. resellers.datasafeguard is planned and not live, and no reseller programme terms are published. Start a conversation through /contact/contact-sales." },
      { q: "Can a reseller manage several customers from one account?", a: "Today each customer has a separate organization in the app, and a reseller is invited as a member of each. There is no published multi-customer reseller console." },
      { q: "Are there reseller discounts or margins?", a: "None are published. The only public prices are the four plans on /pricing. Commercial terms for resale would have to be discussed with sales." },
      { q: "Which systems can I promise my customers will be backed up?", a: "Only the verified integrations listed on /integrations: " + SOURCES + "." },
      { q: "Where do my customers get support?", a: "Through /support/contact-support and the help centre at /support/help-centre. Make sure your customers know these routes." },
      { q: "Will this page change when the site launches?", a: "Yes. It will say the site is live and link to it, and any reseller programme details that are published will be summarised here." }
    ],
    related: ["/contact/contact-sales", "/contact/partnership-enquiries", "/pricing", "/partners", "/ecosystem/business-ecosystem"]
  },
  {
    path: "/ecosystem/business-ecosystem/marketplace",
    slug: "marketplace",
    title: "Marketplace",
    seoTitle: "Planned App Marketplace",
    description: "marketplace.datasafeguard is a planned catalogue of third-party apps and integrations, not live. See the seven verified integrations you can use today.",
    h1: "a planned catalogue of apps and integrations",
    intro: "marketplace.datasafeguard is a planned destination and is not live. Its intended purpose is a catalogue of third-party apps and integrations. Today there is no marketplace and no third-party add-ons; there are seven verified integrations built into the product, and this page explains how to use them and how a marketplace would differ.",
    sections: [
      {
        heading: "No marketplace exists yet",
        body: [
          "There is nothing to browse at marketplace.datasafeguard. No third-party apps are listed, none can be installed, and no developer programme for publishing them is open. We mention this first because marketplaces are usually assumed to exist once a name appears, and buyers sometimes plan around add-ons that turn out to be imaginary.",
          "The planned purpose is a catalogue of third-party apps and integrations. That would mean software built by other organizations that extends or connects to Data Safeguard. Building such a catalogue responsibly requires published interfaces for third parties to build against, and those are not published today."
        ]
      },
      {
        heading: "What you can connect today",
        body: [
          "Data Safeguard ships with a fixed set of verified integrations: " + SOURCES + ". Databases and repositories are the sources you back up; object storage and Google Drive are places backups can be kept. Each one has its own page under /integrations, for example /integrations/postgresql or /integrations/amazon-s3, describing what is supported.",
          "These integrations are built and maintained by Data Safeguard, not by third parties. That is a meaningful difference. When you connect a MySQL database or a GitHub repository in the app at " + LIVE_APP + ", the connection is part of the product, covered by the same security model and supported through the same channels.",
          "If a system you rely on is not on that list, the product does not support it. We would rather say that than let a future marketplace imply otherwise."
        ]
      },
      {
        heading: "How a marketplace would differ from built-in integrations",
        body: [
          "A marketplace usually brings breadth at the cost of uniformity. Third-party apps vary in quality, in how they handle credentials and in how long they are maintained. For a backup product, where an integration may hold credentials to production databases, that variability is a serious consideration and would need clear review standards before any listing appeared.",
          "That is one reason the marketplace is planned rather than rushed. The principles Data Safeguard applies to its own integrations, such as least privilege and encrypted storage of credentials, would have to apply to anything listed. A catalogue that relaxed those rules would undermine the product it sits beside."
        ],
        bullets: [
          "Built-in: maintained by Data Safeguard, one security model",
          "Marketplace: third-party, would need published review standards",
          "Built-in today: " + SOURCES,
          "Marketplace today: none"
        ]
      },
      {
        heading: "Making the most of the verified integrations",
        body: [
          "Most teams get more from configuring the existing integrations well than they would from adding new ones. /guides has source-specific material on backup strategy, scheduling and retention, restore checklists, credential security, and monitoring. Following those for each source you connect is a good use of the time you might have spent browsing a marketplace.",
          "/learn covers the general concepts behind the guides: retention, restore testing, offsite copies and the reasoning behind each. Together with the Restore Guide inside the app, they cover the full path from connecting a source to proving you can get data back."
        ]
      },
      {
        heading: "If you want to build or suggest an integration",
        body: [
          "If you represent a product that you think should connect to Data Safeguard, use /contact/partnership-enquiries to start that conversation. Be specific about what the integration would do. There is no published API or SDK to build against today, so any work would begin with discussion, not code.",
          "If you are a customer who needs a source that is not supported, tell us through /contact. Demand from customers is one of the inputs that decides which integrations are worth building, and a clear description of your setup is more useful than a general request.",
          "Either way, this page will be updated if and when the marketplace launches, with a link to the live catalogue and a description of how listings are reviewed."
        ]
      }
    ],
    faqs: [
      { q: "Can I install third-party apps for Data Safeguard?", a: "No. marketplace.datasafeguard is planned and not live, and no third-party apps are available. The product uses seven built-in verified integrations." },
      { q: "Which integrations are available now?", a: SOURCES + ". Each has a page under /integrations." },
      { q: "Can I build my own integration?", a: "There is no published API or SDK to build against. If you want to discuss an integration, use /contact/partnership-enquiries." },
      { q: "My database is not on the list. Is support coming?", a: "We do not announce unbuilt integrations. Tell us what you need through /contact so the request is recorded." },
      { q: "Do the built-in integrations cost extra?", a: "No separate integration prices are published. Plans are priced as shown on /pricing, with limits on databases, storage and members." }
    ],
    related: ["/integrations", "/integrations/postgresql", "/guides", "/contact/partnership-enquiries", "/ecosystem/business-ecosystem"]
  },
  {
    path: "/ecosystem/business-ecosystem/procurement",
    slug: "procurement",
    title: "Procurement",
    seoTitle: "Planned Purchasing Site",
    description: "procurement.datasafeguard is a planned purchasing site for buying teams and is not live. See the plan facts and routes procurement teams can use now.",
    h1: "planned purchasing information",
    intro: "procurement.datasafeguard is a planned destination and is not live. It is intended to support purchasing: giving buying teams the information they need to acquire Data Safeguard. Until it launches, the facts a procurement team needs are on this site, and the sales and contact routes handle anything else.",
    sections: [
      {
        heading: "Who this planned site is for",
        body: [
          "Procurement teams sit between the engineers who want a tool and the finance and legal functions that approve spending. Their questions are different from an engineer's: what exactly is being bought, at what price, under what terms, from which entity, and with what security assurances. procurement.datasafeguard is meant to answer those questions in one place.",
          "It is not live. There is no purchasing portal, no supplier questionnaire library and no document pack behind that name today. The rest of this page is a guide to finding the same answers through what does exist."
        ]
      },
      {
        heading: "What is being bought",
        body: [
          "Data Safeguard is a multi-tenant backup platform delivered as a hosted application at " + LIVE_APP + ". It backs up databases and repositories and stores backups using the verified integrations: " + SOURCES + ". Inside each organization, the app provides Projects, Databases, Repositories, Backups, Backup History, the Restore Guide, Downloads, the Audit Log, Members, Access Control and Plan & Usage, with Google OAuth sign-in.",
          "Four plans are published. Free is $0, with 3 databases, 10 GB and 3 members. Pro is $49 a month, with 15 databases, 250 GB and 15 members. Business is $199 a month, with 30 databases, 500 GB and 50 members. Enterprise is priced on custom terms and includes unlimited usage, SSO/SAML, an SLA and onboarding.",
          "Those are the facts a requisition can safely rely on. Anything beyond them, such as custom contract terms, should be confirmed in writing with sales."
        ]
      },
      {
        heading: "Typical procurement questions and where to answer them",
        body: [
          "Most purchasing processes ask the same core questions. The list below maps them to the pages that answer them today. Where no public answer exists, the right move is to ask rather than assume, and the contact routes are set up for exactly that.",
          "Note what is missing from the list. This site does not claim compliance certifications, uptime figures or data residency choices, and a procurement questionnaire that asks for them should be answered by Data Safeguard directly, not inferred from marketing copy."
        ],
        bullets: [
          "Pricing and limits: /pricing",
          "Security controls: /security",
          "How the product works: /how-it-works",
          "Contract and Enterprise terms: /contact/contact-sales",
          "Legal and privacy summaries: /privacy and /contact"
        ]
      },
      {
        heading: "Trying before buying",
        body: [
          "Because a Free plan exists, a technical evaluation does not require a purchase order. An engineer can create an organization in the app, connect a source such as PostgreSQL or GitHub, run backups and walk through the Restore Guide. Procurement can then base its decision on a working trial rather than a demo.",
          "If the evaluation needs more than the Free limits, the usual approach is to discuss it with sales before committing. Moving from Free to Pro or Business is a plan change in the Plan & Usage area of the app; moving to Enterprise involves a conversation because the terms are custom."
        ]
      },
      {
        heading: "When the procurement site launches",
        body: [
          "When procurement.datasafeguard is ready, the aim is to gather purchasing information that is currently spread across pricing, security and contact pages into a single place a buying team can work through. This page will then link to it.",
          "Until that happens, procurement teams should treat /contact/contact-sales as their primary channel. It reaches the people who can confirm terms, supply documents that exist, and say clearly when something you ask for does not exist yet.",
          "We would rather a buying team hear \"not available\" from us than discover a gap after signing."
        ]
      }
    ],
    faqs: [
      { q: "Is procurement.datasafeguard live?", a: "No. It is planned for purchasing information and nothing is running there. Use /pricing, /security and /contact/contact-sales." },
      { q: "What are the published prices?", a: "Free $0, Pro $49 a month, Business $199 a month and Enterprise on custom terms. Limits for each are on /pricing." },
      { q: "Can we get a security questionnaire completed?", a: "Ask through /contact/contact-sales. Public security information is on /security; anything not published there should be confirmed directly." },
      { q: "Does Data Safeguard hold compliance certifications?", a: "This site does not claim any. Ask sales directly if a certification is a requirement for your purchase." },
      { q: "Can we trial the product before purchasing?", a: "Yes. The Free plan lets you create an organization at " + LIVE_APP + " and test backups and restores within its limits." }
    ],
    related: ["/pricing", "/contact/contact-sales", "/security", "/how-it-works", "/ecosystem/business-ecosystem"]
  },

  // ──────────────────────────── TECHNOLOGY ────────────────────────────
  {
    path: "/ecosystem/technology-ecosystem/developers",
    slug: "developers",
    title: "Developers",
    seoTitle: "Planned Developer Hub",
    description: "developers.datasafeguard is a planned hub for SDKs and developer resources, not live. No SDK is published; see what engineers can use with Data Safeguard today.",
    h1: "a planned developer hub",
    intro: "developers.datasafeguard is a planned destination and is not live. Its intended purpose is SDKs and developer resources. No SDK, client library or public API is published today. This page explains what that means for engineers and what technical resources do exist.",
    sections: [
      {
        heading: "The short answer for engineers",
        body: [
          "If you arrived here looking for an SDK to install, there isn't one. Data Safeguard does not publish SDKs, client libraries, a command-line tool or a public API. developers.datasafeguard is the name reserved for where such resources would live if and when they are released, and nothing is hosted there now.",
          "What Data Safeguard does offer engineers is a hosted application at " + LIVE_APP + " that backs up databases and repositories through built-in integrations. You configure it through the app's interface, not through code. For many teams that is the point: backups are set up once, scheduled, and checked, without maintaining scripts."
        ]
      },
      {
        heading: "Why the hub is planned rather than live",
        body: [
          "Developer resources are a commitment. Once an SDK is published, people build on it, and changing it breaks their work. Publishing one responsibly needs a stable interface underneath, versioning rules, documentation and a support path. Data Safeguard has not published that interface, so there is nothing yet for an SDK to wrap.",
          "Naming the subdomain now is about planning the ecosystem honestly, not signalling an imminent release. We are not giving a date, and we are not describing languages or features for libraries that do not exist. If that changes, this page will say so in plain terms."
        ]
      },
      {
        heading: "Technical resources that exist today",
        body: [
          "The most technical material on this site lives in two places. /integrations has a page for each verified source and destination: MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3 and Google Drive. /guides has source-specific guides covering backup strategy, scheduling and retention, restore checklists, credential security, and monitoring and alerts.",
          "/learn explains the concepts that sit underneath those guides, and /glossary defines terms such as RPO, RTO, retention policy and write-only credentials. /cron explains cron expressions, which are useful when thinking about backup schedules.",
          "Inside the app, the Restore Guide walks through getting data back from a backup, and Backup History shows what ran and when. Those are often the parts engineers need most."
        ],
        bullets: [
          "/integrations: one page per verified integration",
          "/guides: source-specific operational guides",
          "/learn and /glossary: concepts and terminology",
          "/cron: schedule expressions explained"
        ]
      },
      {
        heading: "Working with Data Safeguard as an engineer",
        body: [
          "The practical engineering work is about credentials and access. When you connect a database or repository, follow least privilege: give Data Safeguard an account that can read what it needs and nothing more. The credential security guides under /guides go through this per source, and /security explains how credentials are stored.",
          "The second piece of work is verification. A backup that has never been restored is an assumption. Use the Restore Guide and the restore checklists to test restores into a non-production environment on a regular schedule, and record the results. That habit matters far more than any SDK would.",
          "Finally, use the organization structure. Projects group related sources, Members and Access Control decide who can do what, and the Audit Log shows what happened. Engineers who set these up well make the system easier for everyone else."
        ]
      },
      {
        heading: "Telling us what you would build",
        body: [
          "If you have a concrete use case that would need programmatic access, describe it through /contact. Say what you want to automate and why the app interface does not cover it. Specific use cases are far more useful than a general request for an API.",
          "For product issues, use /support/contact-support. For broader technical partnerships, /contact/partnership-enquiries is the better route. Neither route requires developers.datasafeguard to exist."
        ]
      }
    ],
    faqs: [
      { q: "Is there a Data Safeguard SDK?", a: "No. No SDK, client library or CLI is published. developers.datasafeguard is a planned destination and is not live." },
      { q: "Is there a public API?", a: "No public API is published. The product is configured through the app at " + LIVE_APP + "." },
      { q: "Where is the technical documentation?", a: "The closest equivalents today are /integrations, /guides, /learn and /glossary on this site, plus the Restore Guide inside the app." },
      { q: "Can I automate backups without an API?", a: "Yes, through schedules configured in the app. You set when backups run for each source; no scripting is required." },
      { q: "How do I request programmatic access?", a: "Describe your use case through /contact. We do not promise an API, but specific requests help shape planning." }
    ],
    related: ["/integrations", "/guides", "/learn", "/glossary", "/ecosystem/technology-ecosystem"]
  },
  {
    path: "/ecosystem/technology-ecosystem/docs",
    slug: "docs",
    title: "Docs",
    seoTitle: "Planned Technical Documentation",
    description: "docs.datasafeguard is a planned technical documentation site and not live. Find out where current product documentation lives on this site and in the app.",
    h1: "planned technical documentation",
    intro: "docs.datasafeguard is a planned destination and is not live. It is intended to hold technical documentation for Data Safeguard. Until it launches, documentation is spread across this site and the app itself, and this page is a reading map for finding it.",
    sections: [
      {
        heading: "Status of the documentation site",
        body: [
          "There is no site at docs.datasafeguard today. That does not mean there is no documentation; it means the documentation has not been gathered into a separate, dedicated site. The planned purpose is technical documentation: reference material organized for people who need to configure, operate and troubleshoot the product.",
          "We are not publishing a launch date. When the site exists, this page will link to it. Until then, the reading map below covers the same ground through pages that are live now."
        ]
      },
      {
        heading: "A reading map for the current documentation",
        body: [
          "Start with /how-it-works for the overall flow: creating an organization, adding projects, connecting sources, scheduling backups and restoring. Then read /features for the areas of the app and /security for how data and credentials are protected. Those three pages are the foundation a documentation site would also begin with.",
          "For each source you plan to connect, read its integration page under /integrations, then the matching guides under /guides. The guides are organized by topic: backup strategy, scheduling and retention, restore checklist, credential security, and monitoring and alerts. Reading all five for a source gives you a reasonable operating manual for it.",
          "/faq answers common questions grouped by topic, including restores, team and access, and organizations and tenancy."
        ],
        bullets: [
          "Overview: /how-it-works, /features",
          "Security: /security",
          "Per source: /integrations and /guides",
          "Concepts: /learn, /glossary, /cron",
          "Common questions: /faq"
        ]
      },
      {
        heading: "Documentation inside the app",
        body: [
          "The application at " + LIVE_APP + " contains its own guidance where it matters most. The Restore Guide explains how to get data back from a backup, which is the moment documentation is most needed and least likely to be read in advance. Read it before you need it.",
          "Plan & Usage shows your current limits and usage, Backup History shows what ran and whether it succeeded, and the Audit Log shows who did what. These screens answer operational questions directly, without having to consult a separate reference."
        ]
      },
      {
        heading: "What the documentation will not include",
        body: [
          "A docs site for many products includes API reference, SDK guides and CLI manuals. Data Safeguard publishes none of those, so a documentation site would not document them either, unless they are released. We mention this so nobody reads the existence of docs.datasafeguard as a hint that a public API is coming.",
          "Similarly, documentation will describe the verified integrations (MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3 and Google Drive) and not others. Good documentation is defined as much by what it refuses to claim as by what it covers.",
          "If you find a page on this site that contradicts the app, the app is authoritative, and we would like to hear about the discrepancy."
        ]
      },
      {
        heading: "Asking when the docs do not answer",
        body: [
          "If you cannot find what you need, /support/help-centre is the next step, and /support/contact-support reaches the team directly. Include which source you are working with and what you have already tried; that shortens the exchange considerably.",
          "Questions that reveal gaps in documentation are useful. They are exactly the material a dedicated documentation site would be built from, so asking now helps shape it."
        ]
      }
    ],
    faqs: [
      { q: "Is docs.datasafeguard live?", a: "No. It is a planned documentation site. Current documentation is on this site and in the app's Restore Guide." },
      { q: "Where should a new user start reading?", a: "Start with /how-it-works, then /features and /security, then the /integrations and /guides pages for each source you connect." },
      { q: "Is there API or SDK documentation?", a: "No, because no public API or SDK is published. A future docs site would not change that on its own." },
      { q: "How do I report a documentation error?", a: "Use /support/contact-support and describe the page and the discrepancy. The app is authoritative if the two disagree." },
      { q: "Where are restore instructions?", a: "In the Restore Guide inside the app at " + LIVE_APP + ", and in the restore checklists under /guides." }
    ],
    related: ["/how-it-works", "/guides", "/faq", "/support/help-centre", "/ecosystem/technology-ecosystem"]
  },
  {
    path: "/ecosystem/technology-ecosystem/api",
    slug: "api",
    title: "API",
    seoTitle: "Planned Programmatic Access",
    description: "api.datasafeguard is a planned address for programmatic access and not live. No public API is published; see how to configure Data Safeguard without one.",
    h1: "planned programmatic access",
    intro: "api.datasafeguard is a planned destination and is not live. Its intended purpose is programmatic access to Data Safeguard. No public API is published: there are no endpoints, keys or reference documents to use. This page explains what is available instead and how to think about automation today.",
    sections: [
      {
        heading: "There is no public API today",
        body: [
          "We want to be unambiguous because API claims are easy to misread. Data Safeguard does not publish a public API. Nothing answers at api.datasafeguard, no API keys are issued for customer use, and no endpoint list exists. Any code sample that claims to call a Data Safeguard API is not something we have published.",
          "The product is used through the hosted application at " + LIVE_APP + ". Sources are connected, backups scheduled and restores carried out through its interface. The subdomain name records a planned capability, not an existing one."
        ]
      },
      {
        heading: "What programmatic access would mean",
        body: [
          "Programmatic access means letting other software perform actions that a person would otherwise do in the interface: triggering a backup, reading backup history, or listing projects. For a backup platform it is useful in pipelines, for example running a backup before a deployment, and in reporting, for example pulling backup status into another dashboard.",
          "It also carries risk. An API key that can trigger restores or download backups is a powerful credential, and every safeguard the app enforces through Access Control and the Audit Log would have to apply equally to API calls. That is a design problem worth solving carefully rather than quickly.",
          "Those considerations are why the capability is planned and not announced. We are not describing endpoints, authentication schemes or rate limits for something that does not exist."
        ]
      },
      {
        heading: "Automation you can rely on without an API",
        body: [
          "Most of what teams want from a backup API is scheduling, and scheduling is built into the app. Each source can be backed up on a schedule you set, so backups happen without anyone pressing a button. /cron explains schedule expressions if you want to reason about timing precisely.",
          "Visibility is the other common need. Backup History shows each run and its outcome, the Audit Log records actions within the organization, and Plan & Usage shows consumption against your limits. Reviewing those regularly covers much of the reporting an API would otherwise feed.",
          "Restores are deliberately a human task in the current product, guided by the Restore Guide. For a destructive or sensitive operation, that is not a bad default."
        ],
        bullets: [
          "Scheduling: configured per source in the app",
          "Outcomes: Backup History",
          "Accountability: Audit Log",
          "Capacity: Plan & Usage"
        ]
      },
      {
        heading: "What the product does connect to",
        body: [
          "Data Safeguard connects outward to the systems it protects and the storage it uses. The verified integrations are " + SOURCES + ". Those connections use credentials you supply, and /security explains how they are stored. The credential security guides under /guides explain how to keep each one to the minimum access needed.",
          "This is the opposite direction from an API. Instead of other software calling Data Safeguard, Data Safeguard calls your databases, repositories and storage. If your interest in an API was really about connecting a particular system, check /integrations first; it may already be covered."
        ]
      },
      {
        heading: "Registering interest responsibly",
        body: [
          "If programmatic access is essential for you, tell us through /contact with a concrete description: what you would call, how often, and what decision depends on it. Enterprise customers can raise it during onboarding as well. We cannot promise an API, but specific requirements are what shape one.",
          "Until then, plan your workflows around the app. If you are evaluating Data Safeguard against tools that do offer APIs, /compare and /pricing are the honest places to weigh that difference."
        ]
      }
    ],
    faqs: [
      { q: "Does Data Safeguard have a public API?", a: "No. No public API is published and api.datasafeguard is not live." },
      { q: "Can I get an API key?", a: "No API keys are issued for customer use. The product is used through the app at " + LIVE_APP + "." },
      { q: "How do I schedule backups without an API?", a: "Set a schedule for each source in the app. /cron explains schedule expressions if you want to understand timing in detail." },
      { q: "Can I export backup status to another tool?", a: "There is no programmatic export. Backup History and the Audit Log in the app show status and activity." },
      { q: "Will an API be released?", a: "No release is announced. If you need one, describe your use case through /contact." }
    ],
    related: ["/integrations", "/security", "/cron", "/compare", "/ecosystem/technology-ecosystem"]
  },
  {
    path: "/ecosystem/technology-ecosystem/status",
    slug: "status",
    title: "Status",
    seoTitle: "Planned Service Status Page",
    description: "status.datasafeguard is a planned page for service health and incidents, not live. No status page or uptime figure is published; here is what to do instead.",
    h1: "planned service health and incidents",
    intro: "status.datasafeguard is a planned destination and is not live. It is intended to report service health and incidents. No public status page exists today and no uptime figure is published. This page explains how to check on the service and your own backups in the meantime.",
    sections: [
      {
        heading: "No status page and no uptime figures",
        body: [
          "Data Safeguard does not run a public status page. There is no incident history to browse, no component list and no subscription for alerts at status.datasafeguard. We also do not publish uptime percentages anywhere on this site, and you should be wary of any figure attributed to us.",
          "Enterprise plans include an SLA, and its terms are agreed as part of the Enterprise contract. That is a contractual commitment for those customers, not a public uptime statistic, and we do not restate its terms here."
        ]
      },
      {
        heading: "Service health versus backup health",
        body: [
          "There are two different questions people bring to a status page. One is whether the service itself is available: can I sign in, does the app respond. The other is whether my backups are healthy: did last night's runs succeed. A status page answers the first. Only your own backup records answer the second.",
          "The second question is usually the one that matters. A platform can be fully available while a particular database backup fails because a password changed or a host moved. Backup History in the app at " + LIVE_APP + " shows each run and its outcome for your organization, and checking it regularly is more valuable than any public status page.",
          "The monitoring and alerts guides under /guides explain what to watch for each source, and they are worth reading whether or not a status page ever launches."
        ]
      },
      {
        heading: "What to do if something seems wrong",
        body: [
          "If you cannot reach the app or something behaves unexpectedly, first rule out local causes: your network, your browser, or your sign-in. If the problem persists, report it through /support/contact-support with the time you noticed it and what you saw. That report is how an incident reaches the team today.",
          "If the issue is a failing backup rather than the service, check Backup History for the failure, then confirm the source is reachable and the credentials still work. Changes to passwords, firewall rules and host addresses are the most common causes of backup failures in any system."
        ],
        bullets: [
          "Check your own connection and sign-in",
          "Review Backup History for failed runs",
          "Confirm source credentials and reachability",
          "Report persistent problems via /support/contact-support"
        ]
      },
      {
        heading: "What a status site would add",
        body: [
          "A public status page saves people from asking the same question when something goes wrong. It gives a shared, timestamped account of an incident, its scope and its resolution. Done honestly, it includes the uncomfortable entries too, which is what makes it trustworthy.",
          "That honesty is the standard a future status.datasafeguard would need to meet. A status page that only ever shows green is worse than none, because it teaches people to ignore it. We would rather launch it when it can be maintained properly.",
          "Announcements that affect all customers are also published under /news, which is the closest current equivalent for broad notices."
        ]
      },
      {
        heading: "Building your own early warning",
        body: [
          "Do not rely on any vendor's status page as your only signal. Make someone in your organization responsible for reviewing Backup History, and include backup checks in your routine operations. The Audit Log shows configuration changes that might explain a new failure.",
          "Test restores periodically using the Restore Guide and the restore checklists under /guides. A restore test is the only proof that backups are usable, and it is a check that no status page can perform on your behalf."
        ]
      }
    ],
    faqs: [
      { q: "Is there a Data Safeguard status page?", a: "No. status.datasafeguard is planned and not live, and no public status page exists today." },
      { q: "What is Data Safeguard's uptime?", a: "No uptime figure is published. Enterprise plans include an SLA agreed in the contract." },
      { q: "How do I report an outage?", a: "Use /support/contact-support with the time and details of what you observed." },
      { q: "How can I tell if my backups ran?", a: "Check Backup History in the app at " + LIVE_APP + ". It shows each run and its result for your organization." },
      { q: "Where are service announcements posted?", a: "General announcements appear under /news on this site." }
    ],
    related: ["/support/contact-support", "/news", "/guides", "/support/help-centre", "/ecosystem/technology-ecosystem"]
  },
  {
    path: "/ecosystem/technology-ecosystem/integrations",
    slug: "integrations",
    title: "Integrations",
    seoTitle: "Planned Integration Info",
    description: "integrations.datasafeguard is a planned integration info site, not live. The seven verified integrations are documented today under /integrations.",
    h1: "planned integration information",
    intro: "integrations.datasafeguard is a planned destination and is not live. Its intended purpose is integration information. That information already exists on this site under /integrations, so this page explains how the two relate and how to choose and prepare an integration now. It also sets out plainly what is not integrated, so nobody plans a backup strategy around a connection that does not exist.",
    sections: [
      {
        heading: "The planned site and the existing pages",
        body: [
          "Nothing is running at integrations.datasafeguard. The /integrations section of this site, however, is live and covers each verified integration: MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3 and Google Drive. If you came here looking for integration details, that section is where to go.",
          "The planned subdomain would give integration information more room, for example deeper setup material per source. It would not add integrations by itself. The list of seven is the list of what the product supports, and it is the same whether you read it here or on a future site."
        ]
      },
      {
        heading: "Sources and destinations",
        body: [
          "The seven integrations do two different jobs. MySQL, PostgreSQL and MongoDB are databases you back up. GitHub holds repositories you back up. DigitalOcean is covered as an infrastructure provider whose hosted systems you may protect. Amazon S3 and Google Drive are storage locations where backups can be kept.",
          "Thinking in those terms helps plan a setup. Decide which databases and repositories must be protected, then decide where copies should live. Keeping backups somewhere separate from the systems they protect is one of the oldest rules in the field, and /learn explains the reasoning behind offsite copies.",
          "Each plan limits the number of databases: 3 on Free, 15 on Pro, 30 on Business, and unlimited on Enterprise. Count your sources before choosing a plan on /pricing."
        ],
        bullets: [
          "Databases: MySQL, PostgreSQL, MongoDB",
          "Repositories: GitHub",
          "Infrastructure: DigitalOcean",
          "Storage: Amazon S3, Google Drive"
        ]
      },
      {
        heading: "Preparing an integration well",
        body: [
          "The preparation that matters most is credentials. Create a dedicated account for Data Safeguard on each source with only the access needed to read data for backup, and for storage destinations, only the access needed to write backups. The credential security guides under /guides cover each source.",
          "Next, decide schedule and retention. How often does the data change, and how far back might you need to go? The scheduling and retention guides help answer that per source. Finally, read the restore checklist for the source before you need it, so the first restore is not also the first time anyone thought about restoring."
        ]
      },
      {
        heading: "What is not integrated",
        body: [
          "Anything not on the list of seven is not supported. That includes other databases, other code hosts and other storage providers. We do not publish a roadmap of future integrations, and we would rather you know now than discover it during setup.",
          "There is also no public API, SDK or third-party marketplace through which integrations could be added. Integrations are built into the product by Data Safeguard. If you need one that does not exist, describe it through /contact so the request is recorded.",
          "If you are comparing products on integration breadth, /compare is the place to do that with the facts in view."
        ]
      },
      {
        heading: "Trying an integration now",
        body: [
          "The quickest way to understand an integration is to use it. Create an organization on the Free plan at " + LIVE_APP + ", add a project, connect one source such as PostgreSQL or GitHub, run a backup and check Backup History. Then follow the Restore Guide to restore into a test environment.",
          "If anything goes wrong, /support/contact-support can help. Mention which integration you are using; the answer usually depends on it."
        ]
      }
    ],
    faqs: [
      { q: "Is integrations.datasafeguard live?", a: "No. It is planned. Integration information is available now under /integrations on this site." },
      { q: "Which integrations are supported?", a: SOURCES + ". Nothing else is supported." },
      { q: "Can I add a custom integration?", a: "No. There is no public API, SDK or marketplace. Request new integrations through /contact." },
      { q: "Where can backups be stored?", a: "Amazon S3 and Google Drive are the verified storage destinations. See their pages under /integrations." },
      { q: "How do I limit the access Data Safeguard has?", a: "Use dedicated, least-privilege credentials for each source. The credential security guides under /guides explain how." }
    ],
    related: ["/integrations", "/integrations/mysql", "/integrations/github", "/integrations/google-drive", "/guides"]
  },
  {
    path: "/ecosystem/technology-ecosystem/sandbox",
    slug: "sandbox",
    title: "Sandbox",
    seoTitle: "Planned Test Environments",
    description: "sandbox.datasafeguard is a planned test environment site and not live. No sandbox exists; learn how to evaluate Data Safeguard safely on the Free plan instead.",
    h1: "planned test environments",
    intro: "sandbox.datasafeguard is a planned destination and is not live. Its intended purpose is test environments. No Data Safeguard sandbox exists today: there is no separate test instance, no sample data and no demo account. This page explains how to evaluate the product safely without one, using the Free plan, your own test data and a restore target you control, which together give a more realistic picture than a prepared demo would. None of it costs anything to try.",
    sections: [
      {
        heading: "No sandbox is available",
        body: [
          "There is no sandbox at sandbox.datasafeguard and no separate test version of the product anywhere else. Data Safeguard runs one application, at " + LIVE_APP + ", and evaluation happens there. We say this directly because sandbox claims often lead people to expect pre-loaded data or a disposable environment that does not exist.",
          "The planned purpose is test environments: somewhere to try features without affecting real organizations or data. Until that exists, the safe approach is to bring your own test data to the real product, which is described below."
        ]
      },
      {
        heading: "Evaluating safely on the Free plan",
        body: [
          "The Free plan is the practical substitute for a sandbox. It costs nothing and allows 3 databases, 10 GB of storage and 3 members. Create an organization specifically for evaluation, so that nothing you do there mixes with a production organization later.",
          "Connect test sources, not production ones. A copy of a small PostgreSQL or MySQL database, a MongoDB instance with sample data, or a throwaway GitHub repository is enough to exercise backups, schedules, Backup History and the Restore Guide. You see the real product behaving as it will in production, with none of the risk.",
          "Because organizations are isolated tenants, an evaluation organization does not affect anything else. When you are finished, you can keep it as a staging area or stop using it."
        ],
        bullets: [
          "Create a dedicated evaluation organization",
          "Use copies or sample data, never production credentials",
          "Exercise backup, schedule, history and restore",
          "Invite only the people who need to assess it"
        ]
      },
      {
        heading: "Restore testing is the real sandbox use case",
        body: [
          "Most people who ask for a sandbox actually want somewhere to practise restores. That need does not depend on a Data Safeguard sandbox at all. You restore into your own test environment: a separate database server, a scratch repository, or an isolated container you control.",
          "The restore checklists under /guides walk through this per source, and the Restore Guide in the app covers the steps. Testing restores on a regular cadence is the single most valuable practice in backup work, and /learn explains why: an untested backup is a hope, not a plan.",
          "Keep restore targets clearly separate from production, with different names and credentials, so a practice restore can never overwrite live data."
        ]
      },
      {
        heading: "What a sandbox site would add",
        body: [
          "A dedicated sandbox would typically offer a disposable environment, sample sources and a way to reset. That saves evaluators from preparing test data themselves, which is genuinely useful for quick looks at the product.",
          "It would not replace testing with your own data. Only your schema, your data volumes and your network conditions show how backups will actually behave for you. That is why the Free-plan approach above is worth doing even if a sandbox launches later.",
          "There is also no API sandbox, because there is no public API to test against."
        ]
      },
      {
        heading: "Getting help with an evaluation",
        body: [
          "If your evaluation needs more than the Free limits, talk to /contact/contact-sales before committing to a paid plan. Enterprise customers receive onboarding as part of their plan, which is the closest thing to guided evaluation the product offers.",
          "For technical problems during a trial, /support/contact-support is available to Free users too. Include the source type and what you were trying to do."
        ]
      }
    ],
    faqs: [
      { q: "Is there a Data Safeguard sandbox?", a: "No. sandbox.datasafeguard is planned and not live, and no test environment or demo account exists." },
      { q: "How can I try the product without risk?", a: "Create a separate organization on the Free plan at " + LIVE_APP + " and connect test copies of your sources rather than production systems." },
      { q: "Is there sample data to try?", a: "No sample data is provided. Use a small copy of your own database or a throwaway repository." },
      { q: "Where should I test restores?", a: "In your own isolated test environment, following the Restore Guide and the restore checklists under /guides." },
      { q: "Is there an API sandbox?", a: "No. There is no public API, so there is nothing to sandbox." }
    ],
    related: ["/get-started", "/pricing", "/guides", "/how-it-works", "/ecosystem/technology-ecosystem"]
  },
  {
    path: "/ecosystem/technology-ecosystem/labs",
    slug: "labs",
    title: "Labs",
    seoTitle: "Planned Beta Features Site",
    description: "labs.datasafeguard is a planned site for beta features and is not live. No beta programme is open; see how features are described honestly on this site today.",
    h1: "a planned home for beta features",
    intro: "labs.datasafeguard is a planned destination and is not live. Its intended purpose is beta features: early versions of capabilities that are not yet part of the main product. No beta programme is open and no experimental features are announced. This page explains how Data Safeguard separates what exists from what does not.",
    sections: [
      {
        heading: "No beta programme is running",
        body: [
          "There is nothing to join at labs.datasafeguard. No beta features are available, no early-access list is open and no experimental capabilities are announced. The subdomain is reserved for a future place where such features could be tried by people who choose to.",
          "We are not listing candidate features here. Doing so would turn a planning entry into a roadmap, and a roadmap is a promise. The product today is what the app at " + LIVE_APP + " provides, and the public pages describe it."
        ]
      },
      {
        heading: "Why separate beta from the main product",
        body: [
          "A backup product has an unusual relationship with experimentation. People rely on it at their worst moments: after deletion, corruption or attack. A feature that behaves unpredictably during a restore is far more damaging than one that is merely missing. That argues for keeping anything experimental clearly fenced off.",
          "A labs site provides that fence. Features would be labelled as beta, opted into deliberately, and kept out of the path of production backups until proven. That arrangement protects people who want stability while giving others an early look.",
          "Until such a site exists, everything in the app is the product, and nothing is presented as experimental."
        ]
      },
      {
        heading: "How to tell what exists today",
        body: [
          "The reliable list of what Data Safeguard does is short and public. In the app: Projects, Repositories, Databases, Backups, Backup History, the Restore Guide, Downloads, the Audit Log, Members, Access Control, Plan & Usage and Google OAuth SSO. Integrations: MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3 and Google Drive. Plans: Free, Pro, Business and Enterprise.",
          "If you read a claim about Data Safeguard that is not on that list, treat it as unverified. That includes point-in-time recovery, region choices, compliance certifications, a public API, SDKs or a CLI. None are published. /features and /security are the pages to check."
        ],
        bullets: [
          "Product areas: listed on /features",
          "Integrations: listed on /integrations",
          "Plans and limits: listed on /pricing",
          "Anything else: unverified until published"
        ]
      },
      {
        heading: "Where product changes are announced",
        body: [
          "When something changes in the product, the place to look on this site is /news. The planned changelog.datasafeguard would be the dedicated record of releases; until then, /news carries announcements. A labs site, if launched, would sit alongside these, covering features that are not yet released at all.",
          "Feedback is how beta programmes are usually seeded. If there is a capability you would test early, tell us through /contact and explain what problem it would solve. Concrete problems are more useful than feature names."
        ]
      },
      {
        heading: "What participating would involve",
        body: [
          "In general, joining a beta means accepting that a feature may change or be withdrawn, reporting problems carefully, and not relying on it for critical work. For backups, that last point is the most important: a beta capability should never be your only protection.",
          "When labs.datasafeguard launches, this page will describe how to opt in and what the terms of participation are. Until then, the best preparation is a well-configured setup using the current product, with restores tested regularly using the guides under /guides."
        ]
      }
    ],
    faqs: [
      { q: "Can I join a Data Safeguard beta?", a: "Not currently. labs.datasafeguard is planned and not live, and no beta programme is open." },
      { q: "Which features are in beta?", a: "None are announced. Everything in the app at " + LIVE_APP + " is part of the product." },
      { q: "Is point-in-time recovery coming in labs?", a: "We do not announce unbuilt features, and point-in-time recovery is not a published capability." },
      { q: "Where are product updates announced?", a: "Under /news on this site." },
      { q: "How can I suggest a feature?", a: "Describe the problem you want solved through /contact." }
    ],
    related: ["/features", "/news", "/contact", "/ecosystem/technology-ecosystem"]
  },
  {
    path: "/ecosystem/technology-ecosystem/changelog",
    slug: "changelog",
    title: "Changelog",
    seoTitle: "Planned Release Notes",
    description: "changelog.datasafeguard is a planned release notes site and is not live. No public changelog is published; see where product announcements appear today.",
    h1: "planned release notes",
    intro: "changelog.datasafeguard is a planned destination and is not live. Its intended purpose is release notes: a dated record of what changed in Data Safeguard. No public changelog is published today. This page explains where announcements appear now and how to keep track of your own setup, so that you can tell product changes apart from changes in your own organization or at your sources when something behaves differently. That distinction saves time in almost every investigation.",
    sections: [
      {
        heading: "Status of the changelog",
        body: [
          "Nothing is published at changelog.datasafeguard, and there is no public release-notes feed elsewhere. We are not going to reconstruct a history of releases here, because a changelog is only useful if every entry is accurate and dated, and that record has not been published.",
          "Announcements that apply broadly appear under /news on this site. That is the place to check today for product news, and it will remain useful after a changelog exists, because news and release notes serve different readers."
        ]
      },
      {
        heading: "Release notes versus news",
        body: [
          "News explains why something matters. Release notes record what changed. A good changelog is terse: a date, a short description, and enough detail for someone to decide whether it affects them. It is written for people already using the product who need to know what is different since last time.",
          "For a backup product, that record has practical weight. If a backup's behaviour seems different from last month, a changelog lets you rule a product change in or out quickly. Without one, you rely on your own records and on asking support.",
          "That is a reason to keep good records of your own, which the next section covers."
        ]
      },
      {
        heading: "Tracking changes on your side",
        body: [
          "The Audit Log in the app at " + LIVE_APP + " records actions within your organization: who changed a schedule, who added a member, who started a restore. It is a changelog of your own configuration, and for diagnosing most problems it is more relevant than product release notes.",
          "Backup History records the outcome of each run. Read alongside the Audit Log, it usually shows whether a failure followed a configuration change in your organization or a change at the source, such as a rotated password or a moved host.",
          "Keep notes of changes on the source side too: database upgrades, repository moves and storage policy changes. Those are outside Data Safeguard, so no product changelog would ever record them."
        ],
        bullets: [
          "Configuration changes: Audit Log",
          "Run outcomes: Backup History",
          "Plan and capacity: Plan & Usage",
          "Product announcements: /news"
        ]
      },
      {
        heading: "What a changelog would and would not include",
        body: [
          "A changelog would record changes to the product: the app areas, the verified integrations (" + SOURCES + "), and plan details. It would not announce API versions or SDK releases, because no public API or SDK is published, and launching a changelog would not change that.",
          "It also would not be a roadmap. Release notes describe things that shipped, not things being considered. If you want to know whether something is planned, the honest answer is usually that unbuilt features are not announced, and the way to influence them is through feedback."
        ]
      },
      {
        heading: "Staying informed today",
        body: [
          "Check /news periodically for announcements. If you need to know whether a specific behaviour changed, ask through /support/contact-support; describe what you observed and when, and include what the Audit Log shows.",
          "When changelog.datasafeguard launches, this page will link to it. Until then, the combination of /news, the Audit Log and support covers what a changelog would provide, with more effort but no guesswork."
        ]
      }
    ],
    faqs: [
      { q: "Is there a Data Safeguard changelog?", a: "No public changelog is published. changelog.datasafeguard is planned and not live." },
      { q: "Where are product changes announced?", a: "Under /news on this site." },
      { q: "How do I see what changed in my own organization?", a: "Use the Audit Log in the app at " + LIVE_APP + ". It records actions taken by members." },
      { q: "Will the changelog include API versions?", a: "No public API is published, so there are no API versions to record." },
      { q: "A backup started failing. Was it a product change?", a: "Check Backup History and the Audit Log first, then confirm source credentials. If unclear, ask /support/contact-support." }
    ],
    related: ["/news", "/support/contact-support", "/features", "/ecosystem/technology-ecosystem"]
  },
];

type ExtraContent = { section: SitePage["sections"][number]; faqs: NonNullable<SitePage["faqs"]> };

const extras: Record<string, ExtraContent> = {
  partners: {
    section: {
      heading: "Preparing for a partnership conversation",
      body: [
        "A partnership conversation goes further when both sides arrive with specifics. Before writing through /contact/partnership-enquiries, set down who your customers are, which of their systems need protecting, and how you expect to work with them: advising, implementing, or supporting them over time. That description lets Data Safeguard judge quickly whether the fit is real, and it saves several rounds of general questions that a portal would otherwise have tried to structure for you.",
        "It is also worth running the product yourself before the conversation. Create an organization on the Free plan, connect a test source, schedule a backup and follow the Restore Guide through to a restored copy. Partners who have done that can describe the product from experience rather than from a brochure, and they tend to ask sharper questions about the areas that matter to their customers, such as access control and audit records.",
        "Finally, be clear about what you need from Data Safeguard in return. Some partners need technical answers, some need commercial terms, and some simply need a reliable contact for escalations. Saying which applies avoids promises on either side that neither can keep, and it gives the eventual partner site a clearer picture of what partners actually use."
      ]
    },
    faqs: [
      { q: "Do I need to be a large organization to partner?", a: "No size threshold is published. Describe your customers and how you would work with them through /contact/partnership-enquiries, and the team can tell you whether a partnership makes sense for both sides." }
    ]
  },
  vendors: {
    section: {
      heading: "How Data Safeguard thinks about its suppliers",
      body: [
        "Every supplier extends an organization's risk surface a little. A company that sells data protection has to be especially careful about that, because a weakness introduced through a supplier would undermine the very thing customers are paying for. That is why the vendor pages put data handling and access alongside the ordinary commercial questions, rather than treating security as an afterthought to be checked later.",
        "In practice this means proportion. A supplier of office goods is not assessed like a supplier who would touch infrastructure. The requirements scale with what the supplier would be able to see or change. Expect questions about access to be more detailed if your service involves systems or data, and expect fewer if it does not. The planned registration site would apply that same proportion, just more consistently.",
        "It also means honesty from both sides. If your organization cannot meet a requirement, say so early; there may be a reasonable alternative, or there may not, and either answer is better found at the start. Data Safeguard tries to apply the same standard to its own claims, which is why this page states plainly what does not exist yet."
      ]
    },
    faqs: [
      { q: "How long does supplier onboarding take?", a: "No standard timeline is published. It depends on what you supply and how much access is involved. Ask through /contact once you have read the vendor requirements and policies on this site." }
    ]
  },
  affiliates: {
    section: {
      heading: "Who the affiliate route suits",
      body: [
        "The affiliate route generally suits people who reach an audience that needs backups but who do not want to be involved after the introduction: writers, educators, community organisers and consultants who recommend tools as part of wider advice. Their contribution is the referral itself, and the relationship is mainly about recognising it fairly and consistently over time.",
        "If you expect to stay involved with the people you introduce, by helping them configure sources or practise restores, the partner programme described under /partners may be the better fit. That distinction matters for the planned sites too: affiliates.datasafeguard is about tracking referrals, while partners.datasafeguard is about managing an ongoing working relationship with customers.",
        "Whichever route you choose, the audience is best served by material that teaches before it sells. Linking to a relevant guide or learn article, such as a restore checklist or an explanation of retention, gives readers something useful even if they never sign up. Referrals built on that kind of value tend to produce customers who stay, which serves everyone involved."
      ]
    },
    faqs: [
      { q: "What content works well for referrals?", a: "Useful, accurate material such as the guides under /guides and articles under /learn, which teach good backup practice and describe the product without exaggeration or claims the public pages do not make." }
    ]
  },
  resellers: {
    section: {
      heading: "Questions to settle before reselling",
      body: [
        "Before offering any hosted product to your own customers, settle who holds the customer relationship, who handles first-line support, and who is billed. With Data Safeguard today, each customer organization is a separate tenant with its own plan, so these questions are not theoretical; they decide whether you or your customer owns the organization and its billing.",
        "Settle also how restores will be handled. Backups are routine; restores are urgent and stressful. Your customers will expect you to know what to do. Make sure someone on your team has used the Restore Guide and worked through a restore checklist for each source your customers rely on, and agree in advance when an issue moves from your team to Data Safeguard support.",
        "Finally, agree how product changes reach your customers. Until a reseller site or changelog exists, announcements appear under /news. A reseller who passes relevant changes on promptly will avoid the awkward situation of a customer learning something about their own backup tool before their supplier does."
      ]
    },
    faqs: []
  },
  marketplace: {
    section: {
      heading: "Evaluating any add-on for a backup tool",
      body: [
        "Whenever a marketplace does appear, for Data Safeguard or for any other backup product, the questions to ask of an add-on are the same. What credentials does it need, and are they the minimum? Where does it send data? Who maintains it, and what happens if they stop? Does its activity appear in the audit trail like everything else? An add-on that cannot answer those clearly does not belong near your backups.",
        "Those questions are worth applying now, too, to any script or tool you have built around backups yourself. Homemade glue code often holds powerful credentials and is maintained by one person. Replacing it with a built-in integration, where one exists, usually reduces risk rather than adding it, and it puts the activity under the same access control and Audit Log as the rest of your organization.",
        "In short, breadth is not the goal. Fewer, well-understood connections are easier to secure and easier to restore from. That is the standard the seven verified integrations are held to, and it would be the standard for anything a future catalogue lists."
      ]
    },
    faqs: [
      { q: "Should I replace my own backup scripts with built-in integrations?", a: "Where a verified integration covers the source, using it brings the work under the app's access control, schedules and Audit Log instead of a script one person maintains. Check /integrations for coverage." }
    ]
  },
  procurement: {
    section: {
      heading: "A practical purchasing checklist",
      body: [
        "Procurement teams move faster with a short, concrete checklist. First, confirm the scope: which databases and repositories will be backed up, and whether they are among the verified integrations listed on /integrations. Second, count them and estimate storage, because plans are limited by databases, storage and members. Third, decide who needs access and how many members that means for the plan.",
        "Next, decide whether SSO/SAML, an SLA or onboarding are requirements. Those are part of the Enterprise plan, which is priced on custom terms, so a requirement for any of them moves the purchase into a sales conversation. If none are required, Pro or Business may be sufficient and can be selected in Plan & Usage without negotiation.",
        "Finally, collect the documents your process needs and note which ones are not published. Ask for those through /contact/contact-sales, in writing, and record the answers. A clear record of what was confirmed, and what was not available, protects both the buying team and the engineers who will run the product afterwards."
      ],
      bullets: [
        "Scope against the verified integrations",
        "Count databases, storage and members",
        "Decide on SSO/SAML, SLA and onboarding needs",
        "Request unpublished documents in writing"
      ]
    },
    faqs: [
      { q: "Which plan includes SSO/SAML?", a: "Enterprise, which also includes unlimited usage, an SLA and onboarding. It is priced on custom terms, so the route is /contact/contact-sales rather than a self-service plan change." }
    ]
  },
  developers: {
    section: {
      heading: "A developer's first hour with Data Safeguard",
      body: [
        "Without an SDK, the most useful first hour looks like this. Sign up on the Free plan, create an organization dedicated to evaluation, and add a project. Connect one source you understand well, ideally a disposable copy of a real database or a test repository, using a dedicated low-privilege credential created for the purpose rather than your personal or admin account.",
        "Run a backup, then open Backup History to see the result. Set a schedule and think about whether the frequency matches how often the data changes; the scheduling and retention guide for your source helps here. Then open the Restore Guide and restore into a separate environment you control. Confirm the restored data is what you expected, including row counts or commit history.",
        "Last, look at the Audit Log to see your own actions recorded, and invite a colleague as a member with limited access to see how Access Control behaves. At the end of that hour you understand the product's real surface area, which is more than many SDK quick-starts teach about the systems they wrap."
      ]
    },
    faqs: []
  },
  docs: {
    section: {
      heading: "Using the current material as an operating manual",
      body: [
        "If your team needs internal documentation now, you can assemble a reliable operating manual from what is already published. For each source you protect, record which integration page and guides apply, the schedule you chose and why, the retention you settled on, who has access in the organization, and where restore instructions live. Link to the public pages rather than copying them, so your manual stays current.",
        "Add the parts that only your team knows: where test restores are performed, who approves a production restore, and how you confirm a restore succeeded. Those are the parts no vendor documentation can supply, and they are usually what is missing when a real incident happens. The restore checklists under /guides give you a structure to fill in.",
        "Review the manual whenever something changes in your setup, and at least after each restore test. Documentation that is checked against reality stays useful; documentation that is written once and filed tends to be wrong at exactly the moment it is needed."
      ],
      bullets: [
        "Per source: integration page, guides, schedule, retention",
        "People: members, roles and restore approvers",
        "Process: test restore location and success checks",
        "Review: after each restore test"
      ]
    },
    faqs: []
  },
  api: {
    section: {
      heading: "Common API requests and today's answers",
      body: [
        "People ask for an API for a handful of recurring reasons, and most have a workable answer today. Triggering a backup before a deployment is the most common; the practical alternative is to schedule backups at a frequency that keeps the window small, or to start a backup manually in the app before a risky change. Neither is as elegant as a pipeline step, but both work.",
        "Reporting is the second reason: putting backup status into an existing dashboard. Without an API, that means reviewing Backup History directly, and making it someone's explicit responsibility. For many teams a weekly review by a named person catches problems as reliably as an automated feed would, and it avoids creating yet another credential with read access to backup metadata.",
        "The third reason is provisioning many organizations or sources at once. There is no bulk tooling, so that work is done through the app. If you are facing it at scale, mention it to /contact/contact-sales; Enterprise onboarding exists precisely to help larger setups get configured correctly."
      ]
    },
    faqs: []
  },
  status: {
    section: {
      heading: "Writing your own incident notes",
      body: [
        "When something does go wrong, the most useful record is often the one your own team keeps. Note when the problem was noticed, what was affected, what Backup History and the Audit Log showed, what you reported to support and when, and what resolved it. Those notes help you spot patterns, such as a source that fails every time its credentials rotate.",
        "Your notes also make support conversations faster. A report that includes the time, the source type and the exact failure shown in Backup History lets the team investigate directly instead of asking follow-up questions. That matters most during a real incident, when every exchange costs time and attention.",
        "Over months, the notes become a small history of reliability for your own setup, which is more relevant to you than any provider-wide figure. They show where your weak points are, and they give you evidence when deciding whether to change schedules, credentials or storage destinations."
      ]
    },
    faqs: []
  },
  integrations: {
    section: {
      heading: "Choosing a storage destination",
      body: [
        "The choice between Amazon S3 and Google Drive as a backup destination usually follows where your organization already works. Teams with infrastructure on AWS often prefer S3, where bucket policies and access keys are familiar. Teams that live in Google Workspace may find Drive simpler to manage. Either way, the backups should sit apart from the systems they protect.",
        "Whichever you choose, apply the same discipline as for sources. Use a dedicated credential with only the access Data Safeguard needs, and avoid sharing it with other tools. The storage-specific guides under /guides explain credential security, retention and monitoring for each destination, and /glossary defines terms such as object storage and write-only credentials.",
        "Remember that storage counts against your plan: 10 GB on Free, 250 GB on Pro, 500 GB on Business, and unlimited on Enterprise. Retention settings drive storage use more than anything else, so decide how far back you genuinely need to restore before keeping everything indefinitely."
      ]
    },
    faqs: []
  },
  sandbox: {
    section: {
      heading: "Building a simple test environment of your own",
      body: [
        "A useful test environment for backup evaluation can be small. You need one or two sources that resemble production in structure, such as a database with representative tables and a modest amount of data, plus a separate place to restore into. Many teams create both on infrastructure they already run, kept clearly labelled as test.",
        "Seed the test source with realistic but non-sensitive data. Copying production data into a test system creates a second copy of sensitive information to protect, which defeats part of the purpose. Generated data or a scrubbed subset usually exercises backups and restores just as well, and it can be shared with colleagues during an evaluation without concern.",
        "Once the environment exists, keep it. It becomes the place where you practise restores on a schedule, try new retention settings and train new team members, long after the evaluation is over. In that sense, a self-built test environment does more for you than any vendor sandbox could."
      ]
    },
    faqs: []
  },
  labs: {
    section: {
      heading: "Reading feature claims critically",
      body: [
        "Backup products are often described with a long list of capabilities, and it is easy for claims to drift from what a product actually does. A useful habit is to ask, for any capability, where it is documented by the vendor and whether you can see it in the product yourself. If neither is true, treat the claim as unverified, however confidently it is made.",
        "Applied to Data Safeguard, that habit is straightforward: the features page, the integrations pages and the pricing page are the published record, and the app lets you check each claim directly on the Free plan. Anything outside that record, including anything described as beta or coming soon, should not shape your backup plans.",
        "That discipline is also what a labs site would rely on. Clearly labelled beta features help people decide what to trust. Unlabelled promises do the opposite. Until a labs site exists, the absence of beta labels in the product is itself the information: what you see is what is supported."
      ]
    },
    faqs: []
  },
  changelog: {
    section: {
      heading: "Keeping a change record for audits and reviews",
      body: [
        "Many teams need to show, during a review or audit, how their backup setup has changed over time. Without a vendor changelog, the most defensible evidence is what your own organization records: Audit Log entries showing configuration changes, Backup History showing outcomes, and your own notes explaining why decisions were made.",
        "Record that evidence at sensible intervals rather than trying to reconstruct it later. A short monthly note listing schedule changes, member changes and restore tests, with references to the relevant records, is usually enough. /learn covers why audit records matter for backup practice, and /glossary defines terms such as audit log and activity log.",
        "When a public changelog does launch, it will complement this record by explaining changes on the product side. Your own record will still be needed, because only it can show what your organization did with the product, which is what reviewers most often want to see."
      ]
    },
    faqs: []
  }
};

/** Extra paragraphs, each added to the next section that has only two paragraphs. */
const more: Record<string, { paras: string[]; faq?: { q: string; a: string } }> = {
  vendors: {
    paras: [
      "Suppliers sometimes ask whether registering commits them to anything. Expressing interest does not create a contract, and no supplier relationship begins until terms are agreed in writing. The planned site would keep that sequence: register, be assessed, then agree terms. Reading the policies first simply means the later conversation starts on common ground."
    ]
  },
  affiliates: {
    paras: [
      "Disclosure is part of honest referral work too. Readers should know when a recommendation is connected to an affiliate relationship. Follow whatever disclosure rules apply where you publish, and check /affiliates/affiliate-terms for anything the programme itself requires.",
      "If you already publish material about backups, a practical way to start is to review it against the public pages before applying. Correct any claim the product does not support, and link to the relevant integration or pricing page instead of restating limits from memory. That small exercise makes the application easier and protects your readers."
    ]
  },
  marketplace: {
    paras: [
      "For buyers comparing tools, the absence of a marketplace is worth weighing honestly. If you need connections beyond the seven verified integrations, Data Safeguard does not offer them today, and /compare is the place to set that against what the product does provide, such as tenant isolation, audit records and a guided restore."
    ]
  },
  procurement: {
    paras: [
      "Procurement can also help engineers by asking early who will own the product after purchase. A named owner who reviews Backup History, manages members and schedules restore tests turns a purchase into protection. Without one, even a well-chosen tool drifts. Recording that owner alongside the purchase decision costs nothing and prevents that gap.",
      "It is reasonable, too, to ask how support works before buying. Support for every plan starts at /support/contact-support, with the help centre at /support/help-centre. Enterprise adds an SLA and onboarding under its custom terms, which a buying team should read in full before signing."
    ]
  },
  developers: {
    paras: [
      "Engineers sometimes treat the absence of an SDK as a sign that a product is immature. It is better read as a choice about where the product's effort goes: into the backup and restore paths themselves, which are what teams depend on in an incident, rather than into a programmable surface that would also need securing and maintaining.",
      "If you maintain internal runbooks, link to the relevant integration and guide pages rather than copying their content. The public pages are kept current, and a runbook that points to them ages more gracefully than one that duplicates details which may later change."
    ],
    faq: { q: "Where do I report a bug I find while testing?", a: "Use /support/contact-support. Include the source type, what you did, what you expected and what Backup History or the Audit Log showed. Clear reports are resolved faster and help improve the product for everyone." }
  },
  docs: {
    paras: [
      "Documentation is only as good as its accuracy, so the material on this site describes the product as it is. It covers the app areas, the seven verified integrations and the four plans, and it avoids describing capabilities that are not published, such as point-in-time recovery or region selection. A dedicated docs site would hold itself to the same rule, page by page.",
      "Separating documentation onto its own site is mostly about navigation and versioning. Reference material benefits from a structure that marketing pages do not need: a consistent sidebar, predictable URLs per topic, and search that returns precise answers. That is the improvement docs.datasafeguard is meant to bring, not new information that is currently hidden.",
      "Until then, browser bookmarks are an underrated tool. Bookmark the integration page, the five guides for each source you use, and the app's Restore Guide. In an incident, having those one click away saves the minutes that matter most."
    ],
    faq: { q: "Is the glossary useful for technical readers?", a: "Yes. /glossary defines terms used across the guides, such as RPO, RTO, retention policy, write-only credentials and restore testing, in plain language that helps teams agree on what they mean before writing internal procedures." }
  },
  api: {
    paras: [
      "Being clear about the absence of an API also protects you. Unofficial scripts that automate a web interface by imitating a browser are fragile and often require storing a member's password somewhere it should not be. We advise against them. If something genuinely needs automating, raise it with us instead of working around the app.",
      "The same caution applies to third-party tools that claim to integrate with Data Safeguard through an API. Since none is published, such a claim is not one we can stand behind. Check /integrations for what is supported and ask through /contact if anything is unclear."
    ],
    faq: { q: "Is it safe to automate the web app with browser scripts?", a: "We advise against it. Such scripts are fragile and usually require storing a member's credentials outside the app. If you need automation, describe your use case through /contact instead." }
  },
  status: {
    paras: [
      "It is worth separating what Data Safeguard can see from what only you can see. The service can tell whether its own systems are running. It cannot know that a firewall change on your side now blocks a database, or that a repository was renamed. Those failures show up in your Backup History, which is why checking it is your part of the job.",
      "If you are evaluating Data Safeguard and need availability commitments, be direct about it. The Enterprise plan includes an SLA, and /contact/contact-sales can explain its terms. For other plans, no availability figure is published, and it would be wrong for this page, or anyone else, to supply one on our behalf.",
      "Internally, make sure the people who would notice a problem know where to report it. A short note in your own runbook pointing to /support/contact-support, with the details to include, turns a vague worry into a useful report within minutes."
    ],
    faq: { q: "Why not publish an uptime percentage now?", a: "A figure is only meaningful if it is measured and reported consistently, including the bad periods. Data Safeguard does not publish one, and we would rather say so than offer an unsupported number." }
  },
  integrations: {
    paras: [
      "For a sense of how each integration fits a wider practice, pair the integration pages with /learn. Articles there explain retention, offsite copies and restore testing in general terms, and they help you decide settings for a particular source rather than accepting defaults without thinking about how far back you may one day need to go.",
      "Each integration page describes what is supported for that system and links onward to the relevant guides. Reading the page before connecting a source avoids the most common setup surprises, such as networking rules that block access or credentials that lack a needed permission.",
      "Integration information is also useful outside setup. When a source changes, for example a database upgrade or a repository moving between organizations, revisit its integration page and credential guide to confirm the connection still matches good practice and still has exactly the access it needs, no more."
    ],
    faq: { q: "What happens to backups if a source's credentials change?", a: "Backups for that source will fail until the stored credentials are updated in the app. Check Backup History after any credential rotation, and see the credential security guide for that source under /guides." }
  },
  sandbox: {
    paras: [
      "Time-box the evaluation and write down what you want to learn before starting. Typical questions are whether backups of your sources complete reliably, how long a restore takes for realistic data, and whether the access model suits your team. Answering those with evidence from your own test runs is far more persuasive to colleagues than a demo would be.",
      "Evaluation organizations are also a good place to try Access Control. Invite a colleague with limited access and check what they can and cannot see or do. Understanding the permissions model before production use avoids granting broad access out of convenience later, which is one of the most common mistakes in any shared tool.",
      "When the evaluation ends, decide deliberately what happens to its credentials. Revoke or rotate any test credentials you created for sources and storage, even if the data behind them was not sensitive. Unused credentials left active are a quiet risk that tends to be forgotten."
    ],
    faq: { q: "Does an evaluation organization affect my production organization?", a: "No. Each organization is an isolated tenant with its own projects, members and data. Keeping evaluation separate is a good habit even after you start using the product in production." }
  },
  labs: {
    paras: [
      "For organizations with strict change control, the lack of beta features is a convenience. There is nothing experimental to disable, review or exclude from approval processes. Every part of the product you use is part of the supported product, documented on the public pages, and subject to the same access control and audit records as everything else.",
      "Data Safeguard's restraint here is deliberate. Many backup vendors publish long lists of upcoming capabilities, and buyers sometimes choose a tool for features that arrive late or not at all. Describing only what exists makes the product look smaller on paper, but it means every capability you read about is one you can use today.",
      "That restraint also applies to integrations. The seven verified integrations are the full list. A labs site would be the natural place to trial a new one with willing users before release, but no such trial is running, and none is announced.",
      "If you care about a capability strongly, the most effective step is a specific request through /contact describing the problem, the systems involved and how you handle it today. Requests in that form are far more useful than votes for a feature name."
    ],
    faq: { q: "Would beta features be available on every plan?", a: "No beta programme exists, so no eligibility rules are published. If a labs site launches, this page will explain who can opt in and on what terms." }
  },
  changelog: {
    paras: [
      "Release notes would also matter to the verified integrations. When a source system changes, for example a new major version of a database, users need to know whether backups of it are affected. Until a changelog exists, check the integration page under /integrations and ask support if you are planning an upgrade and are unsure how it interacts with your backups.",
      "A changelog also builds trust in a quieter way. When a vendor records changes consistently, customers learn that nothing shifts without notice, and they stop worrying about silent changes. Data Safeguard wants to earn that trust properly, which means starting a changelog only when it can be kept complete and dated from its first entry.",
      "In the meantime, if a change on the product side affects how you use Data Safeguard, it should appear under /news. If you notice a difference that was not announced, tell support; that report is valuable precisely because no changelog yet exists to catch it.",
      "For teams with formal change management, treat Data Safeguard configuration changes like any other: record them, review them and keep the Audit Log reference alongside each entry."
    ],
    faq: { q: "Can I see a history of past releases?", a: "No release history is published, and we will not reconstruct one here. Announcements appear under /news, and your own organization's changes are recorded in the Audit Log." }
  }
};

export const ecosystemSitesB: SitePage[] = basePages.map((p) => {
  const e = extras[p.slug];
  const m = more[p.slug];
  let sections = p.sections.map((s) => ({ ...s, body: [...s.body] }));
  if (e) sections.splice(sections.length - 1, 0, { ...e.section, body: [...e.section.body] });
  if (m) {
    for (const para of m.paras) {
      const target = sections.find((s) => s.body.length < 3);
      if (target) target.body.push(para);
    }
  }
  const faqs = [...(p.faqs ?? []), ...(e ? e.faqs : []), ...(m && m.faq ? [m.faq] : [])].slice(0, 6);
  sections = sections.slice(0, 6);
  return { ...p, sections, faqs };
});
