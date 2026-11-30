import { NextResponse } from "next/server";
import { CONTACT_FIELDS, validateAll, type ContactValues } from "@/lib/contact-validation";
import { countryByCode } from "@/lib/countries";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }
  if (!body || typeof body !== "object") return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });

  if (clean(body.website, 100)) return NextResponse.json({ ok: false, error: "Rejected." }, { status: 400 }); // honeypot
  // Same rules as the form. Values are trimmed; lengths are capped a little above the limits so over-long input is reported, not cut.
  const data = Object.fromEntries(CONTACT_FIELDS.map((f) => [f, clean(body[f], 4000)])) as ContactValues;
  const errors = validateAll(data);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", errors }, { status: 422 });

  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (!hook) {
    // No delivery configured yet: accept the enquiry and log it on the server.
    console.log("[contact] enquiry received", { ...data, at: new Date().toISOString() });
    return NextResponse.json({ ok: true });
  }
  const c = countryByCode(data.country)!;
  try {
    const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, phoneE164: `+${c.dial}${data.phone}`, source: "website-contact", at: new Date().toISOString() }) });
    if (!r.ok) throw new Error(String(r.status));
  } catch {
    return NextResponse.json({ ok: false, error: "We couldn't deliver your message. Please try again shortly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
