import { articleCollection } from "@/lib/article-route";
import { learn } from "@/lib/content";
export const collection = articleCollection({ base: "learn", label: "Learn", eyebrow: "Learn", items: learn });
