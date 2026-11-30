import { TypeText } from "@/components/motion/TypeText";
import { notFound } from "next/navigation";
import Link from "next/link";
import { plans } from "@content/core";
import { comparisons, compareSlug } from "@/lib/content";
import { PageHero, Container, CTA , ExtraContent } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => comparisons.map(([a, b]) => ({ slug: compareSlug(a, b) }));
const pair = (slug: string) => {
  const c = comparisons.find(([a, b]) => compareSlug(a, b) === slug);
  if (!c) return null;
  return [plans.find((p) => p.slug === c[0])!, plans.find((p) => p.slug === c[1])!] as const;
};
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const pr = pair(slug);
  if (!pr) return {};
  const [a, b] = pr;
  return pageMeta({ title: `${a.name} vs ${b.name} Plan Comparison`, description: `Compare the Data Safeguard ${a.name} (${a.price}${a.unit}) and ${b.name} (${b.price}${b.unit}) plans: databases, storage, members and when to upgrade.`, path: `/compare/${slug}` });
}

const num = (v: string) => (v === "Unlimited" ? Infinity : parseFloat(v));

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const pr = pair(slug);
  if (!pr) notFound();
  const [a, b] = pr;
  const rows: [string, string, string][] = [
    ["Price", `${a.price}${a.unit}`, `${b.price}${b.unit}`],
    ["Databases", a.databases, b.databases],
    ["Storage", a.storage, b.storage],
    ["Members", a.members, b.members],
    ["Listed extras", a.slug === "enterprise" ? "SSO / SAML, SLA & onboarding" : "None", b.slug === "enterprise" ? "SSO / SAML, SLA & onboarding" : "None"],
  ];
  const dbGap = num(b.databases) - num(a.databases);
  return (
    <>
      <PageHero crumbs={[{ name: "Compare", href: "/compare" }, { name: `${a.name} vs ${b.name}`, href: `/compare/${slug}` }]} eyebrow="Plan comparison" title={`${a.name} vs ${b.name}`} intro={`A side-by-side look at the published limits of the ${a.name} and ${b.name} plans, and the signals that it’s time to move up.`} />
      <Container className="py-16">
        <div className="glass overflow-x-auto rounded-2xl" data-reveal>
          <table className="w-full min-w-[480px] text-left text-sm">
            <caption className="sr-only">{a.name} compared with {b.name}</caption>
            <thead className="bg-srf2"><tr><th scope="col" className="p-4 font-medium text-faint">Limit</th><th scope="col" className="p-4 font-semibold">{a.name}</th><th scope="col" className="p-4 font-semibold">{b.name}</th></tr></thead>
            <tbody className="divide-y divide-hair bg-srf/70">{rows.map(([k, x, y]) => <tr key={k} className="transition hover:bg-sky/5"><th scope="row" className="p-4 font-normal text-mut">{k}</th><td className="p-4">{x}</td><td className="p-4">{y}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-hair bg-srf p-6"><h2 className="font-semibold">Choose {a.name} If…</h2><p className="mt-3 text-mut leading-relaxed">{a.fit}</p></section>
          <section className="rounded-2xl border border-hair bg-srf p-6"><h2 className="font-semibold">Choose {b.name} If…</h2><p className="mt-3 text-mut leading-relaxed">{b.fit}</p></section>
        </div>
        <section className="mt-12 max-w-3xl">
          <h2 className="text-xl font-semibold"><TypeText text="Signals It’s Time To Upgrade" /></h2>
          <ul className="mt-4 space-y-2 text-mut">
            <li>• You need more than {a.databases} databases{Number.isFinite(dbGap) ? ` (${b.name} adds ${dbGap} more)` : ""}.</li>
            <li>• Storage-quota warning emails arrive regularly even after tuning retention ({a.name} includes {a.storage}).</li>
            <li>• More than {a.members} people need access to backups.</li>
            {b.slug === "enterprise" && <li>• You need SSO / SAML, a contractual SLA or guided onboarding.</li>}
          </ul>
          <p className="mt-6 text-sm text-faint">Check your current usage in <Link href="/product/plan-and-usage" className="text-sky underline underline-offset-2 hover:text-teal">Plan & Usage</Link>, and read <Link href="/learn/choosing-a-backup-plan-size" className="text-sky underline underline-offset-2 hover:text-teal">how to choose a plan size</Link>.</p>
        </section>
      </Container>
      <ExtraContent path={`/compare/${slug}`} />
      <CTA />
    </>
  );
}
