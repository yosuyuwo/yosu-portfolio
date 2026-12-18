"use client"

import { useThemeSwitch } from "@/hooks/use-theme-switch"
import { cn } from "@/lib/utils"

type Props = {
  className?: string
}

export function ThemeToggle({ className }: Props) {
  const switchTheme = useThemeSwitch()

  return (
    <button
      type="button"
      onClick={switchTheme}
      aria-keyshortcuts="d"
      title="Toggle theme (D)"
      className={cn("cursor-pointer text-left uppercase", className)}
    >
      {/* labels swap via CSS so server HTML matches before next-themes resolves */}
      <span className="dark:hidden">Dark</span>
      <span className="hidden dark:inline">Light</span>
    </button>
  )
}
