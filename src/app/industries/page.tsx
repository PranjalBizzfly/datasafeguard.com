import { collection } from "./_collection";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta({ title: "Database Backups by Industry", description: "Data-loss risks in SaaS, ecommerce, fintech, healthcare IT, education and more, and how automated, encrypted, isolated backups help reduce them.", path: "/industries" });
export default function Page() {
  return <collection.Index title={"Backups across industries"} intro={"General data-loss risks by industry, and how Data Safeguard's verified features apply. Consult your compliance team about regulatory obligations."} />;
}
