import "server-only"

import { judgeScoreInput } from "@/lib/ciputra/schemas"
import { createTRPCRouter } from "@/server/trpc/init"

import { assertOk, judgeProcedure, unwrap, unwrapMaybe } from "../procedures"
import { notifyLive } from "../realtime"
import { readState } from "../state"
import { signedDownloadUrls } from "../storage"
import { toJudgeRatings, toSubmissionFields } from "../submissions"

export const judgingRouter = createTRPCRouter({
  submissions: judgeProcedure.query(async ({ ctx }) => {
    const [teams, submissions, files, scores] = await Promise.all([
      ctx.db
        .from("ciputra_teams")
        .select("id, name, mascot")
        .order("created_at"),
      ctx.db.from("ciputra_submissions").select("*"),
      ctx.db
        .from("ciputra_files")
        .select("id, team_id, name, mime, storage_path")
        .eq("kind", "upload")
        .eq("is_ready", true),
      ctx.db
        .from("ciputra_judge_scores")
        .select("*")
        .eq("judge_id", ctx.judge.id),
    ])
    const mine = new Map(
      unwrap("load my judge scores", scores).map((row) => [
        row.team_id,
        toJudgeRatings(row),
      ])
    )
    const uploads = unwrap("load uploads", files)
    const urls = await signedDownloadUrls(
      uploads.flatMap((file) => (file.storage_path ? [file.storage_path] : []))
    )
    const byTeam = new Map(
      unwrap("load submissions", submissions).map((row) => [row.team_id, row])
    )
    return unwrap("load teams", teams).map((team) => {
      const row = byTeam.get(team.id)
      return {
        team,
        fields: row ? toSubmissionFields(row) : null,
        updatedAt: row?.updated_at ?? null,
        myScore: mine.get(team.id) ?? null,
        files: uploads
          .filter((file) => file.team_id === team.id)
          .map((file) => ({
            id: file.id,
            name: file.name,
            mime: file.mime,
            url: file.storage_path
              ? (urls.get(file.storage_path) ?? null)
              : null,
          })),
      }
    })
  }),

  current: judgeProcedure.query(async ({ ctx }) => {
    const state = await readState(ctx.db)
    if (state.phase !== "pitching" || !state.pitchingTeamId) {
      return { status: "waiting" as const }
    }
    const teamId = state.pitchingTeamId
    const [team, submission, score] = await Promise.all([
      ctx.db
        .from("ciputra_teams")
        .select("id, name, mascot")
        .eq("id", teamId)
        .maybeSingle(),
      ctx.db
        .from("ciputra_submissions")
        .select("company_name")
        .eq("team_id", teamId)
        .maybeSingle(),
      ctx.db
        .from("ciputra_judge_scores")
        .select("idea, moodboard, pitch")
        .eq("team_id", teamId)
        .eq("judge_id", ctx.judge.id)
        .maybeSingle(),
    ])
    const pitchingTeam = unwrapMaybe("load pitching team", team)
    if (!pitchingTeam) return { status: "waiting" as const }
    return {
      status: "pitching" as const,
      team: pitchingTeam,
      companyName:
        unwrapMaybe("load pitching company", submission)?.company_name ?? null,
      myScore: unwrapMaybe("load my score", score),
    }
  }),

  score: judgeProcedure
    .input(judgeScoreInput)
    .mutation(async ({ ctx, input }) => {
      const { teamId, ...ratings } = input
      assertOk(
        "save judge score",
        await ctx.db.from("ciputra_judge_scores").upsert({
          team_id: teamId,
          judge_id: ctx.judge.id,
          judge_name: ctx.judge.name,
          ...ratings,
          updated_at: new Date().toISOString(),
        })
      )
      const state = await readState(ctx.db)
      await notifyLive(state.isRevealed ? "state" : "votes")
      return ratings
    }),
})
