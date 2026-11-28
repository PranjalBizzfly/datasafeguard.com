import { PageHero, Container } from "@/components/ui";
import { ExploreDirectory } from "@/components/ExploreDirectory";
import { directorySections } from "@/lib/directory";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Explore all pages", description: "A directory of every Data Safeguard page: product, integrations, guides, learning articles, glossary, company and support pages.", path: "/explore" });

export default function Page() {
  const sections = directorySections();
  const total = sections.reduce((n, s) => n + s.pages.length, 0);
  return (
    <>
      <PageHero crumbs={[{ name: "Explore All Pages", href: "/explore" }]} eyebrow="Directory" title="Every Page, In One Place" intro={`${total} pages across ${sections.length} sections. Filter by section, or type to find a page by name.`} />
      <Container className="py-12 sm:py-16"><ExploreDirectory sections={sections} /></Container>
    </>
  );
}
