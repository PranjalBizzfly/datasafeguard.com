import { integrations } from "@content/core";
import { PageHero, Container, Card, CTA, kindIcon , ExtraContent } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Integrations: Databases, Repos & Cloud", description: "Back up MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3, with S3, DigitalOcean and Google Drive available as storage in the app.", path: "/integrations" });

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Integrations", href: "/integrations" }]} eyebrow="Integrations" title="Back up every source you rely on" intro="Databases, repositories and cloud, connected once with credentials encrypted on entry." />
      <Container className="py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{integrations.map((i) => <Card key={i.slug} href={`/integrations/${i.slug}`} icon={kindIcon[i.kind]} meta={i.kind} title={i.name} body={i.intro} />)}</div>
        <p className="mt-8 text-sm text-faint">Need a source that isn’t listed? <a href="/contact" className="text-sky underline underline-offset-2 hover:text-teal">Ask sales</a>. We only list sources that are published as supported.</p>
      </Container>
      <ExtraContent path={"/integrations"} />
      <CTA />
    </>
  );
}
