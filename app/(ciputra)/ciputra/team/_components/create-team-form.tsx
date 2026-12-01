"use client"

import { useForm } from "@tanstack/react-form"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { FieldError } from "@/components/ui/field"
import { isMascot } from "@/lib/ciputra/identity"
import { createStudentTeamInput } from "@/lib/ciputra/schemas"
import { useTRPC } from "@/lib/trpc/client"

import { TextField } from "../../_components/form-fields"
import { MascotPicker } from "../../_components/mascot-picker"
import { PendingButton } from "../../_components/pending-button"
import { PendingFieldset } from "../../_components/pending-fieldset"
import { errorMessage } from "../../_lib/errors"

type Props = {
  onCreated: () => void
}

export function CreateTeamForm({ onCreated }: Props) {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const taken = useQuery(trpc.ciputra.membership.takenMascots.queryOptions())
  const create = useMutation(
    trpc.ciputra.membership.createTeam.mutationOptions({
      onSuccess: onCreated,
      onError: () =>
        queryClient.invalidateQueries({
          queryKey: trpc.ciputra.membership.takenMascots.queryKey(),
        }),
    })
  )
  const form = useForm({
    defaultValues: { name: "", mascot: "" },
    validators: { onSubmit: createStudentTeamInput },
    onSubmit: ({ value }) => {
      if (isMascot(value.mascot)) {
        create.mutate({ name: value.name, mascot: value.mascot })
      }
    },
  })
  const isBusy = create.isPending || create.isSuccess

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
            <TextField
              field={field}
              label="Team name"
              placeholder="e.g. Kopi Kita"
              autoComplete="off"
            />
          )}
        </form.Field>
        <form.Field name="mascot">
          {(field) => (
            <div className="flex flex-col gap-2">
              <MascotPicker
                value={isMascot(field.state.value) ? field.state.value : null}
                taken={taken.data ?? []}
                onChange={(mascot) => field.handleChange(mascot)}
              />
              <FieldError
                errors={
                  field.state.meta.errors.length ? field.state.meta.errors : []
                }
              />
            </div>
          )}
        </form.Field>
        {create.isError && (
          <p role="alert" className="text-sm text-destructive">
            {errorMessage(create.error)}
          </p>
        )}
        <PendingButton
          type="submit"
          size="lg"
          className="h-12 bg-brand text-base text-background hover:bg-brand/90"
          isPending={isBusy}
          pendingLabel="Creating…"
        >
          Create team
        </PendingButton>
      </PendingFieldset>
    </form>
  )
}
