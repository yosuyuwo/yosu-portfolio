"use client"

import {
  submissionCopy,
  type SubmissionCopy,
} from "@/lib/ciputra/submission-copy"

import { useCiputraSite } from "../_components/site-provider"

export function useSubmissionCopy(): SubmissionCopy {
  return submissionCopy(useCiputraSite())
}
