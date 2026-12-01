import { Check, X } from "lucide-react"

import type { Accent, QuizPoll, QuizQuestion } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

import { quizLetter, quizTileColor } from "../_lib/accent"
import { Mascot } from "./mascot"

export type StageQuizAnswer = {
  questionId: string
  teamId: string
  teamName: string
  mascot: string | null
  choice: string
  points: number
}

export type StageQuizRound = {
  answers: readonly StageQuizAnswer[]
  teams: readonly { id: string; name: string; mascot: string | null }[]
  isRevealed: boolean
}

type Props = {
  poll: QuizPoll
  round: StageQuizRound | null
  slideAccent: Accent | null
}

export function StageQuiz({ poll, round, slideAccent }: Props) {
  const isRevealed = Boolean(round?.isRevealed)
  const answers = round?.answers ?? []
  const [single] = poll.questions
  const isSingle = poll.questions.length === 1 && single !== undefined
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-[2cqw]">
      {isSingle ? (
        <QuestionGrid
          question={single}
          answers={answers.filter((answer) => answer.questionId === single.id)}
          isRevealed={isRevealed}
          slideAccent={slideAccent}
        />
      ) : (
        <CaseBoard poll={poll} answers={answers} isRevealed={isRevealed} />
      )}
      {!isRevealed && round && round.teams.length > 0 && (
        <TeamProgress
          teams={round.teams}
          answers={answers}
          total={poll.questions.length}
        />
      )}
    </div>
  )
}

function TeamProgress({
  teams,
  answers,
  total,
}: {
  teams: StageQuizRound["teams"]
  answers: readonly StageQuizAnswer[]
  total: number
}) {
  return (
    <ul className="flex flex-wrap gap-x-[1.6cqw] gap-y-[0.6cqw]">
      {teams.map((team) => {
        const done = new Set(
          answers
            .filter((answer) => answer.teamId === team.id)
            .map((answer) => answer.questionId)
        ).size
        return (
          <TeamBadge
            key={team.id}
            name={team.name}
            mascot={team.mascot}
            detail={total > 1 ? `${done}/${total}` : null}
            isFaded={done < total}
          />
        )
      })}
    </ul>
  )
}

function QuestionGrid({
  question,
  answers,
  isRevealed,
  slideAccent,
}: {
  question: QuizQuestion
  answers: readonly StageQuizAnswer[]
  isRevealed: boolean
  slideAccent: Accent | null
}) {
  return (
    <ol className="grid flex-1 grid-cols-2 gap-[1.4cqw]">
      {question.options.map((option, index) => {
        const isCorrect = option.id === question.answer
        const pickedBy = answers.filter((answer) => answer.choice === option.id)
        return (
          <li
            key={option.id}
            className={cn(
              "flex flex-col justify-center gap-[1.2cqw] squircle-lg px-[1.8cqw] py-[1.4cqw] transition-[opacity,background-color] duration-slow ease-out-expo",
              isRevealed && isCorrect
                ? "bg-foreground/[0.12]"
                : "bg-foreground/[0.04]",
              isRevealed && !isCorrect && "opacity-60"
            )}
          >
            <div className="flex items-center gap-[1.6cqw]">
              <span
                className="flex size-[4cqw] shrink-0 items-center justify-center rounded-[0.5cqw] text-[2.2cqw] font-semibold text-white"
                style={{ backgroundColor: quizTileColor(index, slideAccent) }}
              >
                {quizLetter(index)}
              </span>
              <span className="flex-1 text-[2.2cqw] leading-[1.15] font-semibold tracking-[-0.03em] text-balance">
                {option.label}
              </span>
              {isRevealed &&
                (isCorrect ? (
                  <Check aria-label="Benar" className="size-[3cqw]" />
                ) : (
                  <X aria-label="Salah" className="size-[3cqw]" />
                ))}
            </div>
            {isRevealed && option.reason && (
              <p className="animate-in text-[1.4cqw] leading-snug text-muted-foreground duration-slow fade-in-0">
                {option.reason}
              </p>
            )}
            {isRevealed && pickedBy.length > 0 && (
              <ul className="flex flex-wrap gap-x-[1.4cqw] gap-y-[0.6cqw]">
                {pickedBy.map((answer) => (
                  <TeamBadge
                    key={answer.teamId}
                    name={answer.teamName}
                    mascot={answer.mascot}
                    detail={isCorrect ? `+${answer.points}` : null}
                  />
                ))}
              </ul>
            )}
          </li>
        )
      })}
    </ol>
  )
}

function CaseBoard({
  poll,
  answers,
  isRevealed,
}: {
  poll: QuizPoll
  answers: readonly StageQuizAnswer[]
  isRevealed: boolean
}) {
  return (
    <ol className="grid min-h-0 flex-1 auto-rows-fr grid-cols-2 gap-[1.2cqw] overflow-y-auto">
      {poll.questions.map((question, number) => (
        <li
          key={question.id}
          className="flex flex-col gap-[0.8cqw] squircle-lg bg-foreground/[0.04] px-[1.6cqw] py-[1.2cqw]"
        >
          <p className="text-[1.6cqw] leading-[1.2] font-semibold tracking-[-0.02em] text-balance">
            {number + 1}. {question.question}
          </p>
          {isRevealed && (
            <CaseAnswer
              question={question}
              answers={answers.filter(
                (answer) => answer.questionId === question.id
              )}
            />
          )}
        </li>
      ))}
    </ol>
  )
}

function CaseAnswer({
  question,
  answers,
}: {
  question: QuizQuestion
  answers: readonly StageQuizAnswer[]
}) {
  const letterOf = (choice: string) =>
    quizLetter(question.options.findIndex((option) => option.id === choice))
  const correct = question.options.find(
    (option) => option.id === question.answer
  )
  if (!correct) return null
  return (
    <div className="flex animate-in flex-col gap-[0.6cqw] duration-slow fade-in-0">
      <p className="flex items-start gap-[0.8cqw] text-[1.3cqw] leading-snug font-semibold">
        <Check aria-label="Benar" className="size-[1.8cqw] shrink-0" />
        <span>
          {letterOf(correct.id)}. {correct.label}
        </span>
      </p>
      {correct.reason && (
        <p className="text-[1.15cqw] leading-snug text-muted-foreground">
          {correct.reason}
        </p>
      )}
      <ul className="flex flex-wrap gap-x-[1.2cqw] gap-y-[0.4cqw]">
        {answers.map((answer) => {
          const isRight = answer.choice === question.answer
          return (
            <TeamBadge
              key={answer.teamId}
              name={answer.teamName}
              mascot={answer.mascot}
              detail={isRight ? `+${answer.points}` : letterOf(answer.choice)}
              isFaded={!isRight}
            />
          )
        })}
      </ul>
    </div>
  )
}

function TeamBadge({
  name,
  mascot,
  detail = null,
  isFaded = false,
}: {
  name: string
  mascot: string | null
  detail?: string | null
  isFaded?: boolean
}) {
  return (
    <li
      className={cn(
        "flex animate-in items-center gap-[0.6cqw] transition-opacity duration-normal fade-in-0",
        isFaded && "opacity-40"
      )}
    >
      <Mascot mascot={mascot} className="size-[2.6cqw]" />
      <span className="text-[1.3cqw] font-semibold">{name}</span>
      {detail && (
        <span className="text-[1.3cqw] text-muted-foreground tabular-nums">
          {detail}
        </span>
      )}
    </li>
  )
}
