"use client"

import { ExternalLink, Projector } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { PRESENT_PATH, PRESENTER_HOME_PATH } from "@/lib/ciputra/presenter"
import { SCREEN_LABELS, type Screen } from "@/lib/ciputra/session"
import { cn } from "@/lib/utils"

import { useOverview } from "../_hooks/use-overview"

const SCREEN_PAGES: Record<Screen, string> = {
  slide: PRESENTER_HOME_PATH,
  join: `${PRESENTER_HOME_PATH}/join`,
  teams: `${PRESENTER_HOME_PATH}/join`,
  timer: `${PRESENTER_HOME_PATH}/pitch`,
  pitch: `${PRESENTER_HOME_PATH}/pitch`,
  results: `${PRESENTER_HOME_PATH}/results`,
}

const EXTERNAL_LINKS = [
  { href: `${PRESENTER_HOME_PATH}/handout`, label: "Handout" },
] as const

export function StatusStrip() {
  const overview = useOverview()
  const sessionCode = overview.data?.sessionCode ?? null

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      {!overview.data && <Skeleton className="h-5 w-64 rounded-md" />}
      {overview.data && (
        <Link
          href={`${PRESENTER_HOME_PATH}/join`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-fast hover:text-foreground"
        >
          <span
            aria-hidden
            className={cn(
              "size-2 rounded-full",
              sessionCode ? "bg-brand" : "bg-muted-foreground/40"
            )}
          />
          {sessionCode ? (
            <>
              Joining open ·{" "}
              <span className="font-mono font-semibold tracking-[0.15em] text-foreground">
                {sessionCode}
              </span>
            </>
          ) : (
            "Joining closed"
          )}
        </Link>
      )}
      {overview.data && (
        <div className="flex items-center gap-1">
          <Link
            href={SCREEN_PAGES[overview.data.state.screen]}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-fast hover:text-foreground"
          >
            <Projector className="size-3.5 text-live" />
            Projector ·{" "}
            <span className="font-medium text-foreground">
              {SCREEN_LABELS[overview.data.state.screen]}
            </span>
          </Link>
          <Tooltip>
            <TooltipTrigger
              render={
                <Link
                  href={PRESENT_PATH}
                  target="_blank"
                  aria-label="Open present screen"
                  className={buttonVariants({
                    variant: "ghost",
                    size: "icon-sm",
                  })}
                />
              }
            >
              <ExternalLink />
            </TooltipTrigger>
            <TooltipContent>Open present screen</TooltipContent>
          </Tooltip>
        </div>
      )}
      <div className="ml-auto flex items-center gap-4">
        {EXTERNAL_LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            target="_blank"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors duration-fast hover:text-foreground"
          >
            {label} <ExternalLink className="size-3.5" />
          </Link>
        ))}
      </div>
    </div>
  )
}
