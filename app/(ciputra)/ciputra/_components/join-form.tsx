"use client"

import { useForm } from "@tanstack/react-form"
import { useMutation } from "@tanstack/react-query"
import { History } from "lucide-react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { normalizeSessionCode } from "@/lib/ciputra/identity"
import { TEAM_PATH } from "@/lib/ciputra/presenter"
import { joinInput, SESSION_CODE_MAX } from "@/lib/ciputra/schemas"
import { useTRPC } from "@/lib/trpc/client"

import { rememberLastName, useLastName } from "../_hooks/use-last-name"
import { errorMessage } from "../_lib/errors"
import { TextField } from "./form-fields"
import { PendingButton } from "./pending-button"
import { PendingFieldset } from "./pending-fieldset"

export function JoinForm() {
  const trpc = useTRPC()
  const router = useRouter()
  const lastName = useLastName()
  const join = useMutation(
    trpc.ciputra.session.join.mutationOptions({
      onSuccess: (_data, value) => {
        rememberLastName(value.name)
        router.replace(TEAM_PATH)
      },
    })
  )
  const form = useForm({
    defaultValues: { name: "", sessionCode: "" },
    validators: { onSubmit: joinInput },
    onSubmit: ({ value }) => join.mutate(value),
  })
  const isBusy = join.isPending || join.isSuccess

  return (
    <form
      noValidate
      className="flex flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault()
        void form.handleSubmit()
      }}
    >
      <PendingFieldset isPending={isBusy}>
        <form.Field name="name">
          {(field) => (
            <div className="flex flex-col gap-2">
              <TextField
                field={field}
                label="Your name"
                placeholder="e.g. Rina Putri"
                autoComplete="name"
              />
              {lastName && field.state.value !== lastName && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="self-start"
                  onClick={() => field.handleChange(lastName)}
                >
                  <History />
                  <span className="text-muted-foreground">Last login</span>
                  {lastName}
                </Button>
              )}
            </div>
          )}
        </form.Field>
        <form.Field name="sessionCode">
          {(field) => (
            <TextField
              field={field}
              label="Session code"
              description="Shown on the projector at the start of class."
              placeholder="e.g. CIPUTRA"
              autoComplete="off"
              maxLength={SESSION_CODE_MAX}
              className="font-mono tracking-[0.15em] uppercase"
              format={normalizeSessionCode}
            />
          )}
        </form.Field>
        {join.isError && (
          <p role="alert" className="text-sm text-destructive">
            {errorMessage(join.error)}
          </p>
        )}
        <PendingButton
          type="submit"
          size="lg"
          className="h-12 bg-brand text-base text-background hover:bg-brand/90"
          isPending={isBusy}
          pendingLabel="Joining…"
        >
          Continue
        </PendingButton>
      </PendingFieldset>
    </form>
  )
}
