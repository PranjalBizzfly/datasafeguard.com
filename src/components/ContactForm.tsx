"use client";
import { useRef, useState } from "react";
import { CountrySelect } from "./CountrySelect";
import { DEFAULT_COUNTRY } from "@/lib/countries";
import { salesforgeTracking } from "@/lib/salesforge/tracking";
import { CONTACT_FIELDS, PLAN_OPTIONS, validateAll, validateField, type ContactField, type ContactValues } from "@/lib/contact-validation";

type Status = { status: "idle" | "sending" | "sent" | "error"; error?: string };
const EMPTY: ContactValues = { name: "", email: "", country: DEFAULT_COUNTRY, phone: "", company: "", plan: "enterprise", message: "" };

/**
 * Contact form. Errors show while typing once a field holds something wrong; an empty field stays quiet until it is
 * left (blur) or the form is submitted. Errors clear as soon as the value is valid. The server checks everything again.
 */
export function ContactForm() {
  const [v, setV] = useState<ContactValues>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [serverErrors, setServerErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [s, setS] = useState<Status>({ status: "idle" });
  const form = useRef<HTMLFormElement>(null);

  const errorFor = (f: ContactField) => {
    const e = validateField(f, v[f], v);
    const show = submitted || touched[f] || v[f].trim() !== "";
    return (show && e) || serverErrors[f] || "";
  };
  const set = (f: ContactField, value: string) => {
    setV((old) => ({ ...old, [f]: value }));
    setServerErrors((old) => ({ ...old, [f]: undefined, ...(f === "country" ? { phone: undefined } : {}) }));
  };
  const blur = (f: ContactField) => setTouched((t) => ({ ...t, [f]: true }));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    const errs = validateAll(v);
    const first = CONTACT_FIELDS.find((f) => errs[f]);
    if (first) { focusField(first); return; }
    setS({ status: "sending" });
    const honeypot = (form.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, website: honeypot, tracking: salesforgeTracking() }) });
      const j = await r.json();
      if (r.ok && j.ok) { setS({ status: "sent" }); setV(EMPTY); setTouched({}); setSubmitted(false); return; }
      setServerErrors(j.errors ?? {});
      setS({ status: "error", error: j.error ?? "Please check the highlighted fields." });
      const firstServer = CONTACT_FIELDS.find((f) => j.errors?.[f]);
      if (firstServer) focusField(firstServer);
    } catch { setS({ status: "error", error: "Network error. Please try again." }); }
  }
  const focusField = (f: ContactField) => {
    const el = f === "country" ? form.current?.querySelector<HTMLElement>("[aria-haspopup=listbox]") : form.current?.querySelector<HTMLElement>(`[name="${f}"]`);
    el?.focus();
  };

  if (s.status === "sent") return <div role="status" className="rounded-2xl border border-green/40 bg-green/10 p-6 text-green">Thanks, we have received your message. Our team will get back to you soon.</div>;

  const field = "mt-1 w-full rounded-xl border bg-bg px-4 py-3 text-txt placeholder:text-faint focus:outline-none";
  const cls = (f: ContactField) => `${field} ${errorFor(f) ? "border-err focus:border-err" : "border-hair focus:border-sky"}`;
  const a11y = (f: ContactField) => ({ "aria-invalid": !!errorFor(f), "aria-describedby": errorFor(f) ? `${f}-err` : undefined });
  const msg = (f: ContactField) => errorFor(f) ? <p id={`${f}-err`} className="mt-1 text-sm text-err">{errorFor(f)}</p> : null;
  const text = (f: ContactField) => ({ name: f, value: v[f], onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(f, e.target.value), onBlur: () => blur(f), className: cls(f), ...a11y(f) });
  const phoneErr = errorFor("phone") || errorFor("country");

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl border border-hair bg-srf p-5 sm:p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm">Name<input {...text("name")} required maxLength={60} autoComplete="name" placeholder="Jane Doe" />{msg("name")}</label>
        <label className="block text-sm">Work Email<input {...text("email")} type="email" required maxLength={254} autoComplete="email" inputMode="email" placeholder="jane@company.com" />{msg("email")}</label>
      </div>
      <div className="block text-sm">
        <label htmlFor="phone">Phone</label>
        <div className="mt-1 grid grid-cols-[7.5rem_minmax(0,1fr)] gap-2">
          <CountrySelect value={v.country} onChange={(c) => { set("country", c); blur("country"); }} invalid={!!errorFor("country")} describedBy={phoneErr ? "phone-err" : undefined} />
          <input
            id="phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" required maxLength={15} placeholder="Phone number" value={v.phone}
            onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))}
            onKeyDown={(e) => { if (e.key.length === 1 && !/\d/.test(e.key) && !e.ctrlKey && !e.metaKey) e.preventDefault(); }}
            onBlur={() => blur("phone")}
            className={cls("phone").replace("mt-1 ", "")} aria-invalid={!!phoneErr} aria-describedby={phoneErr ? "phone-err" : undefined}
          />
        </div>
        {phoneErr && <p id="phone-err" className="mt-1 text-sm text-err">{phoneErr}</p>}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm">Company<input {...text("company")} required maxLength={100} autoComplete="organization" placeholder="Acme Corp" />{msg("company")}</label>
        <label className="block text-sm">Interested In
          <select {...text("plan")} required>{PLAN_OPTIONS.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}</select>{msg("plan")}
        </label>
      </div>
      <label className="block text-sm">How Can We Help?<textarea {...text("message")} required maxLength={2000} rows={5} />{msg("message")}</label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {s.status === "error" && s.error && <p role="alert" className="rounded-xl bg-err/10 p-3 text-sm text-err">{s.error}</p>}
      <button type="submit" disabled={s.status === "sending"} className="btn-fx w-full rounded-xl bg-sky px-5 py-3 font-medium text-bg hover:bg-teal disabled:opacity-60 sm:w-auto">{s.status === "sending" ? "Sending…" : "Contact Sales"}</button>
    </form>
  );
}
