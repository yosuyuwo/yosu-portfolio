import "server-only"

export function siteHost(): string {
  try {
    return new URL(process.env.CIPUTRA_URL ?? "").host
  } catch {
    return "this site"
  }
}
