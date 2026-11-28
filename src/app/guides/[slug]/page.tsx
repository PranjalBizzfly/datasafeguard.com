import { notFound } from "next/navigation";
import { guides } from "@/lib/content";
import { integrations } from "@content/core";
import { ArticleLayout, Sections, RelatedLinks } from "@/components/ui";
import { pageMeta } from "@/lib/site";
import { DataFlowVisual } from "@/components/visuals";

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));
type P = { params: Promise<{ slug: string }> };
const find = async (params: P["params"]) => { const { slug } = await params; return guides.find((g) => g.slug === slug); };

export async function generateMetadata({ params }: P) {
  const g = await find(params);
  return g ? pageMeta({ title: g.seoTitle, description: g.description, path: `/guides/${g.slug}`, type: "article" }) : {};
}

export default async function GuidePage({ params }: P) {
  const g = await find(params);
  if (!g) notFound();
  const src = integrations.find((i) => i.slug === g.source);
  const siblings = guides.filter((x) => x.source === g.source && x.slug !== g.slug).map((x) => `/guides/${x.slug}`);
  return (
    <ArticleLayout
      crumbs={[{ name: "Guides", href: "/guides" }, { name: g.title, href: `/guides/${g.slug}` }]}
      eyebrow={`${src?.name ?? g.source} Guide`} h1={g.h1} intro={g.intro} related={g.related} faqs={g.faqs} toc={g.sections.map((s) => s.heading)} visual={<DataFlowVisual source={src?.name ?? g.source} kind={src?.kind ?? "Database"} />}
      aside={<RelatedLinks hrefs={siblings} title={`More ${src?.name ?? ""} Guides`} />}>
      <Sections sections={g.sections} />
    </ArticleLayout>
  );
}
