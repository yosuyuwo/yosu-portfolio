"use client"

import { useMutation } from "@tanstack/react-query"
import { formatDistanceToNowStrict } from "date-fns"
import {
  File,
  FileImage,
  FileText,
  MoreVertical,
  NotebookPen,
} from "lucide-react"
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
import { Spinner } from "@/components/ui/spinner"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { formatBytes, isImageMime } from "@/lib/ciputra/files"
import { useTRPC } from "@/lib/trpc/client"

import { StudentAvatar } from "../../../../_components/student-avatar"
import { NameDialog } from "../../../../_components/name-dialog"
import { PendingButton } from "../../../../_components/pending-button"
import { errorMessage } from "../../../../_lib/errors"

export type TeamFile = {
  id: string
  folderId: string | null
  kind: "upload" | "note"
  name: string
  mime: string | null
  size: number | null
  updatedAt: string
  updatedBy: string | null
}

type Member = { id: string; name: string; color: string }

type Props = {
  file: TeamFile
  editor: Member | undefined
  onChanged: () => void
}

function FileIcon({ file }: { file: TeamFile }) {
  if (file.kind === "note") return <NotebookPen className="size-5 text-brand" />
  if (isImageMime(file.mime)) return <FileImage className="size-5 text-brand" />
  if (file.mime === "application/pdf")
    return <FileText className="size-5 text-destructive" />
  return <File className="size-5 text-muted-foreground" />
}

export function FileRow({ file, editor, onChanged }: Props) {
  const trpc = useTRPC()
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
  const [isRenaming, setIsRenaming] = useState(false)
  const rename = useMutation(
    trpc.ciputra.files.renameFile.mutationOptions({
      onSuccess: onChanged,
    })
  )
  const remove = useMutation(
    trpc.ciputra.files.deleteFile.mutationOptions({
      onSuccess: () => {
        toast.success(`Deleted ${file.name}`)
        onChanged()
      },
      onError: (error) => toast.error(errorMessage(error)),
    })
  )
  const download = useMutation(
    trpc.ciputra.files.downloadUrl.mutationOptions({
      onSuccess: ({ url }) => window.open(url, "_blank", "noopener,noreferrer"),
      onError: (error) => toast.error(errorMessage(error)),
    })
  )

  const meta = [
    file.kind === "note" ? "Note" : file.size ? formatBytes(file.size) : null,
    formatDistanceToNowStrict(new Date(file.updatedAt), { addSuffix: true }),
  ]
    .filter(Boolean)
    .join(" · ")

  const isOpening = download.isPending
  const body = (
    <>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
        {isOpening ? <Spinner /> : <FileIcon file={file} />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">{file.name}</span>
        <span className="block truncate text-xs text-muted-foreground">
          {meta}
        </span>
      </span>
    </>
  )

  return (
    <li className="flex items-center gap-2 rounded-xl border bg-card pr-2 transition-[border-color] duration-fast hover:border-foreground/25">
      {file.kind === "note" ? (
        <Link
          href={`/hackathon/files/notes/${file.id}`}
          className="flex min-w-0 flex-1 items-center gap-3 p-3"
        >
          {body}
        </Link>
      ) : (
        <button
          type="button"
          className="flex min-w-0 flex-1 items-center gap-3 p-3 text-left"
          disabled={isOpening}
          aria-busy={isOpening || undefined}
          onClick={() => download.mutate({ id: file.id })}
        >
          {body}
        </button>
      )}
      {editor && (
        <StudentAvatar
          name={editor.name}
          color={editor.color}
          className="size-6 text-[10px]"
        />
      )}
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Actions for ${file.name}`}
            />
          }
        >
          <MoreVertical />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {file.kind === "upload" && (
            <DropdownMenuItem onClick={() => download.mutate({ id: file.id })}>
              Open
            </DropdownMenuItem>
          )}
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
        title="Rename"
        label="Name"
        placeholder="e.g. Market research notes"
        submitLabel="Save name"
        initialName={file.name}
        maxLength={120}
        onSubmit={(name) => rename.mutateAsync({ id: file.id, name })}
      />
      <AlertDialog
        open={isConfirmingDelete}
        onOpenChange={setIsConfirmingDelete}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {file.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              Your whole team loses it. This can&apos;t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={remove.isPending}>
              Keep it
            </AlertDialogCancel>
            <PendingButton
              variant="destructive"
              isPending={remove.isPending}
              onClick={() => remove.mutate({ id: file.id })}
            >
              Delete
            </PendingButton>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </li>
  )
}
