"use client"

import { Maximize, Minimize } from "lucide-react"
import { useRef } from "react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { Slide } from "@/lib/ciputra/deck"
import type { SessionState } from "@/lib/ciputra/session"

import { errorMessage } from "../../../../_lib/errors"
import { PresenterStage } from "../../_components/presenter-stage"
import { ProjectorCanvas } from "../../_components/projector-canvas"
import { useDeckStepper } from "../../_hooks/use-deck-stepper"
import { useFullscreen } from "../../_hooks/use-fullscreen"
import { useOverview } from "../../_hooks/use-overview"
import { ScreenView } from "./screen-view"

type Props = {
  siteHost: string
}

export function PresentScreen({ siteHost }: Props) {
  const overview = useOverview()
  const rootRef = useRef<HTMLDivElement>(null)
  const { isFullscreen, toggle } = useFullscreen(rootRef)
  const fullscreenLabel = isFullscreen ? "Exit fullscreen" : "Fullscreen"

  return (
    <div
      ref={rootRef}
      className="group/present [container-type:size] relative h-dvh overflow-hidden bg-black text-foreground"
    >
      {overview.data ? (
        <ScreenBody
          state={overview.data.state}
          slides={overview.data.slides}
          polls={overview.data.polls}
          sessionCode={overview.data.sessionCode}
          serverNow={overview.data.serverNow}
          siteHost={siteHost}
          onToggleFullscreen={toggle}
        />
      ) : (
        overview.error && (
          <p role="alert" className="p-16 text-2xl">
            {errorMessage(overview.error)}
          </p>
        )
      )}
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label={fullscreenLabel}
              onClick={toggle}
              className="fixed right-6 bottom-6 z-30 opacity-0 transition-opacity duration-normal group-hover/present:opacity-100 focus-visible:opacity-100"
            />
          }
        >
          {isFullscreen ? <Minimize /> : <Maximize />}
        </TooltipTrigger>
        <TooltipContent>{fullscreenLabel}</TooltipContent>
      </Tooltip>
    </div>
  )
}

type BodyProps = {
  state: SessionState
  slides: readonly Slide[]
  polls: Record<string, { showResults: boolean }>
  sessionCode: string | null
  serverNow: string
  siteHost: string
  onToggleFullscreen: () => void
}

function ScreenBody({
  state,
  slides,
  polls,
  sessionCode,
  serverNow,
  siteHost,
  onToggleFullscreen,
}: BodyProps) {
  const deck = useDeckStepper({
    slides,
    live: { slideIndex: state.slideIndex, slideStep: state.slideStep },
    onKey: (event) => {
      if (event.key === "f" || event.key === "F") onToggleFullscreen()
    },
    canStepByKey: state.screen === "slide",
  })

  if (state.screen !== "slide") {
    return (
      <ScreenView
        screen={state.screen}
        state={state}
        sessionCode={sessionCode}
        serverNow={serverNow}
        siteHost={siteHost}
      />
    )
  }

  const { slide, position } = deck
  if (!slide) return null
  return (
    <ProjectorCanvas timer={state} serverNow={serverNow}>
      <PresenterStage
        slide={slide}
        index={position.slideIndex}
        count={slides.length}
        showResults={polls[slide.id]?.showResults ?? false}
        revealed={position.slideStep + 1}
        className="rounded-none border-0 shadow-none"
      />
    </ProjectorCanvas>
  )
}
