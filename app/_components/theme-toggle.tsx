"use client"

import { useThemeSwitch } from "@/hooks/use-theme-switch"
import { cn } from "@/lib/utils"

type Props = {
  className?: string
}

// labels swap via CSS so server HTML matches before next-themes resolves
function Label() {
  return (
    <>
      <span className="dark:hidden">Dark</span>
      <span className="hidden dark:inline">Light</span>
    </>
  )
}

export function ThemeToggle({ className }: Props) {
  const switchTheme = useThemeSwitch()

  return (
    <button
      type="button"
      onClick={switchTheme}
      aria-keyshortcuts="d"
      title="Toggle theme (D)"
      className={cn(
        "group relative w-fit cursor-pointer text-left uppercase",
        className
      )}
    >
      <Label />
      {/* a swatch of the theme the click switches to, wiped in under a copy of the label */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-x-1.5 -inset-y-0.5 flex items-center bg-foreground px-1.5 text-background transition-[clip-path] duration-fast ease-in [clip-path:inset(0_100%_0_0)] group-hover:duration-normal group-hover:ease-out-expo group-hover:[clip-path:inset(0)] group-focus-visible:duration-normal group-focus-visible:ease-out-expo group-focus-visible:[clip-path:inset(0)] motion-reduce:transition-none"
      >
        <Label />
      </span>
    </button>
  )
}
