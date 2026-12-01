"use client"

import { Check, Copy, Download } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { toast } from "sonner"

import { Button, buttonVariants } from "@/components/ui/button"
import type { HandoutSkill } from "@/lib/ciputra/skills"

const COPIED_RESET_MS = 2000

export function SkillCard({ skill }: { skill: HandoutSkill }) {
  const [isCopied, setIsCopied] = useState(false)

  useEffect(() => {
    if (!isCopied) return
    const id = setTimeout(() => setIsCopied(false), COPIED_RESET_MS)
    return () => clearTimeout(id)
  }, [isCopied])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(skill.text)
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
            {skill.name}
          </h3>
          <p className="text-sm text-pretty text-muted-foreground">
            {skill.use}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap justify-end gap-2">
          {skill.downloadHref && (
            <Link
              href={skill.downloadHref}
              className={buttonVariants({ variant: "outline" })}
            >
              <Download />
              Download
            </Link>
          )}
          <Button type="button" variant="outline" onClick={handleCopy}>
            {isCopied ? <Check /> : <Copy />}
            {isCopied ? "Copied" : "Copy"}
          </Button>
        </div>
      </div>
      <pre className="max-h-72 overflow-auto squircle bg-muted p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap">
        {skill.text}
      </pre>
    </section>
  )
}
