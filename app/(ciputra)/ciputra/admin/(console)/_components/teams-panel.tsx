"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Pencil, Plus, Trash2 } from "lucide-react"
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
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useTRPC } from "@/lib/trpc/client"

import { Mascot } from "../../../_components/mascot"
import { PendingButton } from "../../../_components/pending-button"
import { PendingFieldset } from "../../../_components/pending-fieldset"
import { StudentAvatar } from "../../../_components/student-avatar"
import { errorMessage } from "../../../_lib/errors"
import { LIVE_QUERY_OPTIONS } from "../../../_lib/live-query"
import { IconAction } from "./icon-action"
import { Panel } from "./panel"
import { StudentEditDialog, type EditableStudent } from "./student-edit-dialog"
import { TeamEditDialog, type EditableTeam } from "./team-edit-dialog"

type Member = { id: string; name: string; color: string }

function MemberChips({
  members,
  onEdit,
}: {
  members: readonly Member[]
  onEdit: (member: Member) => void
}) {
  return (
    <ul className="mt-2 flex flex-wrap gap-1.5">
      {members.map((member) => (
        <li key={member.id}>
          <button
            type="button"
            onClick={() => onEdit(member)}
            className="flex items-center gap-1.5 squircle border py-0.5 pr-2 pl-0.5 text-xs transition-[background-color,border-color] duration-fast hover:border-foreground/30 hover:bg-muted"
          >
            <StudentAvatar
              name={member.name}
              color={member.color}
              className="size-5 text-[9px]"
            />
            {member.name}
          </button>
        </li>
      ))}
    </ul>
  )
}

export function TeamsPanel() {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const [name, setName] = useState("")
  const [pendingDelete, setPendingDelete] = useState<{
    id: string
    name: string
  } | null>(null)
  const [editingTeam, setEditingTeam] = useState<EditableTeam | null>(null)
  const [editingStudent, setEditingStudent] = useState<EditableStudent | null>(
    null
  )
  const teams = useQuery({
    ...trpc.ciputra.teams.list.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })
  const unassigned = useQuery({
    ...trpc.ciputra.teams.unassigned.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })
  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: trpc.ciputra.teams.pathKey() })
  const create = useMutation(
    trpc.ciputra.teams.create.mutationOptions({
      onSuccess: () => {
        setName("")
        void refresh()
      },
      onError: (error) => toast.error(errorMessage(error)),
    })
  )
  const remove = useMutation(
    trpc.ciputra.teams.remove.mutationOptions({
      onSuccess: () => {
        toast.success("Team removed")
        return refresh()
      },
      onError: (error) => toast.error(errorMessage(error)),
    })
  )

  return (
    <Panel title="Teams">
      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          if (name.trim()) create.mutate({ name: name.trim() })
        }}
      >
        <PendingFieldset isPending={create.isPending}>
          <Input
            aria-label="New team name"
            placeholder="e.g. Team 1"
            maxLength={40}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <PendingButton
            type="submit"
            disabled={!name.trim()}
            isPending={create.isPending}
          >
            <Plus /> Add
          </PendingButton>
        </PendingFieldset>
      </form>
      <ul className="flex flex-col gap-2">
        {(teams.data ?? []).map((team) => (
          <li
            key={team.id}
            className="flex items-start gap-3 rounded-xl border p-3"
          >
            <Mascot mascot={team.mascot} className="mt-0.5 size-9" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{team.name}</p>
              <p className="text-xs text-muted-foreground">
                {team.members.length} joined
                {team.companyName ? ` · ${team.companyName}` : ""}
              </p>
              {team.members.length > 0 && (
                <MemberChips
                  members={team.members}
                  onEdit={(member) =>
                    setEditingStudent({
                      id: member.id,
                      name: member.name,
                      teamId: team.id,
                    })
                  }
                />
              )}
            </div>
            <IconAction
              label={`Edit ${team.name}`}
              onClick={() => setEditingTeam(team)}
            >
              <Pencil />
            </IconAction>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Delete ${team.name}`}
                    disabled={remove.isPending}
                    onClick={() =>
                      setPendingDelete({ id: team.id, name: team.name })
                    }
                  />
                }
              >
                <Trash2 />
              </TooltipTrigger>
              <TooltipContent>{`Delete ${team.name}`}</TooltipContent>
            </Tooltip>
          </li>
        ))}
        {teams.data?.length === 0 && (
          <li className="text-sm text-muted-foreground">
            No teams yet. Add one per group of students.
          </li>
        )}
      </ul>
      {(unassigned.data?.length ?? 0) > 0 && (
        <div className="flex flex-col gap-2 rounded-xl border border-dashed p-3">
          <p className="text-sm font-medium">Without a team</p>
          <MemberChips
            members={unassigned.data ?? []}
            onEdit={(member) =>
              setEditingStudent({
                id: member.id,
                name: member.name,
                teamId: null,
              })
            }
          />
        </div>
      )}
      <TeamEditDialog
        team={editingTeam}
        takenMascots={(teams.data ?? []).flatMap((team) =>
          team.mascot ? [team.mascot] : []
        )}
        onClose={() => setEditingTeam(null)}
      />
      <StudentEditDialog
        student={editingStudent}
        teams={teams.data ?? []}
        onClose={() => setEditingStudent(null)}
      />
      <AlertDialog
        open={Boolean(pendingDelete)}
        onOpenChange={(open) => !open && setPendingDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {pendingDelete?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              Its students, notes, files, submission and votes are deleted too.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={remove.isPending}>
              Keep team
            </AlertDialogCancel>
            <PendingButton
              variant="destructive"
              isPending={remove.isPending}
              onClick={() => {
                if (!pendingDelete) return
                remove.mutate(
                  { id: pendingDelete.id },
                  { onSettled: () => setPendingDelete(null) }
                )
              }}
            >
              Delete team
            </PendingButton>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Panel>
  )
}
