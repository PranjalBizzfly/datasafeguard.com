import { TypeText } from "@/components/motion/TypeText";
import { toTitleCase } from "@content/title-case";
import Link from "next/link";
import { SIGNUP_URL, LOGIN_URL, steps } from "@content/core";
import { PageHero, Container, RelatedLinks , ExtraContent } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Get Started Free", description: "Create your Data Safeguard organization in minutes. The Free plan includes 3 databases, 10 GB storage and 3 members, with no credit card required.", path: "/get-started" });

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Get started", href: "/get-started" }]} eyebrow="Get started" title="Create your organization" intro="We'll create your account and a new organization. No credit card · Free plan included.">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={SIGNUP_URL} className="btn-fx rounded-xl bg-sky px-5 py-3 font-medium text-bg hover:bg-teal">Create Your Organization →</a>
          <a href={LOGIN_URL} className="rounded-xl border border-hair px-5 py-3 font-medium hover:border-sky/50">I Already Have An Account</a>
        </div>
      </PageHero>
      <Container className="grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_300px]">
        <ol className="space-y-4">
          <li className="rounded-2xl border border-hair bg-srf p-5"><p className="text-sm text-teal">Step 0</p><h2 className="font-semibold"><TypeText text="Sign Up" /></h2><p className="mt-1 text-sm text-mut">Register with your name, email and organization name. Invited teammates join through their invitation link instead.</p></li>
          {steps.map((s, i) => <li key={s.title} className="rounded-2xl border border-hair bg-srf p-5"><p className="text-sm text-teal">Step {i + 1}</p><h2 className="font-semibold">{toTitleCase(s.title)}</h2><p className="mt-1 text-sm text-mut">{s.body}</p></li>)}
        </ol>
        <div className="space-y-6">
          <RelatedLinks hrefs={["/how-it-works", "/pricing/free-plan", "/faq/getting-started-faq", "/learn/backups-for-startups"]} />
          <p className="text-sm text-faint">Need Enterprise? <Link href="/contact" className="text-sky underline underline-offset-2 hover:text-teal">Contact sales</Link>.</p>
        </div>
      </Container>
      <ExtraContent path={"/get-started"} />
    </>
  );
}
