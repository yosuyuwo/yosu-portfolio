import { Download } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Props = {
  title: string
  description: ReactNode
  children: ReactNode
}

export function DownloadCard({ title, description, children }: Props) {
  return (
    <section className="flex flex-col gap-4 squircle-lg border bg-card p-6">
      <div className="flex flex-col gap-1">
        <h2 className="font-serif text-2xl font-normal tracking-[-0.025em]">
          {title}
        </h2>
        <div className="text-sm text-pretty text-muted-foreground">
          {description}
        </div>
      </div>
      <div className="mt-auto flex flex-wrap gap-2">{children}</div>
    </section>
  )
}

type LinkProps = {
  href: string
  children: ReactNode
  variant?: "default" | "outline"
}

export function DownloadLink({
  href,
  children,
  variant = "default",
}: LinkProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants({ variant }))}
    >
      <Download /> {children}
    </Link>
  )
}
