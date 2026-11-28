import { toTitleCase } from "@content/title-case";
import { modules } from "@content/core";
import { PageHero, Container, Card, CTA , ExtraContent } from "@/components/ui";
import { DashboardPreview } from "@/components/chrome";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Product Tour: Inside the Backup App", description: "Tour the Data Safeguard app: dashboard, projects, databases, repositories, backup history, restore guide, reports, audit log, members and access control.", path: "/product" });
const groups = ["Workspace", "Protection", "Insight", "Team", "Platform"] as const;

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Product tour", href: "/product" }]} eyebrow="One place for everything" title="Every backup, one dashboard" intro="See live status across every source, drill into any job, and track storage and trends, all from a single, real-time console." />
      <Container className="grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="space-y-12">
          {groups.map((g) => (
            <section key={g}>
              <h2 className="text-lg font-semibold">{toTitleCase(g)}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">{modules.filter((m) => m.group === g).map((m) => <Card key={m.slug} href={`/product/${m.slug}`} title={m.name} body={m.summary} />)}</div>
            </section>
          ))}
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start"><DashboardPreview /></div>
      </Container>
      <ExtraContent path={"/product"} />
      <CTA />
    </>
  );
}
