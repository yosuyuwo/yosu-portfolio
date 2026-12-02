import "server-only"

import { redirect } from "next/navigation"

import { getAppViewer, type AppViewer } from "@/server/ciputra/viewer"

const HACKATHON_PATH = "/hackathon"

export async function requireViewer(kind: AppViewer["kind"]): Promise<void> {
  const viewer = await getAppViewer()
  if (viewer?.kind !== kind) redirect(HACKATHON_PATH)
}
