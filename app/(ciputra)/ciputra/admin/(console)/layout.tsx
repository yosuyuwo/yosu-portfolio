import { redirect } from "next/navigation"
import type { ReactNode } from "react"

import { PRESENTER_LOGIN_PATH } from "@/lib/ciputra/presenter"
import { requireRequestSite } from "@/server/ciputra/site"
import { getStaff } from "@/server/ciputra/viewer"

import { LiveSync } from "../../_components/live-sync"

export default async function PresenterConsoleLayout({
  children,
}: {
  children: ReactNode
}) {
  if (!(await getStaff())) redirect(PRESENTER_LOGIN_PATH)
  const site = await requireRequestSite()

  return (
    <>
      <LiveSync site={site} isPresenter />
      {children}
    </>
  )
}
