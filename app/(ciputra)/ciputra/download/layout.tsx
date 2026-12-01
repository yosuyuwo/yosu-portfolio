import type { ReactNode } from "react"

const PRINT_COLORS =
  "html{print-color-adjust:exact;-webkit-print-color-adjust:exact}"

export default function DownloadLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <style>{PRINT_COLORS}</style>
      {children}
    </div>
  )
}
