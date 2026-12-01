"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { ChevronDown, LogOut, PencilLine, Users } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { JOIN_PATH, TEAM_PATH } from "@/lib/ciputra/presenter"
import { useTRPC } from "@/lib/trpc/client"

import { Mascot } from "../../_components/mascot"
import { NameDialog } from "../../_components/name-dialog"
import { StudentAvatar } from "../../_components/student-avatar"
import { errorMessage } from "../../_lib/errors"
import { rememberLastName } from "../../_hooks/use-last-name"
import { ConfirmDialog } from "./confirm-dialog"

const NAME_MAX_LENGTH = 40

type OpenDialog = "name" | "team" | "logout" | null

type Props = {
  student: {
    id: string
    name: string
    color: string
    team: { name: string; mascot: string | null }
  }
}

export function UserMenu({ student }: Props) {
  const trpc = useTRPC()
  const router = useRouter()
  const queryClient = useQueryClient()
  const me = useQuery(trpc.ciputra.session.me.queryOptions())
  const [openDialog, setOpenDialog] = useState<OpenDialog>(null)

  const name = me.data?.name ?? student.name
  const team = me.data?.team ?? student.team
  const teammates = me.data?.teammates ?? [
    { id: student.id, name: student.name, color: student.color },
  ]

  const rename = useMutation(trpc.ciputra.session.rename.mutationOptions())
  const leaveTeam = useMutation(
    trpc.ciputra.membership.leaveTeam.mutationOptions({
      onSuccess: () => {
        router.replace(TEAM_PATH)
        router.refresh()
      },
    })
  )
  const logOut = useMutation(
    trpc.ciputra.session.leave.mutationOptions({
      onSuccess: () => {
        rememberLastName(name)
        router.replace(JOIN_PATH)
        router.refresh()
      },
    })
  )

  async function handleRename(next: string) {
    try {
      await rename.mutateAsync({ name: next })
    } catch (error) {
      throw new Error(errorMessage(error))
    }
    await queryClient.invalidateQueries({
      queryKey: trpc.ciputra.session.me.queryKey(),
    })
    router.refresh()
  }

  function handleDialogChange(open: boolean) {
    if (!open) setOpenDialog(null)
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger className="tap-scale flex h-10 max-w-56 items-center gap-2 squircle border bg-background py-1 pr-3 pl-1 text-sm font-medium transition-[background-color,box-shadow] duration-fast outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 data-popup-open:bg-muted">
          <span className="relative flex shrink-0">
            <StudentAvatar name={name} color={student.color} />
            <Mascot
              mascot={team.mascot}
              label={team.name}
              className="absolute -right-1.5 -bottom-1.5 size-5 rounded-full bg-background ring-2 ring-background"
            />
          </span>
          <span className="ml-1 truncate">{name}</span>
          <ChevronDown
            aria-hidden
            className="size-4 shrink-0 text-muted-foreground"
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-72 squircle-around-2 p-2">
          <div className="flex items-center gap-3 px-2 pt-1 pb-3">
            <StudentAvatar
              name={name}
              color={student.color}
              className="size-10 text-sm"
            />
            <p className="min-w-0 truncate font-medium">{name}</p>
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>Your team</DropdownMenuLabel>
            <div className="flex items-start gap-3 squircle bg-brand/10 p-3">
              <Mascot mascot={team.mascot} className="size-11" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{team.name}</p>
                <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
                  {teammates.map((mate) => (
                    <li
                      key={mate.id}
                      className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground"
                    >
                      <StudentAvatar
                        name={mate.name}
                        color={mate.color}
                        className="size-4 text-[7px] ring-0"
                      />
                      <span className="truncate">
                        {mate.id === student.id ? "You" : mate.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </DropdownMenuGroup>
          <DropdownMenuSeparator className="my-2" />
          <DropdownMenuItem
            className="squircle"
            onClick={() => setOpenDialog("name")}
          >
            <PencilLine /> Change name
          </DropdownMenuItem>
          <DropdownMenuItem
            className="squircle"
            onClick={() => setOpenDialog("team")}
          >
            <Users /> Change team
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            className="squircle"
            onClick={() => setOpenDialog("logout")}
          >
            <LogOut /> Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <NameDialog
        open={openDialog === "name"}
        onOpenChange={handleDialogChange}
        title="Change your name"
        label="Your name"
        placeholder="e.g. Rina Putri"
        submitLabel="Save name"
        initialName={name}
        maxLength={NAME_MAX_LENGTH}
        onSubmit={handleRename}
      />
      <ConfirmDialog
        open={openDialog === "team"}
        onOpenChange={handleDialogChange}
        title="Change team?"
        description={`You'll leave ${team.name} and pick another team. ${team.name} keeps everything you made together.`}
        confirmLabel="Change team"
        isPending={leaveTeam.isPending}
        error={leaveTeam.isError ? errorMessage(leaveTeam.error) : null}
        onConfirm={() => leaveTeam.mutate()}
      />
      <ConfirmDialog
        open={openDialog === "logout"}
        onOpenChange={handleDialogChange}
        title="Log out?"
        description="To come back, join again with your name and the session code. Your team keeps everything you made."
        confirmLabel="Log out"
        isPending={logOut.isPending}
        error={logOut.isError ? errorMessage(logOut.error) : null}
        onConfirm={() => logOut.mutate()}
      />
    </>
  )
}
