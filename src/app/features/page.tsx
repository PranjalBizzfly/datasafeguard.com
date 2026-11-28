import { features } from "@content/core";
import { PageHero, Container, Card, CTA , ExtraContent } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Backup Platform Features", description: "Scheduled backups, retention control, tenant isolation, AES-256-GCM encrypted vaults, RBAC with audit log, and alerts & reports: one platform for every backup.", path: "/features" });

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Features", href: "/features" }]} eyebrow="Why Data Safeguard" title="Built to protect everything" intro="One platform for every backup, automated, encrypted and isolated by design." />
      <Container className="py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{features.map((f) => <Card key={f.slug} href={`/features/${f.slug}`} icon={f.icon} title={f.name} body={f.verified} />)}</div>
      </Container>
      <ExtraContent path={"/features"} />
      <CTA />
    </>
  );
}
