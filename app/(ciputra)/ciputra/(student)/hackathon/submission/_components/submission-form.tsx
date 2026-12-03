"use client"

import { useForm } from "@tanstack/react-form"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { ReactNode } from "react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"

import {
  MAX_SCREENSHOTS,
  submissionFormSchema,
  toSubmissionInput,
  type SubmissionFields,
  type SubmissionFormValues,
} from "@/lib/ciputra/schemas"
import { BRIEF_FIELDS, SUBMISSION_COPY } from "@/lib/ciputra/submission-copy"
import { useTRPC } from "@/lib/trpc/client"

import { quickNotify } from "../../../../_components/quick-notification"
import { TextareaField, TextField } from "../../../../_components/form-fields"
import { PendingButton } from "../../../../_components/pending-button"
import { errorMessage } from "../../../../_lib/errors"
import {
  MultiFileUpload,
  SingleFileUpload,
  type UploadOption,
} from "./file-upload"
import { ShareLinkInput, ShareLinksField } from "./share-links-field"

const EMPTY: SubmissionFormValues = {
  companyName: "",
  problem: "",
  targetCountry: "",
  pricing: "",
  pitchScript: "",
  bestPrompt: "",
  differentiator: "",
  facts: "",
  feel: "",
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
  const copy = SUBMISSION_COPY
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

  const isLocked = !isOpen || save.isPending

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
        disabled={isLocked}
        aria-busy={save.isPending || undefined}
        className={cn("flex flex-col gap-6", !isOpen && "opacity-60")}
      >
        <Section
          title={copy.sections.basics.title}
          hint={copy.sections.basics.hint}
        >
          <form.Field name="companyName">
            {(field) => (
              <TextField
                field={field}
                label={copy.fields.companyName.label}
                placeholder={copy.fields.companyName.placeholder}
              />
            )}
          </form.Field>
          <form.Field name="pricing">
            {(field) => (
              <TextField
                field={field}
                label={copy.fields.pricing.label}
                placeholder={copy.fields.pricing.placeholder}
              />
            )}
          </form.Field>
        </Section>

        <Section
          title={copy.sections.brief.title}
          hint={copy.sections.brief.hint}
        >
          {BRIEF_FIELDS.map((name) => (
            <form.Field key={name} name={name}>
              {(field) => (
                <TextareaField
                  field={field}
                  label={copy.fields[name].label}
                  placeholder={copy.fields[name].placeholder}
                  rows={name === "facts" ? 4 : 2}
                />
              )}
            </form.Field>
          ))}
        </Section>

        <Section
          title={copy.sections.pitch.title}
          hint={copy.sections.pitch.hint}
        >
          <form.Field name="pitchScript">
            {(field) => (
              <TextareaField
                field={field}
                label={copy.fields.pitchScript.label}
                placeholder={copy.fields.pitchScript.placeholder}
                rows={6}
              />
            )}
          </form.Field>
          <form.Field name="pitchFileId">
            {(field) => (
              <SingleFileUpload
                id="pitch-file"
                label="Pitch file (optional)"
                hint="Slides, a PDF or a doc. It also lands in your team's Files."
                kind="any"
                value={field.state.value}
                options={uploads}
                isDisabled={isLocked}
                onChange={field.handleChange}
              />
            )}
          </form.Field>
        </Section>

        <Section
          title={copy.sections.prompt.title}
          hint={copy.sections.prompt.hint}
        >
          <form.Field name="bestPrompt">
            {(field) => (
              <TextareaField
                field={field}
                label={copy.fields.bestPrompt.label}
                placeholder={copy.fields.bestPrompt.placeholder}
                rows={6}
              />
            )}
          </form.Field>
        </Section>

        <Section
          title={copy.sections.links.title}
          hint={copy.sections.links.hint}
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
          title={copy.sections.extras.title}
          hint={copy.sections.extras.hint}
        >
          <div className="grid gap-5 sm:grid-cols-3">
            <form.Field name="logoFileId">
              {(field) => (
                <SingleFileUpload
                  id="logo-file"
                  label={copy.files.logoFileId.label}
                  hint={copy.files.logoFileId.hint}
                  kind="image"
                  value={field.state.value}
                  options={uploads}
                  isDisabled={isLocked}
                  onChange={field.handleChange}
                />
              )}
            </form.Field>
            <form.Field name="posterFileId">
              {(field) => (
                <SingleFileUpload
                  id="poster-file"
                  label={copy.files.posterFileId.label}
                  hint={copy.files.posterFileId.hint}
                  kind="any"
                  value={field.state.value}
                  options={uploads}
                  isDisabled={isLocked}
                  onChange={field.handleChange}
                />
              )}
            </form.Field>
            <form.Field name="slidesFileId">
              {(field) => (
                <SingleFileUpload
                  id="slides-file"
                  label={copy.files.slidesFileId.label}
                  hint={copy.files.slidesFileId.hint}
                  kind="any"
                  value={field.state.value}
                  options={uploads}
                  isDisabled={isLocked}
                  onChange={field.handleChange}
                />
              )}
            </form.Field>
          </div>
          <form.Field name="screenshotFileIds">
            {(field) => (
              <MultiFileUpload
                id="screenshot-files"
                kind="image"
                label="Chat screenshots"
                hint={`Backup in case a share link doesn't open. Up to ${MAX_SCREENSHOTS}.`}
                value={field.state.value}
                options={uploads}
                max={MAX_SCREENSHOTS}
                isDisabled={isLocked}
                onChange={field.handleChange}
              />
            )}
          </form.Field>
        </Section>
      </fieldset>

      <div className="sticky bottom-[calc(var(--bottom-nav)+1rem)] z-20 rounded-2xl border bg-background/95 p-3 shadow-lg backdrop-blur md:static md:grid md:grid-cols-[14rem_1fr] md:gap-8 md:rounded-none md:border-x-0 md:border-b-0 md:bg-transparent md:p-0 md:pt-6 md:shadow-none md:backdrop-blur-none lg:grid-cols-[20rem_minmax(0,44rem)] lg:gap-16">
        <div className="flex flex-col gap-2 md:col-start-2 md:flex-row-reverse md:items-center md:justify-end md:gap-4">
          <p className="text-center text-sm text-muted-foreground md:text-left">
            {isOpen
              ? "Your team can edit until close."
              : "Submissions are closed."}
          </p>
          <PendingButton
            type="submit"
            size="lg"
            className="w-full md:w-auto"
            disabled={!isOpen}
            isPending={save.isPending}
            pendingLabel="Saving…"
          >
            Save submission
          </PendingButton>
        </div>
      </div>
    </form>
  )
}
