"use client"

import { useMutation } from "@tanstack/react-query"
import { ExternalLink, Sparkles } from "lucide-react"
import Link from "next/link"

import { PRESENTER_HOME_PATH } from "@/lib/ciputra/presenter"
import { useTRPC } from "@/lib/trpc/client"

import { PendingButton } from "../../../_components/pending-button"
import { usePresenterRefresh } from "../_hooks/use-presenter-action"
import { Panel } from "./panel"

type Props = {
  isRevealed: boolean
}

export function RevealPanel({ isRevealed }: Props) {
  const trpc = useTRPC()
  const callbacks = usePresenterRefresh()
  const setRevealed = useMutation(
    trpc.ciputra.presenter.setRevealed.mutationOptions(callbacks)
  )

  return (
    <Panel
      title="Reveal"
      action={
        <Link
          href="/results"
          target="_blank"
          className="inline-flex items-center gap-1 text-sm text-brand hover:underline"
        >
          Results screen <ExternalLink className="size-3.5" />
        </Link>
      }
    >
      <p className="text-sm text-muted-foreground">
        One champion team. Each section ranks the teams and pays the top three:
        Positioning 50/35/15, Idea 40/28/12, Pitch 30/21/9, Prompt 20/14/6. Quiz
        points are added on top. Each judge counts as 5 votes, and only judges
        score the prompt.{" "}
        <Link
          href={`${PRESENTER_HOME_PATH}/submissions`}
          className="text-brand hover:underline"
        >
          Score teams in Submissions
        </Link>
        .
      </p>
      {isRevealed ? (
        <PendingButton
          type="button"
          variant="outline"
          isPending={setRevealed.isPending}
          onClick={() => setRevealed.mutate({ value: false })}
        >
          Hide results again
        </PendingButton>
      ) : (
        <PendingButton
          type="button"
          size="lg"
          className="h-12 bg-hire text-background hover:bg-hire/90"
          isPending={setRevealed.isPending}
          pendingLabel="Revealing…"
          onClick={() => setRevealed.mutate({ value: true })}
        >
          <Sparkles /> Reveal results
        </PendingButton>
      )}
    </Panel>
  )
}
