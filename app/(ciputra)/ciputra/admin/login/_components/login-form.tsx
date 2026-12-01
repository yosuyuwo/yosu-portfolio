"use client"

import { useForm } from "@tanstack/react-form"
import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"

import { authClient } from "@/lib/ciputra/auth-client"
import { PRESENTER_HOME_PATH } from "@/lib/ciputra/presenter"
import { presenterSignInInput } from "@/lib/ciputra/schemas"

import { TextField } from "../../../_components/form-fields"
import { PendingButton } from "../../../_components/pending-button"
import { PendingFieldset } from "../../../_components/pending-fieldset"

const TOO_MANY_REQUESTS = 429

async function signIn(values: {
  username: string
  password: string
}): Promise<void> {
  const { error } = await authClient.signIn.username(values)
  if (error?.status === TOO_MANY_REQUESTS)
    throw new Error("Too many attempts. Wait a few minutes.")
  if (error) throw new Error("That username and password don't match.")
}

export function LoginForm() {
  const router = useRouter()
  const login = useMutation({
    mutationFn: signIn,
    onSuccess: () => {
      router.replace(PRESENTER_HOME_PATH)
      router.refresh()
    },
  })
  const form = useForm({
    defaultValues: { username: "", password: "" },
    validators: { onSubmit: presenterSignInInput },
    onSubmit: ({ value }) => login.mutate(value),
  })
  const isBusy = login.isPending || login.isSuccess

  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault()
        void form.handleSubmit()
      }}
    >
      <PendingFieldset isPending={isBusy}>
        <form.Field name="username">
          {(field) => (
            <TextField
              field={field}
              label="Username"
              placeholder="e.g. yosua"
              autoComplete="username"
            />
          )}
        </form.Field>
        <form.Field name="password">
          {(field) => (
            <TextField
              field={field}
              label="Password"
              type="password"
              placeholder="Your admin password"
              autoComplete="current-password"
            />
          )}
        </form.Field>
        {login.isError && (
          <p role="alert" className="text-sm text-destructive">
            {login.error.message}
          </p>
        )}
        <PendingButton
          type="submit"
          size="lg"
          className="bg-brand text-background hover:bg-brand/90"
          isPending={isBusy}
          pendingLabel="Signing in…"
        >
          Sign in
        </PendingButton>
      </PendingFieldset>
    </form>
  )
}
