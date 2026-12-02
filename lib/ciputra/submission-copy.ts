export type SubmissionTextKey =
  | "companyName"
  | "targetCountry"
  | "problem"
  | "differentiator"
  | "facts"
  | "feel"
  | "pricing"
  | "pitchScript"
  | "bestPrompt"

export const BRIEF_FIELDS = [
  "problem",
  "targetCountry",
  "differentiator",
  "facts",
  "feel",
] as const satisfies readonly SubmissionTextKey[]

export type SubmissionFileKey = "logoFileId" | "posterFileId" | "slidesFileId"

type FieldCopy = { label: string; placeholder: string }
type FileCopy = { label: string; hint: string }
type SectionCopy = { title: string; hint: string }

export type SubmissionCopy = {
  fields: Record<SubmissionTextKey, FieldCopy>
  files: Record<SubmissionFileKey, FileCopy>
  sections: Record<
    "basics" | "brief" | "pitch" | "prompt" | "links" | "extras",
    SectionCopy
  >
  linkField: SubmissionTextKey | null
}

const SECTIONS_SHARED = {
  pitch: {
    title: "Your pitch",
    hint: "5 to 15 minutes on stage. Type your script, or attach a file.",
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

// the stored columns predate the brief slide: problem holds bisnis, target_country pembeli, pricing the page link
export const SUBMISSION_COPY: SubmissionCopy = {
  fields: {
    companyName: { label: "Business name", placeholder: "e.g. Kala Keramik" },
    problem: {
      label: "Bisnis",
      placeholder:
        "e.g. Handmade stoneware cups, bowls and plates, plus a Saturday wheel workshop, from a small studio in Surabaya",
    },
    targetCountry: {
      label: "Pembeli",
      placeholder:
        "e.g. Young working people who like handmade things, and want to know it's really made by hand",
    },
    differentiator: {
      label: "Pembeda",
      placeholder:
        "e.g. You can come to the studio on Saturday and see, or make, the same pieces we sell",
    },
    facts: {
      label: "Fakta",
      placeholder:
        "e.g. Gelas Pagi Rp165 ribu, Mug Senja Rp185 ribu. Workshop every Saturday 10.00–13.00, Rp350 ribu, 8 seats. Order on WhatsApp. No testimonials yet.",
    },
    feel: {
      label: "Feel",
      placeholder:
        "e.g. Calm, tidy and handmade, not busy. Clay colours and real hand photos, like the reference we attached.",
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
      label: "Prompt",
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
      hint: "Your business name and the link to your landing page.",
    },
    brief: {
      title: "Your document",
      hint: "The five parts from the brief slide: bisnis, pembeli, pembeda, fakta, feel. Copy them from the document in your Files.",
    },
    prompt: {
      title: "Your prompt",
      hint: "Paste the message you sent the AI, word for word.",
    },
  },
  linkField: "pricing",
}
