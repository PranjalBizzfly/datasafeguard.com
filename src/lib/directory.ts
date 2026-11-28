import { allRoutes } from "@/lib/content";

export type DirPage = { path: string; title: string };
export type DirSection = { id: string; label: string; pages: DirPage[] };

const titleCase = (s: string) => s.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

/** Every page grouped into directory sections: "Main" first, product clusters next, company pages split by top-level path segment. */
export function directorySections(): DirSection[] {
  const map = new Map<string, DirPage[]>();
  const add = (label: string, p: DirPage) => {
    if (!map.has(label)) map.set(label, []);
    const list = map.get(label)!;
    if (!list.some((x) => x.path === p.path)) list.push(p);
  };
  for (const r of allRoutes()) {
    const label = r.group === "Site" ? "Main" : r.group === "Company" ? titleCase(r.path.split("/")[1] || "Main") : r.group;
    add(label, { path: r.path, title: r.title });
  }
  add("Main", { path: "/search", title: "Search" });
  add("Main", { path: "/explore", title: "Explore all pages" });
  return [...map.entries()].map(([label, pages]) => ({ id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"), label, pages }));
}

export const searchIndex = () => directorySections().flatMap((s) => s.pages.map((p) => ({ ...p, group: s.label })));
