import { Sparkles } from "lucide-react"

import { shownSteps, type ContextBlock } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

type Props = {
  block: ContextBlock
  revealed?: number
  isStage?: boolean
  className?: string
}

type Message = ContextBlock["messages"][number]

function Row({ message, isFaded }: { message: Message; isFaded: boolean }) {
  const isUser = message.from === "user"
  return (
    <li
      className={cn(
        "flex animate-in items-center gap-[0.6em] transition-opacity duration-slow fade-in-0 slide-in-from-bottom-1",
        isUser && "flex-row-reverse",
        isFaded && "opacity-30"
      )}
    >
      {!isUser && (
        <span
          aria-hidden
          className="flex size-[1.6em] shrink-0 items-center justify-center rounded-[0.45em] bg-neutral-900 text-white"
        >
          <Sparkles className="size-[0.9em]" />
        </span>
      )}
      <p
        className={cn(
          "max-w-[78%] truncate leading-[1.35]",
          isUser && "rounded-[0.8em] bg-neutral-100 px-[0.9em] py-[0.45em]"
        )}
      >
        {message.text}
      </p>
      {message.isKey && (
        <span className="shrink-0 rounded-[0.3em] bg-amber-500 px-[0.45em] py-[0.2em] text-[0.8em] leading-none font-semibold text-white">
          Brief
        </span>
      )}
    </li>
  )
}

export function ContextMeter({
  block,
  revealed = block.steps.length,
  isStage = false,
  className,
}: Props) {
  const step = block.steps[shownSteps(block, revealed) - 1]
  if (!step) return null
  const visible = block.messages.slice(0, step.count)
  const isBuried = step.isBuried === true

  return (
    <div
      className={cn(
        "flex flex-col bg-white px-[1.4em] py-[1.4em] text-neutral-900",
        isStage
          ? "rounded-[1.4cqw] text-[1.2cqw] shadow-[0_2cqw_4cqw_-2.4cqw_rgb(0_0_0/0.45)]"
          : "rounded-2xl text-[12px] shadow-lg sm:text-[14px]",
        className
      )}
    >
      <div className="flex flex-col gap-[0.6em] rounded-[0.9em] px-[0.9em] pt-[0.7em] pb-[0.9em] shadow-[0_0_0_0.18em_var(--brand)]">
        <p className="flex justify-between gap-[1em] text-[0.85em] font-semibold text-brand">
          <span>Context window: yang AI baca</span>
          {isBuried && (
            <span className="animate-in text-neutral-500 duration-slow fade-in-0">
              Brief masih ada, tapi ketimbun
            </span>
          )}
        </p>
        <ul className="flex flex-col gap-[0.5em]">
          {visible.map((message) => (
            <Row
              key={message.text}
              message={message}
              isFaded={isBuried && message.isKey === true}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}
