"use client"

import { useForm } from "@tanstack/react-form"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { ReactNode } from "react"
import { toast } from "sonner"

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"
import {
  pageSlug,
  studentPageInput,
  type StudentPageInput,
} from "@/lib/ciputra/student-page"
import { useTRPC } from "@/lib/trpc/client"

import { quickNotify } from "../../../_components/quick-notification"
import { TextareaField, TextField } from "../../../_components/form-fields"
import { PendingButton } from "../../../_components/pending-button"
import { errorMessage } from "../../../_lib/errors"
import { FunRatingField } from "./fun-rating-field"
import { HowToDialog } from "./how-to-dialog"
import { HtmlField } from "./html-field"

export type HtmlFileOption = { id: string; name: string }

type Props = {
  initial: StudentPageInput
  htmlFiles: readonly HtmlFileOption[]
}

const EXAMPLE_SLUG = pageSlug("Toko Kue", "Yosua")

function Section({
  title,
  hint,
  children,
}: {
  title: string
  hint: ReactNode
  children: ReactNode
}) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-5 border-t pt-6 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8 lg:grid-cols-[20rem_minmax(0,44rem)] lg:gap-16">
      <div>
        <h2 className="font-serif text-xl font-normal tracking-[-0.025em]">
          {title}
        </h2>
        <div className="mt-1 text-sm text-muted-foreground">{hint}</div>
      </div>
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  )
}

function PageLink({
  companyName,
  name,
}: {
  companyName: string
  name: string
}) {
  const slug = pageSlug(companyName, name)
  return (
    <p className="text-sm text-muted-foreground">
      Your link:{" "}
      <span className="font-mono break-all text-foreground">
        .../{slug && companyName.trim() ? slug : EXAMPLE_SLUG}
      </span>
    </p>
  )
}

export function PageForm({ initial, htmlFiles }: Props) {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const save = useMutation(
    trpc.ciputra.studentPage.save.mutationOptions({
      onSuccess: () => {
        quickNotify.success("Saved")
        void queryClient.invalidateQueries({
          queryKey: trpc.ciputra.studentPage.mine.queryKey(),
        })
      },
      onError: (error) => toast.error(errorMessage(error)),
    })
  )
  const form = useForm({
    defaultValues: initial,
    validators: { onSubmit: studentPageInput },
    onSubmit: ({ value }) => save.mutate(value),
  })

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
        disabled={save.isPending}
        aria-busy={save.isPending || undefined}
        className="flex min-w-0 flex-col gap-6"
      >
        <Section
          title="Your feedback"
          hint="Cuma Yosua yang baca. Jawab jujur ya, ini membantu kelas berikutnya."
        >
          <form.Field name="funRating">
            {(field) => (
              <FunRatingField
                field={field}
                label="Seberapa seru kelas ini?"
                lowLabel="Membosankan"
                highLabel="Seru banget"
              />
            )}
          </form.Field>
          <form.Field name="fun">
            {(field) => (
              <TextareaField
                field={field}
                label="Bagian mana yang paling seru?"
                placeholder="mis. Waktu bikin halaman sendiri dan langsung lihat hasilnya."
                rows={3}
              />
            )}
          </form.Field>
          <form.Field name="dragged">
            {(field) => (
              <TextareaField
                field={field}
                label="Bagian mana yang terasa lama atau membosankan?"
                placeholder="mis. Kuisnya kepanjangan."
                rows={3}
              />
            )}
          </form.Field>
          <form.Field name="missing">
            {(field) => (
              <TextareaField
                field={field}
                label="Apa yang masih kurang?"
                placeholder="mis. Waktu bikin halaman sendiri, aku masih bingung pilih foto dan warna."
                rows={3}
              />
            )}
          </form.Field>
        </Section>

        <Section
          title="Your page (optional)"
          hint={
            <>
              <p>
                Yosua needs the HTML to publish your page. It will open at{" "}
                <span className="font-mono">.../company-name-your-name</span>,
                made from the company name and your name below, so Toko Kue by
                Yosua becomes <span className="font-mono">{EXAMPLE_SLUG}</span>.
              </p>
              <HowToDialog />
            </>
          }
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <form.Field name="companyName">
              {(field) => (
                <TextField
                  field={field}
                  label="Company name"
                  placeholder="e.g. Toko Kue"
                  maxLength={80}
                />
              )}
            </form.Field>
            <form.Field name="name">
              {(field) => (
                <TextField
                  field={field}
                  label="Your name"
                  placeholder="e.g. Arya Pratama"
                  autoComplete="name"
                  maxLength={80}
                />
              )}
            </form.Field>
          </div>
          <form.Subscribe
            selector={(state) => ({
              companyName: state.values.companyName,
              name: state.values.name,
            })}
          >
            {({ companyName, name }) => (
              <PageLink companyName={companyName} name={name} />
            )}
          </form.Subscribe>
          <form.Field name="html">
            {(field) => (
              <HtmlField
                field={field}
                htmlFiles={htmlFiles}
                isDisabled={save.isPending}
              />
            )}
          </form.Field>
          <form.Field name="showOnBlog">
            {(field) => (
              <Field orientation="horizontal">
                <Switch
                  id={field.name}
                  checked={field.state.value}
                  onCheckedChange={(checked) => field.handleChange(checked)}
                />
                <FieldContent>
                  <FieldLabel htmlFor={field.name}>
                    Show on Yosua&apos;s blog
                  </FieldLabel>
                  <FieldDescription>
                    Leave it off and only Yosua sees your page.
                  </FieldDescription>
                </FieldContent>
              </Field>
            )}
          </form.Field>
        </Section>
      </fieldset>

      <div className="sticky bottom-[calc(var(--bottom-nav)+1rem)] z-20 rounded-2xl border bg-background/95 p-3 shadow-lg backdrop-blur md:static md:grid md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8 md:rounded-none md:border-x-0 md:border-b-0 md:bg-transparent md:p-0 md:pt-6 md:shadow-none md:backdrop-blur-none lg:grid-cols-[20rem_minmax(0,44rem)] lg:gap-16">
        <div className="flex flex-col gap-2 md:col-start-2 md:flex-row-reverse md:items-center md:justify-end md:gap-4">
          <p className="text-center text-sm text-muted-foreground md:text-left">
            You can save again any time.
          </p>
          <PendingButton
            type="submit"
            size="lg"
            className="w-full md:w-auto"
            isPending={save.isPending}
            pendingLabel="Saving…"
          >
            Save
          </PendingButton>
        </div>
      </div>
    </form>
  )
}
