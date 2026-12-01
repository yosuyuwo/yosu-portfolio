import "server-only"

import { TRPCError } from "@trpc/server"
import { z } from "zod"

import {
  canPickOption,
  canPickQuizOption,
  findQuizQuestion,
  revealedSteps,
  type Slide,
} from "@/lib/ciputra/deck"
import { pollVoteInput } from "@/lib/ciputra/schemas"
import { canSeePollResults, canVoteInPoll } from "@/lib/ciputra/voting"
import { createTRPCRouter } from "@/server/trpc/init"

import { countPollVotes, readPoll } from "../polls"
import {
  answerQuiz,
  countQuizChoices,
  quizAnswerKey,
  quizReasons,
  readQuizRound,
} from "../quiz"
import {
  assertOk,
  ciputraProcedure,
  enforceRateLimit,
  studentProcedure,
  unwrapMaybe,
} from "../procedures"
import { notifyLive } from "../realtime"
import { getSlides } from "../decks"
import { readState } from "../state"
import { getStudent } from "../viewer"

const POLL_VOTES_PER_MINUTE = 30

function findPollSlide(slides: readonly Slide[], slideId: string) {
  const index = slides.findIndex((slide) => slide.id === slideId && slide.poll)
  return index === -1 ? null : { index, slide: slides[index] }
}

export const pollRouter = createTRPCRouter({
  get: ciputraProcedure
    .input(z.object({ slideId: z.string().min(1).max(60) }))
    .query(async ({ ctx, input }) => {
      const found = findPollSlide(getSlides(ctx.site), input.slideId)
      const student = await getStudent()
      const state = await readState(ctx.db, student?.sessionCode ?? undefined)
      const poll = await readPoll(ctx.db, state.sessionCode, input.slideId)
      const myVote = student
        ? unwrapMaybe(
            "read my poll vote",
            await ctx.db
              .from("ciputra_poll_votes")
              .select("choice")
              .eq("slide_id", input.slideId)
              .eq("student_id", student.id)
              .maybeSingle()
          )
        : null
      const isVisible = canSeePollResults(poll, false)
      const isOpen = found ? canVoteInPoll(found.index, state) : false
      if (found?.slide.poll?.kind === "quiz") {
        const quiz = found.slide.poll
        const round = await readQuizRound(
          ctx.db,
          state.sessionCode,
          input.slideId,
          quiz,
          isVisible
        )
        const teamAnswers = student
          ? round.answers.filter((answer) => answer.teamId === student.team.id)
          : []
        const answerKey = quizAnswerKey(quiz)
        const reasons = quizReasons(quiz)
        const questions = Object.fromEntries(
          quiz.questions.map((question) => {
            const mine = teamAnswers.find(
              (answer) => answer.questionId === question.id
            )
            return [
              question.id,
              {
                choice: mine?.choice ?? null,
                answeredBy: mine?.studentName ?? null,
                points: round.isRevealed ? (mine?.points ?? 0) : null,
                answer: round.isRevealed
                  ? (answerKey[question.id] ?? null)
                  : null,
                reasons: round.isRevealed ? (reasons[question.id] ?? {}) : null,
              },
            ]
          })
        )
        return {
          isOpen,
          showResults: round.isRevealed,
          myChoice: null,
          counts: round.isRevealed ? countQuizChoices(round.answers) : null,
          quiz: { questions },
        }
      }
      return {
        isOpen,
        showResults: isVisible,
        myChoice: myVote?.choice ?? null,
        counts: isVisible
          ? await countPollVotes(ctx.db, input.slideId, state.sessionCode)
          : null,
        quiz: null,
      }
    }),

  vote: studentProcedure
    .input(pollVoteInput)
    .mutation(async ({ ctx, input }) => {
      await enforceRateLimit(
        ctx.db,
        `poll:${ctx.student.id}`,
        POLL_VOTES_PER_MINUTE,
        60
      )
      const found = findPollSlide(getSlides(ctx.site), input.slideId)
      if (!found?.slide.poll) throw new TRPCError({ code: "NOT_FOUND" })

      const state = await readState(
        ctx.db,
        ctx.student.sessionCode ?? undefined
      )
      if (!canVoteInPoll(found.index, state)) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "This slide hasn't been shown yet.",
        })
      }
      if (found.slide.poll.kind === "quiz") {
        const quiz = found.slide.poll
        const question = findQuizQuestion(quiz, input.questionId)
        if (!question || !canPickQuizOption(quiz, question.id, input.choice)) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "That option isn't part of this question.",
          })
        }
        const poll = await readPoll(ctx.db, state.sessionCode, input.slideId)
        const round = await readQuizRound(
          ctx.db,
          state.sessionCode,
          input.slideId,
          quiz,
          Boolean(poll?.showResults)
        )
        if (round.isRevealed) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "The answer is already out.",
          })
        }
        await answerQuiz(ctx.db, {
          sessionCode: state.sessionCode,
          slideId: input.slideId,
          poll: quiz,
          question,
          teamId: ctx.student.team.id,
          studentId: ctx.student.id,
          choice: input.choice,
        })
        await notifyLive("poll")
        return { choice: input.choice }
      }

      const revealed = revealedSteps(found.slide, found.index, state)
      if (!canPickOption(found.slide.poll, input.choice, revealed)) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "That option isn't open yet.",
        })
      }

      assertOk(
        "save poll vote",
        await ctx.db.from("ciputra_poll_votes").upsert({
          slide_id: input.slideId,
          student_id: ctx.student.id,
          choice: input.choice,
          updated_at: new Date().toISOString(),
        })
      )
      await notifyLive("poll")
      return { choice: input.choice }
    }),
})
