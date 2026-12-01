import type { Metadata } from "next"

import { ADMIN_PAGES } from "../_lib/admin-pages"

import { PageHeader } from "../../../_components/page-header"
import { PresenterConsole } from "../_components/presenter-console"
import { requirePresenter } from "../_lib/require-presenter"

export const metadata: Metadata = { title: ADMIN_PAGES.slides.title }

export default async function AdminSlidesPage() {
  await requirePresenter()
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={ADMIN_PAGES.slides.title}
        description={ADMIN_PAGES.slides.description}
      />
      <PresenterConsole />
    </div>
  )
}
