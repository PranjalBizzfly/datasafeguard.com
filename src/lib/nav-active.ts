/** [href, top-level menu label] pairs, and section fallbacks [first path segment list, label]. Kept data-only so the client stays small. */
export type NavIndex = { links: [string, string][]; fallback: [string[], string][] };

/** Exactly one top-level menu per page: the menu holding the longest matching link, else a section fallback, else Company. */
export function resolveActiveGroup(path: string, { links, fallback }: NavIndex): string {
  if (path === "/") return "Home";
  let best = "", len = 0;
  for (const [h, label] of links) {
    if (h !== "/" && (path === h || path.startsWith(h + "/")) && h.length > len) { best = label; len = h.length; }
  }
  return best || fallback.find(([segs]) => segs.includes(path.split("/")[1]))?.[1] || "Company";
}
