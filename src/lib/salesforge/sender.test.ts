// Salesforge sender tests. Run: npm run test:salesforge   (Node's built-in test runner, no packages needed)
import { test } from "node:test";
import assert from "node:assert/strict";
import { SALESFORGE_FORMS } from "./forms.ts";
import { sendLeadToSalesforge, signWebhook, buildLeadBody, type SendOptions } from "./sender.ts";
import { normalizePhone } from "./phone.ts";
import { getSalesforgeSettings } from "./settings.ts";

type Call = { url: string; headers: Record<string, string>; body: string };
function mockFetch(statuses: number[] | ((n: number) => number | Error), answer: unknown = { status: "created" }) {
  const calls: Call[] = [];
  const fn = (async (url: string, init: RequestInit) => {
    calls.push({ url, headers: init.headers as Record<string, string>, body: init.body as string });
    const s = typeof statuses === "function" ? statuses(calls.length) : statuses[Math.min(calls.length - 1, statuses.length - 1)];
    if (s instanceof Error) throw s;
    return new Response(JSON.stringify(answer), { status: s, headers: { "content-type": "application/json" } });
  }) as unknown as typeof fetch;
  return { fn, calls };
}
function logs() {
  const out = { log: [] as string[], warn: [] as string[], error: [] as string[] };
  const logger = { log: (...a: unknown[]) => out.log.push(a.join(" ")), warn: (...a: unknown[]) => out.warn.push(a.join(" ")), error: (...a: unknown[]) => out.error.push(a.join(" ")) };
  return { out, logger };
}
const SECRET = "whsec_" + Buffer.from("0123456789abcdef0123456789abcdef").toString("base64");
const ENV = { SALESFORGE_INBOUND_URL: "https://sf.example/in/default", SALESFORGE_INBOUND_SECRET: SECRET };
const fast = (extra: Partial<SendOptions> = {}): SendOptions => ({ delaysMs: [1, 1, 1], timeoutMs: 500, ...extra });

// A submission for every form in the list, using that form's own field names.
const sample = (id: string) => {
  const f = SALESFORGE_FORMS[id], v: Record<string, string> = {};
  for (const field of Object.values(f.fields)) if (field) v[field] = "x";
  if (f.fields.name) v[f.fields.name] = "Asha Rao";
  if (f.fields.phone) v[f.fields.phone] = "+919800000000";
  if (f.product && "field" in f.product) v[f.product.field] = f.product.options[0];
  for (const x of f.extras ?? []) v[x] = "extra value";
  v.unlisted_field = "should not be sent";
  return v;
};

test("1. every form builds the standard body and calls its listener once", async () => {
  for (const id of Object.keys(SALESFORGE_FORMS)) {
    const { fn, calls } = mockFetch([201]);
    const r = await sendLeadToSalesforge(id, sample(id), { page: { url: "https://site/x", title: "X" }, utm: { source: "google" } }, fast({ fetch: fn, env: ENV }));
    assert.equal(r.delivered, true);
    assert.equal(calls.length, 1);
    const body = JSON.parse(calls[0].body);
    assert.equal(body.name, "Asha Rao");
    assert.equal(body.phone, "+919800000000");
    assert.deepEqual(body.form, { id, name: SALESFORGE_FORMS[id].name });
    assert.match(body.external_id, /^[0-9a-f-]{36}$/);
    for (const x of SALESFORGE_FORMS[id].extras ?? []) assert.equal(body[x] ?? body[`form_${x}`], "extra value");
    assert.equal(body.unlisted_field, undefined);
    assert.deepEqual(body.page, { url: "https://site/x", title: "X" });
    assert.deepEqual(body.utm, { source: "google" });
  }
});

test("1b. contact form: exact standard body", async () => {
  const { fn, calls } = mockFetch([201]);
  await sendLeadToSalesforge("contact", { name: "Asha Rao", phone: "+919800000000", email: "asha@example.com", company: "Acme", plan: "pro", message: "Call me", country: "IN" }, {}, fast({ fetch: fn, env: ENV }));
  const b = JSON.parse(calls[0].body);
  assert.deepEqual({ ...b, external_id: "x" }, { name: "Asha Rao", phone: "+919800000000", email: "asha@example.com", notes: "Call me", product: "Pro", company: "Acme", external_id: "x", form: { id: "contact", name: "Contact sales" } });
});

test("2. product: field takes the visitor's choice (as its plain name); 'other' sends no product; fixed is sent as is", () => {
  const f = SALESFORGE_FORMS.contact;
  assert.equal(buildLeadBody("contact", f, { name: "A", phone: "1", plan: "enterprise" }).product, "Enterprise");
  assert.equal(buildLeadBody("contact", f, { name: "A", phone: "1", plan: "other" }).product, undefined);
  assert.equal(buildLeadBody("x", { name: "X", fields: { name: "n", phone: "p" }, product: { fixed: "Campus Visit" } }, { n: "A", p: "1" }).product, "Campus Visit");
});

test("3. a form with a route goes to that route's URL, signed with that route's secret", async () => {
  const ROUTE_SECRET = "whsec_" + Buffer.from("route-secret-route-secret-route!").toString("base64");
  SALESFORGE_FORMS.__route_test = { name: "Route test", fields: { name: "n", phone: "p" }, route: "BOOKING" };
  try {
    const { fn, calls } = mockFetch([201]);
    const r = await sendLeadToSalesforge("__route_test", { n: "A", p: "+15550000000" }, {}, fast({ fetch: fn, env: { ...ENV, SALESFORGE_INBOUND_URL_BOOKING: "https://sf.example/in/booking", SALESFORGE_INBOUND_SECRET_BOOKING: ROUTE_SECRET } }));
    assert.equal(r.listener, "BOOKING");
    assert.equal(calls[0].url, "https://sf.example/in/booking");
    const h = calls[0].headers;
    assert.equal(h["webhook-signature"], signWebhook(ROUTE_SECRET, h["webhook-id"], Number(h["webhook-timestamp"]), calls[0].body));
    assert.notEqual(h["webhook-signature"], signWebhook(SECRET, h["webhook-id"], Number(h["webhook-timestamp"]), calls[0].body));
  } finally { delete SALESFORGE_FORMS.__route_test; }
});

test("4. a route with no URL falls back to default (warning, fallback: true); no URL at all → NOT delivered log", async () => {
  SALESFORGE_FORMS.__route_test = { name: "Route test", fields: { name: "n", phone: "p" }, route: "NOPE" };
  try {
    const { fn, calls } = mockFetch([201]); const { out, logger } = logs();
    const r = await sendLeadToSalesforge("__route_test", { n: "A", p: "+15550000000" }, {}, fast({ fetch: fn, env: ENV, logger }));
    assert.equal(r.fallback, true); assert.equal(r.listener, "default"); assert.equal(calls[0].url, ENV.SALESFORGE_INBOUND_URL);
    assert.ok(out.warn.some((w) => w.includes("SALESFORGE_INBOUND_URL_NOPE")));
  } finally { delete SALESFORGE_FORMS.__route_test; }
  const { fn, calls } = mockFetch([201]); const { out, logger } = logs();
  const r = await sendLeadToSalesforge("contact", sample("contact"), {}, fast({ fetch: fn, env: {}, logger }));
  assert.equal(r.delivered, false); assert.equal(r.listener, null); assert.equal(calls.length, 0);
  const line = out.error.find((l) => l.startsWith("Salesforge lead NOT delivered "));
  assert.ok(line);
  assert.equal(JSON.parse(line!.slice("Salesforge lead NOT delivered ".length)).body.name, "Asha Rao");
});

test("5. an extra field named like a lead key is sent as form_<name>", () => {
  const b = buildLeadBody("x", { name: "X", fields: { name: "n", phone: "p" }, extras: ["email", "budget"] }, { n: "A", p: "1", email: "e@x.com", budget: "10k" });
  assert.equal(b.email, undefined); assert.equal(b.form_email, "e@x.com"); assert.equal(b.budget, "10k");
});

test("6. a skipped form (not in the list) / unknown form id sends nothing", async () => {
  const { fn, calls } = mockFetch([201]); const { out, logger } = logs();
  const r = await sendLeadToSalesforge("newsletter", { email: "a@b.c" }, {}, fast({ fetch: fn, env: ENV, logger }));
  assert.equal(r.delivered, false); assert.equal(calls.length, 0); assert.ok(out.error[0].includes("unknown form id"));
});

test("7. signature headers verify against the exact body; token-only → Bearer + webhook-id", async () => {
  let m = mockFetch([201]);
  await sendLeadToSalesforge("contact", sample("contact"), {}, fast({ fetch: m.fn, env: ENV }));
  const h = m.calls[0].headers;
  assert.ok(h["webhook-id"].startsWith("lead_")); assert.ok(h["webhook-timestamp"]); assert.ok(h["webhook-signature"].startsWith("v1,"));
  assert.equal(h["webhook-signature"], signWebhook(SECRET, h["webhook-id"], Number(h["webhook-timestamp"]), m.calls[0].body));
  assert.equal(h.authorization, undefined);
  m = mockFetch([201]);
  await sendLeadToSalesforge("contact", sample("contact"), {}, fast({ fetch: m.fn, env: { SALESFORGE_INBOUND_URL: "https://sf.example/in", SALESFORGE_INBOUND_TOKEN: "tok123" } }));
  assert.equal(m.calls[0].headers.authorization, "Bearer tok123"); assert.ok(m.calls[0].headers["webhook-id"]); assert.equal(m.calls[0].headers["webhook-signature"], undefined);
  m = mockFetch([201]);
  await sendLeadToSalesforge("contact", sample("contact"), {}, fast({ fetch: m.fn, env: { SALESFORGE_INBOUND_URL: "https://sf.example/in" } }));
  assert.deepEqual(Object.keys(m.calls[0].headers).sort(), ["content-type", "webhook-id"]);
});

test("7b. signature matches the Standard Webhooks reference vector", () => {
  // Test vector from the Standard Webhooks spec / libraries.
  const sig = signWebhook("whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw", "msg_p5jXN8AQM9LWM0D4loKWxJek", 1614265330, '{"test": 2432232314}');
  assert.equal(sig, "v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=");
});

test("8. 5xx is retried with the same webhook-id; 401 is not retried and is logged NOT delivered with the full body", async () => {
  let m = mockFetch([503, 502, 201]);
  const r = await sendLeadToSalesforge("contact", sample("contact"), {}, fast({ fetch: m.fn, env: ENV }));
  assert.equal(r.delivered, true); assert.equal(m.calls.length, 3);
  assert.equal(new Set(m.calls.map((c) => c.headers["webhook-id"])).size, 1);
  m = mockFetch([401]); const { out, logger } = logs();
  const r2 = await sendLeadToSalesforge("contact", sample("contact"), {}, fast({ fetch: m.fn, env: ENV, logger }));
  assert.equal(r2.delivered, false); assert.equal(r2.status, 401); assert.equal(m.calls.length, 1);
  const line = out.error.find((l) => l.startsWith("Salesforge lead NOT delivered "))!;
  const logged = JSON.parse(line.slice("Salesforge lead NOT delivered ".length));
  assert.equal(logged.formId, "contact"); assert.equal(logged.status, 401); assert.equal(logged.body.name, "Asha Rao");
});

test("8b. answers: 409 and 200 are delivered; 202 test / needs_review are delivered and logged; 4 tries max", async () => {
  for (const s of [200, 409]) assert.equal((await sendLeadToSalesforge("contact", sample("contact"), {}, fast({ fetch: mockFetch([s]).fn, env: ENV }))).delivered, true);
  let l = logs();
  assert.equal((await sendLeadToSalesforge("contact", sample("contact"), {}, fast({ fetch: mockFetch([202], { status: "test" }).fn, env: ENV, logger: l.logger }))).delivered, true);
  assert.ok(l.out.log.some((x) => x.includes("test mode")));
  l = logs();
  await sendLeadToSalesforge("contact", sample("contact"), {}, fast({ fetch: mockFetch([202], { status: "needs_review" }).fn, env: ENV, logger: l.logger }));
  assert.ok(l.out.warn.some((x) => x.includes("needs review")));
  const m = mockFetch([500]);
  await sendLeadToSalesforge("contact", sample("contact"), {}, fast({ fetch: m.fn, env: ENV, logger: logs().logger }));
  assert.equal(m.calls.length, 4);
});

test("9. Salesforge failing (network error / timeout) never throws, and the send was attempted", async () => {
  const m = mockFetch(() => new Error("ECONNREFUSED"));
  const r = await sendLeadToSalesforge("contact", sample("contact"), {}, fast({ fetch: m.fn, env: ENV, logger: logs().logger }));
  assert.equal(r.delivered, false); assert.equal(m.calls.length, 4);
  const hang = (async (_u: string, init: RequestInit) => new Promise((_, rej) => init.signal?.addEventListener("abort", () => rej(new Error("timeout"))))) as unknown as typeof fetch;
  const r2 = await sendLeadToSalesforge("contact", sample("contact"), {}, fast({ fetch: hang, env: ENV, retries: 0, timeoutMs: 50, logger: logs().logger }));
  assert.equal(r2.delivered, false);
});

test("10. phone rules", () => {
  assert.equal(normalizePhone("098765 43210", "+91"), "+919876543210");
  assert.equal(normalizePhone("0091 98765 43210", "+91"), "+919876543210");
  assert.equal(normalizePhone("91 98765 43210", "+91"), "+919876543210");
  assert.equal(normalizePhone("+1 (555) 000-0000"), "+15550000000");
  assert.equal(normalizePhone("98765 43210"), "9876543210");
});

test("settings: route values read with the _<ROUTE> suffix; empty values are unset", () => {
  const s = getSalesforgeSettings({ SALESFORGE_INBOUND_URL: " ", SALESFORGE_INBOUND_URL_X: "https://u", SALESFORGE_INBOUND_TOKEN_X: "t" });
  assert.equal(s.listener().url, undefined);
  assert.deepEqual(s.listener("X"), { url: "https://u", secret: undefined, token: "t" });
});
