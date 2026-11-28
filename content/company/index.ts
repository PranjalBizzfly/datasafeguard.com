import type { SitePage } from "../types";
import { aboutPages } from "./about";
import { resourcesBusinessPages } from "./resources-business";
import { corporateTrustPages } from "./corporate-trust";
import { supportLegalPages } from "./support-legal";
import { dealPages } from "./deals";
import { ecosystemPages } from "./ecosystem";
import { toTitleCase } from "@content/title-case";

/** All company / trust / legal / campaign / ecosystem pages, mounted by full path via src/app/[...path]. */
export const sitePages: SitePage[] = [...aboutPages, ...resourcesBusinessPages, ...corporateTrustPages, ...supportLegalPages, ...dealPages, ...ecosystemPages].map((p) => ({
  ...p, title: toTitleCase(p.title), h1: toTitleCase(p.h1), sections: p.sections.map((x) => ({ ...x, heading: toTitleCase(x.heading) })),
}));

export const pageByPath = (path: string) => sitePages.find((p) => p.path === path);
/** Direct children of a hub path, e.g. "/about" → "/about/our-story", … */
export const childrenOf = (path: string) => sitePages.filter((p) => p.path.startsWith(path + "/") && !p.path.slice(path.length + 1).includes("/"));
