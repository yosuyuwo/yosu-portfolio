"use client"

import { createContext, useContext, type ReactNode } from "react"

import type { CiputraSite } from "@/lib/ciputra/host"

const SiteContext = createContext<CiputraSite>("ciputra")

type Props = {
  site: CiputraSite
  children: ReactNode
}

export function SiteProvider({ site, children }: Props) {
  return <SiteContext value={site}>{children}</SiteContext>
}

export function useCiputraSite(): CiputraSite {
  return useContext(SiteContext)
}
