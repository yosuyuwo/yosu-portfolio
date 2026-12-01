"use client"

import { useEffect, useRef } from "react"

import { getBrowserSupabase } from "../_lib/browser-supabase"

export const RECONNECTED = "reconnected"

export type LiveHandler = (event: string, payload: unknown) => void

// see docs/adr/0003-ciputra-realtime-signals-only.md
export function useLiveChannel(
  channelName: string | null,
  onEvent: LiveHandler
): void {
  const handlerRef = useRef(onEvent)

  useEffect(() => {
    handlerRef.current = onEvent
  }, [onEvent])

  useEffect(() => {
    const supabase = getBrowserSupabase()
    if (!supabase || !channelName) return

    let hasSubscribedBefore = false
    const channel = supabase
      .channel(channelName, { config: { private: true } })
      .on("broadcast", { event: "*" }, ({ event, payload }) =>
        handlerRef.current(event, payload)
      )
      .subscribe((status) => {
        if (status !== "SUBSCRIBED") return
        if (hasSubscribedBefore) handlerRef.current(RECONNECTED, null)
        hasSubscribedBefore = true
      })

    return () => {
      void supabase.removeChannel(channel)
    }
  }, [channelName])
}
