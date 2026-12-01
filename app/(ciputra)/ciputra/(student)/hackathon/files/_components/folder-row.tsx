"use client"

import { useMutation } from "@tanstack/react-query"
import { Folder, MoreVertical } from "lucide-react"
import Link from "next/link"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTRPC } from "@/lib/trpc/client"

import { NameDialog } from "../../../../_components/name-dialog"
import { PendingButton } from "../../../../_components/pending-button"
import { errorMessage } from "../../../../_lib/errors"

type Props = {
  folder: { id: string; name: string }
  count: number
  onChanged: () => void
}

export function FolderRow({ folder, count, onChanged }: Props) {
  const trpc = useTRPC()
  const [isRenaming, setIsRenaming] = useState(false)
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
  const rename = useMutation(
    trpc.ciputra.files.renameFolder.mutationOptions({
      onSuccess: onChanged,
    })
  )
  const remove = useMutation(
    trpc.ciputra.files.deleteFolder.mutationOptions({
      onSuccess: () => {
        toast.success(`Deleted ${folder.name}`)
        onChanged()
      },
      onError: (error) => toast.error(errorMessage(error)),
    })
  )

  return (
    <li className="flex items-center gap-2 rounded-xl border bg-brand/10 pr-2 transition-[border-color] duration-fast hover:border-foreground/25">
      <Link
        href={`/hackathon/files?folder=${folder.id}`}
        className="flex min-w-0 flex-1 items-center gap-3 p-3"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand/15">
          <Folder className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-medium">{folder.name}</span>
          <span className="block text-xs text-muted-foreground">
            {count} {count === 1 ? "item" : "items"}
          </span>
        </span>
      </Link>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Actions for ${folder.name}`}
            />
          }
        >
          <MoreVertical />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setIsRenaming(true)}>
            Rename
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onClick={() => setIsConfirmingDelete(true)}
          >
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <NameDialog
        open={isRenaming}
        onOpenChange={setIsRenaming}
        title="Rename folder"
        label="Folder name"
        placeholder="e.g. Pitch"
        submitLabel="Save name"
        initialName={folder.name}
        maxLength={60}
        onSubmit={(name) => rename.mutateAsync({ id: folder.id, name })}
      />
      <AlertDialog
        open={isConfirmingDelete}
        onOpenChange={setIsConfirmingDelete}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {folder.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              {count > 0
                ? `The ${count} ${count === 1 ? "item" : "items"} inside go too. This can't be undone.`
                : "This can't be undone."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={remove.isPending}>
              Keep it
            </AlertDialogCancel>
            <PendingButton
              variant="destructive"
              isPending={remove.isPending}
              onClick={() => remove.mutate({ id: folder.id })}
            >
              Delete
            </PendingButton>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </li>
  )
}
