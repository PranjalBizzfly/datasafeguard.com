import { TypeText } from "@/components/motion/TypeText";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Quote } from "lucide-react";
import { features, modules } from "@content/core";
import { PageHero, Container, Icon, Card, CTA, RelatedLinks , ExtraContent } from "@/components/ui";
import { pageMeta } from "@/lib/site";
import { FeatureVisual } from "@/components/visuals";

export const dynamicParams = false;
export const generateStaticParams = () => features.map((f) => ({ slug: f.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = features.find((x) => x.slug === slug);
  return f ? pageMeta({ title: f.seoTitle, description: f.description, path: `/features/${f.slug}` }) : {};
}

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = features.find((x) => x.slug === slug);
  if (!f) notFound();
  const others = features.filter((x) => x.slug !== slug);
  const mods = modules.filter((m) => f.appAreas.includes(m.slug));
  return (
    <>
      <PageHero crumbs={[{ name: "Features", href: "/features" }, { name: f.name, href: `/features/${f.slug}` }]} eyebrow="Feature" title={f.h1} intro={f.description} visual={<FeatureVisual slug={f.slug} />}>
        <span className="mt-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-srf2 text-sky ring-1 ring-sky/30"><Icon name={f.icon} className="h-7 w-7" /></span>
      </PageHero>
      <Container className="grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div>
          <blockquote className="glass flex gap-3 rounded-2xl p-6 text-lg leading-relaxed" data-reveal>
            <Quote className="h-6 w-6 shrink-0 text-teal" aria-hidden="true" />
            <p>{f.verified}</p>
          </blockquote>
          <h2 className="sr-only"><TypeText text="Key Capabilities" /></h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {f.points.map((p) => <Card key={p.title} title={p.title} body={p.body} />)}
          </div>
          <h2 className="mt-14 text-xl font-semibold"><TypeText text="Where You’ll Find It In The App" /></h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mods.map((m) => <Card key={m.slug} href={`/product/${m.slug}`} title={m.name} body={m.summary} meta={m.group} />)}
          </div>
          <h2 className="mt-14 text-xl font-semibold"><TypeText text="Other Features" /></h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {others.map((o) => <li key={o.slug}><Link href={`/features/${o.slug}`} className="inline-flex items-center gap-2 rounded-full border border-hair px-4 py-2 text-sm text-mut hover:border-sky/40 hover:text-txt"><Icon name={o.icon} className="h-4 w-4 text-sky" />{o.name}</Link></li>)}
          </ul>
        </div>
        <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <RelatedLinks hrefs={[...f.learn, "/pricing", "/security"]} title="Learn more" />
        </div>
      </Container>
      <ExtraContent path={`/features/${f.slug}`} />
      <CTA />
    </>
  );
}
