"use client"

import { ArrowRight } from "lucide-react"
import { usePathname } from "next/navigation"
import { useLayoutEffect } from "react"

import { LogoMark } from "@/app/_components/logo-mark"
import { ThemeButton } from "@/app/_components/theme-button"
import { TransitionLink } from "@/app/_components/transition-link"
import { skipIntro } from "@/app/_lib/intro-visit"
import { markBooted } from "@/app/_lib/reveal-page"
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/site-content"

import { GameHint } from "./_components/game-hint"
import { TurnControls } from "./_components/turn-controls"
import { useSnakeGame } from "./_hooks/use-snake-game"

type Place = {
  name: string
  host: string
  href: string
}

const PLACES: readonly Place[] = [
  { name: "Portfolio", host: "yosuayuwono.com", href: "/" },
  {
    name: "Design Gate",
    host: "github.com/yosuyuwo/design-gate",
    href: "https://github.com/yosuyuwo/design-gate",
  },
  {
    name: "Workspace",
    host: "workspace.yosuayuwono.com",
    href: "https://workspace.yosuayuwono.com",
  },
]

const ROW_CLASSES =
  "group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b px-3 py-4.5 transition-[background-color,border-color] hover:squircle focus-visible:squircle duration-normal ease-out-expo hover:border-transparent hover:bg-muted focus-visible:border-transparent focus-visible:bg-muted focus-visible:outline-none has-[+*:hover]:border-transparent has-[+*:focus-visible]:border-transparent"

function PlaceRow({ place }: { place: Place }) {
  const content = (
    <>
      <span className="flex flex-wrap items-baseline gap-3">
        <span className="text-lg font-medium">{place.name}</span>
        <span className="font-mono text-[13px] text-muted-foreground">
          {place.host}
        </span>
      </span>
      <ArrowRight
        aria-hidden
        strokeWidth={1.6}
        className="size-5 text-brand transition-transform duration-normal ease-out-expo group-hover:translate-x-1 group-focus-visible:translate-x-1"
      />
    </>
  )

  if (place.href.startsWith("/")) {
    return (
      <TransitionLink href={place.href} className={ROW_CLASSES}>
        {content}
      </TransitionLink>
    )
  }
  return (
    <a href={place.href} className={ROW_CLASSES}>
      {content}
    </a>
  )
}

export function NotFoundContent() {
  const pathname = usePathname()
  const { areaRef, canvasRef, mode, score, steer, isHintShown } = useSnakeGame()

  // leaving this page client-side mounts the intro overlay, which must not play mid-session
  useLayoutEffect(() => {
    skipIntro()
    markBooted()
  }, [])

  return (
    <main
      ref={areaRef}
      className="relative flex h-svh min-h-160 items-center justify-center overflow-hidden px-6 pt-18 pb-24 pointer-coarse:pb-44"
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full"
      />

      <div className="relative flex w-full max-w-140 flex-col gap-10">
        <div className="flex items-center justify-between gap-4">
          <LogoMark className="h-5.5" />
          <ThemeButton
            variant="ghost"
            hasShortcut={false}
            className="-mr-2.5 text-muted-foreground hover:text-foreground"
          />
        </div>
        <div>
          <p className="mb-3 font-mono text-[13px] break-all text-muted-foreground">
            404 · {pathname}
          </p>
          <h1 className="font-serif text-[clamp(2rem,6vw,2.5rem)] leading-[1.1] font-normal tracking-[-0.025em]">
            Nothing lives at this address.
          </h1>
          <p className="mt-3 text-[17px] leading-[1.55] text-pretty text-muted-foreground">
            The link may be old or mistyped. These three are still standing.
          </p>
        </div>
        <nav
          aria-label="Where to go"
          className="flex flex-col border-t transition-[border-color] duration-normal ease-out-expo has-[>:first-child:focus-visible]:border-t-transparent has-[>:first-child:hover]:border-t-transparent"
        >
          {PLACES.map((place) => (
            <PlaceRow key={place.href} place={place} />
          ))}
        </nav>
        <p className="text-[13px] text-muted-foreground">
          Looking for something else?{" "}
          <a
            href={CONTACT_MAILTO}
            className="text-brand underline decoration-brand/40 underline-offset-4 transition-colors duration-fast hover:decoration-brand"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-5">
        <GameHint mode={mode} score={score} isShown={isHintShown} />
        <TurnControls onTurn={steer} />
      </div>
    </main>
  )
}
