import "server-only"

import { TRPCError } from "@trpc/server"

import { submissionFields } from "@/lib/ciputra/schemas"
import { createTRPCRouter } from "@/server/trpc/init"

import {
  assertOk,
  enforceRateLimit,
  studentProcedure,
  unwrap,
  unwrapMaybe,
} from "../procedures"
import { notifyLive, notifyTeam } from "../realtime"
import { readState } from "../state"
import { referencedFileIds, toSubmissionFields } from "../submissions"

const SAVES_PER_MINUTE = 20

export const submissionRouter = createTRPCRouter({
  get: studentProcedure.query(async ({ ctx }) => {
    const [state, row] = await Promise.all([
      readState(ctx.db),
      ctx.db
        .from("ciputra_submissions")
        .select("*")
        .eq("team_id", ctx.student.team.id)
        .maybeSingle(),
    ])
    const submission = unwrapMaybe("load submission", row)
    return {
      isOpen: state.submissionsOpen,
      fields: submission ? toSubmissionFields(submission) : null,
      updatedAt: submission?.updated_at ?? null,
      updatedBy: submission?.updated_by ?? null,
    }
  }),

  save: studentProcedure
    .input(submissionFields)
    .mutation(async ({ ctx, input }) => {
      const teamId = ctx.student.team.id
      await enforceRateLimit(
        ctx.db,
        `submission:${ctx.student.id}`,
        SAVES_PER_MINUTE,
        60
      )

      const state = await readState(ctx.db)
      if (!state.submissionsOpen) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Submissions are closed.",
        })
      }

      const fileIds = referencedFileIds(input)
      if (fileIds.length > 0) {
        const owned = unwrap(
          "check submission files",
          await ctx.db
            .from("ciputra_files")
            .select("id")
            .eq("team_id", teamId)
            .eq("kind", "upload")
            .eq("is_ready", true)
            .in("id", fileIds)
        )
        if (owned.length !== fileIds.length) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "One of the attached files was deleted. Pick it again.",
          })
        }
      }

      assertOk(
        "save submission",
        await ctx.db.from("ciputra_submissions").upsert({
          team_id: teamId,
          company_name: input.companyName,
          problem: input.problem,
          target_country: input.targetCountry,
          pricing: input.pricing,
          pitch_script: input.pitchScript,
          best_prompt: input.bestPrompt,
          differentiator: input.differentiator,
          facts: input.facts,
          feel: input.feel,
          share_links: input.shareLinks,
          pitch_file_id: input.pitchFileId,
          logo_file_id: input.logoFileId,
          poster_file_id: input.posterFileId,
          slides_file_id: input.slidesFileId,
          screenshot_file_ids: input.screenshotFileIds,
          updated_by: ctx.student.id,
          updated_at: new Date().toISOString(),
        })
      )
      await Promise.all([notifyTeam(teamId, "submission"), notifyLive("teams")])
      return { ok: true }
    }),
})
