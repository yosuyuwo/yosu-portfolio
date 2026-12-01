import "server-only"

import { TRPCError } from "@trpc/server"

import { championCopy } from "@/lib/ciputra/champion"
import { rankChampion } from "@/lib/ciputra/results"
import { pitchVoteInput } from "@/lib/ciputra/schemas"
import {
  canSeeScores,
  checkPitchVote,
  PITCH_VOTE_MESSAGES,
} from "@/lib/ciputra/voting"
import { createTRPCRouter } from "@/server/trpc/init"

import {
  assertOk,
  ciputraProcedure,
  enforceRateLimit,
  studentProcedure,
  unwrap,
  unwrapMaybe,
} from "../procedures"
import { readQuizTotals } from "../quiz"
import { notifyLive } from "../realtime"
import { readState } from "../state"
import { toJudgeRatings } from "../submissions"

const VOTES_PER_MINUTE = 30

export const pitchRouter = createTRPCRouter({
  current: studentProcedure.query(async ({ ctx }) => {
    const state = await readState(ctx.db)
    if (state.phase !== "pitching" || !state.pitchingTeamId) {
      return { status: "waiting" as const, phase: state.phase }
    }
    const teamId = state.pitchingTeamId
    const [team, submission, vote] = await Promise.all([
      ctx.db
        .from("ciputra_teams")
        .select("id, name, mascot")
        .eq("id", teamId)
        .maybeSingle(),
      ctx.db
        .from("ciputra_submissions")
        .select("company_name, target_country")
        .eq("team_id", teamId)
        .maybeSingle(),
      ctx.db
        .from("ciputra_pitch_votes")
        .select("idea, moodboard, pitch")
        .eq("team_id", teamId)
        .eq("student_id", ctx.student.id)
        .maybeSingle(),
    ])
    const pitchingTeam = unwrapMaybe("load pitching team", team)
    if (!pitchingTeam) return { status: "waiting" as const, phase: state.phase }
    const company = unwrapMaybe("load pitching company", submission)
    return {
      status: "pitching" as const,
      team: pitchingTeam,
      companyName: company?.company_name ?? null,
      targetCountry: company?.target_country ?? null,
      isOwnTeam: pitchingTeam.id === ctx.student.team.id,
      myVote: unwrapMaybe("load my vote", vote),
    }
  }),

  vote: studentProcedure
    .input(pitchVoteInput)
    .mutation(async ({ ctx, input }) => {
      await enforceRateLimit(
        ctx.db,
        `pitch:${ctx.student.id}`,
        VOTES_PER_MINUTE,
        60
      )
      const state = await readState(ctx.db)
      const problem = checkPitchVote({
        phase: state.phase,
        pitchingTeamId: state.pitchingTeamId,
        targetTeamId: input.teamId,
        voterTeamId: ctx.student.team.id,
      })
      if (problem) {
        throw new TRPCError({
          code: problem === "own-team" ? "FORBIDDEN" : "BAD_REQUEST",
          message: PITCH_VOTE_MESSAGES[problem],
        })
      }

      assertOk(
        "save pitch vote",
        await ctx.db.from("ciputra_pitch_votes").upsert({
          team_id: input.teamId,
          student_id: ctx.student.id,
          idea: input.idea,
          moodboard: input.moodboard,
          pitch: input.pitch,
          updated_at: new Date().toISOString(),
        })
      )
      await notifyLive("votes")
      return {
        idea: input.idea,
        moodboard: input.moodboard,
        pitch: input.pitch,
      }
    }),

  results: ciputraProcedure.query(async ({ ctx }) => {
    const state = await readState(ctx.db)
    if (!canSeeScores(state)) {
      throw new TRPCError({
        code: "FORBIDDEN",
        message: "Results aren't revealed yet.",
      })
    }
    const [teams, votes, submissions, judges, quizTotals] = await Promise.all([
      ctx.db.from("ciputra_teams").select("id, name, mascot").order("name"),
      ctx.db
        .from("ciputra_pitch_votes")
        .select("team_id, idea, moodboard, pitch"),
      ctx.db.from("ciputra_submissions").select("team_id, company_name"),
      ctx.db.from("ciputra_judge_scores").select("*"),
      readQuizTotals(ctx.db, state.sessionCode),
    ])
    const ranking = rankChampion(
      unwrap("load teams", teams),
      unwrap("load votes", votes).map((vote) => ({
        teamId: vote.team_id,
        idea: vote.idea,
        moodboard: vote.moodboard,
        pitch: vote.pitch,
      })),
      unwrap("load judge scores", judges).map((row) => ({
        teamId: row.team_id,
        judgeId: row.judge_id,
        ...toJudgeRatings(row),
      })),
      quizTotals,
      championCopy(ctx.site).rankPoints
    )
    const companies = Object.fromEntries(
      unwrap("load companies", submissions).map((row) => [
        row.team_id,
        row.company_name,
      ])
    )
    return { ranking, companies }
  }),
})
