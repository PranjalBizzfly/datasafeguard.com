/** Phone rules from the Salesforge contract: international form (+<code><number>) when possible, never guess a country. */
export function normalizePhone(raw: string, defaultCountryCode?: string): string {
  let p = raw.trim().replace(/[\s\-.()]/g, "");
  if (!p) return "";
  if (p.startsWith("+")) return p;
  if (p.startsWith("00")) return "+" + p.slice(2);
  const code = defaultCountryCode?.replace(/[^\d]/g, "");
  if (!code) return p;
  if (p.startsWith("0")) p = p.slice(1);
  if (p.startsWith(code) && p.length - code.length >= 8) return "+" + p;
  return `+${code}${p}`;
}
