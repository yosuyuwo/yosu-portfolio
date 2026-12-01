import type { ReactNode } from "react"

import { PageHeader } from "../../../_components/page-header"
import { ADMIN_PAGES, type AdminPage } from "../_lib/admin-pages"
import { ScreenPageSkeleton } from "./screen-page"

type Props = {
  page: AdminPage
  children?: ReactNode
}

export function AdminPageSkeleton({ page, children }: Props) {
  const { title, description } = ADMIN_PAGES[page]
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={title} description={description} />
      {children ?? <ScreenPageSkeleton />}
    </div>
  )
}
