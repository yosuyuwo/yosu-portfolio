import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { JOIN_PATH, STUDENT_HOME_PATH } from "@/lib/ciputra/presenter"
import { getVisitor } from "@/server/ciputra/viewer"

import { WelcomeShell } from "../_components/welcome-shell"
import { TeamStep } from "./_components/team-step"

export const metadata: Metadata = { title: "Your team" }

export default async function TeamPage() {
  const visitor = await getVisitor()
  if (!visitor) redirect(JOIN_PATH)
  if (visitor.team) redirect(STUDENT_HOME_PATH)

  const firstName = visitor.name.split(/\s+/)[0]

  return (
    <WelcomeShell
      title={`Hi ${firstName}, find your team`}
      description="Pick the team your friends made, or start a new one."
    >
      <TeamStep />
    </WelcomeShell>
  )
}
