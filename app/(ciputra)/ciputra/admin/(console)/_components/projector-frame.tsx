"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"

// the projector screens are laid out for a 1080p canvas; the preview scales that canvas down
const CANVAS_WIDTH = 1920
const CANVAS_HEIGHT = 1080

type Props = {
  children: ReactNode
  className?: string
}

export function ProjectorFrame({ children, className }: Props) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setScale(entry.contentRect.width / CANVAS_WIDTH)
    })
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={frameRef}
      className={cn(
        "relative aspect-video overflow-hidden rounded-2xl border bg-background shadow-[0_24px_60px_-32px_var(--border)]",
        className
      )}
    >
      <div
        inert
        className="[container-type:size] absolute top-0 left-0 origin-top-left overflow-hidden"
        style={{
          width: CANVAS_WIDTH,
          height: CANVAS_HEIGHT,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  )
}
