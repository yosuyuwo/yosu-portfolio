"use client"

import { useEffect, useState, type MouseEvent } from "react"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import {
  HANDOUT_SECTIONS,
  type HandoutSection,
} from "@/lib/ciputra/handout-sections"
import { cn } from "@/lib/utils"

const ACTIVE_BAND = "-20% 0px -70% 0px"

const LINK_MOTION =
  "transition-[color,background-color,border-color,font-weight] duration-normal ease-out-expo"

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function useActiveSection() {
  const [activeId, setActiveId] = useState(HANDOUT_SECTIONS[0]?.id)

  useEffect(() => {
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        const current = HANDOUT_SECTIONS.find((section) =>
          visible.has(section.id)
        )
        if (current) setActiveId(current.id)
      },
      { rootMargin: ACTIVE_BAND }
    )
    for (const section of HANDOUT_SECTIONS) {
      const element = document.getElementById(section.id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [])

  return [activeId, setActiveId] as const
}

// the bold copy holds the width, so the weight animation doesn't nudge its neighbours
function SteadyLabel({ label }: { label: string }) {
  return (
    <span className="inline-grid">
      <span className="col-start-1 row-start-1">{label}</span>
      <span
        aria-hidden
        className="invisible col-start-1 row-start-1 font-semibold"
      >
        {label}
      </span>
    </span>
  )
}

type LinkProps = {
  section: HandoutSection
  isActive: boolean
  className: string
  onSelect: (event: MouseEvent<HTMLAnchorElement>, id: string) => void
}

function SectionLink({ section, isActive, className, onSelect }: LinkProps) {
  return (
    <a
      href={`#${section.id}`}
      aria-current={isActive ? "location" : undefined}
      onClick={(event) => onSelect(event, section.id)}
      className={cn(
        "block squircle text-sm whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        LINK_MOTION,
        isActive ? "font-semibold" : "font-normal",
        className
      )}
    >
      <SteadyLabel label={section.label} />
    </a>
  )
}

export function HandoutNav({ className }: { className?: string }) {
  const [activeId, setActiveId] = useActiveSection()
  const [api, setApi] = useState<CarouselApi>()

  useEffect(() => {
    const index = HANDOUT_SECTIONS.findIndex(
      (section) => section.id === activeId
    )
    if (api && index >= 0) api.scrollTo(index, prefersReducedMotion())
  }, [api, activeId])

  function handleSelect(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const target = document.getElementById(id)
    if (!target) return
    event.preventDefault()
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    })
    history.replaceState(null, "", `#${id}`)
    setActiveId(id)
  }

  return (
    <nav
      aria-label="Handout sections"
      className={cn(
        "sticky top-[var(--student-header,0px)] z-20 -mx-4 border-b bg-background/95 backdrop-blur md:-mx-8",
        "lg:top-[calc(var(--student-header,0px)+1.5rem)] lg:mx-0 lg:self-start lg:border-0 lg:bg-transparent lg:backdrop-blur-none",
        className
      )}
    >
      <Carousel
        setApi={setApi}
        opts={{ dragFree: true, containScroll: "trimSnaps", align: "center" }}
        role={undefined}
        aria-roledescription={undefined}
        className="lg:hidden"
      >
        <CarouselContent role="list" className="-ml-2 px-4 py-2.5 md:px-8">
          {HANDOUT_SECTIONS.map((section) => {
            const isActive = section.id === activeId
            return (
              <CarouselItem
                key={section.id}
                role="listitem"
                aria-roledescription={undefined}
                className="basis-auto pl-2"
              >
                <SectionLink
                  section={section}
                  isActive={isActive}
                  onSelect={handleSelect}
                  className={cn(
                    "border px-3 py-1.5",
                    isActive
                      ? "border-foreground bg-foreground text-background"
                      : "text-muted-foreground"
                  )}
                />
              </CarouselItem>
            )
          })}
        </CarouselContent>
      </Carousel>

      <ul className="hidden flex-col gap-0.5 lg:flex">
        {HANDOUT_SECTIONS.map((section) => {
          const isActive = section.id === activeId
          return (
            <li key={section.id}>
              <SectionLink
                section={section}
                isActive={isActive}
                onSelect={handleSelect}
                className={cn(
                  "px-2 py-1.5",
                  isActive
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              />
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
