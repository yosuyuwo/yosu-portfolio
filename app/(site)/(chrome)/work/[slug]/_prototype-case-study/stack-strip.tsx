"use client"

// PROTOTYPE: strip under the hero with the stack (runs off the left edge, swipeable) and the live-site link.

import type { CSSProperties } from "react"
import { ExternalLinkIcon, GlobeIcon } from "lucide-react"

import type { WorkItem } from "@/app/_lib/work-item"
import { StackIcon } from "@/components/stack/stack-icon"
import { buttonVariants } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

export const STRIP_HEIGHT = "4.5rem"

// matches CONTENT_COLUMN (max-w-6xl, px-4 md:px-8), measured against the strip's own width
const COLUMN_EDGE =
  "max(var(--gutter), calc((100cqw - 72rem) / 2 + var(--gutter)))"
// the aside's width: 3 of the article grid's 12 columns (gap-x-10) inside that column
const ASIDE_WIDTH =
  "calc((min(100cqw, 72rem) - 2 * var(--gutter) - 27.5rem) / 4 + 5rem)"
const RIGHT_FADE =
  "linear-gradient(to right, #000 calc(100% - 3rem), transparent)"

export function StackStrip({ work }: { work: WorkItem }) {
  const stack = work.stack ?? []
  const site = work.liveSite?.status === "live" ? work.liveSite.href : undefined

  return (
    <div
      className="@container border-b border-border [--gutter:1rem] md:[--gutter:2rem]"
      style={{ height: STRIP_HEIGHT }}
    >
      <div
        className="flex h-full items-center gap-4"
        style={
          {
            "--edge": COLUMN_EDGE,
            "--aside-w": ASIDE_WIDTH,
            paddingRight: "var(--edge)",
          } as CSSProperties
        }
      >
        <Carousel
          opts={{ dragFree: true, align: "start", containScroll: "trimSnaps" }}
          className="min-w-0 flex-1"
          style={{ maskImage: RIGHT_FADE }}
        >
          <CarouselContent
            className="-ml-6"
            style={{ paddingLeft: "var(--edge)" }}
          >
            {stack.map((tech) => (
              <CarouselItem key={tech} className="basis-auto pl-6">
                <span
                  data-intro-stack
                  className="inline-flex items-center gap-1.5 text-sm whitespace-nowrap text-muted-foreground"
                >
                  <StackIcon name={tech} />
                  {tech}
                </span>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {site ? (
          <span data-intro-visit className="shrink-0 lg:w-(--aside-w)">
            <a
              href={site}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "default" }), "shrink-0")}
            >
              <GlobeIcon aria-hidden />
              Visit site
              <ExternalLinkIcon aria-hidden className="size-3.5" />
            </a>
          </span>
        ) : null}
      </div>
    </div>
  )
}
