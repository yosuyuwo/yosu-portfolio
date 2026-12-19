// every work's preview in one spot, ordered like the names: moving to the next work slides them left, to an earlier one right.

import { cn } from "@/lib/utils"

import type { IslandWork } from "../../../_lib/island-work"
import { PreviewMedia } from "./preview-media"

function Preview({ work, hasMedia }: { work: IslandWork; hasMedia: boolean }) {
  return (
    <a
      href={`#${work.slug}`}
      tabIndex={-1}
      className="grid grid-cols-[20rem_1fr] gap-6 px-1.5 pt-1 pb-1.5"
    >
      {hasMedia ? (
        <PreviewMedia work={work} sizes="20rem" />
      ) : (
        <span className="aspect-video" />
      )}
      <span className="flex flex-col gap-2 py-2 pr-4">
        <span className="font-serif text-2xl leading-tight tracking-[-0.02em]">
          {work.title}
        </span>
        <span className="line-clamp-4 max-w-[44ch] text-sm leading-relaxed text-foreground/75">
          {work.summary}
        </span>
        <span className="mt-auto text-sm text-foreground/75">{work.meta}</span>
      </span>
    </a>
  )
}

export function WorkPreviews({
  works,
  recentSlugs,
  canSlide,
}: {
  works: readonly IslandWork[]
  // newest first: the one shown, then those that may still be fading out and need their video
  recentSlugs: readonly string[]
  // off while the panel itself is opening, so the first preview is simply there
  canSlide: boolean
}) {
  const shownIndex = works.findIndex((work) => work.slug === recentSlugs[0])

  return (
    <div className="grid">
      {works.map((work, index) => {
        const isShown = index === shownIndex
        return (
          <div
            key={work.slug}
            data-preview={isShown ? "shown" : "hidden"}
            className={cn(
              "col-start-1 row-start-1 min-w-0 motion-reduce:translate-x-0",
              canSlide
                ? "transition-[opacity,translate,visibility]"
                : "transition-none",
              isShown
                ? "duration-slow ease-out-expo"
                : "invisible opacity-0 duration-fast ease-out",
              index < shownIndex && "-translate-x-8",
              index > shownIndex && "translate-x-8"
            )}
          >
            <Preview work={work} hasMedia={recentSlugs.includes(work.slug)} />
          </div>
        )
      })}
    </div>
  )
}
