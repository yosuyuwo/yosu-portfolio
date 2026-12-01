"use client"

import { useForm } from "@tanstack/react-form"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { ReactNode } from "react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"

import { isImageMime } from "@/lib/ciputra/files"
import {
  MAX_SCREENSHOTS,
  submissionFormSchema,
  toSubmissionInput,
  type SubmissionFields,
  type SubmissionFormValues,
} from "@/lib/ciputra/schemas"
import { useTRPC } from "@/lib/trpc/client"

import { quickNotify } from "../../../../_components/quick-notification"
import { TextareaField, TextField } from "../../../../_components/form-fields"
import { PendingButton } from "../../../../_components/pending-button"
import { errorMessage } from "../../../../_lib/errors"
import {
  MultiFilePicker,
  SingleFilePicker,
  type UploadOption,
} from "./file-picker"
import { ShareLinkInput, ShareLinksField } from "./share-links-field"

const EMPTY: SubmissionFormValues = {
  companyName: "",
  problem: "",
  targetCountry: "",
  pricing: "",
  pitchScript: "",
  bestPrompt: "",
  shareLinks: [""],
  pitchFileId: null,
  logoFileId: null,
  posterFileId: null,
  slidesFileId: null,
  screenshotFileIds: [],
}

type Props = {
  initial: SubmissionFields | null
  uploads: readonly UploadOption[]
  isOpen: boolean
}

function toFormValues(initial: SubmissionFields | null): SubmissionFormValues {
  if (!initial) return EMPTY
  return {
    ...initial,
    shareLinks: initial.shareLinks.length > 0 ? initial.shareLinks : [""],
  }
}

function Section({
  title,
  hint,
  children,
}: {
  title: string
  hint: string
  children: ReactNode
}) {
  return (
    <section className="grid gap-5 border-t pt-6 md:grid-cols-[14rem_1fr] md:gap-8 lg:grid-cols-[20rem_minmax(0,44rem)] lg:gap-16">
      <div>
        <h2 className="font-serif text-xl font-normal tracking-[-0.025em]">
          {title}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">{hint}</p>
      </div>
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  )
}

export function SubmissionForm({ initial, uploads, isOpen }: Props) {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const save = useMutation(
    trpc.ciputra.submission.save.mutationOptions({
      onSuccess: () => {
        quickNotify.success("Submission saved")
        void queryClient.invalidateQueries({
          queryKey: trpc.ciputra.submission.pathKey(),
        })
      },
      onError: (error) => toast.error(errorMessage(error)),
    })
  )
  const form = useForm({
    defaultValues: toFormValues(initial),
    validators: { onSubmit: submissionFormSchema },
    onSubmit: ({ value }) => save.mutate(toSubmissionInput(value)),
  })

  const images = uploads.filter((file) => isImageMime(file.mime))

  return (
    <form
      noValidate
      className="flex flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault()
        void form.handleSubmit()
      }}
    >
      <fieldset
        disabled={!isOpen || save.isPending}
        aria-busy={save.isPending || undefined}
        className={cn("flex flex-col gap-6", !isOpen && "opacity-60")}
      >
        <Section title="Your brand" hint="The basics. Keep each answer short.">
          <div className="grid gap-5 sm:grid-cols-2">
            <form.Field name="companyName">
              {(field) => (
                <TextField
                  field={field}
                  label="Brand name"
                  placeholder="e.g. Sambal Dapur Ani"
                />
              )}
            </form.Field>
            <form.Field name="targetCountry">
              {(field) => (
                <TextField
                  field={field}
                  label="Target customer"
                  placeholder="e.g. Students living in kos, 19–23"
                />
              )}
            </form.Field>
          </div>
          <form.Field name="problem">
            {(field) => (
              <TextareaField
                field={field}
                label="Competitors, and why you're better"
                placeholder="e.g. Sambal Mak Ijah and Sambal Rawit Jaya sell big jars for families. Ours is for people who live alone: small jars, clear expiry dates, no leaks."
                rows={3}
              />
            )}
          </form.Field>
          <form.Field name="pricing">
            {(field) => (
              <TextField
                field={field}
                label="Price and positioning"
                placeholder="e.g. Rp25 ribu a jar, the homemade sambal for people who cook for one"
              />
            )}
          </form.Field>
        </Section>

        <Section
          title="Your pitch"
          hint="About 1 minute when read out loud. Type it, or attach a file."
        >
          <form.Field name="pitchScript">
            {(field) => (
              <TextareaField
                field={field}
                label="Pitch script"
                placeholder="e.g. Hi, I'm Ani from Sambal Dapur Ani. If you live alone…"
                rows={6}
              />
            )}
          </form.Field>
          <form.Field name="pitchFileId">
            {(field) => (
              <SingleFilePicker
                id="pitch-file"
                label="Pitch file (optional)"
                hint="Pick a file you uploaded in Files."
                value={field.state.value}
                options={uploads}
                onChange={field.handleChange}
              />
            )}
          </form.Field>
        </Section>

        <Section
          title="Your best prompt"
          hint="The judges score your prompting on efficiency, info gained and accuracy. Paste the prompt your team is proudest of, word for word."
        >
          <form.Field name="bestPrompt">
            {(field) => (
              <TextareaField
                field={field}
                label="Best prompt"
                placeholder="e.g. Kamu brand strategist untuk UMKM makanan. Kami menjual sambal bawang rumahan di Surabaya, Rp25 ribu, lewat WhatsApp…"
                rows={6}
              />
            )}
          </form.Field>
        </Section>

        <Section
          title="AI chat links"
          hint="Paste the share link of every chat you used, one chat per task. Yosua reads these to see how you followed up."
        >
          <form.Field name="shareLinks" mode="array">
            {(linksField) => (
              <ShareLinksField
                field={linksField}
                renderLink={(index) => (
                  <form.Field name={`shareLinks[${index}]`}>
                    {(linkField) => (
                      <ShareLinkInput field={linkField} index={index} />
                    )}
                  </form.Field>
                )}
              />
            )}
          </form.Field>
        </Section>

        <Section
          title="Extras"
          hint="All optional. Upload them in Files first, then pick them here."
        >
          <div className="grid gap-5 sm:grid-cols-3">
            <form.Field name="logoFileId">
              {(field) => (
                <SingleFilePicker
                  id="logo-file"
                  label="Logo"
                  hint="An image."
                  value={field.state.value}
                  options={images}
                  onChange={field.handleChange}
                />
              )}
            </form.Field>
            <form.Field name="posterFileId">
              {(field) => (
                <SingleFilePicker
                  id="poster-file"
                  label="Positioning board"
                  hint="Image or PDF."
                  value={field.state.value}
                  options={uploads}
                  onChange={field.handleChange}
                />
              )}
            </form.Field>
            <form.Field name="slidesFileId">
              {(field) => (
                <SingleFilePicker
                  id="slides-file"
                  label="Slides"
                  hint="PDF or PowerPoint."
                  value={field.state.value}
                  options={uploads}
                  onChange={field.handleChange}
                />
              )}
            </form.Field>
          </div>
          <form.Field name="screenshotFileIds">
            {(field) => (
              <MultiFilePicker
                label="Chat screenshots"
                hint={`Backup in case a share link doesn't open. Up to ${MAX_SCREENSHOTS}.`}
                value={field.state.value}
                options={images}
                max={MAX_SCREENSHOTS}
                onChange={field.handleChange}
              />
            )}
          </form.Field>
        </Section>
      </fieldset>

      <div className="sticky bottom-[calc(var(--bottom-nav)+1rem)] z-20 flex items-center justify-between gap-3 rounded-2xl border bg-background/95 p-3 shadow-lg backdrop-blur md:bottom-4">
        <p className="text-sm text-muted-foreground">
          {isOpen
            ? "Anyone in your team can edit until submissions close."
            : "Submissions are closed."}
        </p>
        <PendingButton
          type="submit"
          size="lg"
          disabled={!isOpen}
          isPending={save.isPending}
          pendingLabel="Saving…"
        >
          Save submission
        </PendingButton>
      </div>
    </form>
  )
}
