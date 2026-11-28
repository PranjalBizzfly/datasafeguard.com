import { articleCollection } from "@/lib/article-route";
import { glossary } from "@/lib/content";
export const collection = articleCollection({ base: "glossary", label: "Glossary", eyebrow: "Backup glossary", items: glossary });
