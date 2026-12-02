import "server-only"

import { TRPCError } from "@trpc/server"

import { RANK_POINTS } from "@/lib/ciputra/champion"
import { rankChampion } from "@/lib/ciputra/results"
import { canSeeScores } from "@/lib/ciputra/voting"
import { createTRPCRouter } from "@/server/trpc/init"

import { ciputraProcedure, unwrap } from "../procedures"
import { readQuizTotals } from "../quiz"
import { readState } from "../state"
import { toJudgeRatings } from "../submissions"

export const pitchRouter = createTRPCRouter({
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
      RANK_POINTS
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
