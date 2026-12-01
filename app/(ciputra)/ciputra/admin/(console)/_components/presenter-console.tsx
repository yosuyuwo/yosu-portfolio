"use client"

import { errorMessage } from "../../../_lib/errors"
import { useOverview } from "../_hooks/use-overview"
import { ProjectorBar } from "./projector-bar"
import { ScreenPageSkeleton } from "./screen-page"
import { SlideControl } from "./slide-control"

export function PresenterConsole() {
  const overview = useOverview()

  if (overview.isPending) {
    return <ScreenPageSkeleton />
  }
  if (!overview.data) return <p role="alert">{errorMessage(overview.error)}</p>

  const { state, slides, polls, serverNow } = overview.data
  return (
    <div className="flex flex-col gap-5">
      <ProjectorBar target="slide" current={state.screen} />
      <SlideControl
        timer={state}
        serverNow={serverNow}
        slides={slides}
        live={{ slideIndex: state.slideIndex, slideStep: state.slideStep }}
        isSlideOnScreen={state.screen === "slide"}
        polls={polls}
      />
    </div>
  )
}
