"use client"

// PROTOTYPE: the next project's video, fading in beside the cursor while the aside's "Next project" link is hovered.

import { useEffect, useRef, useState } from "react"
import type { PointerEvent, ReactNode } from "react"
import { createPortal } from "react-dom"
import gsap from "gsap"

import { WorkCoverMedia } from "@/app/_components/work-cover-media"
import type { WorkItem } from "@/app/_lib/work-item"

const GAP_PX = 24

type Follow = { x: gsap.QuickToFunc; y: gsap.QuickToFunc }

function canHover(): boolean {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function positionFor(card: HTMLElement, pointer: { x: number; y: number }) {
  return {
    x: pointer.x - card.offsetWidth - GAP_PX,
    y: pointer.y - card.offsetHeight / 2,
  }
}

function show(card: HTMLElement, pointer: { x: number; y: number }) {
  gsap.set(card, positionFor(card, pointer))
  gsap.to(card, {
    autoAlpha: 1,
    scale: 1,
    duration: prefersReducedMotion() ? 0 : 0.45,
    ease: "expo.out",
  })
}

export function useNextProjectPreview(next: WorkItem) {
  const cardRef = useRef<HTMLDivElement>(null)
  const followRef = useRef<Follow | null>(null)
  const pointerRef = useRef<{ x: number; y: number } | null>(null)
  const [hasHovered, setHovered] = useState(false)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    const duration = prefersReducedMotion() ? 0 : 0.5
    gsap.set(card, { autoAlpha: 0, scale: 0.92 })
    followRef.current = {
      x: gsap.quickTo(card, "x", { duration, ease: "expo.out" }),
      y: gsap.quickTo(card, "y", { duration, ease: "expo.out" }),
    }
    if (pointerRef.current) show(card, pointerRef.current)
    return () => {
      followRef.current = null
      gsap.killTweensOf(card)
    }
  }, [hasHovered])

  function handleEnter(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || !canHover()) return
    pointerRef.current = { x: event.clientX, y: event.clientY }
    setHovered(true)
    if (cardRef.current) show(cardRef.current, pointerRef.current)
  }

  function handleMove(event: PointerEvent<HTMLElement>) {
    const card = cardRef.current
    const follow = followRef.current
    if (event.pointerType !== "mouse" || !card || !follow) return
    pointerRef.current = { x: event.clientX, y: event.clientY }
    const at = positionFor(card, pointerRef.current)
    follow.x(at.x)
    follow.y(at.y)
  }

  function hide() {
    pointerRef.current = null
    const card = cardRef.current
    if (!card) return
    gsap.to(card, {
      autoAlpha: 0,
      scale: 0.92,
      duration: prefersReducedMotion() ? 0 : 0.25,
      ease: "power2.in",
    })
  }

  const preview: ReactNode = hasHovered
    ? createPortal(
        <div
          ref={cardRef}
          aria-hidden
          className="pointer-events-none fixed top-0 left-0 z-50 aspect-video w-72 overflow-hidden squircle-lg bg-black shadow-2xl ring-1 ring-black/10"
        >
          <WorkCoverMedia work={next} preload sizes="18rem" />
        </div>,
        document.body
      )
    : null

  return {
    preview,
    handlers: {
      onPointerEnter: handleEnter,
      onPointerMove: handleMove,
      onPointerLeave: hide,
    },
    hide,
  }
}
