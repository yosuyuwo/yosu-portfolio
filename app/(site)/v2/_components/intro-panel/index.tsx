"use client"

import { ArrowDownIcon } from "lucide-react"

import { LocalTime } from "@/app/_components/local-time"
import { INTRO } from "@/app/_lib/copy"
import { CONTENT_COLUMN } from "@/app/_lib/page-grid"
import { buttonVariants } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { SITE_NAME } from "@/lib/site-content"
import { cn } from "@/lib/utils"

import { OUTSIDE_LINKS } from "../../_lib/links"
import { STATEMENT } from "../../_lib/copy"
import type { IslandWork } from "../../_lib/island-work"
import { CompanyLine } from "./_components/company-line"
import { SocialIcon } from "./_components/social-icon"
import { ToolboxTabs } from "./_components/toolbox-tabs"
import { Words } from "./_components/words"
import { useIntroEnter } from "./_hooks/use-intro-enter"

const LINK_CLASS =
  "text-left whitespace-nowrap transition-colors duration-fast hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"

function OutsideLink({ id, href, label }: (typeof OUTSIDE_LINKS)[number]) {
  const link = { href, target: "_blank", rel: "noopener noreferrer" }
  if (id === "cv") {
    return (
      <a {...link} className={LINK_CLASS}>
        {label}
        <span className="max-md:hidden"> ↗</span>
      </a>
    )
  }
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <a
            {...link}
            aria-label={label}
            className="group/social -m-2.5 block p-2.5 focus-visible:outline-none"
          />
        }
      >
        <SocialIcon id={id} />
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

function IntroRow({ firstWork }: { firstWork: IslandWork }) {
  return (
    <div
      className={cn(
        CONTENT_COLUMN,
        "flex h-18 items-center justify-between gap-6 text-sm text-muted-foreground"
      )}
    >
      <ul className="flex items-center gap-4 md:gap-5">
        {OUTSIDE_LINKS.map((link) => (
          <li key={link.id} data-in="link">
            <OutsideLink {...link} />
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-6">
        <p data-in="action" className="max-lg:hidden">
          {INTRO.location} <LocalTime />
        </p>
        <div data-in="action">
          <a href={`#${firstWork.slug}`} className={buttonVariants()}>
            See work
            <ArrowDownIcon aria-hidden className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  )
}

function DrawnLine({ className }: { className: string }) {
  return (
    <span
      data-in="line"
      aria-hidden
      className={cn("absolute inset-x-0 h-px bg-border", className)}
    />
  )
}

export function IntroPanel({ firstWork }: { firstWork: IslandWork }) {
  const faceRef = useIntroEnter()
  return (
    <>
      <div
        ref={faceRef}
        data-wipe-face
        className="flex min-h-0 flex-1 touch-pan-y flex-col overflow-y-auto overscroll-contain bg-background"
      >
        <div
          className={cn(
            CONTENT_COLUMN,
            "grid shrink-0 grow content-between gap-x-8 gap-y-6 pt-24 pb-[min(3rem,4.5vh)] lg:grid-cols-2 lg:content-stretch lg:items-end lg:pt-[min(7rem,13vh)]"
          )}
        >
          <h1 className="max-w-[22em] font-serif text-[clamp(1.25rem,1.6vw,2rem)] leading-[1.3] font-normal tracking-[-0.02em] text-pretty">
            <span className="sr-only">{SITE_NAME}. </span>
            <Words text={STATEMENT} />{" "}
            <span className="text-muted-foreground">
              <CompanyLine />
            </span>
          </h1>
          <div className="min-w-0">
            <ToolboxTabs />
          </div>
        </div>
      </div>
      <div data-wipe-seam className="relative shrink-0 bg-background py-px">
        <DrawnLine className="top-0" />
        <IntroRow firstWork={firstWork} />
        <DrawnLine className="bottom-0" />
      </div>
    </>
  )
}
