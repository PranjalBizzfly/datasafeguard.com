import { collection } from "./_collection";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta({ title: "Backup & Recovery Glossary", description: "Clear definitions of backup, restore, retention, encryption, multi-tenancy and access-control terms, from RPO and RTO to AES-256-GCM and RBAC.", path: "/glossary" });
export default function Page() {
  return <collection.Index title={"Backup & recovery glossary"} intro={"Plain-language definitions of the backup, recovery and security terms used across Data Safeguard and the wider industry."} />;
}
