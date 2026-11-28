import { articleCollection } from "@/lib/article-route";
import { cronPages } from "@/lib/content";
export const collection = articleCollection({ base: "cron", label: "Cron schedules", eyebrow: "Cron reference", items: cronPages });
