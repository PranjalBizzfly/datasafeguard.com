import { TypeText } from "@/components/motion/TypeText";
import { toTitleCase } from "@content/title-case";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";
import { integrations, features, steps } from "@content/core";
import { guides } from "@/lib/content";
import { PageHero, Container, Icon, kindIcon, Card, CTA, RelatedLinks , ExtraContent } from "@/components/ui";
import { pageMeta } from "@/lib/site";
import { DataFlowVisual } from "@/components/visuals";

export const dynamicParams = false;
export const generateStaticParams = () => integrations.map((i) => ({ slug: i.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = integrations.find((x) => x.slug === slug);
  return i ? pageMeta({ title: i.seoTitle, description: i.description, path: `/integrations/${i.slug}` }) : {};
}

export default async function IntegrationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = integrations.find((x) => x.slug === slug);
  if (!i) notFound();
  const g = guides.filter((x) => x.source === slug);
  return (
    <>
      <PageHero crumbs={[{ name: "Integrations", href: "/integrations" }, { name: i.name, href: `/integrations/${i.slug}` }]} eyebrow={`${i.kind} integration`} title={`${i.name} backups with Data Safeguard`} intro={i.intro} visual={<DataFlowVisual source={i.name} kind={i.kind} />}>
        <span className="mt-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-srf2 text-sky ring-1 ring-sky/30"><Icon name={kindIcon[i.kind]} className="h-7 w-7" /></span>
      </PageHero>
      <Container className="grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          <p className="flex gap-2 rounded-xl border border-hair bg-srf p-4 text-sm text-mut"><Info className="h-4 w-4 shrink-0 text-sky" aria-hidden="true" /><span><strong className="text-txt">Verified role:</strong> {i.verifiedRole}</span></p>
          <h2 className="mt-12 text-xl font-semibold">Why Protect {i.name}</h2>
          <ul className="mt-4 space-y-3 text-mut">{i.why.map((w) => <li key={w} className="leading-relaxed">• {w}</li>)}</ul>
          <h2 className="mt-12 text-xl font-semibold"><TypeText text="How It Works" /></h2>
          <ol className="mt-5 grid gap-4 md:grid-cols-3">
            {steps.map((s, n) => <li key={s.title} className="depth glass rounded-2xl p-5" data-reveal><span className="text-sm text-sky">Step {n + 1}</span><h3 className="mt-1 font-semibold">{toTitleCase(s.title)}</h3><p className="mt-2 text-sm text-mut">{s.body}</p></li>)}
          </ol>
          <h2 className="mt-12 text-xl font-semibold">What You Get For {i.name}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {features.map((f) => <Card key={f.slug} href={`/features/${f.slug}`} icon={f.icon} title={f.name} body={f.verified} />)}
          </div>
          {g.length > 0 && (<>
            <h2 className="mt-12 text-xl font-semibold">{i.name} Guides</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {g.map((x) => <Card key={x.slug} href={`/guides/${x.slug}`} title={x.title} body={x.description} meta="Guide" />)}
            </div>
          </>)}
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start"><RelatedLinks hrefs={integrations.filter((x) => x.slug !== slug).map((x) => `/integrations/${x.slug}`)} title="Other integrations" /></div>
      </Container>
      <ExtraContent path={`/integrations/${i.slug}`} />
      <CTA />
    </>
  );
}
