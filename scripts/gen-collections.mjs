// Generates thin route files for Article collections. Run: node scripts/gen-collections.mjs
import { mkdirSync, writeFileSync } from "node:fs";

const cols = [
  { base: "glossary", label: "Glossary", eyebrow: "Backup glossary", items: "glossary", title: "Backup & recovery glossary", intro: "Plain-language definitions of the backup, recovery and security terms used across Data Safeguard and the wider industry.", metaTitle: "Backup & Recovery Glossary", metaDesc: "Clear definitions of backup, restore, retention, encryption, multi-tenancy and access-control terms, from RPO and RTO to AES-256-GCM and RBAC." },
  { base: "learn", label: "Learn", eyebrow: "Learn", items: "learn", title: "Learn backup and recovery", intro: "Practical articles on backup strategy, retention, restores, security and running backups as a team.", metaTitle: "Backup Strategy Articles & Best Practices", metaDesc: "Practical articles on backup strategy, retention, restore testing, encryption, access control and alerting for databases, repositories and cloud." },
  { base: "cron", label: "Cron schedules", eyebrow: "Cron reference", items: "cronPages", title: "Cron schedules for backups", intro: "Common cron expressions for backup jobs, what each one means, and when each cadence makes sense.", metaTitle: "Cron Schedules for Backup Jobs", metaDesc: "A reference of cron expressions for backup jobs: every 15 minutes, hourly, nightly, weekly, monthly and more, with trade-offs for each cadence." },
  { base: "use-cases", label: "Use cases", eyebrow: "Use cases", items: "useCases", title: "Who Data Safeguard is for", intro: "How teams of different shapes use automated, encrypted, multi-tenant backups.", metaTitle: "Backup Use Cases by Team", metaDesc: "How startups, SaaS platforms, agencies, DevOps teams, DBAs and engineering leaders can use Data Safeguard's automated, encrypted backups." },
  { base: "industries", label: "Industries", eyebrow: "Industries", items: "industries", title: "Backups across industries", intro: "General data-loss risks by industry, and how Data Safeguard's verified features apply. Consult your compliance team about regulatory obligations.", metaTitle: "Database Backups by Industry", metaDesc: "Data-loss risks in SaaS, ecommerce, fintech, healthcare IT, education and more, and how automated, encrypted, isolated backups help reduce them." },
  { base: "faq", label: "FAQ", eyebrow: "FAQ", items: "faqTopics", title: "Frequently asked questions", intro: "Answers about plans, security, sources, scheduling, restores, teams and billing.", metaTitle: "Data Safeguard FAQ", metaDesc: "Answers to common questions about Data Safeguard plans, encryption, supported sources, scheduling, retention, restores, team access and billing." },
];

for (const c of cols) {
  mkdirSync(`src/app/${c.base}/[slug]`, { recursive: true });
  writeFileSync(`src/app/${c.base}/_collection.ts`,
`import { articleCollection } from "@/lib/article-route";
import { ${c.items} } from "@/lib/content";
export const collection = articleCollection({ base: ${JSON.stringify(c.base)}, label: ${JSON.stringify(c.label)}, eyebrow: ${JSON.stringify(c.eyebrow)}, items: ${c.items} });
`);
  writeFileSync(`src/app/${c.base}/[slug]/page.tsx`,
`import { collection } from "../_collection";
export const dynamicParams = false;
export const generateStaticParams = collection.generateStaticParams;
export const generateMetadata = collection.generateMetadata;
export default collection.Page;
`);
  writeFileSync(`src/app/${c.base}/page.tsx`,
`import { collection } from "./_collection";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta({ title: ${JSON.stringify(c.metaTitle)}, description: ${JSON.stringify(c.metaDesc)}, path: "/${c.base}" });
export default function Page() {
  return <collection.Index title={${JSON.stringify(c.title)}} intro={${JSON.stringify(c.intro)}} />;
}
`);
}
console.log("generated", cols.length);
