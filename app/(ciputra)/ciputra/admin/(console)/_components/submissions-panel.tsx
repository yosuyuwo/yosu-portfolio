"use client"

import { useMutation } from "@tanstack/react-query"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { JUDGING_PATH } from "@/lib/ciputra/presenter"
import { useTRPC } from "@/lib/trpc/client"

import { usePresenterRefresh } from "../_hooks/use-presenter-action"
import { Panel } from "./panel"

export function SubmissionsPanel({ isOpen }: { isOpen: boolean }) {
  const trpc = useTRPC()
  const setOpen = useMutation(
    trpc.ciputra.presenter.setSubmissionsOpen.mutationOptions(
      usePresenterRefresh()
    )
  )

  return (
    <Panel
      title="Submissions"
      action={
        <Link
          href={JUDGING_PATH}
          className="inline-flex items-center gap-1 text-sm text-brand hover:underline"
        >
          Score teams <ArrowRight className="size-3.5" />
        </Link>
      }
    >
      <div className="flex items-center gap-3">
        <Switch
          id="submissions-open"
          checked={setOpen.isPending ? setOpen.variables.value : isOpen}
          disabled={setOpen.isPending}
          onCheckedChange={(checked) => setOpen.mutate({ value: checked })}
        />
        <Label htmlFor="submissions-open">Teams can still submit</Label>
      </div>
    </Panel>
  )
}
