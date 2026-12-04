import { PageHero, Container } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Our Other Products", description: "Other software we build.", path: "/our-other-products" });

/** Our Other Products: the site's normal page header and the Master Dashboard placeholder (md.js renders the products inside it). */
export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Our Other Products", href: "/our-other-products" }]} title="Our Other Products" intro="Other software we build." />
      <Container className="py-12 sm:py-16"><div data-md="products" /></Container>
    </>
  );
}
