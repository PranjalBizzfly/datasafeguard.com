import { TypeText } from "@/components/motion/TypeText";
import Link from "next/link";
import { plans } from "@content/core";
import { PageHero, Container, CTA, FaqSection, ExtraContent, withExtraFaqs } from "@/components/ui";
import { PricingGrid } from "@/components/PricingGrid";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Pricing: Free, Pro, Business & Enterprise", description: "Simple, scalable backup pricing. Free $0, Pro $49/mo, Business $199/mo, Enterprise custom. Start free with no credit card and upgrade as you grow.", path: "/pricing" });

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Pricing", href: "/pricing" }]} eyebrow="Pricing" title="Simple, scalable pricing" intro="Start free. Upgrade as you grow." />
      <Container className="py-16">
        <h2 className="sr-only"><TypeText text="Plans" /></h2>
        <PricingGrid />
        <div className="mt-16 overflow-x-auto rounded-2xl border border-hair">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="sr-only">Plan limits</caption>
            <thead className="bg-srf2"><tr><th scope="col" className="p-4 text-faint">Limit</th>{plans.map((p) => <th key={p.slug} scope="col" className="p-4">{p.name}</th>)}</tr></thead>
            <tbody className="divide-y divide-hair bg-srf">
              {(["databases", "storage", "members"] as const).map((k) => <tr key={k}><th scope="row" className="p-4 font-normal capitalize text-mut">{k}</th>{plans.map((p) => <td key={p.slug} className="p-4">{p[k]}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-faint">Comparing two plans? See <Link href="/compare" className="text-sky underline underline-offset-2 hover:text-teal">plan comparisons</Link>.</p>
      </Container>
      <ExtraContent path={"/pricing"} faqs={false} />
      {/* One FAQ list: the pricing questions plus the expansion questions. */}
      <Container className="py-14">
        <FaqSection title="Pricing Questions" faqs={withExtraFaqs("/pricing", [
            { q: "Do I need a credit card to start?", a: "No. The Free plan is included and needs no credit card." },
            { q: "What does Enterprise include?", a: "Enterprise is custom-priced and lists unlimited usage, SSO / SAML, and SLA & onboarding. Contact sales for a quote." },
            { q: "How do I see what I'm using?", a: "The Plan & Usage area of the app shows your plan and current usage, and storage-quota warning emails alert you as you approach the limit." },
        ])} />
      </Container>
      <CTA />
    </>
  );
}
