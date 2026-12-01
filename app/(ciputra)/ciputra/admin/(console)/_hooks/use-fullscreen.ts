"use client"

import { useCallback, useSyncExternalStore, type RefObject } from "react"
import { toast } from "sonner"

function subscribe(onChange: () => void) {
  document.addEventListener("fullscreenchange", onChange)
  return () => document.removeEventListener("fullscreenchange", onChange)
}

export function useFullscreen<T extends HTMLElement>(
  ref: RefObject<T | null>
): { isFullscreen: boolean; toggle: () => void } {
  const isFullscreen = useSyncExternalStore(
    subscribe,
    () => document.fullscreenElement !== null,
    () => false
  )

  const toggle = useCallback(() => {
    const request = document.fullscreenElement
      ? document.exitFullscreen()
      : ref.current?.requestFullscreen()
    request?.catch(() => {
      toast.error("This browser blocked fullscreen. Try F11 instead.")
    })
  }, [ref])

  return { isFullscreen, toggle }
}
