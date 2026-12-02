import Link from "next/link"
import { redirect } from "next/navigation"
import type { ReactNode } from "react"

import {
  JOIN_PATH,
  STUDENT_HOME_PATH,
  TEAM_PATH,
} from "@/lib/ciputra/presenter"
import { getAppViewer, getVisitor } from "@/server/ciputra/viewer"

import { BRAND_LOCKUP_LABEL, BrandLockup } from "../_components/brand-lockup"
import { LiveSync } from "../_components/live-sync"
import { ThemeButton } from "../_components/theme-button"
import { JudgeMenu } from "./_components/judge-menu"
import { PhaseBanner } from "./_components/phase-banner"
import { StickyHeader } from "./_components/sticky-header"
import { StudentNav } from "./_components/student-nav"
import { UserMenu } from "./_components/user-menu"

export default async function StudentLayout({
  children,
}: {
  children: ReactNode
}) {
  const viewer = await getAppViewer()
  if (!viewer) redirect((await getVisitor()) ? TEAM_PATH : JOIN_PATH)
  const isJudge = viewer.kind === "judge"

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip [--bottom-nav:0rem] has-[[data-bottom-nav]]:[--bottom-nav:4rem]">
      <LiveSync teamId={isJudge ? undefined : viewer.student.team.id} />
      <StickyHeader className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
        <PhaseBanner isJudge={isJudge} />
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
            {isJudge ? (
              <JudgeMenu name={viewer.judge.name} />
            ) : (
              <UserMenu student={viewer.student} />
            )}
          </div>
        </div>
      </StickyHeader>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-6 pb-[calc(var(--bottom-nav)+3rem+env(safe-area-inset-bottom))] md:px-8 md:pb-12">
        {children}
      </main>
      <StudentNav variant="bottom" />
    </div>
  )
}
