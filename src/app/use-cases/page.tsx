import { collection } from "./_collection";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta({ title: "Backup Use Cases by Team", description: "How startups, SaaS platforms, agencies, DevOps teams, DBAs and engineering leaders can use Data Safeguard's automated, encrypted backups.", path: "/use-cases" });
export default function Page() {
  return <collection.Index title={"Who Data Safeguard is for"} intro={"How teams of different shapes use automated, encrypted, multi-tenant backups."} />;
}
