"use client"

import type { AnyFieldApi } from "@tanstack/react-form"
import { useMutation } from "@tanstack/react-query"
import { Eye, EyeOff, Upload } from "lucide-react"
import { useRef, useState, type ChangeEvent } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { STUDENT_PAGE_SANDBOX } from "@/lib/ciputra/student-page"
import { useTRPC } from "@/lib/trpc/client"

import { errorMessage } from "../../../_lib/errors"
import { useUpload } from "../../files/_hooks/use-upload"
import type { HtmlFileOption } from "./page-form"

type Props = {
  field: AnyFieldApi
  htmlFiles: readonly HtmlFileOption[]
  isDisabled: boolean
}

export function HtmlField({ field, htmlFiles, isDisabled }: Props) {
  const trpc = useTRPC()
  const fileInput = useRef<HTMLInputElement>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [pickedFileId, setPickedFileId] = useState<string | null>(null)
  const upload = useUpload(null)
  const readFile = useMutation(
    trpc.ciputra.studentPage.htmlFromFile.mutationOptions({
      onError: (error) => toast.error(errorMessage(error)),
    })
  )
  const value: string = field.state.value
  const errors = field.state.meta.isTouched ? field.state.meta.errors : []
  const isBusy = isDisabled || upload.isPending || readFile.isPending

  function fill(html: string) {
    field.handleChange(html)
    field.handleBlur()
  }

  function handlePick(fileId: string | null) {
    setPickedFileId(fileId)
    if (!fileId) return
    readFile.mutate({ id: fileId }, { onSuccess: ({ html }) => fill(html) })
  }

  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return
    try {
      const fileId = await upload.mutateAsync(file)
      fill(await file.text())
      setPickedFileId(fileId)
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : errorMessage(error))
    }
  }

  const items = htmlFiles.map((file) => ({ value: file.id, label: file.name }))

  return (
    <Field data-invalid={errors.length > 0} className="gap-1.5">
      <FieldLabel htmlFor={field.name}>HTML</FieldLabel>
      <FieldDescription className="-mt-1 text-xs">
        Pick the .html file from your team&apos;s Files, upload it, or paste the
        code from Gemini Canvas or your Google Site.
      </FieldDescription>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Select
          items={items}
          value={pickedFileId}
          disabled={isBusy || items.length === 0}
          onValueChange={handlePick}
        >
          <SelectTrigger
            aria-label="Pick from Files"
            className="w-full sm:flex-1"
          >
            <SelectValue
              placeholder={
                items.length === 0
                  ? "No .html files in Files yet"
                  : "Pick from Files"
              }
            />
          </SelectTrigger>
          <SelectContent>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          ref={fileInput}
          type="file"
          accept=".html,.htm,text/html"
          className="hidden"
          tabIndex={-1}
          aria-hidden
          onChange={handleUpload}
        />
        <Button
          type="button"
          variant="outline"
          disabled={isBusy}
          onClick={() => fileInput.current?.click()}
        >
          {upload.isPending ? <Spinner /> : <Upload />}
          {upload.isPending ? "Uploading…" : "Upload .html"}
        </Button>
      </div>
      <Textarea
        id={field.name}
        name={field.name}
        rows={10}
        spellCheck={false}
        disabled={readFile.isPending}
        className="max-h-96 font-mono text-xs"
        placeholder={'<!DOCTYPE html>\n<html lang="id">\n…'}
        value={value}
        aria-invalid={errors.length > 0}
        onBlur={field.handleBlur}
        onChange={(event) => {
          setPickedFileId(null)
          field.handleChange(event.target.value)
        }}
      />
      <FieldError errors={errors} />
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        disabled={!value.trim()}
        aria-expanded={isPreviewOpen}
        onClick={() => setIsPreviewOpen((isOpen) => !isOpen)}
      >
        {isPreviewOpen ? <EyeOff /> : <Eye />}
        {isPreviewOpen ? "Hide preview" : "Preview"}
      </Button>
      {isPreviewOpen && value.trim() && (
        <iframe
          title="Preview of your page"
          sandbox={STUDENT_PAGE_SANDBOX}
          referrerPolicy="no-referrer"
          srcDoc={value}
          className="h-[32rem] w-full squircle border bg-white"
        />
      )}
    </Field>
  )
}
