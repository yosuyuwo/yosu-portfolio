"use client"

import { championCopy, type ChampionCopy } from "@/lib/ciputra/champion"

import { useCiputraSite } from "../_components/site-provider"

export function useChampionCopy(): ChampionCopy {
  return championCopy(useCiputraSite())
}
