import { ArrowUp, Paperclip, Plus, Sparkles } from "lucide-react"
import type { ReactNode } from "react"

import { shownSteps, type AppBlock, type AppTarget } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

type Props = {
  block: AppBlock
  revealed?: number
  isStage?: boolean
  className?: string
}

type SpotState = { number: number; label: string; isActive: boolean } | null

function Spot({
  spot,
  isDimmed,
  className,
  children,
}: {
  spot: SpotState
  isDimmed: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        "relative rounded-[0.6em] transition-[opacity,box-shadow] duration-slow ease-out-expo",
        isDimmed && "opacity-35",
        spot?.isActive && "shadow-[0_0_0_0.18em_var(--brand)]",
        className
      )}
    >
      {children}
      {spot && (
        <span
          className={cn(
            "absolute -top-[0.9em] left-[0.6em] z-10 flex animate-in items-center gap-[0.4em] rounded-[0.35em] px-[0.5em] py-[0.25em] text-[0.85em] leading-none font-semibold whitespace-nowrap duration-slow fade-in-0",
            spot.isActive
              ? "bg-brand text-white"
              : "bg-neutral-200 text-neutral-600"
          )}
        >
          <span className="tabular-nums">{spot.number}</span>
          {spot.isActive && spot.label}
        </span>
      )}
    </div>
  )
}

export function ChatAppMock({
  block,
  revealed = block.callouts.length,
  isStage = false,
  className,
}: Props) {
  const shown = shownSteps(block, revealed)
  const active = block.callouts[shown - 1]?.target ?? null
  const spotOf = (target: AppTarget): SpotState => {
    const index = block.callouts.findIndex(
      (callout, position) => position < shown && callout.target === target
    )
    if (index === -1) return null
    return {
      number: index + 1,
      label: block.callouts[index].label,
      isActive: index === shown - 1,
    }
  }
  const spot = (target: AppTarget) => ({
    spot: spotOf(target),
    isDimmed: active !== null && active !== target,
  })

  return (
    <div
      className={cn(
        "grid grid-cols-[30%_minmax(0,1fr)] overflow-hidden bg-white text-neutral-900",
        isStage
          ? "rounded-[1.4cqw] text-[1.2cqw] shadow-[0_2cqw_4cqw_-2.4cqw_rgb(0_0_0/0.45)]"
          : "rounded-2xl text-[11px] shadow-lg sm:text-[13px]",
        className
      )}
    >
      <aside className="flex flex-col gap-[1.2em] bg-neutral-100 px-[0.9em] pt-[1.6em] pb-[1em]">
        <Spot {...spot("new")}>
          <div className="flex items-center gap-[0.5em] rounded-[0.6em] border border-neutral-300 bg-white px-[0.8em] py-[0.6em] font-semibold">
            <Plus aria-hidden className="size-[1.1em]" />
            Chat baru
          </div>
        </Spot>
        <Spot {...spot("list")} className="flex-1">
          <ul className="flex flex-col gap-[0.2em] pt-[0.4em]">
            {block.chats.map((chat, index) => (
              <li
                key={chat}
                className={cn(
                  "truncate rounded-[0.5em] px-[0.8em] py-[0.5em]",
                  index === 0
                    ? "bg-neutral-200 font-semibold"
                    : "text-neutral-600"
                )}
              >
                {chat}
              </li>
            ))}
          </ul>
        </Spot>
      </aside>
      <div className="flex min-h-[26em] flex-col gap-[1.2em] px-[1.4em] pt-[1.6em] pb-[1.2em]">
        <Spot {...spot("chat")} className="flex-1">
          <div className="flex flex-col gap-[1em] p-[0.6em]">
            {block.messages.map((message) =>
              message.from === "user" ? (
                <p
                  key={message.text}
                  className="ml-auto max-w-[80%] rounded-[1em] bg-neutral-100 px-[1em] py-[0.7em] leading-[1.4]"
                >
                  {message.text}
                </p>
              ) : (
                <div key={message.text} className="flex gap-[0.7em]">
                  <span
                    aria-hidden
                    className="flex size-[1.8em] shrink-0 items-center justify-center rounded-[0.5em] bg-neutral-900 text-white"
                  >
                    <Sparkles className="size-[1em]" />
                  </span>
                  <p className="leading-[1.45] whitespace-pre-line">
                    {message.text}
                  </p>
                </div>
              )
            )}
          </div>
        </Spot>
        <Spot {...spot("input")}>
          <div className="flex items-center gap-[0.7em] rounded-[0.9em] border border-neutral-300 px-[0.9em] py-[0.7em] text-neutral-400">
            <Paperclip aria-hidden className="size-[1.1em] shrink-0" />
            <span className="flex-1 truncate">Tanya apa saja…</span>
            <span
              aria-hidden
              className="flex size-[1.8em] shrink-0 items-center justify-center rounded-[0.5em] bg-neutral-900 text-white"
            >
              <ArrowUp className="size-[1em]" />
            </span>
          </div>
        </Spot>
      </div>
    </div>
  )
}
