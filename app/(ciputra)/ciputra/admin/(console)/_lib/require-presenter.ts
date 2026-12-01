import "server-only"

import { redirect } from "next/navigation"

import { JUDGING_PATH, PRESENTER_LOGIN_PATH } from "@/lib/ciputra/presenter"
import { getStaff } from "@/server/ciputra/viewer"

export async function requirePresenter(): Promise<void> {
  const staff = await getStaff()
  if (!staff) redirect(PRESENTER_LOGIN_PATH)
  if (staff.role !== "admin") redirect(JUDGING_PATH)
}
