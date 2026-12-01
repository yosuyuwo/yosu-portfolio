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
import { isMascot, type Mascot } from "@/lib/ciputra/identity"
import { useTRPC } from "@/lib/trpc/client"

import { MascotPicker } from "../../../_components/mascot-picker"
import { PendingButton } from "../../../_components/pending-button"
import { PendingFieldset } from "../../../_components/pending-fieldset"
import { errorMessage } from "../../../_lib/errors"

const TEAM_NAME_MAX = 40

export type EditableTeam = { id: string; name: string; mascot: string | null }

type Props = {
  team: EditableTeam | null
  takenMascots: readonly string[]
  onClose: () => void
}

export function TeamEditDialog({ team, takenMascots, onClose }: Props) {
  return (
    <Dialog open={Boolean(team)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-lg">
        {team && (
          <TeamEditForm
            key={team.id}
            team={team}
            takenMascots={takenMascots.filter((m) => m !== team.mascot)}
            onDone={onClose}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

function TeamEditForm({
  team,
  takenMascots,
  onDone,
}: {
  team: EditableTeam
  takenMascots: readonly string[]
  onDone: () => void
}) {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const [name, setName] = useState(team.name)
  const [mascot, setMascot] = useState<Mascot | null>(
    team.mascot && isMascot(team.mascot) ? team.mascot : null
  )
  const update = useMutation(
    trpc.ciputra.teams.update.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: trpc.ciputra.teams.pathKey(),
        })
        onDone()
      },
      onError: (error) => toast.error(errorMessage(error)),
    })
  )

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault()
        if (name.trim())
          update.mutate({ id: team.id, name: name.trim(), mascot })
      }}
    >
      <DialogHeader>
        <DialogTitle>Edit team</DialogTitle>
      </DialogHeader>
      <PendingFieldset isPending={update.isPending}>
        <Field>
          <FieldLabel>Team name</FieldLabel>
          <Input
            value={name}
            maxLength={TEAM_NAME_MAX}
            placeholder="e.g. Team 1"
            onChange={(event) => setName(event.target.value)}
          />
        </Field>
        <MascotPicker
          value={mascot}
          taken={takenMascots}
          onChange={setMascot}
        />
        <DialogFooter>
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
        </DialogFooter>
      </PendingFieldset>
    </form>
  )
}
