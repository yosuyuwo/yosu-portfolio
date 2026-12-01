// see docs/adr/0003-ciputra-realtime-signals-only.md
export const LIVE_FALLBACK_REFETCH_MS = 15_000

export const LIVE_QUERY_OPTIONS = {
  refetchInterval: LIVE_FALLBACK_REFETCH_MS,
  refetchOnWindowFocus: true,
  refetchOnReconnect: true,
  staleTime: 0,
} as const
