"use client"

import gsap from "gsap"
import { useLayoutEffect, useRef, type ReactNode } from "react"

const STAGGER_SECONDS = 0.08
const RISE_PX = 18

type Props = {
  className?: string
  children: ReactNode
}

export function WelcomeReveal({ className, children }: Props) {
  const scopeRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const scope = scopeRef.current
    if (!scope) return

    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        scope.querySelectorAll("[data-welcome]"),
        { autoAlpha: 0, y: RISE_PX },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: STAGGER_SECONDS,
          delay: 0.05,
          clearProps: "transform",
        }
      )
    })
    return () => mm.revert()
  }, [])

  return (
    <main ref={scopeRef} className={className}>
      {children}
    </main>
  )
}
