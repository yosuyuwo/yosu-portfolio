import "server-only"

import { ciputraSiteUrls } from "@/lib/ciputra/host"
import { requireRequestSite } from "@/server/ciputra/site"

export async function siteHost(): Promise<string> {
  const siteUrl = ciputraSiteUrls()[await requireRequestSite()]
  try {
    return new URL(siteUrl ?? "").host
  } catch {
    return "this site"
  }
}
