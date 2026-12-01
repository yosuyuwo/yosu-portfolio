"use client"

import { Download } from "lucide-react"
import { useEffect, type ReactNode } from "react"

import { Button } from "@/components/ui/button"

type Props = {
  title: string
  children?: ReactNode
}

export function PrintToolbar({ title, children }: Props) {
  useEffect(() => {
    // printed handouts stay light whatever theme the reader browses in
    const root = document.documentElement
    const wasDark = root.classList.contains("dark")
    root.classList.remove("dark")
    return () => {
      if (wasDark) root.classList.add("dark")
    }
  }, [])

  return (
    <div className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur print:hidden">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 px-6 py-3">
        <p className="font-medium">{title}</p>
        {children}
        <p className="ml-auto hidden text-sm text-muted-foreground md:block">
          Pick &ldquo;Save as PDF&rdquo; in the print dialog.
        </p>
        <Button type="button" onClick={() => window.print()}>
          <Download /> Save as PDF
        </Button>
      </div>
    </div>
  )
}
