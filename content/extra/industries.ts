import type { Extra } from "../types";
export const extra: Record<string, Extra> = {
  "backups-in-software-and-saas": {
    sections: [
      {
        heading: "A typical SaaS data inventory and what to protect first",
        body: [
          "Most software companies hold data in a handful of predictable places: the primary application database, a secondary document or cache store, file uploads in object storage, source code and infrastructure configuration in Git, and supporting systems such as billing records or support tooling. Not all of these carry equal weight. Customer-facing records that cannot be regenerated deserve protection first.",
          "Rank each item by two questions: can it be rebuilt from something else, and what happens to customers if it is gone? Caches and search indexes can usually be rebuilt. The application database and uploaded files usually cannot. Code lives in Git, but a repository backup protects against account loss or accidental deletion of the organization.",
        ],
        bullets: [
          "First: production MySQL, PostgreSQL or MongoDB databases",
          "Second: customer uploads in Amazon S3 or DigitalOcean storage",
          "Third: GitHub repositories holding code and configuration",
          "Later or never: caches and indexes that can be rebuilt",
        ],
      },
      {
        heading: "Incident scenarios and a sample schedule",
        body: [
          "Consider a few generic scenarios. A migration script drops a column across all tenants. A support engineer runs an update without a filter. An attacker obtains a cloud console login and deletes storage. In each case, recovery depends on having an independent copy from before the event, and on knowing how to restore it quickly.",
          "A sample approach: production databases backed up several times a day with retention covering at least a few weeks, uploads daily, repositories daily, and staging nightly with short retention. Data Safeguard sets cron and retention per project, so each line can live in its own project. Ask your compliance team whether any customer contracts require longer retention.",
        ],
        bullets: [
          "Questions for your compliance team: do contracts set retention or deletion terms?",
          "Must backups of deleted customer data be purged on a schedule?",
          "Who must approve access to production backups?",
        ],
      },
      {
        heading: "Restore drills for software teams",
        body: [
          "A restore drill turns a backup plan into evidence. Pick one production database, follow the Restore Guide to bring a recent copy into an isolated environment, and run a few checks: record counts, a sample of recent rows and whether the application starts against it. Note how long each step took.",
          "Repeat the drill on a regular calendar and after major schema changes. Rotate who leads it so more than one engineer knows the process. Keep the results with your incident documentation, since they give support and leadership a realistic idea of how long recovery would take.",
          "Write down anything that slowed the drill, such as missing access, unclear steps or a dependency nobody remembered. Fixing those small gaps between drills is where most of the improvement in recovery time comes from.",
        ],
        bullets: [
          "Restore into an isolated environment, never production",
          "Check counts and recent records",
          "Time each step",
          "Rotate who leads the drill",
        ],
      },
    ],
    faqs: [
      { q: "What should a SaaS company back up first?", a: "Start with production databases holding customer records that cannot be rebuilt, then user uploads, then code repositories. Caches and derived data usually come last or not at all." },
      { q: "How long should SaaS backups be kept?", a: "That is a business and legal decision. A few weeks of rolling copies is a common technical starting point, but consult your compliance team about contract and regulatory terms before setting retention." },
    ],
  },
  "backups-in-ecommerce": {
    sections: [
      {
        heading: "Ecommerce data inventory, ranked by impact",
        body: [
          "An online store typically holds orders, customer accounts, the product catalog with prices and stock levels, product images and media, discount rules, and the storefront theme or application code. Orders and customer accounts are the most painful to lose, since they represent money already taken and promises already made.",
          "The catalog is often next, because rebuilding thousands of product entries by hand is slow, and wrong prices cause real losses. Images can sometimes be recovered from suppliers or original files, but that takes time. Theme and integration code should live in a repository and be backed up like any other software project.",
        ],
        bullets: [
          "Orders and payment-related records in the store database",
          "Customer accounts and addresses",
          "Product catalog, pricing and inventory",
          "Product media in Amazon S3 or DigitalOcean storage",
          "Theme and integration code in GitHub",
        ],
      },
      {
        heading: "Generic incident scenarios and a retention approach",
        body: [
          "Typical incidents include a bulk price import that overwrites the catalog with wrong values, a plugin update that corrupts order tables, a mistaken deletion of a product category, and a compromised admin account removing media. Each is easier to recover from when there is a recent copy taken before the change and a team that has practiced restoring it.",
          "A sample approach: the order database backed up frequently, especially during campaigns, the catalog daily and before bulk imports, media daily or weekly depending on change rate, and code daily. Keep retention long enough to catch problems noticed after a weekend or holiday. Bring questions about how long customer data may be kept to your compliance team.",
        ],
        bullets: [
          "Ask compliance: how long may customer order data be retained in backups?",
          "Are payment details ever stored in our own database, and should they be?",
          "Who may download backups containing customer data?",
        ],
      },
      {
        heading: "Roles and access in an ecommerce team",
        body: [
          "Store teams often mix developers, marketers and operations staff. Only a few of them need anything to do with backups. Give the developer or agency responsible for the platform management rights, and limit downloads, since backups contain customer details and order history.",
          "Use member invites rather than shared logins, especially when external agencies help during busy seasons. Remove temporary helpers when the campaign ends, and check the audit log after peak periods to confirm nothing unexpected changed.",
          "Before peak trading, confirm that the people listed in Members are the people who should be there, and that failure alerts reach someone available during the busiest hours. Peak periods are the worst time to discover that the only person with access is on leave, or that alerts are going to an inbox nobody is watching.",
        ],
        bullets: [
          "Platform owner manages schedules and retention",
          "Downloads restricted to the people who restore",
          "Seasonal helpers invited individually and removed afterwards",
          "Audit log reviewed after peak trading",
        ],
      },
    ],
    faqs: [
      { q: "Should we back up before a large catalog import?", a: "As general practice, yes. A fresh copy before a bulk change gives you a clean point to return to if the import goes wrong. Check that the most recent scheduled job completed before you start." },
      { q: "Do product images need the same schedule as orders?", a: "Usually not. Orders change constantly, while media changes less often. Separate projects let you set a different cron schedule and retention for each source." },
    ],
  },
  "backups-in-fintech": {
    sections: [
      {
        heading: "Fintech data inventory and protection priorities",
        body: [
          "Financial software usually holds account records, transaction ledgers, balances, customer identity information, reconciliation data, and the code and configuration that apply business rules. Ledgers and transaction records sit at the top of the list, because errors in them affect money and are difficult to reconstruct without an independent record.",
          "Customer identity records come next, followed by reconciliation outputs and configuration such as fee rules. Configuration is easy to overlook, yet restoring a ledger without the rules that produced it can make results hard to interpret. Keep code and rule configuration in repositories and include those repositories in your backup plan.",
        ],
        bullets: [
          "Transaction ledgers and balances",
          "Customer identity and account records",
          "Reconciliation outputs and statements",
          "Business rule configuration and code in GitHub",
        ],
      },
      {
        heading: "Incident scenarios and questions for your compliance team",
        body: [
          "Generic incidents in this sector include a faulty deployment writing incorrect balances, a batch job running twice, an integration partner sending malformed data that is imported unchecked, and credential theft leading to deliberate deletion. Several of these are silent at first, which is why retention that reaches back further than your detection time matters.",
          "A sample approach: ledgers backed up frequently with longer retention, identity records daily, and configuration repositories daily. Data Safeguard encrypts stored backups with AES-256-GCM and keeps credentials write-only, but technical controls do not settle regulatory questions. Bring the questions below to your compliance team before fixing retention.",
        ],
        bullets: [
          "What minimum and maximum retention apply to financial records?",
          "Are there rules on where backup copies may be stored?",
          "What access review frequency is expected for production data?",
          "What evidence of restore testing should we keep?",
        ],
      },
      {
        heading: "Separating duties around financial data",
        body: [
          "Separation of duties is a familiar idea in finance, and it applies to backups. The people who change backup schedules need not be the people who can download ledger copies. Per-role permissions let you split these responsibilities so no single account controls everything.",
          "Review the split regularly and record the reviews. The audit log shows changes as they happen, and the weekly digest gives a summary of backup activity. Your compliance team can advise whether a particular review frequency is expected.",
          "When engineers need production-like data for debugging, consider a defined request process rather than direct download rights. A request leaves a record, gives a second person the chance to ask whether masked or partial data would do, and keeps the number of full ledger copies outside controlled systems as low as possible.",
        ],
        bullets: [
          "Different roles for managing schedules and downloading data",
          "Small, named group with download rights",
          "Regular, recorded access reviews",
          "Failure alerts routed to a monitored address",
        ],
      },
    ],
    faqs: [
      { q: "Why keep longer retention for ledgers?", a: "Ledger errors are often found during reconciliation, days or weeks later. Retention that reaches back past that detection window means a clean copy still exists. Confirm the right period with your compliance team." },
      { q: "Does Data Safeguard make us compliant with financial regulations?", a: "No. It makes no compliance claims. It provides encryption at rest, RBAC and an audit log that may support your controls. Consult your compliance team." },
    ],
  },
  "backups-in-healthcare-it": {
    sections: [
      {
        heading: "Typical healthcare software data, and what comes first",
        body: [
          "Healthcare software can hold scheduling data, patient demographics, clinical notes, billing records, uploaded documents and images, plus the application code that ties them together. Systems that support care delivery directly, such as scheduling and records access, usually rank highest, because an outage affects people waiting for care.",
          "Identify which systems hold sensitive information and which do not. Some supporting tools, such as internal dashboards built on copies of data, may not need their own backups if they can be rebuilt. Reducing the number of places sensitive data lives also reduces how many backups contain it.",
        ],
        bullets: [
          "Patient-facing scheduling and records databases",
          "Uploaded documents and files in object storage",
          "Billing and claims data",
          "Application code and configuration in GitHub",
        ],
      },
      {
        heading: "Incident scenarios, schedules and questions to raise",
        body: [
          "Generic scenarios include ransomware encrypting a database server, an integration overwriting records with data from the wrong system, and an administrator deleting a table during maintenance. In each case, an encrypted, independent copy and a practiced restore process shorten the disruption.",
          "A sample approach: core records databases backed up several times daily, documents daily, and code daily, with production backups downloadable only by a small group. These are technical starting points only. Data Safeguard makes no healthcare compliance claims, so take the questions below to your compliance and legal teams.",
        ],
        bullets: [
          "Do we need a contractual agreement with any backup provider?",
          "What retention is required or permitted for each record type?",
          "Who may access production backups, and how is that reviewed?",
          "Where may backup copies be stored?",
        ],
      },
      {
        heading: "Restore testing without exposing sensitive records",
        body: [
          "Testing restores is important, but restoring patient data into a loosely controlled environment creates new risk. Plan where test restores go, who can reach that environment and how it is cleaned up afterwards. Treat the test target with the same care as production.",
          "Keep the number of people involved small and record each test. If your compliance team permits, some teams test with a non-sensitive system first to practice the process, then run less frequent tests on sensitive systems under tighter controls.",
          "After each test, confirm that every temporary copy was deleted and that the environment access was returned to normal. Write this clean-up into the test checklist itself, so it is not left to memory at the end of a long day. A forgotten test database containing real records is a common, avoidable exposure.",
        ],
        bullets: [
          "Restore into a controlled, access-limited environment",
          "Delete test copies when the test ends",
          "Record who took part and what was checked",
          "Ask your compliance team about test data handling",
        ],
      },
    ],
    faqs: [
      { q: "Which healthcare systems should be backed up most often?", a: "Usually the systems that change most and support care directly, such as scheduling and records. Set frequency by how much data you could tolerate losing, and confirm requirements with your compliance team." },
      { q: "Should test environments contain real patient data?", a: "As general practice, avoid it. Use synthetic or de-identified data in development so that development backups do not hold sensitive records. Your compliance team can advise on your obligations." },
    ],
  },
  "backups-in-education-technology": {
    sections: [
      {
        heading: "Edtech data inventory and protection order",
        body: [
          "Education platforms typically store student and staff accounts, course content, enrollments, assignment submissions, grades, messaging and the application code. Grades and submissions are the most sensitive to loss, since they represent student work and outcomes that are hard to reproduce, especially near deadlines.",
          "Course content built by instructors comes next, because recreating lessons and quizzes takes considerable effort. Accounts can sometimes be resynchronized from an institution's directory, which may lower their priority, but check whether your platform holds anything in accounts that the institution does not.",
          "Map each item to the system that holds it and to the person who would notice first if it disappeared. Instructors usually spot missing content, students spot missing submissions, and administrators spot enrollment problems. Knowing who notices helps you set retention long enough to cover the delay between a loss and the first report of it.",
        ],
        bullets: [
          "Grades, submissions and assessment results",
          "Course content and question banks",
          "Uploaded files in Amazon S3 or DigitalOcean storage",
          "Enrollment and account records",
        ],
      },
      {
        heading: "Incident scenarios and a term-aware retention approach",
        body: [
          "Generic incidents include a gradebook bulk edit applied to the wrong course, an end-of-term cleanup script deleting active courses, and a storage misconfiguration that removes submissions the night before a deadline. These often happen at the busiest times, when there is least room for slow recovery.",
          "A sample approach: grades and submissions backed up frequently during term and especially around assessment periods, content daily, and code daily. Keep longer retention through the end of each term so disputes raised after grading can be checked against earlier copies. Ask your compliance team, and your institutional customers, how long student data may be kept.",
        ],
        bullets: [
          "How long may student records be held in backups?",
          "Do institutional contracts require deletion at contract end?",
          "Who at the institution should be notified after an incident?",
        ],
      },
      {
        heading: "Roles across schools, instructors and staff",
        body: [
          "Edtech companies often work with institutions that have their own IT teams. Decide internally who manages backups and who can download them, then agree with institutions who should be told about failures or incidents. Keep download rights inside your engineering team.",
          "Use member invites for each engineer and remove contractors who helped with term-start work. Records of who accessed backups, kept in the audit log, can help answer questions from institutions about how student data is handled.",
          "Instructors and school administrators should not need access to backups at all. Instead, publish a simple route for them to report lost work, such as a support contact, and make sure the engineering team can find the relevant course and time period quickly. Clear intake speeds recovery and avoids sharing access more widely than needed.",
        ],
        bullets: [
          "Engineering owns backup management",
          "Downloads restricted to a small group",
          "Contractors removed after seasonal work",
          "Institution contacts agreed for incident notice",
        ],
      },
    ],
    faqs: [
      { q: "Should edtech backup schedules change during the year?", a: "Many teams increase frequency around exams and deadlines. Cron schedules are set per project, so you can tighten them during peak periods and relax them during breaks." },
      { q: "What should we protect first on a learning platform?", a: "Grades and student submissions, then instructor-built course content. These are the hardest to recreate and the most disruptive to lose during term." },
    ],
  },
  "backups-in-media-and-publishing": {
    sections: [
      {
        heading: "What a publisher typically holds, and what to protect first",
        body: [
          "Publishers usually hold an article database in a content management system, drafts and revision history, media libraries of images, audio and video, subscriber and newsletter lists, and theme or template code. The published archive is often the core asset, since it drives traffic and represents years of work.",
          "Media libraries are frequently the largest data set and the hardest to replace, especially licensed or commissioned work. Subscriber lists matter commercially and contain personal data. Theme code is easier to recover if it lives in a repository, but should still be included in backups.",
          "Also record where each asset originally came from. Commissioned photography, syndicated articles and licensed video may have different replacement options, and some cannot be replaced at all. Knowing which assets are irreplaceable helps you decide where longer retention or more frequent schedules are worth the storage they use.",
        ],
        bullets: [
          "Content database holding articles and revisions",
          "Media library in Amazon S3 or DigitalOcean storage",
          "Subscriber and membership records",
          "Theme and template code in GitHub",
        ],
      },
      {
        heading: "Incident scenarios and a retention approach for archives",
        body: [
          "Generic incidents include a plugin update that corrupts the content database, an editor unpublishing or deleting a section by mistake, and a compromised account defacing pages. Media storage cleanup jobs can also remove files still referenced by older articles, which may go unnoticed until readers report broken pages.",
          "A sample approach: the content database backed up several times a day during publishing hours, media daily or weekly depending on volume, subscriber data daily and code daily. Keep longer retention for media because broken references surface slowly. Storage on your plan will shape what is practical, so plan by published limits.",
        ],
        bullets: [
          "Ask compliance: how long may subscriber data be retained?",
          "Do licensing agreements restrict where media copies may be stored?",
          "Must deleted content be removed from backups after a takedown?",
        ],
      },
      {
        heading: "Access for editorial and technical staff",
        body: [
          "Editorial teams need the content system, not the backups. Keep backup management with the technical team and give editors a clear route to request a recovery when content disappears. A simple request process prevents panicked, ad hoc access during an incident.",
          "Use per-role permissions to limit who can change schedules or download copies of the content and subscriber databases. Review members after staff changes, since newsrooms and publishing teams often bring in freelancers for limited periods.",
          "Agree how editors should describe a recovery request: which section or article is missing, roughly when it was last correct and how urgent it is. That information helps the technical team choose the right backup copy from Backup History quickly instead of restoring several candidates in turn.",
        ],
        bullets: [
          "Technical team manages backups",
          "Editors request recoveries through a named contact",
          "Freelancers given no backup access by default",
          "Member list reviewed after staffing changes",
        ],
      },
    ],
    faqs: [
      { q: "Why keep media backups longer than database backups?", a: "Missing media often goes unnoticed until someone opens an old article. Longer retention increases the chance an intact copy still exists when the problem is found." },
      { q: "What happens to backups after a legal takedown?", a: "That is a legal question. Consult your compliance or legal team about whether removed content must also be purged from backup copies, and plan retention accordingly." },
    ],
  },
  "backups-in-logistics": {
    sections: [
      {
        heading: "Logistics data inventory and first priorities",
        body: [
          "Logistics systems commonly hold shipment and order records, tracking events, warehouse inventory, routing and scheduling data, carrier and partner configuration, and proof-of-delivery files such as signatures and photos. Live shipment and inventory records come first, because operations stop or go wrong without them.",
          "Partner configuration, such as carrier rates and integration settings, is easy to overlook but painful to rebuild. Tracking event history is valuable for disputes, while proof-of-delivery files often sit in object storage and need their own schedule.",
          "Check how quickly each data set changes during a normal shift. Tracking events may arrive constantly, while carrier rates change only occasionally. That rate of change, more than size, should guide how often each source is backed up, and it helps explain to operations leaders why schedules differ between systems.",
        ],
        bullets: [
          "Shipment, order and inventory databases",
          "Carrier and partner configuration",
          "Proof-of-delivery files in object storage",
          "Routing and integration code in GitHub",
        ],
      },
      {
        heading: "Incident scenarios and a shift-aware schedule",
        body: [
          "Generic scenarios include an integration feed that floods the database with duplicate shipments, a warehouse sync that zeroes stock levels, and a failed server during a night shift when few people are watching. In each, recovery depends on a recent copy and on someone being alerted promptly.",
          "A sample approach: shipment and inventory databases backed up frequently around the clock, proof-of-delivery files daily, and configuration daily. Avoid scheduling heavy backups during peak dispatch windows. Route failure alerts to an address read by whoever is on shift. Ask your compliance team about retention for delivery records and any customer contract terms.",
        ],
        bullets: [
          "How long must delivery and proof records be kept?",
          "Do customer contracts specify recovery expectations?",
          "Are there restrictions on storing partner data in backups?",
        ],
      },
      {
        heading: "Restore drills for operational systems",
        body: [
          "In logistics, a slow recovery means delayed shipments and confused partners. Practice restoring the shipment database into a separate environment and check whether recent events, stock levels and partner settings are present. Measure how long it takes so operations leaders can plan manual workarounds for that window.",
          "Agree in advance what the operation does while systems recover: paper fallbacks, partner notifications or paused dispatch. A restore drill is a good moment to rehearse these decisions together with the people who run the warehouse floor.",
          "Include whoever receives failure alerts in at least one drill each year. Seeing the full sequence, from an alert arriving to data being back in place, helps the on-shift team judge when to escalate and when a routine retry is enough.",
        ],
        bullets: [
          "Restore the shipment database into a test environment",
          "Check recent events and stock levels",
          "Measure recovery time for operations planning",
          "Rehearse manual fallbacks alongside the drill",
        ],
      },
    ],
    faqs: [
      { q: "When should logistics backups run?", a: "Outside the busiest dispatch windows where possible, and frequently enough to match how fast shipment data changes. Cron schedules are set per project, so different systems can follow different timing." },
      { q: "Who should receive failure alerts?", a: "Whoever can act during each shift. Data Safeguard sends email alerts on failures, so route them to a shared address read by the operations or on-call team." },
    ],
  },
  "backups-for-nonprofits": {
    sections: [
      {
        heading: "A typical nonprofit data inventory",
        body: [
          "Nonprofits often hold donor and supporter records, donation history, volunteer rosters, event registrations, grant applications and reports, and a website with its own database. Donor and donation records come first, since they underpin fundraising and acknowledgements, and losing them damages trust.",
          "Grant materials and reports are next, because they are tied to deadlines and funder relationships. The website matters for visibility, but if it runs on a database it needs a backup like any other system. Spreadsheets kept on personal devices are a common gap; consider moving important records into a system that can be backed up.",
          "Ask each team or volunteer group which records they would miss most if they vanished tomorrow. The answers often reveal spreadsheets, shared folders or small tools that nobody listed as official systems. Bringing those into a managed database or storage location is usually the first step before any of them can be backed up properly.",
        ],
        bullets: [
          "Donor, supporter and donation records",
          "Volunteer and event data",
          "Grant documents in cloud storage",
          "Website database and code",
        ],
      },
      {
        heading: "Incident scenarios and a low-effort retention approach",
        body: [
          "Generic incidents include a volunteer importing a spreadsheet that overwrites donor records, a website hack that wipes the database, and a departing staff member taking the only copy of credentials. These are less about technology failing and more about limited staff and informal processes.",
          "A sample approach: donor database daily with several weeks of retention, website database daily, and documents weekly. That pattern fits within published plan limits for many small organizations. Ask your compliance or governance advisers how long donor data may be kept and what consent covers.",
        ],
        bullets: [
          "How long may donor and supporter data be retained?",
          "Does our privacy notice cover backup copies?",
          "Who on the board should be told after a data incident?",
        ],
      },
      {
        heading: "Roles when staff and volunteers change often",
        body: [
          "Turnover is common in nonprofits, so access must survive people leaving. Give at least two trusted people, such as a staff member and a board-appointed volunteer, management rights. Invite everyone individually so access can be removed cleanly.",
          "Keep download rights very narrow, since donor data is sensitive. When someone leaves, remove them from Members the same day and note it in your handover records. The audit log provides a history if questions arise later.",
          "Keep a short, private record of who holds access, which role they have and when it was last reviewed. Review it at a regular board or staff meeting. This takes a few minutes, and it means a change in volunteers or trustees never leaves the organization unsure who can reach its donor data or restore its website.",
        ],
        bullets: [
          "Two named people with management rights",
          "Individual invites, no shared logins",
          "Narrow download rights for donor data",
          "Same-day removal when people leave",
        ],
      },
    ],
    faqs: [
      { q: "What should a nonprofit protect first?", a: "Donor and donation records, followed by grant materials and the website database. These are hardest to recreate and most closely tied to funding." },
      { q: "How can a small team keep backups running without daily checks?", a: "Rely on email alerts for failures and the weekly digest for a summary. Someone only needs to act when an alert arrives or the digest shows a problem." },
    ],
  },
  "backups-in-professional-services": {
    sections: [
      {
        heading: "Professional services data inventory",
        body: [
          "Consultancies, law firms, accountancies and similar businesses hold client files, matter or engagement records, time and billing data, internal knowledge bases and, sometimes, client systems they operate on the client's behalf. Client deliverables and engagement records come first, since losing them affects both the client and the firm's ability to bill.",
          "Billing and time data follow closely. If the firm operates databases or code for clients, those belong in separate projects with schedules agreed with each client. Internal tools, such as proposal templates, matter less but still represent effort worth protecting.",
          "For each item, note who owns it: the firm, the client or both. Ownership affects how long you may keep backups, who can ask for copies and what must happen when an engagement ends. Settling ownership early avoids difficult conversations later, and gives your compliance team a clear starting point for retention decisions.",
        ],
        bullets: [
          "Client deliverables and engagement records",
          "Time tracking and billing databases",
          "Client-operated systems, kept in separate projects",
          "Internal tools and templates in GitHub",
        ],
      },
      {
        heading: "Incident scenarios and questions for compliance and contracts",
        body: [
          "Generic incidents include an employee deleting a shared client folder, a practice-management database corrupted during an upgrade, and a compromised account used to download client files. For firms, the reputational damage of exposing client data can be as serious as the loss itself.",
          "A sample approach: engagement and billing databases daily or more often, client-operated systems per contract, and internal tools weekly. Limit downloads of client backups to the people working on that engagement. Retention often depends on professional rules and contracts, so take the questions below to your compliance team.",
        ],
        bullets: [
          "How long must engagement records be kept after work ends?",
          "Do client contracts require deletion or return of data?",
          "Who may access backups of a particular client's data?",
        ],
      },
      {
        heading: "Restore drills and client communication",
        body: [
          "Firms that hold client data benefit from knowing exactly how a recovery would unfold. Practice restoring a practice-management or engagement database into a separate environment, then check that recent records are present. Record the time taken.",
          "Decide in advance who would contact affected clients after an incident and what they would say. Drills are a good time to confirm that list is current. Your compliance team can advise on any notification obligations.",
          "Where you operate systems for a specific client, consider offering to run a drill together and sharing a short written summary afterwards. It demonstrates care with their data and surfaces differences in expectations, such as how quickly they expect a system back, before an incident forces the conversation.",
        ],
        bullets: [
          "Restore into a separate environment",
          "Check recent engagement records",
          "Record recovery time",
          "Keep a current client communication contact list",
        ],
      },
    ],
    faqs: [
      { q: "Should each client's data be backed up separately?", a: "Separate projects per client make schedules, retention and access easier to manage and explain. Data Safeguard sets cron and retention per project." },
      { q: "How do we show a client their data was protected?", a: "Backup History, reports and the audit log provide records of completed jobs and access. Agree with the client what they need to see, and consult your compliance team on formal evidence." },
    ],
  },
  "backups-in-public-sector-it": {
    sections: [
      {
        heading: "Public sector data inventory and priorities",
        body: [
          "Public sector IT teams may manage resident service applications, case records, permits and licensing data, public websites, internal line-of-business systems and code. Systems that residents rely on for essential services come first, followed by records that must be kept for administrative reasons.",
          "Public websites matter for communication during incidents, so their databases deserve attention. Many teams also maintain older systems with few remaining experts; documenting and backing these up reduces dependence on one person. Classify data by sensitivity before deciding what may be piloted with any external service.",
          "Record which department owns each system and which records schedule applies to it. Ownership in public organizations is often shared across departments and suppliers, so an inventory that names an accountable owner for every system makes later decisions about retention, access and pilots far simpler to agree.",
        ],
        bullets: [
          "Resident-facing service databases",
          "Case, permit and licensing records",
          "Public website databases and content",
          "Internal application code in GitHub",
        ],
      },
      {
        heading: "Incident scenarios and a retention approach to discuss",
        body: [
          "Generic incidents include ransomware affecting shared infrastructure, an end-of-year archive process deleting active records, and a vendor integration overwriting case data. Public bodies also face scrutiny after incidents, so a documented process and records of restore tests are valuable.",
          "A sample approach for a pilot: non-sensitive systems first, with daily backups and modest retention, while procurement and compliance questions are answered. Data Safeguard makes no government approval claims. Bring the questions below to your compliance, records management and procurement teams before including sensitive systems.",
        ],
        bullets: [
          "What records retention schedules apply to each system?",
          "Are there restrictions on where backup copies may be stored?",
          "What procurement and security review is required?",
          "Who must be notified after a data incident?",
        ],
      },
      {
        heading: "Roles, separation and pilot governance",
        body: [
          "Public bodies often require clear separation between administrators, operators and reviewers. During a pilot, map those roles to per-role permissions, invite each person individually and record the setup for your governance board.",
          "Review access at the end of the pilot and before any expansion. Keep the audit log and Backup History as part of the pilot record. Enterprise lists SSO/SAML, which may matter for larger organizations; contact sales to confirm details.",
          "Document which data the pilot uses, who approved it and what conditions apply to expansion. Pilots in public organizations often outlast their planned end date, so a clear record of scope prevents sensitive systems from drifting into a pilot environment that was never approved for them.",
        ],
        bullets: [
          "Administrators, operators and reviewers in separate roles",
          "Individual invites for every pilot participant",
          "Access reviewed at pilot end",
          "Pilot records kept for governance review",
        ],
      },
    ],
    faqs: [
      { q: "Which public sector systems should a pilot start with?", a: "Low-sensitivity systems, such as a public website database or internal tools without personal data. This lets you test scheduling, alerts and restores while governance questions are resolved." },
      { q: "How do retention schedules affect backup settings?", a: "Records retention schedules set by your organization may dictate minimum and maximum periods. Retention in Data Safeguard is set per project; consult your records and compliance teams for the right values." },
    ],
  },
};
