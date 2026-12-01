"use client"

import type { ReactNode } from "react"

import type { Screen, SessionState } from "@/lib/ciputra/session"

import { ScreenView } from "../present/_components/screen-view"
import { ProjectorBar } from "./projector-bar"
import { ProjectorFrame } from "./projector-frame"

type Props = {
  screen: Exclude<Screen, "slide">
  state: SessionState
  sessionCode: string | null
  serverNow: string
  siteHost: string
  toolbar?: ReactNode
}

export function ScreenPreview({
  screen,
  state,
  sessionCode,
  serverNow,
  siteHost,
  toolbar,
}: Props) {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <ProjectorBar target={screen} current={state.screen}>
        {toolbar}
      </ProjectorBar>
      <ProjectorFrame>
        <ScreenView
          screen={screen}
          state={state}
          sessionCode={sessionCode}
          serverNow={serverNow}
          siteHost={siteHost}
        />
      </ProjectorFrame>
    </div>
  )
}
