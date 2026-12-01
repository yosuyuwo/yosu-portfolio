"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { toast } from "sonner"

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { PURGE_CONFIRMATION } from "@/lib/ciputra/schemas"
import { useTRPC } from "@/lib/trpc/client"

import { PendingButton } from "../../../_components/pending-button"
import { PendingFieldset } from "../../../_components/pending-fieldset"
import { errorMessage } from "../../../_lib/errors"
import { Panel } from "./panel"

export function DangerZone() {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const [confirm, setConfirm] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const purge = useMutation(
    trpc.ciputra.teams.purge.mutationOptions({
      onSuccess: ({ removedFiles }) => {
        toast.success(
          `All session data deleted, including ${removedFiles} uploaded files.`
        )
        setIsOpen(false)
        setConfirm("")
        void queryClient.invalidateQueries({ queryKey: trpc.ciputra.pathKey() })
      },
      onError: (error) => toast.error(errorMessage(error)),
    })
  )

  return (
    <Panel title="After the class" className="border-destructive/30">
      <p className="text-sm text-muted-foreground">
        Deletes every team, student name, vote, note, submission and uploaded
        file. The slides stay.
      </p>
      <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
        <AlertDialogTrigger
          render={
            <Button
              type="button"
              variant="destructive"
              className="self-start"
            />
          }
        >
          Delete all session data
        </AlertDialogTrigger>
        <AlertDialogContent>
          <form
            className="flex flex-col gap-5"
            onSubmit={(event) => {
              event.preventDefault()
              if (confirm === PURGE_CONFIRMATION)
                purge.mutate({ confirm: PURGE_CONFIRMATION })
            }}
          >
            <AlertDialogHeader>
              <AlertDialogTitle>
                Delete everything from this session?
              </AlertDialogTitle>
              <AlertDialogDescription>
                This can&apos;t be undone. Download any submissions you want to
                keep first.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <PendingFieldset isPending={purge.isPending}>
              <Field>
                <FieldLabel htmlFor="purge-confirm">
                  Type {PURGE_CONFIRMATION} to confirm
                </FieldLabel>
                <Input
                  id="purge-confirm"
                  autoComplete="off"
                  placeholder={PURGE_CONFIRMATION}
                  value={confirm}
                  onChange={(event) => setConfirm(event.target.value)}
                />
              </Field>
              <AlertDialogFooter>
                <AlertDialogCancel type="button">Cancel</AlertDialogCancel>
                <PendingButton
                  type="submit"
                  variant="destructive"
                  disabled={confirm !== PURGE_CONFIRMATION}
                  isPending={purge.isPending}
                  pendingLabel="Deleting…"
                >
                  Delete everything
                </PendingButton>
              </AlertDialogFooter>
            </PendingFieldset>
          </form>
        </AlertDialogContent>
      </AlertDialog>
    </Panel>
  )
}
