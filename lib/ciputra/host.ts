export const CIPUTRA_ROUTE_PREFIX = "/ciputra"

function parseHostname(siteUrl: string | undefined): string | null {
  if (!siteUrl) return null
  try {
    return new URL(siteUrl).hostname.toLowerCase()
  } catch {
    return null
  }
}

export function isCiputraHost(
  hostHeader: string | null,
  siteUrl: string | undefined
): boolean {
  const hostname = parseHostname(siteUrl)
  if (!hostname || !hostHeader) return false
  return hostHeader.split(":")[0].toLowerCase() === hostname
}

export function isCiputraRoutePath(pathname: string): boolean {
  return (
    pathname === CIPUTRA_ROUTE_PREFIX ||
    pathname.startsWith(`${CIPUTRA_ROUTE_PREFIX}/`)
  )
}

export function toCiputraRoutePath(pathname: string): string {
  if (isCiputraRoutePath(pathname)) return pathname
  return pathname === "/"
    ? CIPUTRA_ROUTE_PREFIX
    : `${CIPUTRA_ROUTE_PREFIX}${pathname}`
}

export const SITE_TITLE = "Landing Page dengan AI"

export function sessionSiteUrl(): string | undefined {
  return process.env.UC_URL
}

export function isSessionHost(hostHeader: string | null): boolean {
  return isCiputraHost(hostHeader, sessionSiteUrl())
}
