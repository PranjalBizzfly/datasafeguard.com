import { TypeText } from "@/components/motion/TypeText";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import { plans, features, SIGNUP_URL, planSlug } from "@content/core";
import { compareSlug, comparisons } from "@/lib/content";
import { PageHero, Container, CTA, Card , ExtraContent } from "@/components/ui";
import { pageMeta } from "@/lib/site";

const planName = (s: string) => plans.find((x) => x.slug === s)?.name ?? s;
export const dynamicParams = false;
export const generateStaticParams = () => plans.map((p) => ({ slug: planSlug(p) }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = plans.find((x) => planSlug(x) === slug);
  return p ? pageMeta({ title: `${p.name} Plan: ${p.price}${p.unit}`, description: p.description, path: `/pricing/${planSlug(p)}` }) : {};
}

export default async function PlanPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = plans.find((x) => planSlug(x) === slug);
  if (!p) notFound();
  const cmp = comparisons.filter(([a, b]) => a === p.slug || b === p.slug);
  return (
    <>
      <PageHero crumbs={[{ name: "Pricing", href: "/pricing" }, { name: `${p.name} Plan`, href: `/pricing/${planSlug(p)}` }]} eyebrow="Plan" title={`The ${p.name} Plan`} intro={p.description} />
      <Container className="grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <div className="grid gap-4 sm:grid-cols-3">
            {[["Databases", p.databases], ["Storage", p.storage], ["Members", p.members]].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-hair bg-srf p-5"><p className="text-sm text-faint">{k}</p><p className="mt-1 text-2xl font-semibold">{v}</p></div>
            ))}
          </div>
          <h2 className="mt-12 text-xl font-semibold"><TypeText text="Who It’s For" /></h2>
          <p className="mt-3 leading-relaxed text-mut">{p.fit}</p>
          <h2 className="mt-12 text-xl font-semibold"><TypeText text="Platform Features" /></h2>
          <p className="mt-3 text-sm text-mut">The features below are published for the platform. The pricing table does not list per-plan feature differences beyond the limits shown, so confirm any specific requirement with sales.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">{features.map((f) => <Card key={f.slug} href={`/features/${f.slug}`} icon={f.icon} title={f.name} body={f.verified} />)}</div>
          <h2 className="mt-12 text-xl font-semibold"><TypeText text="Compare" /></h2>
          <ul className="mt-4 flex flex-wrap gap-2">{cmp.map(([a, b]) => <li key={a + b}><Link href={`/compare/${compareSlug(a, b)}`} className="rounded-full border border-hair px-4 py-2 text-sm text-mut hover:border-sky/40 hover:text-txt">{planName(a)} vs {planName(b)}</Link></li>)}</ul>
        </div>
        <aside className="rounded-2xl border border-sky/30 bg-srf p-6 lg:sticky lg:top-24 lg:self-start">
          <p className="font-semibold">{p.name}</p>
          <p className="mt-3"><span className="text-4xl font-semibold">{p.price}</span><span className="text-mut">{p.unit}</span></p>
          <ul className="mt-5 space-y-2 text-sm text-mut">{p.feats.map((f) => <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-green" aria-hidden="true" />{f}</li>)}</ul>
          {p.slug === "enterprise"
            ? <Link href="/contact" className="btn-fx mt-6 block rounded-xl bg-sky px-4 py-3 text-center font-medium text-bg hover:bg-teal">Contact Sales</Link>
            : <a href={SIGNUP_URL} className="btn-fx mt-6 block rounded-xl bg-sky px-4 py-3 text-center font-medium text-bg hover:bg-teal">Start With {p.name}</a>}
          <Link href="/pricing" className="mt-3 block text-center text-sm text-faint hover:text-sky">All plans</Link>
        </aside>
      </Container>
      <ExtraContent path={`/pricing/${planSlug(p)}`} />
      <CTA />
    </>
  );
}
