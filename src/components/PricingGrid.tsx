import { toTitleCase } from "@content/title-case";
import Link from "next/link";
import { Check } from "lucide-react";
import { plans, SIGNUP_URL, planSlug } from "@content/core";

export function PricingGrid() {
  return (
    <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {plans.map((p) => (
        <div key={p.slug} data-reveal className={`depth relative flex flex-col rounded-2xl border p-6 ${p.popular ? "border-sky/60 bg-srf shadow-[0_20px_60px_-20px_color-mix(in_srgb,var(--color-sky)_40%,transparent)]" : p.slug === "enterprise" ? "border-hair bg-gradient-to-b from-srf2 to-bg" : "border-hair bg-srf"}`}>
          {p.popular && <span className="absolute -top-3 left-6 rounded-full bg-sky px-3 py-0.5 text-xs font-medium text-bg">Most popular</span>}
          <h3 className="font-semibold">{toTitleCase(p.name)}</h3>
          <p className="mt-4"><span className="text-4xl font-semibold">{p.price}</span><span className="text-mut">{p.unit}</span></p>
          <ul className="mt-6 flex-1 space-y-2 text-sm text-mut">
            {p.feats.map((f) => <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-green" aria-hidden="true" />{f}</li>)}
          </ul>
          {p.slug === "enterprise"
            ? <Link href="/contact" className="mt-6 rounded-xl border border-hair px-4 py-2.5 text-center text-sm font-medium hover:border-sky/50">Contact Sales</Link>
            : <a href={SIGNUP_URL} className={`mt-6 rounded-xl px-4 py-2.5 text-center text-sm font-medium ${p.popular ? "bg-sky text-bg hover:bg-teal" : "border border-hair hover:border-sky/50"}`}>Start with {p.name}</a>}
          <Link href={`/pricing/${planSlug(p)}`} className="mt-3 text-center text-xs text-faint hover:text-sky">Plan details</Link>
        </div>
      ))}
    </div>
  );
}
