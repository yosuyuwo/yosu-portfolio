import "server-only"

import { headers } from "next/headers"
import { notFound } from "next/navigation"

import {
  ciputraSiteUrls,
  resolveCiputraSite,
  type CiputraSite,
} from "@/lib/ciputra/host"

export async function getRequestSite(): Promise<CiputraSite | null> {
  return resolveCiputraSite((await headers()).get("host"), ciputraSiteUrls())
}

export async function requireRequestSite(): Promise<CiputraSite> {
  const site = await getRequestSite()
  if (!site) notFound()
  return site
}

export function parseSiteArg(value: string | undefined): CiputraSite {
  if (value === undefined || value === "ciputra") return "ciputra"
  if (value === "uc") return "uc"
  throw new Error(`Unknown site "${value}". Use "ciputra" or "uc".`)
}
