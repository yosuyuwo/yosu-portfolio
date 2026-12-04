import "server-only"

import { randomInt } from "node:crypto"

import { TRPCError } from "@trpc/server"

import { toStudentDeck } from "@/lib/ciputra/deck"
import {
  findReturningStudent,
  pickStudentColor,
  STUDENT_COLORS,
} from "@/lib/ciputra/identity"
import { joinInput, renameStudentInput } from "@/lib/ciputra/schemas"
import type { SessionState } from "@/lib/ciputra/session"
import { createTRPCRouter } from "@/server/trpc/init"

import {
  ciputraProcedure,
  enforceRateLimit,
  unwrap,
  visitorProcedure,
} from "../procedures"
import { notifyLive } from "../realtime"
import { SLIDES } from "../slides"
import { readState } from "../state"
import {
  clearDeviceCookie,
  createDeviceToken,
  getStudent,
  getVisitor,
  hashDeviceToken,
  setDeviceCookie,
} from "../viewer"

// the whole class shares one campus IP, so this only stops runaway scripts
const JOIN_LIMIT_PER_IP = 80
const JOIN_WINDOW_SECONDS = 600
const WRONG_SESSION_CODE =
  "That session code isn't right. Check the projector or ask Yosua."

// the join code stays off this public query so nobody can read it without the projector
function withoutSessionCode(
  state: SessionState
): Omit<SessionState, "sessionCode"> {
  return Object.fromEntries(
    Object.entries(state).filter(([key]) => key !== "sessionCode")
  ) as Omit<SessionState, "sessionCode">
}

export const sessionRouter = createTRPCRouter({
  state: ciputraProcedure.query(async ({ ctx }) => {
    const visitor = await getVisitor()
    const fullState = await readState(ctx.db, visitor?.sessionCode ?? undefined)
    const isActiveSession =
      !visitor?.sessionCode || visitor.sessionCode === fullState.sessionCode
    const state = withoutSessionCode(fullState)
    return {
      ...state,
      isActiveSession,
      serverNow: new Date().toISOString(),
    }
  }),

  deck: ciputraProcedure.query(async ({ ctx }) => {
    const visitor = await getVisitor()
    const state = await readState(ctx.db, visitor?.sessionCode ?? undefined)
    return toStudentDeck(SLIDES, state)
  }),

  me: ciputraProcedure.query(async ({ ctx }) => {
    const student = await getStudent()
    if (!student) return null
    const teammates = unwrap(
      "load teammates",
      await ctx.db
        .from("ciputra_students")
        .select("id, name, color")
        .eq("team_id", student.team.id)
        .order("created_at")
    )
    return { ...student, teammates }
  }),

  join: ciputraProcedure.input(joinInput).mutation(async ({ ctx, input }) => {
    await enforceRateLimit(
      ctx.db,
      `join:${ctx.ip}`,
      JOIN_LIMIT_PER_IP,
      JOIN_WINDOW_SECONDS
    )
    const { sessionCode, isJoiningOpen } = await readState(ctx.db)
    if (!sessionCode || !isJoiningOpen || sessionCode !== input.sessionCode) {
      throw new TRPCError({ code: "BAD_REQUEST", message: WRONG_SESSION_CODE })
    }

    const classmates = unwrap(
      "load classmates",
      await ctx.db
        .from("ciputra_students")
        .select("id, name")
        .eq("session_code", sessionCode)
        .order("created_at")
    )
    const returning = findReturningStudent(classmates, input.name)
    const token = createDeviceToken()
    const tokenHash = hashDeviceToken(token)

    if (returning) {
      unwrap(
        "sign student back in",
        await ctx.db
          .from("ciputra_students")
          .update({ token_hash: tokenHash })
          .eq("id", returning.id)
          .select("id")
          .single()
      )
    } else {
      unwrap(
        "create student",
        await ctx.db
          .from("ciputra_students")
          .insert({
            name: input.name,
            color: pickStudentColor(randomInt(STUDENT_COLORS.length)),
            token_hash: tokenHash,
            session_code: sessionCode,
          })
          .select("id")
          .single()
      )
    }
    await setDeviceCookie(token)
    return { ok: true }
  }),

  rename: visitorProcedure
    .input(renameStudentInput)
    .mutation(async ({ ctx, input }) => {
      unwrap(
        "rename student",
        await ctx.db
          .from("ciputra_students")
          .update({ name: input.name })
          .eq("id", ctx.visitor.id)
          .select("id")
          .single()
      )
      await notifyLive("teams")
      return { name: input.name }
    }),

  leave: ciputraProcedure.mutation(async () => {
    await clearDeviceCookie()
    return { ok: true }
  }),
})
