import Link from "next/link"

import { STUDENT_HOME_PATH } from "@/lib/ciputra/presenter"

export default function StudentNotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-1 flex-col justify-center gap-4">
      <h1 className="font-serif text-4xl font-normal tracking-[-0.025em]">
        This page doesn&apos;t exist
      </h1>
      <p className="text-muted-foreground">
        Head back to the class and pick up where you left off.
      </p>
      <Link
        href={STUDENT_HOME_PATH}
        className="font-medium text-brand underline-offset-4 hover:underline"
      >
        Go to the material
      </Link>
    </div>
  )
}
