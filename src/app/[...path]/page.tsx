import { TypeText } from "@/components/motion/TypeText";
import { notFound } from "next/navigation";
import { sitePages, pageByPath, childrenOf } from "@content/company";
import { ArticleLayout, Sections, Card } from "@/components/ui";
import { pageMeta } from "@/lib/site";
import { TopicGlyph } from "@/components/visuals";
import { MdLegalPage } from "@/components/md";
import { LEGAL_SLUGS } from "@/lib/md";

/** Company, trust, legal, deals and ecosystem pages (content/company/*), mounted at their full nested path. */
export const dynamicParams = false;
export const generateStaticParams = () => sitePages.map((p) => ({ path: p.path.slice(1).split("/") }));

type Props = { params: Promise<{ path: string[] }> };
const toPath = (segs: string[]) => "/" + segs.join("/");

export async function generateMetadata({ params }: Props) {
  const p = pageByPath(toPath((await params).path));
  return p ? pageMeta({ title: p.seoTitle, description: p.description, path: p.path }) : {};
}

const EYEBROW: Record<string, string> = {
  about: "About", products: "Products", services: "Services", solutions: "Solutions", customers: "Customers", "case-studies": "Customers",
  testimonials: "Customers", "success-stories": "Customers", resources: "Resources", blog: "Resources", insights: "Resources", reports: "Resources",
  whitepapers: "Resources", webinars: "Resources", events: "Resources", partners: "Partners", vendors: "Vendors", affiliates: "Affiliates",
  careers: "Company", news: "Company", media: "Company", investors: "Company", sustainability: "Company", esg: "Company", csr: "Company",
  governance: "Company", trust: "Trust centre", feedback: "Feedback", "speak-up": "Speak up", support: "Support", contact: "Contact",
  legal: "Legal", deals: "Deals", ecosystem: "Ecosystem",
};

export default async function Page({ params }: Props) {
  const segs = (await params).path;
  const p = pageByPath(toPath(segs));
  if (!p) notFound();
  // Breadcrumbs: every ancestor that is itself a page, then this page.
  const crumbs = segs.map((_, i) => toPath(segs.slice(0, i + 1))).map((href) => ({ href, page: pageByPath(href) })).filter((c) => c.page).map((c) => ({ name: c.page!.title, href: c.href }));
  const kids = childrenOf(p.path);
  const legal = LEGAL_SLUGS[p.path];
  const page = (
    <ArticleLayout crumbs={crumbs} eyebrow={EYEBROW[segs[0]] ?? "Data Safeguard"} h1={p.h1} intro={p.intro} related={p.related} faqs={p.faqs} toc={p.sections.map((s) => s.heading)} visual={<div className="flex justify-center"><TopicGlyph seed={p.slug} /></div>}>
      {kids.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-4 text-xl font-semibold"><TypeText text="In This Section" /></h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {kids.map((k) => <Card key={k.path} href={k.path} title={k.title} body={k.description} />)}
          </div>
        </section>
      )}
      <Sections sections={p.sections} />
    </ArticleLayout>
  );
  // Legal pages: Master Dashboard's text (or link) when it has one, else this page as written.
  return legal ? <MdLegalPage slug={legal}>{page}</MdLegalPage> : page;
}
