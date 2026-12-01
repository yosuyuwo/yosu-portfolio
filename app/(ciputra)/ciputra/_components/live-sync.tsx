"use client"

import { useQueryClient } from "@tanstack/react-query"
import { useCallback } from "react"

import type { CiputraSite } from "@/lib/ciputra/host"
import { liveChannel, teamChannel } from "@/lib/ciputra/session"
import { useTRPC } from "@/lib/trpc/client"

import { RECONNECTED, useLiveChannel } from "../_hooks/use-live-channel"

type Props = {
  site: CiputraSite
  teamId?: string
  isPresenter?: boolean
}

export function LiveSync({ site, teamId, isPresenter = false }: Props) {
  const trpc = useTRPC()
  const queryClient = useQueryClient()

  const invalidate = useCallback(
    (queryKey: readonly unknown[]) =>
      queryClient.invalidateQueries({ queryKey }),
    [queryClient]
  )

  const handleLiveEvent = useCallback(
    (event: string) => {
      if (event === RECONNECTED) {
        void invalidate(trpc.ciputra.pathKey())
        return
      }
      if (event === "state") {
        void invalidate(trpc.ciputra.session.pathKey())
        void invalidate(trpc.ciputra.pitch.pathKey())
        void invalidate(trpc.ciputra.submission.pathKey())
        if (isPresenter) void invalidate(trpc.ciputra.presenter.pathKey())
      }
      if (event === "poll") {
        void invalidate(trpc.ciputra.poll.pathKey())
        if (isPresenter) void invalidate(trpc.ciputra.presenter.pathKey())
      }
      if (event === "teams") {
        void invalidate(trpc.ciputra.session.me.queryKey())
        void invalidate(trpc.ciputra.membership.teams.queryKey())
        if (isPresenter) void invalidate(trpc.ciputra.teams.pathKey())
        if (isPresenter) void invalidate(trpc.ciputra.judging.pathKey())
      }
      if (event === "votes" && isPresenter) {
        void invalidate(trpc.ciputra.presenter.voteProgress.queryKey())
      }
    },
    [invalidate, isPresenter, trpc]
  )

  const handleTeamEvent = useCallback(
    (event: string) => {
      if (event === "files" || event === RECONNECTED) {
        void invalidate(trpc.ciputra.files.pathKey())
      }
      if (event === "submission" || event === RECONNECTED) {
        void invalidate(trpc.ciputra.submission.pathKey())
      }
    },
    [invalidate, trpc]
  )

  useLiveChannel(liveChannel(site), handleLiveEvent)
  useLiveChannel(teamId ? teamChannel(teamId) : null, handleTeamEvent)

  return null
}
