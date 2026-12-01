"use client"

import { FileText, Upload, X } from "lucide-react"
import { useState } from "react"
import type { Accept } from "react-dropzone"
import { toast } from "sonner"

import { Dropzone } from "@/components/kibo-ui/dropzone"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { isImageMime, UPLOAD_EXTENSIONS } from "@/lib/ciputra/files"

import { errorMessage } from "../../../../_lib/errors"
import { useUpload } from "../../files/_hooks/use-upload"

export type UploadOption = { id: string; name: string; mime: string | null }

export type UploadKind = "image" | "any"

function toAccept(kind: UploadKind): Accept {
  const entries = Object.entries(UPLOAD_EXTENSIONS).filter(
    ([mime]) => kind === "any" || isImageMime(mime)
  )
  return Object.fromEntries(
    entries.map(([mime, extensions]) => [mime, [...extensions]])
  )
}

function useFieldUpload(kind: UploadKind) {
  const upload = useUpload(null)
  const [pending, setPending] = useState(0)
  const [names, setNames] = useState<ReadonlyMap<string, string>>(new Map())

  async function uploadAll(files: readonly File[]): Promise<string[]> {
    setPending((count) => count + files.length)
    const results = await Promise.all(
      files.map(async (file) => {
        try {
          const id = await upload.mutateAsync(file)
          setNames((current) => new Map(current).set(id, file.name))
          return id
        } catch (error: unknown) {
          toast.error(
            error instanceof Error ? error.message : errorMessage(error)
          )
          return null
        } finally {
          setPending((count) => count - 1)
        }
      })
    )
    return results.filter((id): id is string => id !== null)
  }

  function rejectType() {
    toast.error(
      kind === "image"
        ? "That file type isn't allowed here. Use a PNG, JPG or WebP image."
        : "That file type isn't allowed. Use an image, PDF, PowerPoint, Word or text file."
    )
  }

  return {
    accept: toAccept(kind),
    isUploading: pending > 0,
    names,
    uploadAll,
    rejectType,
  }
}

function nameOf(
  id: string,
  options: readonly UploadOption[],
  names: ReadonlyMap<string, string>
): string {
  return (
    options.find((file) => file.id === id)?.name ??
    names.get(id) ??
    "Uploaded file"
  )
}

function DropzoneBody({
  isUploading,
  title,
  caption,
}: {
  isUploading: boolean
  title: string
  caption: string
}) {
  return (
    <span className="flex flex-col items-center gap-1 text-center whitespace-normal">
      <span className="flex size-8 items-center justify-center rounded-md bg-muted text-muted-foreground">
        {isUploading ? <Spinner /> : <Upload />}
      </span>
      <span className="mt-1 w-full truncate text-sm font-medium">
        {isUploading ? "Uploading…" : title}
      </span>
      <span className="text-xs font-normal text-muted-foreground">
        {caption}
      </span>
    </span>
  )
}

function AttachedFile({
  name,
  isDisabled,
  onRemove,
}: {
  name: string
  isDisabled: boolean
  onRemove: () => void
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-1.5">
      <FileText className="size-4 shrink-0 text-muted-foreground" />
      <span className="min-w-0 flex-1 truncate text-sm">{name}</span>
      <Button
        type="button"
        variant="ghost"
        size="xs"
        disabled={isDisabled}
        onClick={onRemove}
      >
        <X /> Remove
      </Button>
    </div>
  )
}

type SingleProps = {
  id: string
  label: string
  hint: string
  kind: UploadKind
  value: string | null
  options: readonly UploadOption[]
  isDisabled: boolean
  onChange: (value: string | null) => void
}

export function SingleFileUpload({
  id,
  label,
  hint,
  kind,
  value,
  options,
  isDisabled,
  onChange,
}: SingleProps) {
  const { accept, isUploading, names, uploadAll, rejectType } =
    useFieldUpload(kind)

  async function handleDrop(files: File[]) {
    const [uploaded] = await uploadAll(files.slice(0, 1))
    if (uploaded) onChange(uploaded)
  }

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Dropzone
        id={id}
        accept={accept}
        maxFiles={1}
        disabled={isDisabled || isUploading}
        onDrop={(files) => void handleDrop(files)}
        onError={rejectType}
        className="p-4"
      >
        <DropzoneBody
          isUploading={isUploading}
          title={value ? "Replace file" : "Upload a file"}
          caption="Drop it here or click to browse"
        />
      </Dropzone>
      {value && (
        <AttachedFile
          name={nameOf(value, options, names)}
          isDisabled={isDisabled || isUploading}
          onRemove={() => onChange(null)}
        />
      )}
      <FieldDescription>{hint}</FieldDescription>
    </Field>
  )
}

type MultiProps = {
  id: string
  label: string
  hint: string
  kind: UploadKind
  value: readonly string[]
  options: readonly UploadOption[]
  max: number
  isDisabled: boolean
  onChange: (value: string[]) => void
}

export function MultiFileUpload({
  id,
  label,
  hint,
  kind,
  value,
  options,
  max,
  isDisabled,
  onChange,
}: MultiProps) {
  const { accept, isUploading, names, uploadAll, rejectType } =
    useFieldUpload(kind)
  const remaining = max - value.length

  async function handleDrop(files: File[]) {
    if (files.length > remaining) {
      toast.error(`Only ${remaining} more can be added. Up to ${max} in total.`)
    }
    const uploaded = await uploadAll(files.slice(0, remaining))
    if (uploaded.length > 0) onChange([...value, ...uploaded].slice(0, max))
  }

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {value.length > 0 && (
        <ul className="flex flex-col gap-1">
          {value.map((fileId) => (
            <li key={fileId}>
              <AttachedFile
                name={nameOf(fileId, options, names)}
                isDisabled={isDisabled || isUploading}
                onRemove={() => onChange(value.filter((v) => v !== fileId))}
              />
            </li>
          ))}
        </ul>
      )}
      {remaining > 0 && (
        <Dropzone
          id={id}
          accept={accept}
          maxFiles={0}
          disabled={isDisabled || isUploading}
          onDrop={(files) => void handleDrop(files)}
          onError={rejectType}
          className="p-4"
        >
          <DropzoneBody
            isUploading={isUploading}
            title={`Upload up to ${remaining} ${remaining === 1 ? "image" : "images"}`}
            caption="Drop them here or click to browse"
          />
        </Dropzone>
      )}
      <FieldDescription>{hint}</FieldDescription>
    </Field>
  )
}
