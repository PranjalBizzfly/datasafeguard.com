import { NextResponse, after } from "next/server";
import { CONTACT_FIELDS, validateAll, type ContactValues } from "@/lib/contact-validation";
import { countryByCode } from "@/lib/countries";
import { sendLeadToSalesforge, type SendOptions, type Tracking } from "@/lib/salesforge/sender";

/**
 * Contact form → Salesforge inbound webhook (form id "contact" in src/lib/salesforge/forms.ts).
 * The visitor gets their answer first; the lead is sent afterwards in the background (after()).
 * Serverless time limit: retries are in memory and must finish inside this function's maxDuration, so the retry
 * window is shortened to fit 60 s: 1 try + 3 retries after 1 s, 5 s, 10 s, at most 10 s each (worst case ≈ 56 s).
 * A lead that still is not delivered is logged in full ("Salesforge lead NOT delivered …") and can be resent.
 */
export const maxDuration = 60;
const SEND: SendOptions = { retries: 3, delaysMs: [1000, 5000, 10000], timeoutMs: 10_000 };

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const obj = (v: unknown) => (v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {});

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }
  if (!body || typeof body !== "object") return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });

  if (clean(body.website, 100)) return NextResponse.json({ ok: false, error: "Rejected." }, { status: 400 }); // honeypot
  // Same rules as the form. Values are trimmed; lengths are capped a little above the limits so over-long input is reported, not cut.
  const data = Object.fromEntries(CONTACT_FIELDS.map((f) => [f, clean(body[f], 4000)])) as ContactValues;
  const errors = validateAll(data);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", errors }, { status: 422 });

  // Values the server has checked. The phone becomes international (+<dial code><number>) from the country picker.
  const c = countryByCode(data.country)!;
  const values = { ...data, phone: `+${c.dial}${data.phone}` };
  const t = obj(body.tracking), page = obj(t.page), utm = obj(t.utm);
  const tracking: Tracking = {
    page: { url: clean(page.url, 2000), title: clean(page.title, 200) },
    utm: Object.fromEntries(["source", "medium", "campaign", "term", "content"].map((k) => [k, clean(utm[k], 200)])),
  };
  after(() => sendLeadToSalesforge("contact", values, tracking, SEND).then(() => undefined));
  return NextResponse.json({ ok: true });
}
