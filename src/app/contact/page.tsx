import { PageHero, Container, RelatedLinks , ExtraContent } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Contact Sales", description: "Talk to Data Safeguard about Enterprise: unlimited usage, SSO / SAML, SLA and onboarding, or ask any question about plans, security and supported sources.", path: "/contact" });

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Contact sales", href: "/contact" }]} eyebrow="Contact sales" title="Talk to us about your backups" intro="Ask about Enterprise (unlimited usage, SSO / SAML, SLA & onboarding) or anything the site doesn't answer." />
      <Container className="grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_300px]">
        <ContactForm />
        <RelatedLinks hrefs={["/pricing/enterprise-plan", "/faq", "/security", "/get-started"]} title="Before you write" />
      </Container>
      <ExtraContent path={"/contact"} />
    </>
  );
}
