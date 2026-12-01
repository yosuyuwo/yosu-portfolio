import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type Props = {
  title: string
  action?: ReactNode
  children: ReactNode
  className?: string
}

export function Panel({ title, action, children, className }: Props) {
  return (
    <section
      className={cn(
        "flex flex-col gap-4 rounded-2xl border bg-card p-5",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-serif text-xl font-normal tracking-[-0.025em]">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}
