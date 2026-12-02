import "server-only"

import { createHash, randomBytes } from "node:crypto"

import { cookies, headers } from "next/headers"
import { cache } from "react"

import {
  isStaffRole,
  STUDENT_COOKIE,
  type StaffRole,
} from "@/lib/ciputra/presenter"

import { getAuth } from "./auth"
import { getCiputraDb } from "./db"
import type { TeamRow } from "./database.types"

const DEVICE_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 14

export type Presenter = { id: string; name: string }
export type Staff = Presenter & { role: StaffRole }

type TeamSummary = Pick<TeamRow, "id" | "name" | "mascot">

export type Visitor = {
  id: string
  name: string
  color: string
  sessionCode: string | null
  team: TeamSummary | null
}

export type Student = Visitor & { team: TeamSummary }

export const getStaff = cache(async (): Promise<Staff | null> => {
  const requestHeaders = await headers()
  const session = await getAuth().api.getSession({
    headers: requestHeaders,
  })
  const role = session?.user.role
  if (!session || !isStaffRole(role)) return null
  return { id: session.user.id, name: session.user.name, role }
})

export const getPresenter = cache(async (): Promise<Presenter | null> => {
  const staff = await getStaff()
  return staff?.role === "admin" ? { id: staff.id, name: staff.name } : null
})

export function hashDeviceToken(token: string): string {
  return createHash("sha256").update(token).digest("hex")
}

export function createDeviceToken(): string {
  return randomBytes(32).toString("base64url")
}

export async function setDeviceCookie(token: string): Promise<void> {
  const store = await cookies()
  store.set(STUDENT_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: DEVICE_COOKIE_MAX_AGE_SECONDS,
  })
}

export async function clearDeviceCookie(): Promise<void> {
  const store = await cookies()
  store.delete(STUDENT_COOKIE)
}

export const getVisitor = cache(async (): Promise<Visitor | null> => {
  const token = (await cookies()).get(STUDENT_COOKIE)?.value
  if (!token) return null

  const db = getCiputraDb()
  const { data: student, error } = await db
    .from("ciputra_students")
    .select("*")
    .eq("token_hash", hashDeviceToken(token))
    .maybeSingle()
  if (error) throw new Error(`Could not load student: ${error.message}`)
  if (!student) return null

  const visitor = {
    id: student.id,
    name: student.name,
    color: student.color,
    sessionCode: student.session_code,
  }
  if (!student.team_id) return { ...visitor, team: null }

  const { data: team, error: teamError } = await db
    .from("ciputra_teams")
    .select("id, name, mascot")
    .eq("id", student.team_id)
    .maybeSingle()
  if (teamError) throw new Error(`Could not load team: ${teamError.message}`)
  return { ...visitor, team }
})

export async function getStudent(): Promise<Student | null> {
  const visitor = await getVisitor()
  return visitor?.team ? { ...visitor, team: visitor.team } : null
}

export type AppViewer =
  { kind: "student"; student: Student } | { kind: "judge"; judge: Staff }

// staff browse the student app as judges, without a team
export const getAppViewer = cache(async (): Promise<AppViewer | null> => {
  const student = await getStudent()
  if (student) return { kind: "student", student }
  const staff = await getStaff()
  return staff ? { kind: "judge", judge: staff } : null
})
