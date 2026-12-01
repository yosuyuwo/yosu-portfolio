import type { Metadata } from "next"

import { ADMIN_PAGES } from "../../_lib/admin-pages"

import { PageHeader } from "../../../../_components/page-header"
import { PitchView } from "../../_components/pitch-view"
import { requirePresenter } from "../../_lib/require-presenter"
import { siteHost } from "../../_lib/site-host"

export const metadata: Metadata = { title: ADMIN_PAGES.pitch.title }

export default async function AdminPitchPage() {
  await requirePresenter()
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={ADMIN_PAGES.pitch.title}
        description={ADMIN_PAGES.pitch.description}
      />
      <PitchView siteHost={await siteHost()} />
    </div>
  )
}
