import { toTitleCase } from "@content/title-case";
import { integrations } from "@content/core";
import { guides } from "@/lib/content";
import { PageHero, Container, Card, CTA } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Backup Guides by Source", description: "Practical guides for MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean, Amazon S3 and Google Drive: strategy, scheduling, restores, credentials and alerts.", path: "/guides" });

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Guides", href: "/guides" }]} eyebrow="Guides" title="Backup guides for every source" intro="Strategy, scheduling and retention, restore checklists, credential security and monitoring, written for each source." />
      <Container className="space-y-14 py-16">
        {integrations.map((i) => (
          <section key={i.slug} id={i.slug}>
            <h2 className="text-xl font-semibold">{toTitleCase(i.name)}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {guides.filter((g) => g.source === i.slug).map((g) => <Card key={g.slug} href={`/guides/${g.slug}`} title={g.title} body={g.description} />)}
            </div>
          </section>
        ))}
      </Container>
      <CTA />
    </>
  );
}
