import "server-only"

import { redirect } from "next/navigation"

import { STUDENT_HOME_PATH } from "@/lib/ciputra/presenter"
import { getAppViewer, type AppViewer } from "@/server/ciputra/viewer"

export async function requireViewer(kind: AppViewer["kind"]): Promise<void> {
  const viewer = await getAppViewer()
  if (viewer?.kind !== kind) redirect(STUDENT_HOME_PATH)
}
