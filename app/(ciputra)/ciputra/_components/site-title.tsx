"use client"

import { siteTitle } from "@/lib/ciputra/host"

import { useCiputraSite } from "./site-provider"

export function SiteTitle() {
  return <>{siteTitle(useCiputraSite())}</>
}
