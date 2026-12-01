"use client"

import { useEffect, useRef } from "react"

import { getBrowserSupabase } from "../_lib/browser-supabase"

export const RECONNECTED = "reconnected"

export function useLiveChannel(
  channelName: string | null,
  onEvent: (event: string) => void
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
      .channel(channelName)
      .on("broadcast", { event: "*" }, ({ event }) => handlerRef.current(event))
      .subscribe((status) => {
        if (status !== "SUBSCRIBED") return
        if (hasSubscribedBefore) handlerRef.current(RECONNECTED)
        hasSubscribedBefore = true
      })

    return () => {
      void supabase.removeChannel(channel)
    }
  }, [channelName])
}
