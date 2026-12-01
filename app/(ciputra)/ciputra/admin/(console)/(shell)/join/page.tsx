import type { Metadata } from "next"

import { ADMIN_PAGES } from "../../_lib/admin-pages"

import { PageHeader } from "../../../../_components/page-header"
import { JoinView } from "../../_components/join-view"
import { requirePresenter } from "../../_lib/require-presenter"
import { siteHost } from "../../_lib/site-host"

export const metadata: Metadata = { title: ADMIN_PAGES.join.title }

export default async function AdminJoinPage() {
  await requirePresenter()
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={ADMIN_PAGES.join.title}
        description={ADMIN_PAGES.join.description}
      />
      <JoinView siteHost={await siteHost()} />
    </div>
  )
}
