import { TypeText } from "@/components/motion/TypeText";
import { toTitleCase } from "@content/title-case";
import Link from "next/link";
import { ShieldCheck, KeyRound, Building2, ScrollText, Check } from "lucide-react";
import { features, integrations, steps, SIGNUP_URL } from "@content/core";
import { Container, SectionHeading, Card, CTA, Icon, kindIcon, FaqSection, ExtraContent, withExtraFaqs } from "@/components/ui";
import { DashboardPreview } from "@/components/chrome";
import { pageMeta } from "@/lib/site";
import { learn } from "@/lib/content";
import { PricingGrid } from "@/components/PricingGrid";
import { Scene3D } from "@/components/three/Scene3D";
import { ScenePoster } from "@/components/three/ScenePoster";
import { DataFlowVisual } from "@/components/visuals";

export const metadata = pageMeta({
  title: "Automated, Encrypted Multi-Tenant Backups",
  description: "Automated, encrypted backups for your databases, repositories and cloud. Every organization isolated, monitored and audit-ready. Start free.",
  path: "/",
});

const homeFaqs = [
  { q: "What can Data Safeguard back up?", a: "Databases, repositories and cloud. The supported sources listed are MySQL, PostgreSQL, MongoDB, GitHub, DigitalOcean and Amazon S3." },
  { q: "How are backups secured?", a: "Backups are encrypted at rest with AES-256-GCM, credentials are write-only and never exposed, and every organization has its own isolated database." },
  { q: "Is there a free plan?", a: "Yes. The Free plan costs $0/month and includes 3 databases, 10 GB of storage and 3 members. No credit card is needed to start." },
  { q: "How do I know a backup failed?", a: "Data Safeguard emails you when a job fails, warns you as storage nears your quota and sends a weekly digest." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative grid items-center gap-4 py-8 sm:py-12 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.05fr_1fr] lg:py-16">
          <div className="relative z-10 order-2 lg:order-1">
            <p className="intro-1 inline-flex items-center gap-2 rounded-full border border-teal/25 bg-teal/5 px-3 py-1 text-xs text-mut backdrop-blur"><ShieldCheck className="h-3.5 w-3.5 text-teal" aria-hidden="true" />AES-256 Encrypted</p>
            <h1 className="intro-2 mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl"><TypeText text="Back Up Everything." /><br /><span className="grad-text"><TypeText text="Sleep Through Anything." delay={800} /></span></h1>
            <p className="intro-3 mt-6 max-w-xl text-lg leading-relaxed text-mut">Automated, encrypted backups for your databases, repositories and cloud, every organization isolated, monitored and audit-ready.</p>
            <div className="intro-3 mt-8 grid gap-3 sm:flex sm:flex-wrap" style={{ animationDelay: ".45s" }}>
              <a href={SIGNUP_URL} className="btn-fx btn-breathe rounded-xl bg-sky px-6 py-3.5 text-center font-medium text-bg shadow-[0_12px_40px_-10px_color-mix(in_srgb,var(--color-sky)_80%,transparent)] transition hover:-translate-y-0.5 hover:bg-teal">Start Free →</a>
              <Link href="/product" className="glass rounded-xl px-6 py-3.5 text-center font-medium transition hover:-translate-y-0.5 hover:border-sky/50">Explore The App →</Link>
            </div>
            <p className="intro-3 mt-4 text-sm text-faint" style={{ animationDelay: ".55s" }}>No credit card · Free plan included</p>
          </div>
          <Scene3D variant="home" className="order-1 mx-auto aspect-square w-full max-w-[220px] sm:max-w-[420px] lg:order-2 lg:max-w-[600px]" />
        </Container>
      </section>

      {/* Verified facts, animated */}
      <section className="border-y border-hair bg-srf/40" aria-label="Platform at a glance">
        <Container className="grid grid-cols-2 gap-px py-10 md:grid-cols-4">
          {[
            { n: 6, pre: "", suf: "", l: "supported backup sources" },
            { n: 256, pre: "AES-", suf: "", l: "GCM encryption at rest" },
            { n: 1, pre: "", suf: "", l: "isolated database per organization" },
            { n: 0, pre: "$", suf: "", l: "to start on the Free plan" },
          ].map((x, i) => (
            <div key={x.l} className="px-4 py-3 text-center" data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
              <p className="text-3xl font-semibold tracking-tight sm:text-4xl">{x.pre}<span data-count={x.n}>{x.n}</span>{x.suf}</p>
              <p className="mt-1 text-sm text-mut">{x.l}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Sources */}
      <section className="py-12 sm:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal>
            <SectionHeading eyebrow="Sources" title="Back up every source you rely on" sub="Add databases, repos or cloud, credentials encrypted on entry." />
          </div>
          <div data-reveal><DataFlowVisual source="Your sources" kind="Database" /></div>
        </Container>
        <Container>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
            {integrations.map((i) => (
              <li key={i.slug}><Link href={`/integrations/${i.slug}`} className="depth glass flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm text-mut hover:text-txt" data-reveal><Icon name={kindIcon[i.kind]} className="h-4 w-4 text-sky" />{i.name}</Link></li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Features */}
      <section id="features" className="py-12 sm:py-28">
        <Container>
          <div data-reveal><SectionHeading eyebrow="Why Data Safeguard" title="Built to protect everything" sub="One platform for every backup, automated, encrypted and isolated by design." center /></div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => <Card key={f.slug} href={`/features/${f.slug}`} title={f.name} body={f.verified} icon={f.icon} />)}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section id="how" className="border-y border-hair bg-srf/40 py-12 sm:py-28">
        <Container>
          <SectionHeading eyebrow="How it works" title="Up and running in minutes" center />
          <ol className="relative mt-14 grid gap-6 md:grid-cols-3">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-sky/40 to-transparent md:block" aria-hidden="true" />
            {steps.map((s, i) => (
              <li key={s.title} className="depth glass relative rounded-2xl p-6" data-reveal style={{ ["--d" as string]: `${i * 120}ms` }}>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-srf2 text-xl font-semibold text-sky ring-1 ring-sky/30">{i + 1}</span>
                <h3 className="mt-5 font-semibold">{toTitleCase(s.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mut">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-center"><Link href="/how-it-works" className="text-sky underline underline-offset-2 hover:text-teal">See the full workflow →</Link></p>
        </Container>
      </section>

      {/* One place */}
      <section className="py-12 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="One place for everything" title="Every backup, one dashboard" sub="See live status across every source, drill into any job, and track storage and trends, all from a single, real-time console." />
            <ul className="mt-8 grid gap-3 text-sm text-mut sm:grid-cols-2">
              {["Backup History", "Restore Guide", "Reports & Scheduled Reports", "Audit Log", "Members & Access Control", "Plan & Usage"].map((x) => (
                <li key={x} className="flex items-center gap-2"><Check className="h-4 w-4 text-green" aria-hidden="true" />{x}</li>
              ))}
            </ul>
            <Link href="/product" className="mt-8 inline-block rounded-xl border border-hair px-5 py-3 font-medium hover:border-sky/50">Take The Product Tour →</Link>
          </div>
          <DashboardPreview />
        </Container>
      </section>

      {/* Security */}
      <section id="security" className="border-y border-hair bg-srf/40 py-12 sm:py-28">
        <Container>
          <div className="mx-auto mb-4 h-56 w-56 sm:h-64 sm:w-64" data-reveal><ScenePoster variant="security" /></div>
          <SectionHeading eyebrow="Security-first" title="Encrypted, isolated & audited" sub="Your data is protected at every layer, credentials are write-only, backups are encrypted, and every organization is walled off in its own database." center />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { I: KeyRound, t: "Encrypted vaults", b: "AES-256-GCM at rest. Credentials are write-only and never exposed.", h: "/features/encrypted-vaults" },
              { I: Building2, t: "Tenant isolation", b: "A dedicated, fully isolated database per organization.", h: "/features/tenant-isolation" },
              { I: ScrollText, t: "Complete audit log", b: "Granular per-role permissions, member invites and a complete activity log.", h: "/features/roles-rbac-and-audit" },
            ].map(({ I, t, b, h }) => (
              <Link key={t} href={h} className="depth glass rounded-2xl p-6" data-reveal>
                <I className="h-6 w-6 text-teal" aria-hidden="true" />
                <h3 className="mt-4 font-semibold">{toTitleCase(t)}</h3>
                <p className="mt-2 text-sm text-mut">{b}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-12 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Pricing" title="Simple, scalable pricing" sub="Start free. Upgrade as you grow." center />
          <PricingGrid />
        </Container>
      </section>

      {/* Learn */}
      <section className="border-t border-hair py-12 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Learn" title="Backup know-how" />
            <Link href="/learn" className="text-sky underline underline-offset-2 hover:text-teal">All articles →</Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {learn.slice(0, 3).map((a) => <Card key={a.slug} href={`/learn/${a.slug}`} title={a.title} body={a.description} meta="Article" />)}
          </div>
        </Container>
      </section>

      <ExtraContent path={"/"} faqs={false} />

      {/* One FAQ list: the home questions plus the expansion questions. */}
      <section className="py-10">
        <Container>
          <FaqSection title="Questions, Answered" faqs={withExtraFaqs("/", homeFaqs)} />
        </Container>
      </section>
      <CTA />
    </>
  );
}

