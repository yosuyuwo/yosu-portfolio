import type { Metadata } from "next"

import { PRESENTER_HOME_PATH } from "@/lib/ciputra/presenter"
import { getStaff } from "@/server/ciputra/viewer"

import { PageHeader } from "../../../../_components/page-header"
import { ADMIN_PAGES } from "../../_lib/admin-pages"
import { SubmissionList } from "./_components/submission-list"

export const metadata: Metadata = { title: ADMIN_PAGES.submissions.title }

export default async function SubmissionsPage() {
  const staff = await getStaff()
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={ADMIN_PAGES.submissions.title}
        description={ADMIN_PAGES.submissions.description}
        back={
          staff?.role === "admin"
            ? { href: `${PRESENTER_HOME_PATH}/pitch`, label: "Pitch" }
            : undefined
        }
      />
      <SubmissionList />
    </div>
  )
}
