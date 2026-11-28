import { articleCollection } from "@/lib/article-route";
import { useCases } from "@/lib/content";
export const collection = articleCollection({ base: "use-cases", label: "Use cases", eyebrow: "Use cases", items: useCases });
