"use client"

import { useQueryClient } from "@tanstack/react-query"
import { useEffect, useEffectEvent, useRef } from "react"
import { z } from "zod"

import { withSlideProgress, type SlideProgress } from "@/lib/ciputra/deck"
import { slideProgressSchema } from "@/lib/ciputra/schemas"
import { useTRPC } from "@/lib/trpc/client"

// same-origin only, so only the presenter's own browser can move the projector this way
const PRESENTER_TABS_CHANNEL = "ciputra:presenter-tabs"

const tabMessageSchema = z.union([
  z.object({ kind: z.literal("move"), progress: slideProgressSchema }),
  z.object({ kind: z.literal("resync") }),
])

type TabMessage = z.infer<typeof tabMessageSchema>

export function usePresenterTabs() {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const channelRef = useRef<BroadcastChannel | null>(null)

  const receive = useEffectEvent((data: unknown) => {
    const message = tabMessageSchema.safeParse(data)
    if (!message.success) return
    const queryKey = trpc.ciputra.presenter.overview.queryKey()
    if (message.data.kind === "resync") {
      void queryClient.invalidateQueries({ queryKey })
      return
    }
    const { progress } = message.data
    void queryClient.cancelQueries({ queryKey })
    queryClient.setQueryData(
      queryKey,
      (overview) =>
        overview && {
          ...overview,
          state: withSlideProgress(overview.state, progress),
        }
    )
  })

  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return
    const channel = new BroadcastChannel(PRESENTER_TABS_CHANNEL)
    channel.onmessage = (event) => receive(event.data)
    channelRef.current = channel
    return () => {
      channelRef.current = null
      channel.close()
    }
  }, [])

  const post = (message: TabMessage) => channelRef.current?.postMessage(message)

  return {
    shareMove: (progress: SlideProgress) => post({ kind: "move", progress }),
    resync: () => post({ kind: "resync" }),
  }
}
