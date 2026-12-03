import type { Metadata } from "next"

import { PageHeader } from "../../../../_components/page-header"
import { ADMIN_PAGES } from "../../_lib/admin-pages"
import { StudentPageList } from "./_components/student-page-list"

export const metadata: Metadata = { title: ADMIN_PAGES.submissions.title }

export default function SubmissionsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={ADMIN_PAGES.submissions.title}
        description={ADMIN_PAGES.submissions.description}
      />
      <StudentPageList />
    </div>
  )
}
