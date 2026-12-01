import NumberFlow from "@number-flow/react"
import type { ReactNode } from "react"

import {
  pollOptions,
  type ChoicePoll,
  type ComparePoll,
  type LevelsPoll,
  type PollChoice,
  type PollCounts,
  type SlidePoll,
} from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

import { OptionMark } from "./option-mark"
import { ShareFill } from "./share-fill"
import { StageQuiz, type StageQuizRound } from "./stage-quiz"

import {
  optionColor,
  pollLeader,
  pollShare,
  pollTotal,
} from "../_lib/poll-tones"
import type { Accent } from "@/lib/ciputra/deck"

type Props = {
  poll: SlidePoll
  results?: PollCounts | null
  revealed?: number
  quizRound?: StageQuizRound | null
  slideAccent?: Accent | null
}

type Tally = {
  share: (choice: PollChoice) => number
  color: (index: number) => string
  isDimmed: (choice: PollChoice) => boolean
}

export function StagePoll({
  poll,
  results,
  revealed,
  quizRound = null,
  slideAccent = null,
}: Props) {
  if (poll.kind === "quiz") {
    return <StageQuiz poll={poll} round={quizRound} slideAccent={slideAccent} />
  }
  const options = pollOptions(poll)
  const leader = pollLeader(options, results)
  const tally: Tally | null = results
    ? {
        share: (choice) => pollShare(options, results, choice),
        color: (index) => optionColor(index, options.length),
        isDimmed: (choice) => leader !== null && leader !== choice,
      }
    : null
  const total = results ? pollTotal(options, results) : 0

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-[1.6cqw]">
      {poll.kind === "levels" && (
        <LevelRows
          poll={poll}
          tally={tally}
          revealed={
            poll.isStepped
              ? (revealed ?? poll.options.length)
              : poll.options.length
          }
        />
      )}
      {poll.kind === "choice" && <ChoiceRows poll={poll} tally={tally} />}
      {poll.kind === "compare" && (
        <CompareColumns poll={poll} isDimmed={tally?.isDimmed} />
      )}
      {results && (
        <p className="mt-auto self-end text-[1.2cqw] text-muted-foreground tabular-nums">
          <NumberFlow value={total} /> {total === 1 ? "vote" : "votes"}
        </p>
      )}
    </div>
  )
}

function ChoiceRows({
  poll,
  tally,
}: {
  poll: ChoicePoll
  tally: Tally | null
}) {
  const hasMarks = poll.options.some((option) => option.mark)
  return (
    <ol className="flex flex-col gap-[0.6cqw]">
      {poll.options.map((option, index) => (
        <PollRow
          key={option.id}
          share={tally?.share(option.id) ?? null}
          color={tally?.color(index)}
          isDimmed={tally?.isDimmed(option.id) ?? false}
        >
          <div className="col-span-10 flex min-w-0 items-center gap-[1.6cqw]">
            {hasMarks && (
              <OptionMark mark={option.mark} className="size-[2.6cqw]" />
            )}
            <h3 className="shrink-0 text-[2.4cqw] leading-none font-semibold tracking-[-0.04em]">
              {option.label}
            </h3>
            {option.products && (
              <p className="truncate text-[1.3cqw] text-muted-foreground">
                {option.products.join("  ·  ")}
              </p>
            )}
            {option.hint && (
              <p className="truncate text-[1.3cqw] text-muted-foreground">
                {option.hint}
              </p>
            )}
          </div>
        </PollRow>
      ))}
    </ol>
  )
}

function LevelRows({
  poll,
  tally,
  revealed,
}: {
  poll: LevelsPoll
  tally: Tally | null
  revealed: number
}) {
  return (
    <ol className="flex flex-col gap-[0.5cqw]">
      {poll.options.map((option, index) => {
        const number = (
          <span className="col-span-1 text-[1.4cqw] font-medium text-muted-foreground tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
        )
        if (index >= revealed) {
          return (
            <PollRow key={option.id} share={null} isPending>
              {number}
            </PollRow>
          )
        }
        return (
          <PollRow
            key={option.id}
            share={tally?.share(option.id) ?? null}
            color={tally?.color(index)}
            isDimmed={tally?.isDimmed(option.id) ?? false}
            className="animate-in duration-slow fade-in-0 slide-in-from-bottom-2"
          >
            {number}
            <h3 className="col-span-3 text-[2.2cqw] leading-[1.05] font-semibold tracking-[-0.04em] text-balance">
              {option.label}
            </h3>
            <div className="col-span-6 flex flex-col gap-[0.2cqw]">
              <p className="text-[1.5cqw] leading-[1.35] font-medium text-pretty">
                {option.text}
              </p>
              <p className="text-[1.25cqw] leading-[1.4] text-pretty text-muted-foreground">
                {option.example}
              </p>
            </div>
          </PollRow>
        )
      })}
    </ol>
  )
}

type RowProps = {
  share: number | null
  color?: string
  isDimmed?: boolean
  isPending?: boolean
  className?: string
  children: ReactNode
}

const ROW_GRID =
  "grid min-h-[4.8cqw] grid-cols-12 items-center gap-x-[2cqw] px-[1.4cqw] py-[0.9cqw]"

function RowContent({
  share,
  isDimmed,
  children,
}: Pick<RowProps, "share" | "isDimmed" | "children">) {
  return (
    <>
      <div
        className={cn(
          "col-span-10 grid grid-cols-10 items-center gap-x-[2cqw] transition-opacity duration-slow ease-out-expo",
          isDimmed && "opacity-45"
        )}
      >
        {children}
      </div>
      <p className="col-span-2 text-right text-[2.6cqw] leading-none font-semibold tracking-[-0.05em] tabular-nums">
        {share !== null && (
          <>
            <NumberFlow value={share} />
            <span className="align-top text-[1.4cqw]">%</span>
          </>
        )}
      </p>
    </>
  )
}

function PollRow({
  share,
  color = "var(--brand)",
  isDimmed = false,
  isPending = false,
  className,
  children,
}: RowProps) {
  return (
    <li
      className={cn(
        "relative overflow-hidden rounded-[0.6cqw]",
        isPending
          ? "border border-dashed border-foreground/20"
          : "bg-foreground/[0.04]",
        className
      )}
    >
      <div className={ROW_GRID}>
        <RowContent share={share} isDimmed={isDimmed}>
          {children}
        </RowContent>
      </div>
      {share !== null && (
        <ShareFill share={share} color={color} className={ROW_GRID}>
          <RowContent share={share} isDimmed={isDimmed}>
            {children}
          </RowContent>
        </ShareFill>
      )}
    </li>
  )
}

function CompareColumns({
  poll,
  isDimmed,
}: {
  poll: ComparePoll
  isDimmed?: (choice: PollChoice) => boolean
}) {
  return (
    <div className="grid min-h-0 flex-1 grid-cols-2 gap-x-[2.4cqw]">
      {(["a", "b"] as const).map((choice) => (
        <article
          key={choice}
          className={cn(
            "grid min-h-0 grid-cols-[5cqw_1fr] gap-x-[1.6cqw] border-t border-foreground/25 pt-[1.4cqw] transition-opacity duration-slow ease-out-expo",
            isDimmed?.(choice) && "opacity-45"
          )}
        >
          <h3 className="text-[6cqw] leading-[0.8] font-semibold tracking-[-0.05em]">
            {choice.toUpperCase()}
          </h3>
          <div className="flex min-h-0 flex-col gap-[1cqw]">
            <p className="font-mono text-[1.1cqw] leading-[1.55] text-pretty text-muted-foreground">
              {poll[choice].prompt}
            </p>
            <p className="text-[1.5cqw] leading-[1.4] font-medium text-pretty">
              {poll[choice].output}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}
