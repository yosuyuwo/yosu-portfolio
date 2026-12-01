import Link from "next/link"
import { redirect } from "next/navigation"
import type { ReactNode } from "react"

import {
  JOIN_PATH,
  STUDENT_HOME_PATH,
  TEAM_PATH,
} from "@/lib/ciputra/presenter"
import { requireRequestSite } from "@/server/ciputra/site"
import { getVisitor } from "@/server/ciputra/viewer"

import { BRAND_LOCKUP_LABEL, BrandLockup } from "../_components/brand-lockup"
import { LiveSync } from "../_components/live-sync"
import { ThemeButton } from "../_components/theme-button"
import { PhaseBanner } from "./_components/phase-banner"
import { StudentNav } from "./_components/student-nav"
import { UserMenu } from "./_components/user-menu"

export default async function StudentLayout({
  children,
}: {
  children: ReactNode
}) {
  const visitor = await getVisitor()
  if (!visitor) redirect(JOIN_PATH)
  if (!visitor.team) redirect(TEAM_PATH)
  const student = { ...visitor, team: visitor.team }
  const site = await requireRequestSite()

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip [--bottom-nav:0rem] has-[[data-bottom-nav]]:[--bottom-nav:4rem]">
      <LiveSync site={site} teamId={student.team.id} />
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
        <PhaseBanner />
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 md:px-8">
          <div className="flex items-center gap-3">
            <Link
              href={STUDENT_HOME_PATH}
              aria-label={BRAND_LOCKUP_LABEL}
              className="squircle outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <BrandLockup />
            </Link>
            <StudentNav variant="top" />
          </div>
          <div className="flex items-center gap-2">
            <ThemeButton />
            <UserMenu student={student} />
          </div>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-6 pb-[calc(var(--bottom-nav)+3rem+env(safe-area-inset-bottom))] md:px-8 md:pb-12">
        {children}
      </main>
      <StudentNav variant="bottom" />
    </div>
  )
}
