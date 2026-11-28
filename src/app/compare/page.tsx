import { plans } from "@content/core";
import { comparisons, compareSlug } from "@/lib/content";
import { PageHero, Container, Card, CTA , ExtraContent } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Compare Data Safeguard Plans", description: "Side-by-side comparisons of the Free, Pro, Business and Enterprise plans: databases, storage, members, extras and when it makes sense to upgrade.", path: "/compare" });
const name = (s: string) => plans.find((p) => p.slug === s)!.name;

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Compare", href: "/compare" }]} eyebrow="Compare" title="Compare plans side by side" intro="Pick two plans to see their published limits and the signals that it's time to move up." />
      <Container className="py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{comparisons.map(([a, b]) => <Card key={a + b} href={`/compare/${compareSlug(a, b)}`} title={`${name(a)} vs ${name(b)}`} body={`Databases, storage, members and extras for ${name(a)} and ${name(b)}.`} />)}</div>
      </Container>
      <ExtraContent path={"/compare"} />
      <CTA />
    </>
  );
}
