"use client"

// floating bar over the deck: names the work on screen, previews the others and jumps to them.

import { useRef } from "react"
import { MailIcon } from "lucide-react"

import { ThemeButton } from "@/app/_components/theme-button"
import { useContactDialog } from "@/app/_hooks/use-contact-dialog"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import type { IslandWork } from "../../_lib/island-work"
import { AskButton } from "./_components/ask-button"
import { HomeLink } from "./_components/home-link"
import { IslandBar } from "./_components/island-bar"
import { IslandMenu } from "./_components/island-menu"
import { LiquidGlass, type MoveLens } from "./_components/liquid-glass"

export function WorkIsland({
  works,
  currentSlug,
  isAtTop,
  isHintingTop,
}: {
  works: readonly IslandWork[]
  currentSlug: string | null
  isAtTop: boolean
  isHintingTop: boolean
}) {
  const { setOpen: setContactOpen } = useContactDialog()
  const moveLensRef = useRef<MoveLens | null>(null)
  const isOverDark = works.some(
    (work) => work.slug === currentSlug && work.isDark
  )

  const shared = {
    works,
    currentSlug,
    before: <HomeLink isAtTop={isAtTop} isHinting={isHintingTop} />,
    after: (
      <>
        <ThemeButton variant="ghost" className="shrink-0" />
        <AskButton />
        <Button
          type="button"
          aria-label="Contact"
          onClick={() => setContactOpen(true)}
          className="bg-brand text-background hover:bg-[color-mix(in_oklch,var(--brand),var(--foreground)_15%)] max-[379px]:size-9"
        >
          <MailIcon aria-hidden className="size-3.5" />
          <span className="max-[379px]:hidden">Contact</span>
        </Button>
      </>
    ),
  }

  return (
    <header
      data-topbar
      className="pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center md:top-4"
    >
      <div
        className={cn(
          "pointer-events-auto relative text-foreground",
          isOverDark && "tone-dark"
        )}
      >
        <LiquidGlass moveLensRef={moveLensRef} className="squircle-lg" />
        <div className="relative">
          <IslandBar {...shared} moveLensRef={moveLensRef} />
          <IslandMenu {...shared} />
        </div>
      </div>
    </header>
  )
}
