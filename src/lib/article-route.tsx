import { notFound } from "next/navigation";
import type { Article } from "@content/types";
import { ArticleLayout, Sections, Card, PageHero, Container, CTA, ExtraContent } from "@/components/ui";
import { pageMeta } from "./site";
import { OrbitVisual, TopicGlyph } from "@/components/visuals";

/** Factory for a collection of long-form Articles mounted at /{base}/{slug}. */
export function articleCollection(opts: { base: string; label: string; eyebrow: string; items: Article[] }) {
  // Visual weight follows page purpose: solution pages get a scene, reference pages a light glyph, articles none.
  const visualFor = (a: Article) =>
    opts.base === "use-cases" || opts.base === "industries" ? <OrbitVisual seed={a.slug} label={`Illustration: protected data orbiting a shield for ${a.title}`} />
    : opts.base === "glossary" || opts.base === "cron" || opts.base === "faq" ? <div className="flex justify-center"><TopicGlyph seed={a.slug} /></div>
    : undefined;
  const find = (slug: string) => opts.items.find((a) => a.slug === slug);
  return {
    generateStaticParams: () => opts.items.map((a) => ({ slug: a.slug })),
    async generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
      const a = find((await params).slug);
      if (!a) return {};
      return pageMeta({ title: a.seoTitle, description: a.description, path: `/${opts.base}/${a.slug}`, type: "article" });
    },
    async Page({ params }: { params: Promise<{ slug: string }> }) {
      const a = find((await params).slug);
      if (!a) notFound();
      return (
        <ArticleLayout crumbs={[{ name: opts.label, href: `/${opts.base}` }, { name: a.title, href: `/${opts.base}/${a.slug}` }]} eyebrow={opts.eyebrow} h1={a.h1} intro={a.intro} related={a.related} faqs={a.faqs} toc={a.sections.map((s) => s.heading)} visual={visualFor(a)}>
          <Sections sections={a.sections} />
        </ArticleLayout>
      );
    },
    Index({ title, intro, metaTitle }: { title: string; intro: string; metaTitle?: string }) {
      void metaTitle;
      return (
        <>
          <PageHero crumbs={[{ name: opts.label, href: `/${opts.base}` }]} eyebrow={opts.eyebrow} title={title} intro={intro} />
          <Container className="py-14">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {opts.items.map((a) => <Card key={a.slug} href={`/${opts.base}/${a.slug}`} title={a.title} body={a.description} />)}
            </div>
          </Container>
          <ExtraContent path={`/${opts.base}`} />
          <CTA />
        </>
      );
    },
  };
}
