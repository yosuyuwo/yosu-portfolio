import "server-only"

import { TRPCError } from "@trpc/server"

import type { PresenterNotes } from "@/lib/ciputra/notes"
import {
  adjustTimerInput,
  createQuickNoteInput,
  createTimerInput,
  deleteQuickNoteInput,
  deleteTimerInput,
  pickTimerInput,
  savePresenterNoteInput,
  updateQuickNoteInput,
  updateTimerInput,
} from "@/lib/ciputra/schemas"
import {
  adjustTimer,
  pauseTimer,
  startTimer,
  type TimerClock,
} from "@/lib/ciputra/timer"
import { createTRPCRouter } from "@/server/trpc/init"

import {
  assertOk,
  presenterProcedure,
  unwrap,
  unwrapMaybe,
} from "../procedures"
import type { StateRow } from "../database.types"
import type { CiputraDb } from "../db"
import { notifyLive } from "../realtime"
import { readState, readStateRow, updateState } from "../state"

async function readClock(db: CiputraDb): Promise<TimerClock> {
  const state = await readState(db)
  return { endsAt: state.timerEndsAt, seconds: state.timerSeconds }
}

type TimerLook = Pick<
  StateRow,
  "timer_id" | "timer_label" | "timer_subtitle" | "timer_tone"
>

const NO_TIMER: TimerLook = {
  timer_id: null,
  timer_label: null,
  timer_subtitle: null,
  timer_tone: null,
}

async function saveClock(db: CiputraDb, clock: TimerClock, look?: TimerLook) {
  const next = await updateState(db, {
    hackathon_ends_at: clock.endsAt,
    timer_seconds: clock.seconds,
    ...look,
  })
  await notifyLive("state")
  return next
}

async function pickTimer(db: CiputraDb, timerId: string) {
  const timer = unwrapMaybe(
    "find timer",
    await db
      .from("ciputra_timers")
      .select("label, subtitle, minutes, tone")
      .eq("id", timerId)
      .maybeSingle()
  )
  if (!timer) throw new TRPCError({ code: "NOT_FOUND" })
  return saveClock(
    db,
    { endsAt: null, seconds: timer.minutes * 60 },
    {
      timer_id: timerId,
      timer_label: timer.label,
      timer_subtitle: timer.subtitle,
      timer_tone: timer.tone,
    }
  )
}

export const presenterPrepRouter = createTRPCRouter({
  timers: presenterProcedure.query(async ({ ctx }) =>
    unwrap(
      "list timers",
      await ctx.db
        .from("ciputra_timers")
        .select("id, label, subtitle, minutes, tone")
        .order("created_at")
    )
  ),

  createTimer: presenterProcedure
    .input(createTimerInput)
    .mutation(async ({ ctx, input }) => {
      return unwrap(
        "create timer",
        await ctx.db.from("ciputra_timers").insert(input).select("id").single()
      )
    }),

  deleteTimer: presenterProcedure
    .input(deleteTimerInput)
    .mutation(async ({ ctx, input }) => {
      assertOk(
        "delete timer",
        await ctx.db.from("ciputra_timers").delete().eq("id", input.id)
      )
      return { ok: true }
    }),

  updateTimer: presenterProcedure
    .input(updateTimerInput)
    .mutation(async ({ ctx, input }) => {
      assertOk(
        "update timer",
        await ctx.db
          .from("ciputra_timers")
          .update({
            label: input.label,
            subtitle: input.subtitle,
            minutes: input.minutes,
            tone: input.tone,
          })
          .eq("id", input.id)
      )
      return { ok: true }
    }),

  pickTimer: presenterProcedure
    .input(pickTimerInput)
    .mutation(async ({ ctx, input }) => pickTimer(ctx.db, input.timerId)),

  resetTimer: presenterProcedure.mutation(async ({ ctx }) => {
    const { timer_id } = await readStateRow(ctx.db)
    if (!timer_id) throw new TRPCError({ code: "NOT_FOUND" })
    return pickTimer(ctx.db, timer_id)
  }),

  startTimer: presenterProcedure.mutation(async ({ ctx }) =>
    saveClock(ctx.db, startTimer(await readClock(ctx.db), Date.now()))
  ),

  pauseTimer: presenterProcedure.mutation(async ({ ctx }) =>
    saveClock(ctx.db, pauseTimer(await readClock(ctx.db), Date.now()))
  ),

  adjustTimer: presenterProcedure
    .input(adjustTimerInput)
    .mutation(async ({ ctx, input }) =>
      saveClock(
        ctx.db,
        adjustTimer(await readClock(ctx.db), input.minutes * 60, Date.now())
      )
    ),

  clearTimer: presenterProcedure.mutation(async ({ ctx }) =>
    saveClock(ctx.db, { endsAt: null, seconds: null }, NO_TIMER)
  ),

  notes: presenterProcedure.query(async ({ ctx }): Promise<PresenterNotes> => {
    const rows = unwrap(
      "list notes",
      await ctx.db.from("ciputra_notes").select("key, body")
    )
    return Object.fromEntries(rows.map((row) => [row.key, row.body]))
  }),

  saveNote: presenterProcedure
    .input(savePresenterNoteInput)
    .mutation(async ({ ctx, input }) => {
      assertOk(
        "save note",
        await ctx.db.from("ciputra_notes").upsert({
          key: input.key,
          body: input.body,
          updated_at: new Date().toISOString(),
        })
      )
      return { ok: true }
    }),

  quickNotes: presenterProcedure.query(async ({ ctx }) =>
    unwrap(
      "list quick notes",
      await ctx.db
        .from("ciputra_quick_notes")
        .select("id, body, created_at")
        .order("created_at", { ascending: false })
    )
  ),

  createQuickNote: presenterProcedure
    .input(createQuickNoteInput)
    .mutation(async ({ ctx, input }) => {
      assertOk(
        "create quick note",
        await ctx.db.from("ciputra_quick_notes").insert(input)
      )
      return { ok: true }
    }),

  updateQuickNote: presenterProcedure
    .input(updateQuickNoteInput)
    .mutation(async ({ ctx, input }) => {
      assertOk(
        "update quick note",
        await ctx.db
          .from("ciputra_quick_notes")
          .update({ body: input.body, updated_at: new Date().toISOString() })
          .eq("id", input.id)
      )
      return { ok: true }
    }),

  deleteQuickNote: presenterProcedure
    .input(deleteQuickNoteInput)
    .mutation(async ({ ctx, input }) => {
      assertOk(
        "delete quick note",
        await ctx.db.from("ciputra_quick_notes").delete().eq("id", input.id)
      )
      return { ok: true }
    }),
})
