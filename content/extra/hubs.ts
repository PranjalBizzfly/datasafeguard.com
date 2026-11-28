import type { Extra } from "../types";

// Hub-page expansion, keyed by route path. Verified facts only (see content/WRITER-BRIEF.md).
export const extra: Record<string, Extra> = {
  "/product": {
    sections: [
      {
        heading: "How the app is organised",
        body: [
          "Everything in Data Safeguard happens inside an organization. You create one when you sign up, and it gets its own dedicated, isolated database. Inside it, Projects group your sources and carry their own cron schedule and retention policy. That lets a production database, a staging environment and a code repository each follow rules that suit them, without one policy being forced on all of them.",
          "The areas listed above follow the life of a backup. Workspace areas (Dashboard, Projects, Repositories, Databases) are where you connect and organise sources. Protection areas (Backups, Backup History, Restore Guide, Downloads) are where jobs run and where you go when you need data back. Insight areas (Reports, Scheduled Reports, Audit Log, email notifications) tell you what happened. Team and Platform areas (Members, Access Control, Single Sign-On, Plan & Usage, Organizations, Settings) control who can do what and how the organization is configured.",
        ],
      },
      {
        heading: "A first week in the app",
        body: [
          "A practical way to get started is to work through the app in the same order as the three published steps: connect sources, schedule policies, then monitor. Credentials are encrypted as you enter them and are write-only, so whoever sets up a connection should have the right details ready, because they won't be shown again.",
        ],
        bullets: [
          "Day 1: create the organization, invite teammates and decide who needs which role.",
          "Day 2: add your most important database and set its project's schedule and retention.",
          "Days 3 to 4: add the remaining databases, repositories and cloud sources.",
          "Day 5: review Backup History and the Dashboard, and confirm who receives failure emails.",
          "End of week: walk through the Restore Guide with your team so recovery doesn't depend on one person.",
        ],
      },
      {
        heading: "What this tour does and doesn't show",
        body: [
          "These pages describe each area from its name and its published description. They deliberately don't describe individual buttons or screens, which can change between releases. The quickest way to see the interface is to create a free organization: the Free plan includes 3 databases, 10 GB of storage and 3 members, with no credit card required. For questions about a specific workflow, contact sales.",
        ],
      },
    ],
  },
  "/use-cases": {
    sections: [
      {
        heading: "Finding your starting point",
        body: [
          "Teams come to backups from different directions. A startup may have one production database and no time to maintain scripts. An agency may manage many clients' sources and need clean separation between them. A database administrator may care most about retention and restore drills, and an engineering leader about visibility and accountability. The pages above take each of these situations in turn and map them to Data Safeguard's published features.",
          "Whichever page you start from, the underlying building blocks are the same: per-project cron schedules and retention, AES-256-GCM encryption at rest with write-only credentials, a dedicated isolated database per organization, per-role permissions with member invites and a complete audit log, and email alerts on failures, storage-quota warnings and a weekly digest.",
        ],
      },
      {
        heading: "Matching a plan to your team",
        body: [
          "Plan choice mostly comes down to three published limits: how many databases you protect, how much backup storage you need, and how many people need access. Free covers 3 databases, 10 GB and 3 members. Pro covers 15 databases, 250 GB and 15 members. Business covers 30 databases, 500 GB and 50 members. Enterprise is custom-priced with unlimited usage, SSO / SAML, and SLA & onboarding. Each use-case page suggests a starting point, and the comparison pages show the signals that it's time to move up.",
        ],
      },
    ],
  },
  "/industries": {
    sections: [
      {
        heading: "Common ground across industries",
        body: [
          "The causes of data loss look much the same in every sector: human error, failed migrations, bad deployments, compromised credentials, ransomware and provider incidents. What differs is which data matters most, how long you need to keep copies, and who needs to see the evidence. The industry pages above look at those differences in general terms and show how scheduled, encrypted, isolated and audited backups apply.",
          "These pages don't make regulatory or compliance claims. Retention periods, data-residency requirements and audit obligations depend on your jurisdiction and contracts, so treat each page as a starting point for a conversation with your compliance team. For details these pages can't confirm, such as hosting location or attestation reports, contact sales.",
        ],
      },
      {
        heading: "Questions worth answering first",
        body: ["Before choosing schedules and retention, most teams benefit from writing down a few answers. The industry pages help you work through them for your sector."],
        bullets: [
          "Which systems would stop the business if their data were lost today?",
          "How much data loss, measured in time, is acceptable for each one?",
          "How long must copies be kept, and who decides?",
          "Who should be able to download backups, and who should only see status?",
          "How will you show an auditor or customer that backups ran and were reviewed?",
        ],
      },
    ],
  },
  "/faq": {
    sections: [
      {
        heading: "How these answers are written",
        body: [
          "Every answer in this FAQ comes from Data Safeguard's published product information: the features, supported sources, plan limits and app areas described across this site. Where a question goes beyond what has been published, such as data residency, specific restore mechanics or billing terms, the answer says so and suggests contacting sales rather than guessing. That keeps the FAQ trustworthy, even when the honest answer is \"we need to confirm\".",
          "The topics above are grouped the way most evaluations go: getting started and pricing first, then security and supported sources, then scheduling, restores, team access and reporting, and finally organizations and billing.",
        ],
      },
      {
        heading: "Can't find your answer?",
        body: [
          "Try the site search, which covers every page including the guides, glossary and learning articles. For questions about Enterprise (unlimited usage, SSO / SAML, SLA & onboarding), security reviews or anything specific to your environment, the contact page reaches the sales team. You can also create a free organization and explore the app directly: the Free plan needs no credit card.",
        ],
      },
    ],
  },
};
