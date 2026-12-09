"use client"

import { Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useThemeSwitch } from "@/hooks/use-theme-switch"
import { cn } from "@/lib/utils"

const LABEL = "Toggle dark mode"
const ICON_CLASS =
  "absolute size-4 transition-[opacity,scale,filter] duration-normal ease-icon"

type Props = {
  className?: string
  variant?: "outline" | "ghost"
  hasShortcut?: boolean
}

export function ThemeButton({
  className,
  variant = "outline",
  hasShortcut = true,
}: Props) {
  const switchTheme = useThemeSwitch()

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant={variant}
            size="icon-lg"
            aria-label={LABEL}
            aria-keyshortcuts={hasShortcut ? "d" : undefined}
            onClick={switchTheme}
            className={cn("tap-scale relative", className)}
          />
        }
      >
        {/* icons swap via CSS so server HTML matches before next-themes resolves */}
        <Moon
          aria-hidden
          className={`${ICON_CLASS} scale-100 opacity-100 blur-none dark:scale-25 dark:opacity-0 dark:blur-sm`}
        />
        <Sun
          aria-hidden
          className={`${ICON_CLASS} scale-25 opacity-0 blur-sm dark:scale-100 dark:opacity-100 dark:blur-none`}
        />
      </TooltipTrigger>
      <TooltipContent>{LABEL}</TooltipContent>
    </Tooltip>
  )
}
