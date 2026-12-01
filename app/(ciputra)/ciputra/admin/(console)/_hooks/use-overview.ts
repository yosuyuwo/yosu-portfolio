"use client"

import { useQuery } from "@tanstack/react-query"
import type { inferRouterOutputs } from "@trpc/server"

import { useTRPC } from "@/lib/trpc/client"
import type { AppRouter } from "@/server/trpc/root"

import { LIVE_QUERY_OPTIONS } from "../../../_lib/live-query"

export type Overview =
  inferRouterOutputs<AppRouter>["ciputra"]["presenter"]["overview"]

export function useOverview() {
  const trpc = useTRPC()
  return useQuery({
    ...trpc.ciputra.presenter.overview.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })
}
