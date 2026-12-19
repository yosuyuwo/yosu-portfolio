"use client"

// the past company in the statement; pointing at it floats its logo beside the cursor.

import { useEffect, useRef, useState } from "react"
import type { FocusEvent, PointerEvent, RefObject } from "react"
import Image from "next/image"
import gsap from "gsap"

import { cn } from "@/lib/utils"

import { PAST_COMPANY } from "../../../_lib/copy"
import { Words } from "./words"

const FOLLOW = { duration: 0.5, ease: "expo.out" } as const
const NAME_CLASS =
  "text-foreground underline decoration-border decoration-1 underline-offset-[0.18em] transition-[text-decoration-color] duration-fast hover:decoration-foreground focus-visible:decoration-foreground focus-visible:outline-none"

type Follow = { x: gsap.QuickToFunc; y: gsap.QuickToFunc }

function useFloatingLogo() {
  const cardRef = useRef<HTMLSpanElement>(null)
  const followRef = useRef<Follow | null>(null)
  const [isShown, setIsShown] = useState(false)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    followRef.current = {
      x: gsap.quickTo(card, "x", FOLLOW),
      y: gsap.quickTo(card, "y", FOLLOW),
    }
    return () => gsap.killTweensOf(card)
  }, [])

  function follow(x: number, y: number) {
    followRef.current?.x(x)
    followRef.current?.y(y)
  }

  function jump(x: number, y: number) {
    followRef.current?.x(x, x)
    followRef.current?.y(y, y)
  }

  const handlers = {
    onPointerEnter: (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      if (!isShown) jump(event.clientX, event.clientY)
      setIsShown(true)
    },
    onPointerMove: (event: PointerEvent) =>
      follow(event.clientX, event.clientY),
    onPointerLeave: () => setIsShown(false),
    onFocus: (event: FocusEvent<HTMLElement>) => {
      if (!event.currentTarget.matches(":focus-visible")) return
      const rect = event.currentTarget.getBoundingClientRect()
      jump(rect.left + rect.width / 2, rect.top)
      setIsShown(true)
    },
    onBlur: () => setIsShown(false),
  }

  return { cardRef, isShown, handlers }
}

function FloatingLogo({
  cardRef,
  isShown,
}: {
  cardRef: RefObject<HTMLSpanElement | null>
  isShown: boolean
}) {
  const { logo } = PAST_COMPANY
  return (
    <span
      ref={cardRef}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-10"
    >
      <span
        className={cn(
          "grid h-28 w-52 -translate-x-1/2 translate-y-[calc(-100%-1.25rem)] place-items-center squircle-lg px-7 shadow-xl shadow-black/20 transition-[opacity,scale] ease-out-expo",
          isShown
            ? "scale-100 opacity-100 duration-normal"
            : "scale-90 opacity-0 duration-fast"
        )}
        style={{ background: logo.plate }}
      >
        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          unoptimized
          className="h-auto w-full"
        />
      </span>
    </span>
  )
}

export function CompanyLine() {
  const { cardRef, isShown, handlers } = useFloatingLogo()
  return (
    <>
      <Words text="Previously worked for" />{" "}
      <a
        data-in="word"
        href={PAST_COMPANY.href}
        target="_blank"
        rel="noopener noreferrer"
        className={NAME_CLASS}
        {...handlers}
      >
        {PAST_COMPANY.name}
      </a>{" "}
      <span data-in="word" className="whitespace-nowrap">
        as {PAST_COMPANY.role}.
      </span>
      <FloatingLogo cardRef={cardRef} isShown={isShown} />
    </>
  )
}
