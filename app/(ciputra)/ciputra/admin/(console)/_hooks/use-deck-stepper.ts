"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useEffect, useEffectEvent, useRef, useState } from "react"

import {
  slideStepCount,
  stepDeck,
  type DeckPosition,
  type Slide,
} from "@/lib/ciputra/deck"
import { useTRPC } from "@/lib/trpc/client"

import { usePresenterRefresh } from "./use-presenter-action"
import { usePresenterTabs } from "./use-presenter-tabs"

const NAV_SETTLE_MS = 220

type Options = {
  slides: readonly Slide[]
  live: DeckPosition
  onKey?: (event: KeyboardEvent) => void
  canStepByKey?: boolean
}

export function useDeckStepper({
  slides,
  live,
  onKey,
  canStepByKey = true,
}: Options) {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const { onError } = usePresenterRefresh()
  const tabs = usePresenterTabs()
  const setSlide = useMutation(
    trpc.ciputra.presenter.setSlide.mutationOptions({
      onSuccess: (state) =>
        queryClient.setQueryData(
          trpc.ciputra.presenter.overview.queryKey(),
          (overview) => overview && { ...overview, state }
        ),
      onError: (error) => {
        tabs.resync()
        onError(error)
      },
    })
  )
  const [target, setTarget] = useState<DeckPosition | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const position: DeckPosition =
    target ??
    (setSlide.isPending
      ? {
          slideIndex: setSlide.variables.index,
          slideStep: setSlide.variables.step ?? 0,
        }
      : live)
  const slide = slides[position.slideIndex]
  const steps = slide ? slideStepCount(slide) : 1
  const { mutate } = setSlide

  const moveTo = (next: DeckPosition) => {
    setTarget(next)
    tabs.shareMove({ ...next, maxSlideReached: next.slideIndex })
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      mutate(
        { index: next.slideIndex, step: next.slideStep },
        { onSettled: () => setTarget((now) => (now === next ? null : now)) }
      )
    }, NAV_SETTLE_MS)
  }
  const step = (direction: 1 | -1) =>
    moveTo(stepDeck(slides, position, direction))

  const handleKey = useEffectEvent((event: KeyboardEvent) => {
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement ||
      (event.target instanceof Element &&
        event.target.closest('[role="tablist"]'))
    )
      return
    onKey?.(event)
    if (!canStepByKey) return
    if (event.key === "ArrowRight" || event.key === "PageDown") step(1)
    if (event.key === "ArrowLeft" || event.key === "PageUp") step(-1)
  })

  useEffect(() => {
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return {
    position,
    slide,
    steps,
    moveTo,
    step,
    isPending: setSlide.isPending,
    isFirst: position.slideIndex === 0 && position.slideStep === 0,
    isLast:
      position.slideIndex === slides.length - 1 &&
      position.slideStep >= steps - 1,
  }
}
