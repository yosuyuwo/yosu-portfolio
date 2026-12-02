export type SubmissionTextKey =
  | "companyName"
  | "targetCountry"
  | "problem"
  | "pricing"
  | "pitchScript"
  | "bestPrompt"

export type SubmissionFileKey = "logoFileId" | "posterFileId" | "slidesFileId"

type FieldCopy = { label: string; placeholder: string }
type FileCopy = { label: string; hint: string }
type SectionCopy = { title: string; hint: string }

export type SubmissionCopy = {
  fields: Record<SubmissionTextKey, FieldCopy>
  files: Record<SubmissionFileKey, FileCopy>
  sections: Record<
    "basics" | "pitch" | "prompt" | "links" | "extras",
    SectionCopy
  >
  linkField: SubmissionTextKey | null
}

const SECTIONS_SHARED = {
  pitch: {
    title: "Your pitch",
    hint: "About 1 minute when read out loud. Type it, or attach a file.",
  },
  links: {
    title: "AI chat links",
    hint: "Paste the share link of every chat you used, one chat per task. Yosua reads these to see how you followed up.",
  },
  extras: {
    title: "Extras",
    hint: "All optional. Everything you upload here also lands in your team's Files.",
  },
}

// the stored columns predate the landing-page brief: pricing holds the page link, problem the value and where the page shows it
export const SUBMISSION_COPY: SubmissionCopy = {
  fields: {
    companyName: { label: "Business name", placeholder: "e.g. Kala Keramik" },
    targetCountry: {
      label: "Who it's for",
      placeholder:
        "e.g. Office workers in their 20s looking for a Saturday plan",
    },
    problem: {
      label: "Your value, and where the page shows it",
      placeholder:
        "e.g. Three hours away from screens in an 8-seat class, and you take your own mug home. Clay colours, hand photos and slow, friendly copy carry that.",
    },
    pricing: {
      label: "Landing page link",
      placeholder: "https://…",
    },
    pitchScript: {
      label: "Pitch script",
      placeholder:
        "e.g. This is Kala Keramik's booking page. The first screen answers what it is and who it's for…",
    },
    bestPrompt: {
      label: "Brief",
      placeholder:
        "e.g. Kala Keramik, studio keramik kecil di Surabaya. Workshop bikin mug tiap Sabtu, Rp350 ribu…",
    },
  },
  files: {
    logoFileId: {
      label: "Page screenshot",
      hint: "A phone screenshot, in case the link doesn't open.",
    },
    posterFileId: {
      label: "References",
      hint: "Pages or photos that inspired the feel. Image or PDF.",
    },
    slidesFileId: { label: "Slides", hint: "PDF or PowerPoint." },
  },
  sections: {
    ...SECTIONS_SHARED,
    basics: {
      title: "Your page",
      hint: "The basics, the link to your landing page, and the value it's built on.",
    },
    prompt: {
      title: "Your brief",
      hint: "The judges score how complete your brief was and how few edits it took. Paste the brief you gave the AI with the skill, word for word.",
    },
  },
  linkField: "pricing",
}
