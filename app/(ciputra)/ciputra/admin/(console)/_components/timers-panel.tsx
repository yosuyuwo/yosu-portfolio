"use client"

import { useMutation, useQuery } from "@tanstack/react-query"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { toSlideTone } from "@/lib/ciputra/deck"
import { useTRPC } from "@/lib/trpc/client"
import { cn } from "@/lib/utils"

import { SLIDE_TONE_CLASS } from "../../../_lib/slide-tone"
import { PendingButton } from "../../../_components/pending-button"
import { usePresenterRefresh } from "../_hooks/use-presenter-action"
import { IconAction } from "./icon-action"
import { Panel } from "./panel"
import { QuickTimerForm } from "./quick-timer-form"
import { TimerDialog, TONE_LABELS, type TimerValues } from "./timer-dialog"

type Editing = { id: string; values: TimerValues } | "new" | null

export function TimersPanel({ pickedLabel }: { pickedLabel: string | null }) {
  const trpc = useTRPC()
  const refresh = usePresenterRefresh()
  const [editing, setEditing] = useState<Editing>(null)
  const close = () => setEditing(null)
  const afterSave = {
    ...refresh,
    onSuccess: () => {
      close()
      void refresh.onSuccess()
    },
  }
  const timers = useQuery(trpc.ciputra.prep.timers.queryOptions())
  const pick = useMutation(trpc.ciputra.prep.pickTimer.mutationOptions(refresh))
  const remove = useMutation(
    trpc.ciputra.prep.deleteTimer.mutationOptions(refresh)
  )
  const update = useMutation(
    trpc.ciputra.prep.updateTimer.mutationOptions(afterSave)
  )
  const create = useMutation(
    trpc.ciputra.prep.createTimer.mutationOptions(afterSave)
  )
  const quickCreate = useMutation(
    trpc.ciputra.prep.createTimer.mutationOptions(refresh)
  )

  return (
    <Panel
      title="Timers"
      action={
        <Button type="button" size="sm" onClick={() => setEditing("new")}>
          <Plus /> New
        </Button>
      }
    >
      <ul className="flex flex-col divide-y">
        {(timers.data ?? []).map((timer) => {
          const values: TimerValues = {
            label: timer.label,
            subtitle: timer.subtitle,
            minutes: timer.minutes,
            tone: toSlideTone(timer.tone, "brand"),
          }
          const isPicking =
            pick.isPending && pick.variables.timerId === timer.id
          const isDeleting =
            remove.isPending && remove.variables.id === timer.id
          return (
            <li key={timer.id} className="flex items-center gap-1.5 py-2">
              <span
                aria-label={TONE_LABELS[values.tone]}
                className={cn(
                  "size-4 shrink-0 squircle bg-background ring-1 ring-foreground/15",
                  SLIDE_TONE_CLASS[values.tone]
                )}
              />
              <span className="ml-1 min-w-0 flex-1 truncate font-medium">
                {timer.label}
              </span>
              <span className="mr-1 text-sm text-muted-foreground tabular-nums">
                {timer.minutes} min
              </span>
              <PendingButton
                type="button"
                size="sm"
                variant={pickedLabel === timer.label ? "secondary" : "default"}
                disabled={pick.isPending}
                isPending={isPicking}
                onClick={() => pick.mutate({ timerId: timer.id })}
              >
                Pick
              </PendingButton>
              <IconAction
                label={`Edit ${timer.label}`}
                onClick={() => setEditing({ id: timer.id, values })}
              >
                <Pencil />
              </IconAction>
              <IconAction
                label={`Delete ${timer.label}`}
                disabled={remove.isPending}
                onClick={() => remove.mutate({ id: timer.id })}
              >
                {isDeleting ? <Spinner /> : <Trash2 />}
              </IconAction>
            </li>
          )
        })}
      </ul>
      <div className="flex flex-col gap-2 border-t pt-4">
        <p className="text-sm text-muted-foreground">
          Quick add, in green with no subtitle. Edit it later for more.
        </p>
        <QuickTimerForm
          submitLabel={
            <>
              <Plus /> Add
            </>
          }
          isPending={quickCreate.isPending}
          onSubmit={(values) => quickCreate.mutate(values)}
        />
      </div>
      <TimerDialog
        isOpen={editing !== null}
        initial={editing && editing !== "new" ? editing.values : undefined}
        isPending={create.isPending || update.isPending}
        onClose={close}
        onSubmit={(values) =>
          editing && editing !== "new"
            ? update.mutate({ id: editing.id, ...values })
            : create.mutate(values)
        }
      />
    </Panel>
  )
}
