import "server-only"

import { TRPCError } from "@trpc/server"

import {
  createTeamInput,
  idInput,
  purgeInput,
  updateStudentInput,
  updateTeamInput,
} from "@/lib/ciputra/schemas"
import { createTRPCRouter } from "@/server/trpc/init"

import { assertOk, presenterProcedure, unwrap } from "../procedures"
import { purgeSession } from "../purge"
import { notifyLive } from "../realtime"
import { removeObjects } from "../storage"
import { isDuplicateName } from "../team-files"

const MASCOT_TAKEN = "Another team already has that mascot."

export const presenterTeamsRouter = createTRPCRouter({
  list: presenterProcedure.query(async ({ ctx }) => {
    const [teams, students, submissions] = await Promise.all([
      ctx.db.from("ciputra_teams").select("*").order("created_at"),
      ctx.db
        .from("ciputra_students")
        .select("id, team_id, name, color")
        .order("created_at"),
      ctx.db
        .from("ciputra_submissions")
        .select("team_id, company_name, updated_at"),
    ])
    const members = unwrap("load students", students)
    const submitted = new Map(
      unwrap("load submissions", submissions).map((row) => [row.team_id, row])
    )
    return unwrap("load teams", teams).map((team) => ({
      id: team.id,
      name: team.name,
      mascot: team.mascot,
      members: members.filter((member) => member.team_id === team.id),
      companyName: submitted.get(team.id)?.company_name ?? null,
      submittedAt: submitted.get(team.id)?.updated_at ?? null,
    }))
  }),

  unassigned: presenterProcedure.query(async ({ ctx }) =>
    unwrap(
      "load students without a team",
      await ctx.db
        .from("ciputra_students")
        .select("id, team_id, name, color")
        .is("team_id", null)
        .order("created_at")
    )
  ),

  update: presenterProcedure
    .input(updateTeamInput)
    .mutation(async ({ ctx, input }) => {
      const result = await ctx.db
        .from("ciputra_teams")
        .update({ name: input.name, mascot: input.mascot })
        .eq("id", input.id)
      if (isDuplicateName(result.error)) {
        throw new TRPCError({ code: "CONFLICT", message: MASCOT_TAKEN })
      }
      assertOk("update team", result)
      await notifyLive("teams")
      return { ok: true }
    }),

  updateStudent: presenterProcedure
    .input(updateStudentInput)
    .mutation(async ({ ctx, input }) => {
      assertOk(
        "update student",
        await ctx.db
          .from("ciputra_students")
          .update({ name: input.name, team_id: input.teamId })
          .eq("id", input.id)
      )
      await notifyLive("teams")
      return { ok: true }
    }),

  removeStudent: presenterProcedure
    .input(idInput)
    .mutation(async ({ ctx, input }) => {
      assertOk(
        "remove student",
        await ctx.db.from("ciputra_students").delete().eq("id", input.id)
      )
      await notifyLive("teams")
      return { ok: true }
    }),

  create: presenterProcedure
    .input(createTeamInput)
    .mutation(async ({ ctx, input }) => {
      const team = unwrap(
        "create team",
        await ctx.db
          .from("ciputra_teams")
          .insert({ name: input.name })
          .select("id")
          .single()
      )
      await notifyLive("teams")
      return team
    }),

  remove: presenterProcedure.input(idInput).mutation(async ({ ctx, input }) => {
    const files = unwrap(
      "load team files",
      await ctx.db
        .from("ciputra_files")
        .select("storage_path")
        .eq("team_id", input.id)
    )
    await removeObjects(
      ctx.db,
      files.flatMap((file) => (file.storage_path ? [file.storage_path] : []))
    )
    assertOk(
      "delete team",
      await ctx.db.from("ciputra_teams").delete().eq("id", input.id)
    )
    await notifyLive("teams")
    return { ok: true }
  }),

  purge: presenterProcedure.input(purgeInput).mutation(async ({ ctx }) => {
    const result = await purgeSession(ctx.db)
    await notifyLive("state")
    return result
  }),
})
