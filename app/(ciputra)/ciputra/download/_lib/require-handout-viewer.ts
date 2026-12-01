import "server-only"

import { redirect } from "next/navigation"

import { JOIN_PATH } from "@/lib/ciputra/presenter"
import { getStaff, getVisitor } from "@/server/ciputra/viewer"

export type HandoutViewer =
  { kind: "staff" } | { kind: "student"; teamId: string | null }

export async function requireHandoutViewer(): Promise<HandoutViewer> {
  const staff = await getStaff()
  if (staff) return { kind: "staff" }
  const visitor = await getVisitor()
  if (!visitor) redirect(JOIN_PATH)
  return { kind: "student", teamId: visitor.team?.id ?? null }
}
