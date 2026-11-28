import { collection } from "./_collection";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta({ title: "Cron Schedules for Backup Jobs", description: "A reference of cron expressions for backup jobs: every 15 minutes, hourly, nightly, weekly, monthly and more, with trade-offs for each cadence.", path: "/cron" });
export default function Page() {
  return <collection.Index title={"Cron schedules for backups"} intro={"Common cron expressions for backup jobs, what each one means, and when each cadence makes sense."} />;
}
