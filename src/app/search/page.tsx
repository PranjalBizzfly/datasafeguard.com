import { allRoutes } from "@/lib/content";
import { PageHero, Container } from "@/components/ui";
import { SearchBox } from "@/components/SearchBox";
import { pageMeta } from "@/lib/site";

export const metadata = { ...pageMeta({ title: "Search", description: "Search every Data Safeguard page: features, integrations, guides, learning articles, glossary terms, cron schedules, plans and FAQs.", path: "/search" }), robots: { index: false, follow: true } };

export default function Page() {
  const index = allRoutes().map(({ path, title, group }) => ({ path, title, group }));
  return (
    <>
      <PageHero crumbs={[{ name: "Search", href: "/search" }]} title="Search the site" intro={`${index.length} pages across product, guides and learning content.`} />
      <Container className="py-12"><SearchBox index={index} /></Container>
    </>
  );
}
