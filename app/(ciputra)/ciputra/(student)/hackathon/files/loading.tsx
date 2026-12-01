import { Skeleton } from "@/components/ui/skeleton"

import { FileListSkeleton } from "./_components/team-files"

export default function Loading() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Skeleton className="h-10 w-1/2 max-w-sm" />
        <Skeleton className="h-4 w-full max-w-xl" />
      </div>
      <FileListSkeleton />
    </div>
  )
}
