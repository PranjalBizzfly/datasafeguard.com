/**
 * The one Salesforge settings reader. Every Salesforge value is read here and nowhere else.
 *
 * This site has no admin area and no settings store (it is a statically generated marketing site), so there is
 * no settings page: environment variables are the only source. If an admin area is added later, read saved values
 * here first and fall back to the env vars, so a value saved on the page always wins.
 *
 *   default listener: SALESFORGE_INBOUND_URL, SALESFORGE_INBOUND_SECRET (whsec_…), SALESFORGE_INBOUND_TOKEN
 *   route <ROUTE>:    the same names with _<ROUTE> on the end
 *   SALESFORGE_DEFAULT_COUNTRY_CODE, e.g. +91
 */
export type Listener = { url?: string; secret?: string; token?: string };
export type SalesforgeSettings = {
  listener: (route?: string) => Listener;
  defaultCountryCode?: string;
  /** Forms switched off (none without a settings page). */
  disabledForms: string[];
};
export type Env = Record<string, string | undefined>;

const val = (v: string | undefined) => (v && v.trim() ? v.trim() : undefined);

export function getSalesforgeSettings(env: Env = process.env): SalesforgeSettings {
  return {
    listener: (route) => {
      const s = route ? `_${route}` : "";
      return { url: val(env[`SALESFORGE_INBOUND_URL${s}`]), secret: val(env[`SALESFORGE_INBOUND_SECRET${s}`]), token: val(env[`SALESFORGE_INBOUND_TOKEN${s}`]) };
    },
    defaultCountryCode: val(env.SALESFORGE_DEFAULT_COUNTRY_CODE),
    disabledForms: [],
  };
}
