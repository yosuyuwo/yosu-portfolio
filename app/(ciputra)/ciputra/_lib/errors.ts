import { TRPCClientError } from "@trpc/client"

const FALLBACK = "Something went wrong. Please try again."

export function errorMessage(error: unknown): string {
  if (error instanceof TRPCClientError && error.message) return error.message
  return FALLBACK
}
