"use client"

import { useMutation } from "@tanstack/react-query"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { Input } from "@/components/ui/input"
import { normalizeSessionCode } from "@/lib/ciputra/identity"
import { SESSION_CODE_MAX } from "@/lib/ciputra/schemas"
import { useTRPC } from "@/lib/trpc/client"

import { PendingButton } from "../../../_components/pending-button"
import { PendingFieldset } from "../../../_components/pending-fieldset"
import { usePresenterRefresh } from "../_hooks/use-presenter-action"
import { Panel } from "./panel"

type Props = {
  sessionCode: string | null
  isJoiningOpen: boolean
}

export function SessionCodePanel({ sessionCode, isJoiningOpen }: Props) {
  const trpc = useTRPC()
  const [draft, setDraft] = useState("")
  const refresh = usePresenterRefresh()
  const setCode = useMutation(
    trpc.ciputra.presenter.setSessionCode.mutationOptions({
      ...refresh,
      onSuccess: () => {
        setDraft("")
        void refresh.onSuccess()
      },
    })
  )

  const isToggling = setCode.isPending && setCode.variables.code !== draft

  return (
    <Panel title="Session code">
      <p className="text-sm text-muted-foreground">
        {sessionCode ? (
          <>
            {isJoiningOpen ? "Students join with" : "Joining is closed for"}{" "}
            <span className="font-mono text-lg font-semibold tracking-[0.15em] text-foreground">
              {sessionCode}
            </span>
          </>
        ) : (
          "No session yet. Set a code to let students in."
        )}
      </p>
      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          setCode.mutate({ code: draft })
        }}
      >
        <PendingFieldset isPending={setCode.isPending}>
          <Input
            value={draft}
            maxLength={SESSION_CODE_MAX}
            placeholder="4–8 letters, e.g. CIPUTRA"
            aria-label="New session code"
            className="font-mono uppercase"
            onChange={(event) =>
              setDraft(normalizeSessionCode(event.target.value))
            }
          />
          <PendingButton
            type="submit"
            disabled={draft.length < 4}
            isPending={setCode.isPending && setCode.variables.code === draft}
          >
            Set
          </PendingButton>
        </PendingFieldset>
      </form>
      {sessionCode && (
        <Button
          type="button"
          variant="outline"
          disabled={setCode.isPending}
          aria-busy={isToggling || undefined}
          onClick={() =>
            setCode.mutate({ code: isJoiningOpen ? null : sessionCode })
          }
        >
          {isToggling && <Spinner />}
          {isJoiningOpen ? "Close joining" : "Reopen joining"}
        </Button>
      )}
      <p className="text-xs text-muted-foreground">
        Each code keeps its own live slide, visited slides and poll results.
        Setting an earlier code again picks up where it left off. Teams and the
        hackathon are shared. Use &ldquo;Delete all session data&rdquo; after a
        test run.
      </p>
    </Panel>
  )
}
