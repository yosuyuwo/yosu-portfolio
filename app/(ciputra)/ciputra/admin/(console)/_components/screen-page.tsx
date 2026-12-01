"use client"

import type { ReactNode } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import type { Screen } from "@/lib/ciputra/session"

import { errorMessage } from "../../../_lib/errors"
import { useOverview, type Overview } from "../_hooks/use-overview"
import { ScreenPreview } from "./screen-preview"

type Props = {
  screen: Exclude<Screen, "slide">
  siteHost: string
  toolbar?: ReactNode
  below?: ReactNode
  children: (overview: Overview) => ReactNode
}

export function ScreenPage({
  screen,
  siteHost,
  toolbar,
  below,
  children,
}: Props) {
  const overview = useOverview()

  if (overview.isPending) {
    return <ScreenPageSkeleton />
  }
  if (!overview.data) return <p role="alert">{errorMessage(overview.error)}</p>

  const { state, sessionCode, serverNow } = overview.data
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
      <div className="flex min-w-0 flex-col gap-6">
        <ScreenPreview
          screen={screen}
          state={state}
          sessionCode={sessionCode}
          serverNow={serverNow}
          siteHost={siteHost}
          toolbar={toolbar}
        />
        {below}
      </div>
      <div className="flex flex-col gap-4 lg:sticky lg:top-36">
        {children(overview.data)}
      </div>
    </div>
  )
}

export function ScreenPageSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem]" aria-busy>
      <Skeleton className="aspect-video rounded-2xl" />
      <Skeleton className="h-80 rounded-2xl" />
    </div>
  )
}
