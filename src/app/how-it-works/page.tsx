import { TypeText } from "@/components/motion/TypeText";
import { toTitleCase } from "@content/title-case";
import Link from "next/link";
import { PlugZap, CalendarClock, Activity } from "lucide-react";
import { steps, SIGNUP_URL } from "@content/core";
import { PageHero, Container, CTA, RelatedLinks , ExtraContent } from "@/components/ui";
import { pageMeta } from "@/lib/site";
import { Scene3D } from "@/components/three/Scene3D";

export const metadata = pageMeta({ title: "How It Works: Connect, Schedule, Monitor", description: "Connect databases, repos or cloud with encrypted credentials, schedule cadence and retention, then monitor every job with alerts and a full audit log.", path: "/how-it-works" });
const icons = [PlugZap, CalendarClock, Activity];
const detail = [
  { links: [["/product/databases", "Databases"], ["/product/repositories", "Repositories"], ["/features/encrypted-vaults", "Encrypted Vaults"]] },
  { links: [["/product/projects", "Projects"], ["/features/scheduled-hands-free-backups", "Scheduling"], ["/features/retention-control", "Retention"]] },
  { links: [["/product/dashboard", "Dashboard"], ["/features/alerts-and-reports", "Alerts & Reports"], ["/product/audit-log", "Audit Log"]] },
];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "How it works", href: "/how-it-works" }]} eyebrow="How it works" title="Up and running in minutes" intro="Set up your first backup in under five minutes, then let scheduled, verified jobs do the work." visual={<Scene3D variant="flow" className="mx-auto aspect-square w-full max-w-[420px]" />} />
      <Container className="py-16">
        <ol className="relative space-y-6 before:absolute before:bottom-6 before:left-7 before:top-6 before:w-px before:bg-gradient-to-b before:from-sky/50 before:to-teal/10">
          {steps.map((s, i) => {
            const I = icons[i];
            return (
              <li key={s.title} className="relative flex gap-6">
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-srf2 text-sky ring-1 ring-sky/30"><I className="h-6 w-6" aria-hidden="true" /></span>
                <div className="depth glass flex-1 rounded-2xl p-6" data-reveal>
                  <p className="text-sm text-teal">Step {i + 1}</p>
                  <h2 className="mt-1 text-xl font-semibold">{toTitleCase(s.title)}</h2>
                  <p className="mt-2 text-mut">{s.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">{detail[i].links.map(([h, l]) => <li key={h}><Link href={h} className="rounded-full border border-hair px-3 py-1 text-sm text-mut hover:border-sky/40 hover:text-txt">{l}</Link></li>)}</ul>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="rounded-2xl border border-hair bg-srf p-6">
            <h2 className="text-lg font-semibold"><TypeText text="Before You Start" /></h2>
            <ul className="mt-3 space-y-2 text-mut">
              <li>• Create your organization at sign-up. It gets its own isolated database.</li>
              <li>• Have the connection details ready for each database, repository or cloud account.</li>
              <li>• Decide on a cadence and retention window. Our <Link href="/cron" className="text-sky underline underline-offset-2 hover:text-teal">cron reference</Link> and <Link href="/learn/choosing-retention-periods" className="text-sky underline underline-offset-2 hover:text-teal">retention guide</Link> can help.</li>
            </ul>
            <a href={SIGNUP_URL} className="btn-fx mt-6 inline-block rounded-xl bg-sky px-5 py-3 font-medium text-bg hover:bg-teal">Create Your Organization →</a>
          </div>
          <RelatedLinks hrefs={["/learn/testing-your-restores", "/learn/writing-a-restore-runbook", "/guides", "/integrations"]} />
        </div>
      </Container>
      <ExtraContent path={"/how-it-works"} />
      <CTA />
    </>
  );
}
