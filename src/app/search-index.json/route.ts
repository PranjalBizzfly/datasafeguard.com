import { searchIndex } from "@/lib/directory";

export const dynamic = "force-static";

/** Static JSON index fetched lazily by the header search modal, so it never bloats page payloads. */
export function GET() {
  return Response.json(searchIndex());
}
