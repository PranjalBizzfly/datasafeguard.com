import { collection } from "./_collection";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta({ title: "Data Safeguard FAQ", description: "Answers to common questions about Data Safeguard plans, encryption, supported sources, scheduling, retention, restores, team access and billing.", path: "/faq" });
export default function Page() {
  return <collection.Index title={"Frequently asked questions"} intro={"Answers about plans, security, sources, scheduling, restores, teams and billing."} />;
}
