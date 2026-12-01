"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useTRPC } from "@/lib/trpc/client"

import { PendingButton } from "../../../_components/pending-button"
import { PendingFieldset } from "../../../_components/pending-fieldset"
import { errorMessage } from "../../../_lib/errors"

const STUDENT_NAME_MAX = 40
const NO_TEAM = "none"

export type EditableStudent = {
  id: string
  name: string
  teamId: string | null
}

type Props = {
  student: EditableStudent | null
  teams: readonly { id: string; name: string }[]
  onClose: () => void
}

export function StudentEditDialog({ student, teams, onClose }: Props) {
  return (
    <Dialog open={Boolean(student)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        {student && (
          <StudentEditForm
            key={student.id}
            student={student}
            teams={teams}
            onDone={onClose}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

function StudentEditForm({
  student,
  teams,
  onDone,
}: {
  student: EditableStudent
  teams: Props["teams"]
  onDone: () => void
}) {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const [name, setName] = useState(student.name)
  const [teamId, setTeamId] = useState(student.teamId ?? NO_TEAM)
  const [isConfirmingRemove, setIsConfirmingRemove] = useState(false)
  const callbacks = {
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: trpc.ciputra.teams.pathKey(),
      })
      onDone()
    },
    onError: (error: unknown) => toast.error(errorMessage(error)),
  }
  const update = useMutation(
    trpc.ciputra.teams.updateStudent.mutationOptions(callbacks)
  )
  const remove = useMutation(
    trpc.ciputra.teams.removeStudent.mutationOptions(callbacks)
  )
  const isBusy = update.isPending || remove.isPending
  const items = [
    { value: NO_TEAM, label: "No team" },
    ...teams.map((team) => ({ value: team.id, label: team.name })),
  ]

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault()
        if (!name.trim()) return
        update.mutate({
          id: student.id,
          name: name.trim(),
          teamId: teamId === NO_TEAM ? null : teamId,
        })
      }}
    >
      <DialogHeader>
        <DialogTitle>Edit student</DialogTitle>
      </DialogHeader>
      <PendingFieldset isPending={isBusy}>
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input
            value={name}
            maxLength={STUDENT_NAME_MAX}
            placeholder="e.g. Rina"
            onChange={(event) => setName(event.target.value)}
          />
        </Field>
        <Field>
          <FieldLabel>Team</FieldLabel>
          <Select
            items={items}
            value={teamId}
            onValueChange={(next) => setTeamId(next ?? NO_TEAM)}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <DialogFooter className="sm:justify-between">
          {isConfirmingRemove ? (
            <PendingButton
              type="button"
              variant="destructive"
              isPending={remove.isPending}
              onClick={() => remove.mutate({ id: student.id })}
            >
              Remove {student.name} and their votes
            </PendingButton>
          ) : (
            <Button
              type="button"
              variant="ghost"
              className="text-destructive"
              onClick={() => setIsConfirmingRemove(true)}
            >
              Remove student
            </Button>
          )}
          <div className="flex gap-2">
            <Button type="button" variant="ghost" onClick={onDone}>
              Cancel
            </Button>
            <PendingButton
              type="submit"
              disabled={!name.trim()}
              isPending={update.isPending}
              pendingLabel="Saving…"
            >
              Save
            </PendingButton>
          </div>
        </DialogFooter>
      </PendingFieldset>
    </form>
  )
}
