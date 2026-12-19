"use client"

import { useEffect, useRef } from "react"
import type { PointerEvent } from "react"
import gsap from "gsap"

const MAGNET_PX = 10
const PAN_PX = 8

type Follow = {
  cardX: gsap.QuickToFunc
  cardY: gsap.QuickToFunc
  mediaX: gsap.QuickToFunc
  mediaY: gsap.QuickToFunc
  pillX: gsap.QuickToFunc
  pillY: gsap.QuickToFunc
}

// the card leans toward the cursor, the footage pans the other way, and the expand pill rides under the pointer
export function useHoverFollow() {
  const cardRef = useRef<HTMLDivElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const pillRef = useRef<HTMLSpanElement>(null)
  const followRef = useRef<Follow | null>(null)

  useEffect(() => {
    const card = cardRef.current
    const media = mediaRef.current
    const pill = pillRef.current
    if (!card || !media || !pill) return
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover)", () => {
      const ease = { duration: 0.6, ease: "expo.out" }
      gsap.set(media, { scale: 1.08 })
      followRef.current = {
        cardX: gsap.quickTo(card, "x", ease),
        cardY: gsap.quickTo(card, "y", ease),
        mediaX: gsap.quickTo(media, "x", ease),
        mediaY: gsap.quickTo(media, "y", ease),
        pillX: gsap.quickTo(pill, "x", { duration: 0.35, ease: "power3.out" }),
        pillY: gsap.quickTo(pill, "y", { duration: 0.35, ease: "power3.out" }),
      }
      return () => {
        followRef.current = null
      }
    })
    return () => mm.revert()
  }, [])

  // the pill jumps to the pointer on entry instead of sliding in from the corner
  function handleEnter(event: PointerEvent<HTMLElement>) {
    const follow = followRef.current
    if (!follow || event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    follow.pillX(x, x)
    follow.pillY(y, y)
  }

  function handleMove(event: PointerEvent<HTMLElement>, isPaused: boolean) {
    const follow = followRef.current
    if (!follow || isPaused || event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    follow.cardX(px * MAGNET_PX)
    follow.cardY(py * MAGNET_PX)
    follow.mediaX(-px * PAN_PX * 2)
    follow.mediaY(-py * PAN_PX * 2)
    follow.pillX(event.clientX - rect.left)
    follow.pillY(event.clientY - rect.top)
  }

  function handleLeave() {
    const follow = followRef.current
    if (!follow) return
    follow.cardX(0)
    follow.cardY(0)
    follow.mediaX(0)
    follow.mediaY(0)
  }

  function settle() {
    gsap.killTweensOf([cardRef.current, mediaRef.current])
    gsap.set([cardRef.current, mediaRef.current], { x: 0, y: 0 })
  }

  return {
    cardRef,
    mediaRef,
    pillRef,
    handleEnter,
    handleMove,
    handleLeave,
    settle,
  }
}
