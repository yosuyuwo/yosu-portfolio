"use client"

import { Sparkles } from "lucide-react"
import {
  chatFrameIndex,
  type ChatBlock,
  type ChatMessage,
  type ChatPart,
  type ChatSkill,
  type ChatTable,
} from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

import { useChatReveal } from "../_hooks/use-chat-reveal"
import { ACCENT_COLOR } from "../_lib/accent"

type Size = {
  window: string
  header: string
  body: string
  bubble: string
  aiText: string
  narrow: string
  rows: string
  fill: string
  label: string
  tie: string
  labelGap: { start: string; end: string }
  tieSide: { start: string; end: string }
  avatar: string
  skill: string
  table: string
  cell: string
}

const STAGE: Size = {
  window:
    "rounded-[1.4cqw] bg-white text-neutral-900 shadow-[0_2cqw_4cqw_-2.4cqw_rgb(0_0_0/0.45)]",
  header:
    "flex items-center gap-[0.8cqw] border-b border-neutral-200 px-[1.6cqw] py-[0.9cqw] text-[1.1cqw] font-semibold text-neutral-500",
  body: "flex flex-col gap-[1.4cqw] px-[1.6cqw] py-[1.4cqw] text-[1.35cqw] leading-[1.45]",
  bubble: "rounded-[1.1cqw] bg-neutral-100 px-[1.3cqw] py-[0.9cqw]",
  aiText: "pt-[0.2cqw]",
  narrow: "max-w-[64%]",
  rows: "gap-[0.5cqw]",
  fill: "-inset-x-[0.5cqw] -inset-y-[0.15cqw] rounded-[0.4cqw]",
  label:
    "rounded-[0.35cqw] px-[0.6cqw] py-[0.2cqw] text-[1cqw] leading-none font-semibold whitespace-nowrap",
  tie: "h-[0.14cqw] w-[2.4cqw] -mt-[0.07cqw]",
  labelGap: {
    start: "right-[calc(100%+3.2cqw)]",
    end: "left-[calc(100%+3.2cqw)]",
  },
  tieSide: {
    start: "right-[calc(100%+0.8cqw)]",
    end: "left-[calc(100%+0.8cqw)]",
  },
  avatar: "size-[2.2cqw] rounded-[0.6cqw] [&_svg]:size-[1.2cqw]",
  skill:
    "mb-[0.7cqw] gap-[0.7cqw] rounded-[0.6cqw] px-[0.8cqw] py-[0.5cqw] text-[1.05cqw]",
  table: "mt-[0.8cqw] text-[1.15cqw]",
  cell: "px-[0.8cqw] py-[0.5cqw]",
}

const PHONE: Size = {
  window: "rounded-2xl bg-white text-neutral-900 shadow-lg",
  header:
    "flex items-center gap-2 border-b border-neutral-200 px-4 py-2.5 text-sm font-semibold text-neutral-500",
  body: "flex flex-col gap-4 p-4 text-[15px] leading-relaxed",
  bubble: "rounded-2xl bg-neutral-100 px-4 py-3",
  aiText: "pt-0.5",
  narrow: "max-w-[92%]",
  rows: "gap-2",
  fill: "-inset-x-1.5 -inset-y-0.5 rounded-md",
  label:
    "mb-1 inline-block rounded px-1.5 py-0.5 text-xs leading-none font-semibold",
  tie: "hidden",
  labelGap: { start: "", end: "" },
  tieSide: { start: "", end: "" },
  avatar: "size-7 rounded-lg [&_svg]:size-4",
  skill: "mb-2 gap-2 rounded-lg px-2.5 py-1.5 text-sm",
  table: "mt-3 text-sm",
  cell: "px-2 py-1.5",
}

type Births = {
  message: (id: string) => number
  mark: (id: string, text: string) => number
  skill: (id: string) => number
  label: (label: string) => number
}

function births(block: ChatBlock): Births {
  const firstFrame = (matches: (frame: number) => boolean) =>
    Math.max(
      block.frames.findIndex((_, frame) => matches(frame)),
      0
    )
  const messageIn = (frame: number, id: string) =>
    block.frames[frame].messages.find((message) => message.id === id)
  return {
    message: (id) => firstFrame((frame) => Boolean(messageIn(frame, id))),
    mark: (id, text) =>
      firstFrame((frame) =>
        Boolean(
          messageIn(frame, id)?.parts.some(
            (part) => part.text === text && part.mark
          )
        )
      ),
    skill: (id) => firstFrame((frame) => Boolean(messageIn(frame, id)?.skill)),
    label: (label) =>
      firstFrame((frame) => block.frames[frame].label === label),
  }
}

function isMarkedAnywhere(block: ChatBlock, id: string): boolean {
  return block.frames.some((frame) =>
    frame.messages.some(
      (message) =>
        message.id === id &&
        (message.parts.some((part) => part.mark) || message.skill)
    )
  )
}

type MessageProps = {
  message: ChatMessage
  born: Births
  isNarrow: boolean
  size: Size
  isStage: boolean
}

function MarkedRow({
  part,
  side,
  bornFrame,
  size,
  isStage,
}: {
  part: ChatPart
  side: "start" | "end"
  bornFrame: number
  size: Size
  isStage: boolean
}) {
  const { mark } = part
  if (!mark) return <span className="relative block">{part.text}</span>
  const color = ACCENT_COLOR[mark.accent]
  const label = (
    <span
      data-mark-label
      className={cn(size.label, "text-white")}
      style={{ backgroundColor: color }}
    >
      {mark.label}
    </span>
  )
  return (
    <span
      data-mark-born={bornFrame}
      data-mark-side={side}
      className="relative isolate block"
    >
      {!isStage && <span className="block">{label}</span>}
      <span
        data-mark-fill
        aria-hidden
        className={cn("absolute -z-10 origin-left", size.fill)}
        style={{
          backgroundColor: `color-mix(in oklch, ${color} 16%, transparent)`,
        }}
      />
      {part.text}
      {isStage && (
        <>
          <span
            data-mark-tie
            aria-hidden
            className={cn(
              "absolute top-1/2",
              size.tie,
              size.tieSide[side],
              side === "start" ? "origin-right" : "origin-left"
            )}
            style={{ backgroundColor: color }}
          />
          <span
            className={cn(
              "absolute inset-y-0 flex items-center",
              size.labelGap[side]
            )}
          >
            {label}
          </span>
        </>
      )}
    </span>
  )
}

function SkillChip({ skill, size }: { skill: ChatSkill; size: Size }) {
  return (
    <span
      className={cn(
        "flex w-fit flex-wrap items-center border border-neutral-300 bg-white font-semibold",
        size.skill
      )}
    >
      <Sparkles aria-hidden className="size-[1.1em] text-neutral-500" />
      {skill.name}
      <span className="flex items-center gap-[0.6em] font-medium text-neutral-500">
        {skill.holds.map((hold) => (
          <span key={hold.label} className="flex items-center gap-[0.3em]">
            <span
              aria-hidden
              className="inline-block size-[0.6em] rounded-[0.1em]"
              style={{ backgroundColor: ACCENT_COLOR[hold.accent] }}
            />
            {hold.label}
          </span>
        ))}
      </span>
    </span>
  )
}

function ReplyTable({ table, size }: { table: ChatTable; size: Size }) {
  return (
    <table className={cn("w-full border-collapse text-left", size.table)}>
      <thead>
        <tr className="border-b border-neutral-300">
          {table.columns.map((column) => (
            <th key={column} className={cn("font-semibold", size.cell)}>
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row) => (
          <tr
            key={row[0]}
            className="border-b border-neutral-200 last:border-0"
          >
            {row.map((cell, column) => (
              <td
                key={table.columns[column]}
                className={cn("align-top", size.cell)}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Message({ message, born, isNarrow, size, isStage }: MessageProps) {
  const isUser = message.from === "user"
  const rows = message.parts.map((part) => (
    <MarkedRow
      key={part.text}
      part={part}
      side={isUser ? "start" : "end"}
      bornFrame={born.mark(message.id, part.text)}
      size={size}
      isStage={isStage}
    />
  ))
  const content = (
    <div
      className={cn(
        "flex flex-col",
        size.rows,
        isUser ? size.bubble : size.aiText
      )}
    >
      {message.skill && (
        <div data-born={born.skill(message.id)}>
          <SkillChip skill={message.skill} size={size} />
        </div>
      )}
      {rows}
      {message.table && <ReplyTable table={message.table} size={size} />}
    </div>
  )

  if (isUser)
    return (
      <div
        data-born={born.message(message.id)}
        className={cn("ml-auto", isNarrow ? size.narrow : "max-w-[85%]")}
      >
        {content}
      </div>
    )

  return (
    <div
      data-born={born.message(message.id)}
      className={cn("flex gap-[0.8em]", isNarrow ? size.narrow : "w-full")}
    >
      <span
        aria-hidden
        className={cn(
          "flex shrink-0 items-center justify-center bg-neutral-900 text-white",
          size.avatar
        )}
      >
        <Sparkles />
      </span>
      <div className="min-w-0 flex-1">{content}</div>
    </div>
  )
}

type WindowProps = {
  block: ChatBlock
  revealed?: number
  isStage?: boolean
  className?: string
}

export function ChatWindow({
  block,
  revealed = block.frames.length,
  isStage = false,
  className,
}: WindowProps) {
  const frameIndex = chatFrameIndex(block, revealed)
  const rootRef = useChatReveal(frameIndex)
  const frame = block.frames[frameIndex]
  if (!frame) return null
  const size = isStage ? STAGE : PHONE
  const born = births(block)

  return (
    <div ref={rootRef} className={cn(size.window, className)}>
      <div className={size.header}>
        <span
          aria-hidden
          className="size-[0.6em] rounded-[0.15em] bg-neutral-300"
        />
        <span key={frame.label} data-born={born.label(frame.label)}>
          {frame.label}
        </span>
      </div>
      <div className={size.body} aria-live="polite">
        {frame.messages.map((message) => (
          <Message
            key={message.id}
            message={message}
            born={born}
            isNarrow={isStage && isMarkedAnywhere(block, message.id)}
            size={size}
            isStage={isStage}
          />
        ))}
      </div>
    </div>
  )
}
