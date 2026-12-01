"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Folder, FolderPlus, NotebookPen, Upload } from "lucide-react"
import { useRouter } from "next/navigation"
import { useRef } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { UPLOAD_ACCEPT } from "@/lib/ciputra/files"
import { useTRPC } from "@/lib/trpc/client"

import { NameDialog } from "../../../../_components/name-dialog"
import { errorMessage } from "../../../../_lib/errors"
import { PageHeader } from "@/app/(ciputra)/ciputra/_components/page-header"
import { useUpload } from "../_hooks/use-upload"
import { FileRow } from "./file-row"
import { FolderRow } from "./folder-row"

type Props = {
  folderId: string | null
}

export function TeamFiles({ folderId }: Props) {
  const trpc = useTRPC()
  const router = useRouter()
  const queryClient = useQueryClient()
  const inputRef = useRef<HTMLInputElement>(null)
  const list = useQuery(trpc.ciputra.files.list.queryOptions())
  const me = useQuery(trpc.ciputra.session.me.queryOptions())
  const upload = useUpload(folderId)
  const createFolder = useMutation(
    trpc.ciputra.files.createFolder.mutationOptions()
  )
  const createNote = useMutation(
    trpc.ciputra.files.createNote.mutationOptions({
      onSuccess: ({ id }) => router.push(`/hackathon/files/notes/${id}`),
    })
  )

  const refresh = () =>
    queryClient.invalidateQueries({
      queryKey: trpc.ciputra.files.list.queryKey(),
    })
  const members = new Map(
    (me.data?.teammates ?? []).map((mate) => [mate.id, mate])
  )
  const folder =
    list.data?.folders.find((entry) => entry.id === folderId) ?? null
  const files = (list.data?.files ?? []).filter(
    (file) => file.folderId === folderId
  )
  const folders = folderId ? [] : (list.data?.folders ?? [])

  function handleFiles(selected: FileList | null) {
    for (const file of Array.from(selected ?? [])) {
      toast.promise(upload.mutateAsync(file), {
        loading: `Uploading ${file.name}…`,
        success: `${file.name} uploaded`,
        error: (error: unknown) =>
          error instanceof Error ? error.message : errorMessage(error),
      })
    }
    if (inputRef.current) inputRef.current.value = ""
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={folder?.name ?? "Team files"}
        description="Everyone in your team can open and edit these. Tip: one note per person or per task."
        back={
          folderId
            ? { href: "/hackathon/files", label: "All files" }
            : undefined
        }
      />

      <div className="flex flex-wrap gap-2">
        <NameDialog
          trigger={
            <Button type="button" size="lg">
              <NotebookPen /> New note
            </Button>
          }
          title="New note"
          label="Note name"
          placeholder="e.g. Customer personas"
          submitLabel="Create note"
          maxLength={120}
          onSubmit={(name) => createNote.mutateAsync({ folderId, name })}
        />
        <Button
          type="button"
          size="lg"
          variant="outline"
          onClick={() => inputRef.current?.click()}
        >
          <Upload /> Upload
        </Button>
        <input
          ref={inputRef}
          type="file"
          multiple
          hidden
          accept={`${UPLOAD_ACCEPT},.md`}
          onChange={(event) => handleFiles(event.target.files)}
        />
        {!folderId && (
          <NameDialog
            trigger={
              <Button type="button" size="lg" variant="ghost">
                <FolderPlus /> New folder
              </Button>
            }
            title="New folder"
            label="Folder name"
            placeholder="e.g. Pitch"
            submitLabel="Create folder"
            maxLength={60}
            onSubmit={async (name) => {
              await createFolder.mutateAsync({ name })
              await refresh()
            }}
          />
        )}
      </div>

      {list.isPending ? (
        <FileListSkeleton />
      ) : (
        <ul className="flex flex-col gap-2">
          {folders.map((entry) => (
            <FolderRow
              key={entry.id}
              folder={entry}
              count={
                (list.data?.files ?? []).filter(
                  (file) => file.folderId === entry.id
                ).length
              }
              onChanged={refresh}
            />
          ))}
          {files.map((file) => (
            <FileRow
              key={file.id}
              file={file}
              editor={file.updatedBy ? members.get(file.updatedBy) : undefined}
              onChanged={refresh}
            />
          ))}
          {folders.length === 0 && files.length === 0 && (
            <EmptyFiles isFolder={Boolean(folderId)} />
          )}
        </ul>
      )}
    </div>
  )
}

function EmptyFiles({ isFolder }: { isFolder: boolean }) {
  return (
    <li className="flex flex-col items-center gap-2 rounded-2xl border border-dashed p-8 text-center">
      <Folder className="size-6 text-muted-foreground" />
      <p className="font-medium">
        {isFolder ? "This folder is empty" : "No files yet"}
      </p>
      <p className="max-w-xs text-sm text-muted-foreground">
        Start a note for your brand brief, or upload a screenshot of a good AI
        answer.
      </p>
    </li>
  )
}

export function FileListSkeleton() {
  return (
    <ul className="flex flex-col gap-2" aria-busy>
      {[0, 1, 2].map((key) => (
        <Skeleton key={key} className="h-16 w-full rounded-xl" />
      ))}
    </ul>
  )
}
