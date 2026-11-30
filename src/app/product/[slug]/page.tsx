import { TypeText } from "@/components/motion/TypeText";
import { notFound } from "next/navigation";
import { modules } from "@content/core";
import { PageHero, Container, Card, CTA, RelatedLinks , ExtraContent } from "@/components/ui";
import { pageMeta } from "@/lib/site";
import { ModuleVisual } from "@/components/visuals";

export const dynamicParams = false;
export const generateStaticParams = () => modules.map((m) => ({ slug: m.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = modules.find((x) => x.slug === slug);
  return m ? pageMeta({ title: `${m.name} | Product Tour`, description: m.description, path: `/product/${m.slug}` }) : {};
}

export default async function ModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = modules.find((x) => x.slug === slug);
  if (!m) notFound();
  const sameGroup = modules.filter((x) => x.group === m.group && x.slug !== slug);
  return (
    <>
      <PageHero crumbs={[{ name: "Product tour", href: "/product" }, { name: m.name, href: `/product/${m.slug}` }]} eyebrow={`App · ${m.group}`} title={m.name} intro={m.description} visual={<ModuleVisual group={m.group} name={m.name} />} />
      <Container className="grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-8">
          <section className="glass rounded-2xl p-6" data-reveal>
            <h2 className="text-lg font-semibold"><TypeText text="What It Does" /></h2>
            <p className="mt-3 leading-relaxed text-mut">{m.summary}</p>
            {m.appSubtitle && <p className="mt-4 rounded-xl bg-srf2 p-4 text-sm text-mut"><span className="text-faint">In the app, this screen is described as: </span>“{m.appSubtitle}”</p>}
          </section>
          <section>
            <h2 className="text-lg font-semibold">Also In The {m.group} Area</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {sameGroup.map((x) => <Card key={x.slug} href={`/product/${x.slug}`} title={x.name} body={x.summary} />)}
            </div>
          </section>
          <p className="text-xs text-faint">This page describes the app area from its navigation and screen descriptions. Screen-level details beyond these are not published here.</p>
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start"><RelatedLinks hrefs={m.related} /></div>
      </Container>
      <ExtraContent path={`/product/${m.slug}`} />
      <CTA />
    </>
  );
}
