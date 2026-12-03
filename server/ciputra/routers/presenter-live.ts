import "server-only"

import { TRPCError } from "@trpc/server"
import { z } from "zod"

import { clampSlideStep, moveToSlide } from "@/lib/ciputra/deck"
import {
  setPollInput,
  setScreenInput,
  setSessionCodeInput,
  setSlideInput,
} from "@/lib/ciputra/schemas"
import { createTRPCRouter } from "@/server/trpc/init"

import { countPollVotes, pollSessionKey, readPoll, readPolls } from "../polls"
import { assertOk, presenterProcedure } from "../procedures"
import {
  countQuizChoices,
  listQuizAnswers,
  markQuizOpened,
  readQuizRound,
} from "../quiz"
import { notifyLive, notifySlide } from "../realtime"
import { SLIDES } from "../slides"
import { openSession, readState, updateProgress, updateState } from "../state"

export const presenterLiveRouter = createTRPCRouter({
  overview: presenterProcedure.query(async ({ ctx }) => {
    const state = await readState(ctx.db)
    return {
      state,
      sessionCode: state.isJoiningOpen ? state.sessionCode : null,
      slides: SLIDES,
      polls: await readPolls(ctx.db, state.sessionCode),
      serverNow: new Date().toISOString(),
    }
  }),

  setSessionCode: presenterProcedure
    .input(setSessionCodeInput)
    .mutation(async ({ ctx, input }) => {
      const next = input.code
        ? await openSession(ctx.db, input.code)
        : await updateState(ctx.db, { joining_open: false })
      await notifyLive("state")
      await notifyLive("poll")
      return { sessionCode: next.isJoiningOpen ? next.sessionCode : null }
    }),

  quizRound: presenterProcedure
    .input(z.object({ slideId: z.string().min(1).max(60) }))
    .query(async ({ ctx, input }) => {
      const state = await readState(ctx.db)
      const slide = SLIDES.find((item) => item.id === input.slideId)
      if (slide?.poll?.kind !== "quiz") {
        throw new TRPCError({ code: "NOT_FOUND" })
      }
      const poll = await readPoll(ctx.db, state.sessionCode, input.slideId)
      return readQuizRound(
        ctx.db,
        state.sessionCode,
        input.slideId,
        slide.poll,
        Boolean(poll?.showResults)
      )
    }),

  pollCounts: presenterProcedure
    .input(z.object({ slideId: z.string().min(1).max(60) }))
    .query(async ({ ctx, input }) => {
      const state = await readState(ctx.db)
      const slide = SLIDES.find((item) => item.id === input.slideId)
      if (slide?.poll?.kind === "quiz") {
        return countQuizChoices(
          await listQuizAnswers(ctx.db, state.sessionCode, input.slideId)
        )
      }
      return countPollVotes(ctx.db, input.slideId, state.sessionCode)
    }),

  setSlide: presenterProcedure
    .input(setSlideInput)
    .mutation(async ({ ctx, input }) => {
      const state = await readState(ctx.db)
      const move = moveToSlide(state, input.index, SLIDES.length)
      const next = await updateProgress(ctx.db, state.sessionCode, {
        slide_index: move.slideIndex,
        slide_step: clampSlideStep(SLIDES[move.slideIndex], input.step ?? 0),
        max_slide_reached: move.maxSlideReached,
        screen: "slide",
      })
      if (state.phase !== "slides") {
        await updateState(ctx.db, { phase: "slides" })
      }
      const target = SLIDES[move.slideIndex]
      if (target?.poll?.kind === "quiz") {
        await markQuizOpened(ctx.db, state.sessionCode, target.id)
      }
      if (state.phase === "slides") {
        await notifySlide({
          slideIndex: next.slideIndex,
          slideStep: next.slideStep,
          maxSlideReached: next.maxSlideReached,
        })
      } else {
        await notifyLive("state")
      }
      return next
    }),

  setScreen: presenterProcedure
    .input(setScreenInput)
    .mutation(async ({ ctx, input }) => {
      const state = await readState(ctx.db)
      const next = await updateProgress(ctx.db, state.sessionCode, {
        screen: input.screen,
      })
      await notifyLive("state")
      return next
    }),

  setPoll: presenterProcedure
    .input(setPollInput)
    .mutation(async ({ ctx, input }) => {
      if (!SLIDES.some((slide) => slide.id === input.slideId && slide.poll)) {
        throw new TRPCError({ code: "NOT_FOUND" })
      }
      const state = await readState(ctx.db)
      assertOk(
        "set poll",
        await ctx.db.from("ciputra_polls").upsert({
          session_code: pollSessionKey(state.sessionCode),
          slide_id: input.slideId,
          show_results: input.showResults,
        })
      )
      await notifyLive("poll")
      return { ok: true }
    }),
})
