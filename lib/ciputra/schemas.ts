import { z } from "zod"

import { SLIDE_TONES } from "./deck"
import { MASCOTS, normalizeSessionCode } from "./identity"
import { SCREENS } from "./session"

export const MAX_SHARE_LINKS = 15
export const MAX_SCREENSHOTS = 10
export const MAX_NOTE_LENGTH = 20_000
export const MAX_BEST_PROMPT = 3000

const trimmed = (max: number) => z.string().trim().max(max)
const required = (label: string, max: number) =>
  trimmed(max).min(1, `${label} is required`)

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:"
  } catch {
    return false
  }
}

export const shareLinkSchema = trimmed(500).refine(isHttpsUrl, {
  message: "Paste the full share link, starting with https://",
})

export const studentNameSchema = required("Your name", 40)

export const SESSION_CODE_MIN = 4
export const SESSION_CODE_MAX = 8

export const sessionCodeSchema = z
  .string()
  .transform(normalizeSessionCode)
  .pipe(
    z
      .string()
      .min(SESSION_CODE_MIN, "Session codes have 4 to 8 characters")
      .max(SESSION_CODE_MAX, "Session codes have 4 to 8 characters")
  )

export const joinInput = z.object({
  name: studentNameSchema,
  sessionCode: sessionCodeSchema,
})

export const joinTeamInput = z.object({
  teamId: z.uuid("Pick your team from the list"),
})

export const renameStudentInput = z.object({ name: studentNameSchema })

export const createStudentTeamInput = z.object({
  name: required("Team name", 40),
  mascot: z.enum(MASCOTS, "Pick a mascot for your team"),
})

export const setSessionCodeInput = z.object({
  code: sessionCodeSchema.nullable(),
})

const fileId = z.uuid().nullable()

export const submissionFields = z.object({
  companyName: required("A name", 80),
  problem: required("This field", 400),
  targetCountry: required("This field", 200),
  differentiator: required("This field", 400),
  facts: required("This field", 600),
  feel: required("This field", 400),
  pricing: required("This field", 200),
  pitchScript: trimmed(4000),
  bestPrompt: required("Your prompt", MAX_BEST_PROMPT),
  shareLinks: z.array(shareLinkSchema).max(MAX_SHARE_LINKS),
  pitchFileId: fileId,
  logoFileId: fileId,
  posterFileId: fileId,
  slidesFileId: fileId,
  screenshotFileIds: z.array(z.uuid()).max(MAX_SCREENSHOTS),
})

export type SubmissionFields = z.infer<typeof submissionFields>

export const POLL_CHOICE_PATTERN = /^[a-z0-9-]{1,30}$/

export const pollVoteInput = z.object({
  slideId: z.string().min(1).max(60),
  choice: z.string().regex(POLL_CHOICE_PATTERN),
  questionId: z
    .string()
    .regex(/^[a-z0-9-]{1,20}$/)
    .optional(),
})

const rating = z.number().int().min(1).max(5)

export const pitchVoteInput = z.object({
  teamId: z.uuid(),
  idea: rating,
  moodboard: rating,
  pitch: rating,
})

export const judgeScoreInput = pitchVoteInput

export const folderNameSchema = required("Folder name", 60)
export const fileNameSchema = required("Name", 120)

export const createFolderInput = z.object({ name: folderNameSchema })
export const renameFolderInput = z.object({
  id: z.uuid(),
  name: folderNameSchema,
})
export const renameFileInput = z.object({ id: z.uuid(), name: fileNameSchema })
export const idInput = z.object({ id: z.uuid() })

export const createNoteInput = z.object({
  folderId: z.uuid().nullable(),
  name: fileNameSchema,
})

export const saveNoteInput = z.object({
  id: z.uuid(),
  name: fileNameSchema,
  body: z.string().max(MAX_NOTE_LENGTH),
  baseVersion: z.number().int().min(0),
})

export const createUploadInput = z.object({
  folderId: z.uuid().nullable(),
  name: fileNameSchema,
  mime: z.string().max(120),
  size: z.number().int().min(0),
})

export const presenterSignInInput = z.object({
  username: required("Username", 40),
  password: z.string().min(1, "Password is required").max(200),
})

export const setSlideInput = z.object({
  index: z.number().int().min(0),
  step: z.number().int().min(0).optional(),
})
export const slideProgressSchema = z.object({
  slideIndex: z.number().int().min(0),
  slideStep: z.number().int().min(0),
  maxSlideReached: z.number().int().min(0),
})
export const setScreenInput = z.object({ screen: z.enum(SCREENS) })
export const setPollInput = z.object({
  slideId: z.string().min(1).max(60),
  showResults: z.boolean(),
})
export const setPitchingTeamInput = z.object({ teamId: z.uuid().nullable() })
export const setFlagInput = z.object({ value: z.boolean() })
export const TIMER_LABEL_MAX = 40
export const PRESENTER_NOTE_MAX = 4000
const timerMinutes = z.number().int().min(1).max(120)
export const TIMER_STEPS_MINUTES = [1, 3, 5] as const
export const pickTimerInput = z.object({ timerId: z.uuid() })
export const adjustTimerInput = z.object({
  minutes: z.number().int().min(-60).max(60),
})
export const TIMER_SUBTITLE_MAX = 120
export const createTimerInput = z.object({
  label: required("Timer name", TIMER_LABEL_MAX),
  subtitle: trimmed(TIMER_SUBTITLE_MAX)
    .nullish()
    .transform((value) => value || null),
  minutes: timerMinutes,
  tone: z.enum(SLIDE_TONES),
})
export const updateTimerInput = createTimerInput.extend({ id: z.uuid() })
export const deleteTimerInput = z.object({ id: z.uuid() })
export const savePresenterNoteInput = z.object({
  key: z.string().min(1).max(140),
  body: z.string().max(PRESENTER_NOTE_MAX),
})
export const createQuickNoteInput = z.object({
  body: required("Note", PRESENTER_NOTE_MAX),
})
export const updateQuickNoteInput = createQuickNoteInput.extend({
  id: z.uuid(),
})
export const deleteQuickNoteInput = z.object({ id: z.uuid() })
export const createTeamInput = z.object({ name: required("Team name", 40) })
export const updateTeamInput = z.object({
  id: z.uuid(),
  name: required("Team name", 40),
  mascot: z.enum(MASCOTS).nullable(),
})
export const updateStudentInput = z.object({
  id: z.uuid(),
  name: studentNameSchema,
  teamId: z.uuid().nullable(),
})
export const PURGE_CONFIRMATION = "DELETE"
export const purgeInput = z.object({ confirm: z.literal(PURGE_CONFIRMATION) })

// the form keeps blank link rows while typing; they're dropped before saving
export const submissionFormSchema = submissionFields.extend({
  shareLinks: z
    .array(z.union([z.literal(""), shareLinkSchema]))
    .max(MAX_SHARE_LINKS),
})

export type SubmissionFormValues = z.infer<typeof submissionFormSchema>

export function toSubmissionInput(
  values: SubmissionFormValues
): SubmissionFields {
  return {
    ...values,
    shareLinks: values.shareLinks.map((link) => link.trim()).filter(Boolean),
  }
}
