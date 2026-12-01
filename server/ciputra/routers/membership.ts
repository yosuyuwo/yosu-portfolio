import "server-only"

import { randomInt } from "node:crypto"

import { TRPCError } from "@trpc/server"

import { pickStudentColor, STUDENT_COLORS } from "@/lib/ciputra/identity"
import { createStudentTeamInput, joinTeamInput } from "@/lib/ciputra/schemas"
import { createTRPCRouter } from "@/server/trpc/init"

import type { CiputraDb } from "../db"
import {
  enforceRateLimit,
  failInternal,
  unwrap,
  unwrapMaybe,
  visitorProcedure,
} from "../procedures"
import { notifyLive } from "../realtime"
import { isDuplicateName } from "../team-files"

const CREATE_LIMIT = 5
const WINDOW_SECONDS = 600
const MAX_TEAMS = 16

const TEAM_NOT_FOUND = "That team is gone. Pick another one from the list."
const MASCOT_TAKEN =
  "Another team just picked that mascot. Choose a different one."
const ALREADY_IN_TEAM = "You're already in a team."

function freeColor(taken: readonly string[]): string {
  const free = STUDENT_COLORS.filter((color) => !taken.includes(color))
  return free.length > 0
    ? free[randomInt(free.length)]
    : pickStudentColor(randomInt(STUDENT_COLORS.length))
}

async function teamColors(db: CiputraDb, teamId: string): Promise<string[]> {
  const rows = unwrap(
    "load team colours",
    await db.from("ciputra_students").select("color").eq("team_id", teamId)
  )
  return rows.map((row) => row.color)
}

async function findTeam(db: CiputraDb, teamId: string) {
  return unwrapMaybe(
    "find team",
    await db.from("ciputra_teams").select("id").eq("id", teamId).maybeSingle()
  )
}

async function assignTeam(
  db: CiputraDb,
  studentId: string,
  teamId: string,
  color: string
): Promise<void> {
  unwrap(
    "join team",
    await db
      .from("ciputra_students")
      .update({ team_id: teamId, color })
      .eq("id", studentId)
      .select("id")
      .single()
  )
}

function assertNoTeam(team: unknown): void {
  if (team) throw new TRPCError({ code: "CONFLICT", message: ALREADY_IN_TEAM })
}

export const membershipRouter = createTRPCRouter({
  teams: visitorProcedure.query(async ({ ctx }) => {
    const [teams, students] = await Promise.all([
      ctx.db
        .from("ciputra_teams")
        .select("id, name, mascot")
        .order("created_at"),
      ctx.db
        .from("ciputra_students")
        .select("team_id, name")
        .not("team_id", "is", null)
        .order("created_at"),
    ])
    const members = unwrap("load members", students)
    return unwrap("load teams", teams).map((team) => ({
      ...team,
      members: members
        .filter((member) => member.team_id === team.id)
        .map((member) => member.name),
    }))
  }),

  takenMascots: visitorProcedure.query(async ({ ctx }) => {
    const rows = unwrap(
      "load mascots",
      await ctx.db.from("ciputra_teams").select("mascot")
    )
    return rows.flatMap((row) => (row.mascot ? [row.mascot] : []))
  }),

  joinTeam: visitorProcedure
    .input(joinTeamInput)
    .mutation(async ({ ctx, input }) => {
      assertNoTeam(ctx.visitor.team)
      const team = await findTeam(ctx.db, input.teamId)
      if (!team) {
        throw new TRPCError({ code: "BAD_REQUEST", message: TEAM_NOT_FOUND })
      }
      const color = freeColor(await teamColors(ctx.db, team.id))
      await assignTeam(ctx.db, ctx.visitor.id, team.id, color)
      await notifyLive("teams")
      return { ok: true }
    }),

  createTeam: visitorProcedure
    .input(createStudentTeamInput)
    .mutation(async ({ ctx, input }) => {
      assertNoTeam(ctx.visitor.team)
      await enforceRateLimit(
        ctx.db,
        `create-team:${ctx.visitor.id}`,
        CREATE_LIMIT,
        WINDOW_SECONDS
      )
      const { count, error } = await ctx.db
        .from("ciputra_teams")
        .select("id", { count: "exact", head: true })
      if (error) failInternal("count teams", error)
      if ((count ?? 0) >= MAX_TEAMS) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "There are enough teams already. Join one from the list.",
        })
      }

      const result = await ctx.db
        .from("ciputra_teams")
        .insert({ name: input.name, mascot: input.mascot })
        .select("id")
        .single()
      if (isDuplicateName(result.error)) {
        throw new TRPCError({ code: "CONFLICT", message: MASCOT_TAKEN })
      }
      const team = unwrap("create team", result)
      await assignTeam(ctx.db, ctx.visitor.id, team.id, ctx.visitor.color)
      await notifyLive("teams")
      return { ok: true }
    }),
  leaveTeam: visitorProcedure.mutation(async ({ ctx }) => {
    unwrap(
      "leave team",
      await ctx.db
        .from("ciputra_students")
        .update({ team_id: null })
        .eq("id", ctx.visitor.id)
        .select("id")
        .single()
    )
    await notifyLive("teams")
    return { ok: true }
  }),
})
