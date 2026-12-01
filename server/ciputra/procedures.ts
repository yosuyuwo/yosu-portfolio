import "server-only"

import { TRPCError } from "@trpc/server"
import { headers } from "next/headers"

import { ciputraSiteUrls, resolveCiputraSite } from "@/lib/ciputra/host"
import { publicProcedure } from "@/server/trpc/init"

import { getCiputraDb, type CiputraDb } from "./db"
import { getPresenter, getStaff, getStudent, getVisitor } from "./viewer"

const GENERIC_ERROR = "Something went wrong. Please try again."

export function failInternal(context: string, cause: unknown): never {
  console.error(`[ciputra] ${context}`, cause)
  throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: GENERIC_ERROR })
}

export function unwrap<Result extends { data: unknown; error: unknown }>(
  context: string,
  result: Result
): NonNullable<Result["data"]> {
  if (result.error || result.data === null) {
    failInternal(context, result.error ?? "no data returned")
  }
  return result.data as NonNullable<Result["data"]>
}

export function unwrapMaybe<Result extends { data: unknown; error: unknown }>(
  context: string,
  result: Result
): NonNullable<Result["data"]> | null {
  if (result.error) failInternal(context, result.error)
  return (result.data ?? null) as NonNullable<Result["data"]> | null
}

export function assertOk(context: string, result: { error: unknown }): void {
  if (result.error) failInternal(context, result.error)
}

export function clientIp(requestHeaders: Headers): string {
  return (
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  )
}

export async function enforceRateLimit(
  db: CiputraDb,
  key: string,
  max: number,
  windowSeconds: number
): Promise<void> {
  const { data: isAllowed, error } = await db.rpc("ciputra_hit_rate_limit", {
    p_key: key,
    p_max: max,
    p_window_seconds: windowSeconds,
  })
  if (error) failInternal("rate limit", error)
  if (!isAllowed) {
    throw new TRPCError({
      code: "TOO_MANY_REQUESTS",
      message: "Slow down a little and try again in a minute.",
    })
  }
}

// keeps this API unreachable from the portfolio's own hostname
export const ciputraProcedure = publicProcedure.use(async ({ next }) => {
  const requestHeaders = await headers()
  const site = resolveCiputraSite(requestHeaders.get("host"), ciputraSiteUrls())
  if (!site) throw new TRPCError({ code: "NOT_FOUND" })
  return next({
    ctx: { db: getCiputraDb(site), site, ip: clientIp(requestHeaders) },
  })
})

export const visitorProcedure = ciputraProcedure.use(async ({ next }) => {
  const visitor = await getVisitor()
  if (!visitor) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Enter your name and the session code first.",
    })
  }
  return next({ ctx: { visitor } })
})

export const studentProcedure = ciputraProcedure.use(async ({ next }) => {
  const student = await getStudent()
  if (!student) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Join your team first.",
    })
  }
  return next({ ctx: { student } })
})

export const presenterProcedure = ciputraProcedure.use(async ({ next }) => {
  const presenter = await getPresenter()
  if (!presenter) throw new TRPCError({ code: "UNAUTHORIZED" })
  return next({ ctx: { presenter } })
})

export const judgeProcedure = ciputraProcedure.use(async ({ next }) => {
  const judge = await getStaff()
  if (!judge) throw new TRPCError({ code: "UNAUTHORIZED" })
  return next({ ctx: { judge } })
})
