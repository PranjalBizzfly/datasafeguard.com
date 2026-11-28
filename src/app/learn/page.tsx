import { collection } from "./_collection";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta({ title: "Backup Strategy Articles & Best Practices", description: "Practical articles on backup strategy, retention, restore testing, encryption, access control and alerting for databases, repositories and cloud.", path: "/learn" });
export default function Page() {
  return <collection.Index title={"Learn backup and recovery"} intro={"Practical articles on backup strategy, retention, restores, security and running backups as a team."} />;
}
