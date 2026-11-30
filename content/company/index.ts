import type { SitePage, Extra } from "../types";
import { aboutPages } from "./about";
import { resourcesBusinessPages } from "./resources-business";
import { corporateTrustPages } from "./corporate-trust";
import { supportLegalPages } from "./support-legal";
import { dealPages } from "./deals";
import { ecosystemPages } from "./ecosystem";
import { ecosystemSitesA } from "./ecosystem-sites-a";
import { ecosystemSitesB } from "./ecosystem-sites-b";
import { extra as xAbout } from "./extra/about";
import { extra as xResources } from "./extra/resources-business";
import { extra as xCorporate } from "./extra/corporate-trust";
import { extra as xSupport } from "./extra/support-legal";
import { extra as xDeals } from "./extra/deals";
import { extra as xEcosystem } from "./extra/ecosystem";
import { toTitleCase } from "@content/title-case";

/** Expansion sections/FAQs for company pages, keyed by page path (e.g. "/about/leadership"). */
const EXTRA: Record<string, Extra> = { ...xAbout, ...xResources, ...xCorporate, ...xSupport, ...xDeals, ...xEcosystem };

/** Appends a page's expansion content, skipping any heading or question it already has. */
function withExtra(p: SitePage): SitePage {
  const e = EXTRA[p.path];
  if (!e) return p;
  const hs = new Set(p.sections.map((s) => s.heading.toLowerCase()));
  const qs = new Set((p.faqs ?? []).map((f) => f.q.toLowerCase()));
  return { ...p, sections: [...p.sections, ...e.sections.filter((s) => !hs.has(s.heading.toLowerCase()))], faqs: [...(p.faqs ?? []), ...(e.faqs ?? []).filter((f) => !qs.has(f.q.toLowerCase()))] };
}

/** All company / trust / legal / campaign / ecosystem pages, mounted by full path via src/app/[...path]. */
export const sitePages: SitePage[] = [...aboutPages, ...resourcesBusinessPages, ...corporateTrustPages, ...supportLegalPages, ...dealPages, ...ecosystemPages, ...ecosystemSitesA, ...ecosystemSitesB].map(withExtra).map((p) => ({
  ...p, title: toTitleCase(p.title), h1: toTitleCase(p.h1), sections: p.sections.map((x) => ({ ...x, heading: toTitleCase(x.heading) })),
}));

export const pageByPath = (path: string) => sitePages.find((p) => p.path === path);
/** Direct children of a hub path, e.g. "/about" → "/about/our-story", … */
export const childrenOf = (path: string) => sitePages.filter((p) => p.path.startsWith(path + "/") && !p.path.slice(path.length + 1).includes("/"));
