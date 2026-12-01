import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

type Props = {
  title: ReactNode
  description?: ReactNode
  back?: { href: string; label: string }
}

export function PageHeader({ title, description, back }: Props) {
  return (
    <header className="flex flex-col gap-2">
      {back && (
        <Link
          href={back.href}
          className="-ml-1 inline-flex items-center gap-1 self-start text-sm text-muted-foreground transition-colors duration-fast hover:text-foreground"
        >
          <ChevronLeft className="size-4" /> {back.label}
        </Link>
      )}
      <h1 className="font-serif text-3xl leading-tight font-normal tracking-[-0.025em] text-balance md:text-4xl">
        {title}
      </h1>
      {description && (
        <div className="text-sm text-pretty text-muted-foreground">
          {description}
        </div>
      )}
    </header>
  )
}
