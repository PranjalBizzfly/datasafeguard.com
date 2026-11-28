import { articleCollection } from "@/lib/article-route";
import { faqTopics } from "@/lib/content";
export const collection = articleCollection({ base: "faq", label: "FAQ", eyebrow: "FAQ", items: faqTopics });
