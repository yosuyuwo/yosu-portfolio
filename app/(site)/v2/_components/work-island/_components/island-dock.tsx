"use client"

// tucks the island above the screen with only its handle showing; pointing at it or tabbing into it brings it down for as long as that lasts.

import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
  type ReactNode,
  type RefObject,
} from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const HANDLE_LABEL = "Keep the navigation open"
// long enough to land on the handle or cross it without the bar moving
const ENTER_DELAY_MS = 140
// on top of the wait the slide itself has
const LEAVE_DELAY_MS = 400

function useDelayedHover(
  rootRef: RefObject<HTMLElement | null>,
  isLeaveDelayed: boolean,
  onLeave: () => void
): boolean {
  const [isHovered, setHovered] = useState(false)
  const leaveRef = useRef({ isLeaveDelayed, onLeave })
  useEffect(() => {
    leaveRef.current = { isLeaveDelayed, onLeave }
  })

  // native listeners: React misses the leave when the gap under the pointer goes away on a click
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    let timer = 0
    function handleEnter(event: PointerEvent) {
      // a tap has no hover to leave again
      if (event.pointerType !== "mouse") return
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setHovered(true), ENTER_DELAY_MS)
    }
    function handleLeave() {
      const { isLeaveDelayed, onLeave } = leaveRef.current
      window.clearTimeout(timer)
      if (!isLeaveDelayed) onLeave()
      timer = window.setTimeout(() => {
        setHovered(false)
        if (isLeaveDelayed) onLeave()
      }, LEAVE_DELAY_MS)
    }
    root.addEventListener("pointerenter", handleEnter)
    root.addEventListener("pointerleave", handleLeave)
    return () => {
      window.clearTimeout(timer)
      root.removeEventListener("pointerenter", handleEnter)
      root.removeEventListener("pointerleave", handleLeave)
    }
  }, [rootRef])

  return isHovered
}

export function IslandDock({
  isMinimized,
  isHeldOpen,
  onRestore,
  onLeave,
  className,
  children,
}: {
  isMinimized: boolean
  // brought down by the page rather than the visitor
  isHeldOpen: boolean
  onRestore: () => void
  // with a handle to come back to, it waits as long as the bar does
  onLeave: () => void
  className?: string
  children: ReactNode
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const isHovered = useDelayedHover(rootRef, isMinimized, onLeave)
  const [isFocused, setFocused] = useState(false)
  const isTucked = isMinimized && !isHovered && !isFocused && !isHeldOpen

  function handleFocus(event: FocusEvent<HTMLElement>) {
    if (event.target.matches(":focus-visible")) setFocused(true)
  }

  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
  }

  function handleClick(event: MouseEvent) {
    // anywhere on the bar counts: it slides in under a pointer that was on the handle
    if (!(event.target instanceof Element)) return
    if (!event.target.closest("[data-dragged]")) onRestore()
  }

  return (
    <div
      ref={rootRef}
      data-island-dock={isTucked ? "tucked" : "down"}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onClick={handleClick}
      className={cn(
        "pointer-events-auto relative transition-[translate] [--gap:--spacing(3)] motion-reduce:transition-none md:[--gap:--spacing(4)]",
        // the delay lets the handle grow in before the bar leaves
        isTucked
          ? "translate-y-[calc(--spacing(4)-100%-var(--gap))] delay-300 duration-slow ease-in-out"
          : "duration-slow ease-out-expo",
        // covers the gap above the bar, so a pointer at the screen's edge stays on it as it comes down
        isMinimized &&
          "before:absolute before:inset-x-0 before:bottom-full before:h-(--gap)",
        className
      )}
    >
      {children}
      <div
        inert={!isMinimized}
        className={cn(
          "relative transition-[height] ease-out-expo motion-reduce:transition-none",
          isMinimized ? "h-4 duration-slow" : "h-0 duration-normal"
        )}
      >
        <Button
          type="button"
          variant="ghost"
          aria-label={HANDLE_LABEL}
          className="group/handle absolute inset-x-0 bottom-0 h-4 w-full p-0 after:absolute after:inset-x-0 after:top-0 after:-bottom-2 hover:bg-transparent dark:hover:bg-transparent pointer-coarse:after:-bottom-6"
        >
          <span
            aria-hidden
            className={cn(
              "mb-1 h-1.5 w-24 rounded-sm bg-foreground/45 transition-[background-color,scale,opacity] group-hover/handle:bg-foreground/75 motion-reduce:transition-none",
              // draws out from the middle once its strip has opened
              isMinimized
                ? "delay-75 duration-slow ease-out-expo"
                : "scale-x-0 opacity-0 duration-fast ease-in"
            )}
          />
        </Button>
      </div>
    </div>
  )
}
