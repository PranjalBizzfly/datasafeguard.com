/**
 * sendLeadToSalesforge: the one sender every lead form uses (contract: Salesforge inbound webhook, standard format).
 *
 * - Builds the flat standard body from the form's entry in forms.ts, picks the listener (route → default → none)
 *   and that listener's auth (Signature if it has a secret, else Bearer if it has a token, else secret link only).
 * - external_id (UUID) and webhook-id (lead_<external_id>) are made once and kept on every try; each try is re-signed
 *   with a fresh timestamp. 10 s per try; 1 try + up to 3 retries on 408/429/5xx/network/timeout only.
 * - Never throws. A lead that ends NOT delivered (retries used up, a non-retry 4xx, or no listener configured) is
 *   logged in full on one line so it can be resent with `npm run salesforge:test-lead -- --resend <file>`.
 *   PRIVACY: that line contains the visitor's personal data (name, phone, email, message). Keep log access
 *   restricted. The body of a lead that WAS delivered is never logged.
 * - Retries are held in memory: they are lost on a restart or deploy. On Vercel the route's maxDuration must cover
 *   the whole retry window (see src/app/api/contact/route.ts).
 *
 * Signature: Standard Webhooks, signed by hand with node:crypto (same algorithm as the `standardwebhooks` library):
 * v1,base64(HMAC-SHA256(base64decode(secret without "whsec_"), "<id>.<timestamp>.<body>")).
 */
import { createHmac, randomUUID } from "node:crypto";
import { SALESFORGE_FORMS, type SalesforgeForm } from "./forms.ts";
import { getSalesforgeSettings, type Env, type SalesforgeSettings } from "./settings.ts";
import { normalizePhone } from "./phone.ts";

export type Tracking = { page?: { url?: string; title?: string }; utm?: Partial<Record<"source" | "medium" | "campaign" | "term" | "content", string>> };
export type LeadBody = Record<string, unknown> & { external_id: string; form: { id: string; name: string } };
export type SendResult = { delivered: boolean; status: number | null; body: unknown; webhookId: string | null; formId: string; listener: string | null; fallback: boolean };
type Logger = Pick<Console, "log" | "warn" | "error">;
export type SendOptions = {
  retries?: number; timeoutMs?: number; delaysMs?: number[];
  fetch?: typeof fetch; settings?: SalesforgeSettings | (() => SalesforgeSettings); env?: Env; logger?: Logger;
  /** Resend: send this exact body (same external_id → same webhook-id). */
  body?: LeadBody;
};

const LEAD_KEYS = ["name", "first_name", "last_name", "phone", "email", "city", "state", "pincode", "language", "notes", "product", "external_id"] as const;
const RESERVED = new Set<string>([...LEAD_KEYS, "form", "page", "utm"]);
const SECRET_FIELD = /pass(word)?|card|cvv|cvc|otp|token|secret|iban|ssn|pin$/i;
const DEFAULT_DELAYS = [1000, 5000, 30000];
const warned = new Set<string>();
const warnOnce = (logger: Logger, key: string, msg: string) => { if (!warned.has(key)) { warned.add(key); logger.warn(msg); } };

const cut = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : typeof v === "number" ? String(v) : "");

/** Build the Salesforge standard body for one submission of one form. */
export function buildLeadBody(formId: string, form: SalesforgeForm, submitted: Record<string, unknown>, context: Tracking = {}, defaultCountryCode?: string): LeadBody {
  const body: Record<string, unknown> = {};
  for (const [key, field] of Object.entries(form.fields)) {
    if (!field) continue;
    const v = cut(submitted[field], key === "notes" ? 4000 : 200);
    if (!v) continue;
    body[key] = key === "phone" ? normalizePhone(v, defaultCountryCode) : v;
  }
  const p = form.product;
  if (p) {
    if ("fixed" in p) body.product = p.fixed;
    else if ("field" in p) {
      const chosen = cut(submitted[p.field], 200);
      const label = p.labels ? p.labels[chosen] : chosen;
      if (label && (!p.labels || p.options.includes(chosen))) body.product = label;
    } else if (context.page?.title) body.product = cut(context.page.title, 200);
  }
  for (const field of form.extras ?? []) {
    if (SECRET_FIELD.test(field)) continue;
    const v = cut(submitted[field], 200);
    if (!v) continue;
    body[RESERVED.has(field) ? `form_${field}` : field] = v;
  }
  body.external_id = randomUUID();
  body.form = { id: formId, name: form.name };
  const page: Record<string, string> = {};
  if (cut(context.page?.url, 2000)) page.url = cut(context.page?.url, 2000);
  if (cut(context.page?.title, 200)) page.title = cut(context.page?.title, 200);
  if (Object.keys(page).length) body.page = page;
  const utm: Record<string, string> = {};
  for (const k of ["source", "medium", "campaign", "term", "content"] as const) { const v = cut(context.utm?.[k], 200); if (v) utm[k] = v; }
  if (Object.keys(utm).length) body.utm = utm;
  return body as LeadBody;
}

/** Standard Webhooks signature over the exact body string. */
export function signWebhook(secret: string, id: string, timestamp: number, body: string): string {
  const key = Buffer.from(secret.startsWith("whsec_") ? secret.slice(6) : secret, "base64");
  return "v1," + createHmac("sha256", key).update(`${id}.${timestamp}.${body}`).digest("base64");
}

const outcome = (status: number): "delivered" | "retry" | "failed" => {
  if ((status >= 200 && status < 300) || status === 409) return "delivered";
  if (status === 408 || status === 429 || status >= 500) return "retry";
  return "failed";
};

export async function sendLeadToSalesforge(formId: string, submitted: Record<string, unknown>, context: Tracking = {}, options: SendOptions = {}): Promise<SendResult> {
  const logger = options.logger ?? console;
  const base: SendResult = { delivered: false, status: null, body: null, webhookId: null, formId, listener: null, fallback: false };
  try {
    const form = SALESFORGE_FORMS[formId];
    if (!form) { logger.error(`Salesforge: unknown form id "${formId}" (programming error), nothing sent`); return base; }
    const settings = typeof options.settings === "function" ? options.settings() : options.settings ?? getSalesforgeSettings(options.env ?? process.env);
    if (settings.disabledForms.includes(formId)) return base;

    const body = options.body ?? buildLeadBody(formId, form, submitted, context, settings.defaultCountryCode);
    const webhookId = `lead_${body.external_id}`;
    base.webhookId = webhookId;

    // Which listener: route (if its URL is set) → default → none.
    let listenerName: string | null = null, listener = settings.listener(form.route);
    if (form.route && listener.url) listenerName = form.route;
    else {
      if (form.route) { base.fallback = true; warnOnce(logger, `route:${form.route}`, `Salesforge: SALESFORGE_INBOUND_URL_${form.route} is not set; form "${formId}" falls back to the default listener`); }
      listener = settings.listener();
      if (listener.url) listenerName = "default";
    }
    base.listener = listenerName;
    if (!listenerName || !listener.url) {
      warnOnce(logger, "no-listener", "Salesforge: no listener URL configured (SALESFORGE_INBOUND_URL); leads are logged as NOT delivered");
      return notDelivered({ ...base, body: null }, body, logger);
    }

    const json = JSON.stringify(body);
    const doFetch = options.fetch ?? fetch;
    const retries = options.retries ?? 3, delays = options.delaysMs ?? DEFAULT_DELAYS, timeoutMs = options.timeoutMs ?? 10_000;
    let last: SendResult = { ...base };
    for (let attempt = 0; attempt <= retries; attempt++) {
      if (attempt > 0) await new Promise((r) => setTimeout(r, delays[Math.min(attempt - 1, delays.length - 1)] ?? 0));
      const headers: Record<string, string> = { "content-type": "application/json", "webhook-id": webhookId };
      if (listener.secret) {
        const ts = Math.floor(Date.now() / 1000); // fresh on every try
        headers["webhook-timestamp"] = String(ts);
        headers["webhook-signature"] = signWebhook(listener.secret, webhookId, ts, json);
      } else if (listener.token) headers.authorization = `Bearer ${listener.token}`;

      let status = 0, answer: unknown = null;
      try {
        const res = await doFetch(listener.url, { method: "POST", headers, body: json, signal: AbortSignal.timeout(timeoutMs) });
        status = res.status;
        const text = await res.text();
        try { answer = JSON.parse(text); } catch { answer = text; }
      } catch (e) { answer = e instanceof Error ? e.message : String(e); }
      last = { ...base, status: status || null, body: answer };
      const kind = status ? outcome(status) : "retry";
      if (kind === "delivered") {
        const st = (answer as { status?: string } | null)?.status;
        if (status === 202 && st === "test") logger.log(`Salesforge: lead ${webhookId} (form ${formId}) received in test mode`);
        if (status === 202 && st === "needs_review") logger.warn(`Salesforge: lead ${webhookId} (form ${formId}) needs review: name or phone missing`);
        return { ...last, delivered: true };
      }
      if (kind === "failed") break;
    }
    return notDelivered(last, body, logger);
  } catch (e) {
    logger.error("Salesforge: unexpected error while sending a lead", e instanceof Error ? e.message : e);
    return base;
  }
}

/** One line per undelivered lead, holding the full body (personal data: keep log access restricted). */
function notDelivered(result: SendResult, body: LeadBody, logger: Logger): SendResult {
  logger.error("Salesforge lead NOT delivered " + JSON.stringify({ formId: result.formId, listener: result.listener, status: result.status, webhookId: result.webhookId, body }));
  return { ...result, delivered: false };
}
