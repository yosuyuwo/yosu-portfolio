import "server-only"

import { sessionSiteUrl } from "@/lib/ciputra/host"

export function siteHost(): string {
  try {
    return new URL(sessionSiteUrl() ?? "").host
  } catch {
    return "this site"
  }
}
