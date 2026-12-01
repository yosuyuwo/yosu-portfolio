"use client"

import { useQuery } from "@tanstack/react-query"

import { PART_LABELS, RANK_POINTS, SCORED_PARTS } from "@/lib/ciputra/champion"
import { useTRPC } from "@/lib/trpc/client"

import { LIVE_QUERY_OPTIONS } from "../_lib/live-query"

export const RESULTS_FORMULA = `${SCORED_PARTS.map(
  (part) => `${PART_LABELS[part]} ${RANK_POINTS[part].join("/")}`
).join(" · ")} · plus quiz points`

export function useChampionResults() {
  const trpc = useTRPC()
  const state = useQuery({
    ...trpc.ciputra.session.state.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })
  const isRevealed = state.data?.isRevealed ?? false
  const results = useQuery({
    ...trpc.ciputra.pitch.results.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
    enabled: isRevealed,
    retry: false,
  })
  const data = isRevealed ? results.data : undefined
  const [champion, ...rest] = data?.ranking ?? []
  return {
    champion: champion ?? null,
    rest,
    companies: data?.companies ?? {},
  }
}
