import { redirect } from "next/navigation"

import { STUDENT_HOME_PATH, TEAM_PATH } from "@/lib/ciputra/presenter"
import { getVisitor } from "@/server/ciputra/viewer"

import { JoinForm } from "./_components/join-form"
import { WelcomeShell } from "./_components/welcome-shell"

export default async function JoinPage() {
  const visitor = await getVisitor()
  if (visitor) redirect(visitor.team ? STUDENT_HOME_PATH : TEAM_PATH)

  return (
    <WelcomeShell
      title={
        <>
          Welcome, <span className="text-brand">future founder</span>!
        </>
      }
      description="Enter your details and let's build a company"
    >
      <JoinForm />
    </WelcomeShell>
  )
}
