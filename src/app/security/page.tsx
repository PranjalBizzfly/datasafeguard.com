import { toTitleCase } from "@content/title-case";
import { KeyRound, Building2, ScrollText, UserCog, BellRing, Info } from "lucide-react";
import Link from "next/link";
import { PageHero, Container, CTA, RelatedLinks , ExtraContent } from "@/components/ui";
import { pageMeta } from "@/lib/site";
import { Scene3D } from "@/components/three/Scene3D";

export const metadata = pageMeta({ title: "Security: Encrypted, Isolated & Audited", description: "How Data Safeguard protects backups: AES-256-GCM encryption at rest, write-only credentials, a dedicated database per organization, RBAC and audit logs.", path: "/security" });

const layers = [
  { I: KeyRound, t: "Encryption at rest", b: "Backups are encrypted at rest with AES-256-GCM.", h: "/features/encrypted-vaults" },
  { I: KeyRound, t: "Write-Only Credentials", b: "Credentials are encrypted on entry, write-only, and never exposed back to any user.", h: "/learn/why-credentials-should-be-write-only" },
  { I: Building2, t: "Tenant isolation", b: "Every organization is walled off in its own dedicated database.", h: "/features/tenant-isolation" },
  { I: UserCog, t: "Role-based access", b: "Granular per-role permissions and invite-based membership.", h: "/features/roles-rbac-and-audit" },
  { I: ScrollText, t: "Complete audit log", b: "A full activity log of everything that happened in your organization.", h: "/product/audit-log" },
  { I: BellRing, t: "Failure alerting", b: "Email on failed jobs, so problems surface quickly.", h: "/features/alerts-and-reports" },
];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Security", href: "/security" }]} eyebrow="Security-first" title="Encrypted, isolated & audited" intro="Your data is protected at every layer, credentials are write-only, backups are encrypted, and every organization is walled off in its own database." visual={<Scene3D variant="security" className="mx-auto aspect-square w-full max-w-[420px]" />} />
      <Container className="py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {layers.map(({ I, t, b, h }) => (
            <Link key={t} href={h} className="depth glass rounded-2xl p-6" data-reveal>
              <I className="h-6 w-6 text-teal" aria-hidden="true" /><h2 className="mt-4 font-semibold">{toTitleCase(t)}</h2><p className="mt-2 text-sm text-mut">{b}</p>
            </Link>
          ))}
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_320px]">
          <section className="rounded-2xl border border-hair bg-srf p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold"><Info className="h-5 w-5 text-sky" aria-hidden="true" />Certifications And Security Reviews</h2>
            <p className="mt-3 leading-relaxed text-mut">This page lists only published platform controls. For compliance attestations, penetration-test reports, data-residency details or a security questionnaire, <Link href="/contact" className="text-sky underline underline-offset-2 hover:text-teal">contact sales</Link>. Enterprise lists SSO / SAML and an SLA.</p>
          </section>
          <RelatedLinks hrefs={["/learn/encryption-at-rest-explained", "/learn/multi-tenant-isolation-models", "/learn/audit-logs-why-they-matter", "/glossary/aes-256-gcm"]} />
        </div>
      </Container>
      <ExtraContent path={"/security"} />
      <CTA />
    </>
  );
}
