import { articleCollection } from "@/lib/article-route";
import { industries } from "@/lib/content";
export const collection = articleCollection({ base: "industries", label: "Industries", eyebrow: "Industries", items: industries });
