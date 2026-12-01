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

export const CIPUTRA_SITES = ["ciputra", "uc"] as const
export type CiputraSite = (typeof CIPUTRA_SITES)[number]

export type CiputraSiteUrls = Record<CiputraSite, string | undefined>

export function ciputraSiteUrls(): CiputraSiteUrls {
  return { ciputra: process.env.CIPUTRA_URL, uc: process.env.UC_URL }
}

export function resolveCiputraSite(
  hostHeader: string | null,
  siteUrls: CiputraSiteUrls
): CiputraSite | null {
  return (
    CIPUTRA_SITES.find((site) => isCiputraHost(hostHeader, siteUrls[site])) ??
    null
  )
}

export function parseSiteArg(value: string | undefined): CiputraSite {
  if (value === undefined || value === "ciputra") return "ciputra"
  if (value === "uc") return "uc"
  throw new Error(`Unknown site "${value}". Use "ciputra" or "uc".`)
}

const SITE_TITLES: Record<CiputraSite, string> = {
  ciputra: "AI Fluency",
  uc: "Sebelum Vibe Coding",
}

export function siteTitle(site: CiputraSite): string {
  return SITE_TITLES[site]
}
