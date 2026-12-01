"use client"

import { useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { useTRPC } from "@/lib/trpc/client"

import { errorMessage } from "../../../_lib/errors"

export function usePresenterRefresh() {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  return {
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: trpc.ciputra.presenter.pathKey(),
        }),
        queryClient.invalidateQueries({
          queryKey: trpc.ciputra.prep.pathKey(),
        }),
      ]),
    onError: (error: unknown) => toast.error(errorMessage(error)),
  }
}
