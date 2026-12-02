"use client"

import { useEffect, useRef, type ReactNode } from "react"

const HEIGHT_VAR = "--student-header"

// the phase banner changes the header's height, and sticky page bars sit right under it
export function StickyHeader({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const header = ref.current
    if (!header) return
    const root = document.documentElement
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return
      root.style.setProperty(
        HEIGHT_VAR,
        `${entry.borderBoxSize[0]?.blockSize ?? header.offsetHeight}px`
      )
    })
    observer.observe(header)
    return () => {
      observer.disconnect()
      root.style.removeProperty(HEIGHT_VAR)
    }
  }, [])

  return (
    <header ref={ref} className={className}>
      {children}
    </header>
  )
}
