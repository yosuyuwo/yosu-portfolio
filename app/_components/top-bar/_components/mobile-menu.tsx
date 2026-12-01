"use client"

import gsap from "gsap"
import { useLayoutEffect, useRef, useState } from "react"

import { ThemeToggle } from "@/app/_components/theme-toggle"
import { TransitionLink } from "@/app/_components/transition-link"
import type { WorkLink } from "@/app/_lib/work-link"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { SITE_SOCIALS } from "@/lib/site-content"
import { cn } from "@/lib/utils"

type Props = {
  works: readonly WorkLink[]
  triggerClassName: string
}

type BodyProps = {
  works: readonly WorkLink[]
  onNavigate: () => void
}

const ITEM_CLASS =
  "transition-colors duration-fast hover:text-brand focus-visible:text-brand focus-visible:outline-none"

const STAGGER = {
  x: 16,
  opacity: 0,
  duration: 0.5,
  delay: 0.08,
  stagger: 0.04,
  ease: "expo.out",
} as const

export function MobileMenu({ works, triggerClassName }: Props) {
  const [isOpen, setIsOpen] = useState(false)

  function handleNavigate() {
    setIsOpen(false)
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        className={cn("cursor-pointer uppercase", triggerClassName)}
      >
        Menu
      </SheetTrigger>
      <SheetContent className="gap-0 overflow-y-auto px-6 pt-16 pb-8 data-[side=right]:w-full data-[side=right]:sm:max-w-sm">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <MenuBody works={works} onNavigate={handleNavigate} />
      </SheetContent>
    </Sheet>
  )
}

function MenuBody({ works, onNavigate }: BodyProps) {
  const bodyRef = useRef<HTMLDivElement>(null)

  // layout effect so items are hidden before the popup's first paint
  useLayoutEffect(() => {
    const body = bodyRef.current
    if (!body) return

    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(gsap.utils.toArray("[data-menu-item]", body), STAGGER)
    })
    return () => mm.revert()
  }, [])

  return (
    <div ref={bodyRef} className="flex flex-1 flex-col">
      <nav aria-label="Works">
        <ul className="flex flex-col gap-2">
          {works.map((work) => (
            <li key={work.slug} data-menu-item>
              <TransitionLink
                href={`/work/${work.slug}`}
                onClick={onNavigate}
                className={cn(
                  "block text-xl leading-snug tracking-[-0.02em]",
                  ITEM_CLASS
                )}
              >
                {work.title}
              </TransitionLink>
            </li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Socials" className="mt-12">
        <ul className="flex flex-col gap-2 text-[15px] text-muted-foreground">
          {SITE_SOCIALS.map((social) => {
            const isExternal = social.id !== "email"
            return (
              <li key={social.id} data-menu-item>
                <a
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className={ITEM_CLASS}
                >
                  {social.label}
                  {isExternal ? " ↗" : null}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <div data-menu-item className="mt-auto pt-12">
        <ThemeToggle
          className={cn(
            "font-mono text-[11px] tracking-[0.12em] text-muted-foreground",
            ITEM_CLASS
          )}
        />
      </div>
    </div>
  )
}
