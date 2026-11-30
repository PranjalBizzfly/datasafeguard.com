// Salesforge test-lead command. Uses the same sender and forms list as the site, with no retries.
//   npm run salesforge:test-lead -- --form contact     one test lead through that form's entry
//   npm run salesforge:test-lead -- --all              one per sent form: "<form id> · <listener> · <status> · <body>"
//   npm run salesforge:test-lead -- --resend <file>    file = one "Salesforge lead NOT delivered …" log line, or just its JSON
// Reads SALESFORGE_* from the environment (.env.local / .env are loaded by the npm script if present).
// Exit code 0 when every lead sent was delivered, else 1.
import { readFileSync } from "node:fs";
import { SALESFORGE_FORMS, type SalesforgeForm } from "../src/lib/salesforge/forms.ts";
import { getSalesforgeSettings } from "../src/lib/salesforge/settings.ts";
import { sendLeadToSalesforge, type LeadBody, type SendResult } from "../src/lib/salesforge/sender.ts";

const SITE = "Data Safeguard (datasafeguard.ullaa.com)";
const args = process.argv.slice(2);
const opt = (name: string) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const line = (r: SendResult) => console.log(`${r.formId} · ${r.listener ?? "none"} · ${r.status ?? "-"} · ${typeof r.body === "string" ? r.body : JSON.stringify(r.body)}`);

function testValues(id: string, form: SalesforgeForm): Record<string, string> {
  const code = (getSalesforgeSettings().defaultCountryCode ?? "").replace(/[^\d+]/g, "");
  const digits = String(Math.floor(1e9 + Math.random() * 9e9)); // new number each run → no 409 duplicate
  const v: Record<string, string> = {};
  const f = form.fields;
  if (f.name) v[f.name] = `Test Lead (${id})`;
  if (f.first_name) v[f.first_name] = "Test";
  if (f.last_name) v[f.last_name] = `Lead (${id})`;
  if (f.phone) v[f.phone] = code ? `${code.startsWith("+") ? code : "+" + code}${digits}` : digits;
  if (f.email) v[f.email] = "test.lead@example.com";
  if (f.notes) v[f.notes] = `Test from ${SITE}`;
  if (form.product && "field" in form.product) v[form.product.field] = form.product.options[0];
  for (const x of form.extras ?? []) v[x] = "Sample";
  return v;
}

async function main() {
  const results: SendResult[] = [];
  const resend = opt("--resend");
  if (resend) {
    const text = readFileSync(resend, "utf8").trim();
    const json = JSON.parse(text.slice(text.indexOf("{")));
    const body = json.body as LeadBody;
    if (!body?.form?.id) throw new Error("No body.form.id in that file");
    results.push(await sendLeadToSalesforge(body.form.id, {}, {}, { body, retries: 0 }));
  } else {
    const ids = args.includes("--all") ? Object.keys(SALESFORGE_FORMS) : [opt("--form") ?? ""];
    if (!ids[0] || !ids.every((id) => SALESFORGE_FORMS[id])) {
      console.error(`Usage: --form <${Object.keys(SALESFORGE_FORMS).join("|")}> | --all | --resend <file>`);
      process.exit(1);
    }
    for (const id of ids) results.push(await sendLeadToSalesforge(id, testValues(id, SALESFORGE_FORMS[id]), { page: { url: "https://datasafeguard.ullaa.com/contact", title: "Contact (test lead)" } }, { retries: 0 }));
  }
  results.forEach(line);
  process.exit(results.every((r) => r.delivered) ? 0 : 1);
}
main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
