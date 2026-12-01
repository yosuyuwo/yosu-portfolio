import { Skeleton } from "@/components/ui/skeleton"

import { AdminPageSkeleton } from "../../_components/admin-page-skeleton"

export default function Loading() {
  return (
    <AdminPageSkeleton page="submissions">
      <Skeleton className="h-96 w-full rounded-2xl" aria-busy />
    </AdminPageSkeleton>
  )
}
