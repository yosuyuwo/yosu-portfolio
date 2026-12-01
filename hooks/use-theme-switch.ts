"use client"

import { useTheme } from "next-themes"
import { flushSync } from "react-dom"

const WIPE_DURATION_MS = 900
const WIPE_EASE = "cubic-bezier(0.83, 0, 0.17, 1)"
const OLD_DRIFT = "12vh"
const SWITCHING_ATTR = "data-theme-switching"

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function playWipe(root: HTMLElement) {
  const timing = { duration: WIPE_DURATION_MS, easing: WIPE_EASE }
  root.animate(
    { clipPath: ["inset(0 0 100% 0)", "inset(0 0 0 0)"] },
    { ...timing, pseudoElement: "::view-transition-new(root)" }
  )
  root.animate(
    { transform: ["translateY(0)", `translateY(${OLD_DRIFT})`] },
    { ...timing, pseudoElement: "::view-transition-old(root)" }
  )
}

export function useThemeSwitch(): () => void {
  const { resolvedTheme, setTheme } = useTheme()

  return function switchTheme() {
    const next = resolvedTheme === "dark" ? "light" : "dark"
    const root = document.documentElement

    if (!document.startViewTransition || prefersReducedMotion()) {
      setTheme(next)
      return
    }

    root.setAttribute(SWITCHING_ATTR, "")
    const transition = document.startViewTransition(() => {
      // next-themes applies the class in an effect; set it here so the snapshot is already the new theme
      root.classList.toggle("dark", next === "dark")
      root.style.colorScheme = next
      flushSync(() => setTheme(next))
    })

    void transition.ready.then(() => playWipe(root))
    void transition.finished.finally(() => root.removeAttribute(SWITCHING_ATTR))
  }
}
