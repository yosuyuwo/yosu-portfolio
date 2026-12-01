import type { Metadata } from "next"

import { ADMIN_PAGES } from "../../_lib/admin-pages"

import { PageHeader } from "../../../../_components/page-header"
import { ResultsPageView } from "../../_components/results-page-view"
import { requirePresenter } from "../../_lib/require-presenter"
import { siteHost } from "../../_lib/site-host"

export const metadata: Metadata = { title: ADMIN_PAGES.results.title }

export default async function AdminResultsPage() {
  await requirePresenter()
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={ADMIN_PAGES.results.title}
        description={ADMIN_PAGES.results.description}
      />
      <ResultsPageView siteHost={await siteHost()} />
    </div>
  )
}
