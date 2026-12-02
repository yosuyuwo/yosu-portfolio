"use client"

import { useMutation } from "@tanstack/react-query"
import { Projector } from "lucide-react"

import { SCREEN_LABELS, type Screen } from "@/lib/ciputra/session"
import { useTRPC } from "@/lib/trpc/client"

import { PendingButton } from "../../../_components/pending-button"
import { usePresenterRefresh } from "../_hooks/use-presenter-action"

type Props = {
  target: Screen
  current: Screen
}

export function ProjectorBar({ target, current }: Props) {
  const trpc = useTRPC()
  const setScreen = useMutation(
    trpc.ciputra.presenter.setScreen.mutationOptions(usePresenterRefresh())
  )
  const shown = setScreen.isPending ? setScreen.variables.screen : current
  const isLive = shown === target
  if (isLive) return null

  return (
    <div className="flex min-h-9 flex-wrap items-center gap-x-4 gap-y-2">
      <span className="text-sm text-muted-foreground">
        Projector shows {SCREEN_LABELS[shown]}
      </span>
      <PendingButton
        type="button"
        isPending={setScreen.isPending}
        onClick={() => setScreen.mutate({ screen: target })}
        className="bg-live text-white hover:bg-live/90"
      >
        <Projector /> Show on projector
      </PendingButton>
    </div>
  )
}
