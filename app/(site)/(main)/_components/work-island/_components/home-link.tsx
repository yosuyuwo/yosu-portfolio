"use client"

// the logo, until its tooltip opens or the deck hints at it: then it turns into what a click does.

import { useState } from "react"
import { ArrowUpIcon, HouseIcon, ThumbsUpIcon } from "lucide-react"

import { LogoMark } from "@/app/_components/logo-mark"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const LABEL = "Back to top"
const LEAVE_LABEL = "Back to home"
const AT_TOP_LABEL = "You're at the top of the page"
const TOOLTIP_DELAY_MS = 700

const SWAP =
  "transition-[opacity,scale,filter] duration-normal ease-out-expo motion-reduce:transition-none"
const SWAP_IN = "scale-100 opacity-100 blur-none"
const SWAP_OUT = "scale-25 opacity-0 blur-sm"

export function HomeLink({
  isAtTop,
  isHinting,
  homeHref,
}: {
  isAtTop: boolean
  isHinting: boolean
  // set away from the deck, where the logo leads back to it
  homeHref?: string
}) {
  const [isOpen, setOpen] = useState(false)
  const isShown = isOpen || isHinting
  const stayLabel = isAtTop ? AT_TOP_LABEL : LABEL
  const label = homeHref ? LEAVE_LABEL : stayLabel
  const icons = [
    {
      Icon: homeHref ? HouseIcon : ArrowUpIcon,
      isActive: isShown && !isAtTop,
    },
    { Icon: ThumbsUpIcon, isActive: isShown && isAtTop },
  ]
  return (
    <Tooltip open={isShown} onOpenChange={setOpen}>
      <TooltipTrigger
        delay={TOOLTIP_DELAY_MS}
        render={
          <a
            href={homeHref ?? "#top"}
            aria-label={label}
            className="relative flex h-9 shrink-0 items-center squircle px-3 transition-colors duration-fast outline-none hover:text-brand focus-visible:ring-2 focus-visible:ring-brand"
          />
        }
      >
        <span className={cn(SWAP, isShown ? SWAP_OUT : SWAP_IN)}>
          <LogoMark className="h-6 text-current" />
        </span>
        {icons.map(({ Icon, isActive }, i) => (
          <span
            key={i}
            aria-hidden
            className={cn(
              "absolute inset-0 grid place-items-center",
              SWAP,
              isActive ? SWAP_IN : SWAP_OUT
            )}
          >
            <Icon className="size-5" />
          </span>
        ))}
      </TooltipTrigger>
      {/* the bar and the menu each hold this link, and a hint opens both tooltips */}
      <TooltipContent
        side="bottom"
        sideOffset={12}
        className="[[data-anchor-hidden]_&]:hidden"
      >
        {label}
      </TooltipContent>
    </Tooltip>
  )
}
