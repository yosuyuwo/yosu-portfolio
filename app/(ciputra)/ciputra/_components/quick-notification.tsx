"use client"

import { CircleCheckIcon, OctagonXIcon } from "lucide-react"
import type { CSSProperties, ReactNode } from "react"
import { Toaster as Sonner, toast, type ToasterProps } from "sonner"

const TOASTER_ID = "quick-notification"
const DURATION_MS = 2000

type QuickTone = "neutral" | "success" | "error"

type QuickOptions = {
  tone?: QuickTone
  icon?: ReactNode
  id?: string
}

export function QuickNotifications(
  props: Omit<ToasterProps, "id" | "position">
) {
  return (
    <Sonner
      id={TOASTER_ID}
      position="bottom-center"
      visibleToasts={3}
      gap={8}
      duration={DURATION_MS}
      offset={16}
      mobileOffset={MOBILE_OFFSET}
      closeButton
      icons={{
        success: <CircleCheckIcon />,
        error: <OctagonXIcon />,
      }}
      toastOptions={{
        unstyled: true,
        closeButtonAriaLabel: "Dismiss",
        classNames: {
          toast:
            "left-1/2! flex min-h-8 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2! items-center gap-1.5 squircle py-1 pr-1 pl-3.5 font-sans text-sm leading-5 font-medium shadow-lg [&_svg]:size-3.5 [&_svg]:shrink-0",
          default: "bg-foreground text-background",
          success: "bg-brand text-white dark:text-background",
          error: "bg-destructive text-white dark:text-background",
          closeButton:
            "static! order-last ml-0.5 flex size-6! transform-none! shrink-0 cursor-pointer items-center justify-center rounded-sm border-0! bg-transparent! text-current! opacity-70 transition-[background-color,opacity] duration-fast hover:bg-current/15! hover:opacity-100 focus-visible:ring-2 focus-visible:ring-current/50 [&_svg]:size-3!",
          icon: "flex size-3.5 items-center justify-center",
          title: "min-w-0 break-words",
          content: "min-w-0",
        },
      }}
      style={{ "--width": "auto" } as CSSProperties}
      {...props}
    />
  )
}

// clears the student bottom nav on phones
const MOBILE_OFFSET = { bottom: "calc(5rem + env(safe-area-inset-bottom))" }

function show(
  message: string,
  { tone = "neutral", icon, id }: QuickOptions = {}
) {
  const options = { toasterId: TOASTER_ID, icon, id }
  if (tone === "neutral") return toast(message, options)
  return toast[tone](message, options)
}

type ToneShortcut = (
  message: string,
  options?: Omit<QuickOptions, "tone">
) => string | number

export const quickNotify = Object.assign(show, {
  success: ((message, options) =>
    show(message, { ...options, tone: "success" })) as ToneShortcut,
  error: ((message, options) =>
    show(message, { ...options, tone: "error" })) as ToneShortcut,
})
