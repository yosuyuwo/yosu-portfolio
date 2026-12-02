"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"

const COPIED_RESET_MS = 2000

type CopyItem = { name: string; use: string; text: string }

export function CopyCard({ item }: { item: CopyItem }) {
  const [isCopied, setIsCopied] = useState(false)

  useEffect(() => {
    if (!isCopied) return
    const id = setTimeout(() => setIsCopied(false), COPIED_RESET_MS)
    return () => clearTimeout(id)
  }, [isCopied])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.text)
      setIsCopied(true)
    } catch {
      toast.error("Couldn't copy. Select the text and copy it by hand.")
    }
  }

  return (
    <section className="flex flex-col gap-4 squircle-lg border bg-card p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="font-serif text-2xl font-normal tracking-[-0.025em]">
            {item.name}
          </h3>
          <p className="text-sm text-pretty text-muted-foreground">
            {item.use}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap justify-end gap-2">
          <Button type="button" variant="outline" onClick={handleCopy}>
            {isCopied ? <Check /> : <Copy />}
            {isCopied ? "Copied" : "Copy"}
          </Button>
        </div>
      </div>
      <pre className="max-h-72 overflow-auto squircle bg-muted p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap">
        {item.text}
      </pre>
    </section>
  )
}
