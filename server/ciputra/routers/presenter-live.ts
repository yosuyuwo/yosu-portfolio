import "server-only"

import { TRPCError } from "@trpc/server"
import { z } from "zod"

import { clampSlideStep, moveToSlide } from "@/lib/ciputra/deck"
import {
  setFlagInput,
  setPitchingTeamInput,
  setPollInput,
  setScreenInput,
  setSessionCodeInput,
  setSlideInput,
} from "@/lib/ciputra/schemas"
import { createTRPCRouter } from "@/server/trpc/init"

import { countPollVotes, pollSessionKey, readPoll, readPolls } from "../polls"
import {
  assertOk,
  failInternal,
  presenterProcedure,
  unwrap,
  unwrapMaybe,
} from "../procedures"
import {
  countQuizChoices,
  listQuizAnswers,
  markQuizOpened,
  readQuizRound,
} from "../quiz"
import { notifyLive, notifySlide } from "../realtime"
import { getSlides } from "../decks"
import { openSession, readState, updateProgress, updateState } from "../state"

export const presenterLiveRouter = createTRPCRouter({
  overview: presenterProcedure.query(async ({ ctx }) => {
    const state = await readState(ctx.db)
    return {
      state,
      sessionCode: state.isJoiningOpen ? state.sessionCode : null,
      slides: getSlides(ctx.site),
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
      const slide = getSlides(ctx.site).find(
        (item) => item.id === input.slideId
      )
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
      const slide = getSlides(ctx.site).find(
        (item) => item.id === input.slideId
      )
      if (slide?.poll?.kind === "quiz") {
        return countQuizChoices(
          await listQuizAnswers(ctx.db, state.sessionCode, input.slideId)
        )
      }
      return countPollVotes(ctx.db, input.slideId, state.sessionCode)
    }),

  votes: presenterProcedure.query(async ({ ctx }) => {
    const [teams, students, votes, judges] = await Promise.all([
      ctx.db
        .from("ciputra_teams")
        .select("id, name, mascot")
        .order("created_at"),
      ctx.db.from("ciputra_students").select("id, name"),
      ctx.db
        .from("ciputra_pitch_votes")
        .select("team_id, student_id, idea, moodboard, pitch")
        .order("updated_at"),
      ctx.db
        .from("ciputra_judge_scores")
        .select(
          "team_id, judge_id, judge_name, idea, moodboard, pitch, efficiency, insight, accuracy"
        )
        .order("judge_name"),
    ])
    const names = new Map(
      unwrap("load voters", students).map((row) => [row.id, row.name])
    )
    const classmateVotes = unwrap("load pitch votes", votes)
    const judgeScores = unwrap("load judge scores", judges)
    return unwrap("load teams", teams).map((team) => ({
      team,
      classmates: classmateVotes
        .filter((vote) => vote.team_id === team.id)
        .map((vote) => ({
          id: vote.student_id,
          name: names.get(vote.student_id) ?? "Removed student",
          idea: vote.idea,
          positioning: vote.moodboard,
          pitch: vote.pitch,
        })),
      judges: judgeScores
        .filter((score) => score.team_id === team.id)
        .map((score) => ({
          id: score.judge_id,
          name: score.judge_name,
          idea: score.idea,
          positioning: score.moodboard,
          pitch: score.pitch,
          efficiency: score.efficiency,
          insight: score.insight,
          accuracy: score.accuracy,
        })),
    }))
  }),

  voteProgress: presenterProcedure.query(async ({ ctx }) => {
    const state = await readState(ctx.db)
    if (!state.pitchingTeamId) return null
    const [votes, eligible] = await Promise.all([
      ctx.db
        .from("ciputra_pitch_votes")
        .select("student_id", { count: "exact", head: true })
        .eq("team_id", state.pitchingTeamId),
      ctx.db
        .from("ciputra_students")
        .select("id", { count: "exact", head: true })
        .neq("team_id", state.pitchingTeamId),
    ])
    if (votes.error || eligible.error)
      failInternal("vote progress", votes.error ?? eligible.error)
    return { voted: votes.count ?? 0, eligible: eligible.count ?? 0 }
  }),

  setSlide: presenterProcedure
    .input(setSlideInput)
    .mutation(async ({ ctx, input }) => {
      const state = await readState(ctx.db)
      const move = moveToSlide(state, input.index, getSlides(ctx.site).length)
      const next = await updateProgress(ctx.db, state.sessionCode, {
        slide_index: move.slideIndex,
        slide_step: clampSlideStep(
          getSlides(ctx.site)[move.slideIndex],
          input.step ?? 0
        ),
        max_slide_reached: move.maxSlideReached,
        screen: "slide",
      })
      if (state.phase !== "slides") {
        await updateState(ctx.db, { phase: "slides" })
      }
      const target = getSlides(ctx.site)[move.slideIndex]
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
      if (
        !getSlides(ctx.site).some(
          (slide) => slide.id === input.slideId && slide.poll
        )
      ) {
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

  setPitchingTeam: presenterProcedure
    .input(setPitchingTeamInput)
    .mutation(async ({ ctx, input }) => {
      if (input.teamId) {
        const team = unwrapMaybe(
          "find pitching team",
          await ctx.db
            .from("ciputra_teams")
            .select("id")
            .eq("id", input.teamId)
            .maybeSingle()
        )
        if (!team) throw new TRPCError({ code: "NOT_FOUND" })
      }
      const next = await updateState(ctx.db, {
        pitching_team_id: input.teamId,
        ...(input.teamId ? { phase: "pitching" as const } : {}),
      })
      await notifyLive("state")
      return next
    }),

  setSubmissionsOpen: presenterProcedure
    .input(setFlagInput)
    .mutation(async ({ ctx, input }) => {
      const next = await updateState(ctx.db, { submissions_open: input.value })
      await notifyLive("state")
      return next
    }),

  setRevealed: presenterProcedure
    .input(setFlagInput)
    .mutation(async ({ ctx, input }) => {
      const next = await updateState(ctx.db, {
        is_revealed: input.value,
        ...(input.value ? { phase: "reveal" as const } : {}),
      })
      await notifyLive("state")
      return next
    }),
})
