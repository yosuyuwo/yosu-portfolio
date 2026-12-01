import type { CiputraSite } from "./host"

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

// the uc site keeps the same columns but asks for a prototype instead of a positioning
const SUBMISSION_COPY: Record<CiputraSite, SubmissionCopy> = {
  ciputra: {
    fields: {
      companyName: {
        label: "Brand name",
        placeholder: "e.g. Sambal Dapur Ani",
      },
      targetCountry: {
        label: "Target customer",
        placeholder: "e.g. Students living in kos, 19–23",
      },
      problem: {
        label: "Competitors, and why you're better",
        placeholder:
          "e.g. Sambal Mak Ijah and Sambal Rawit Jaya sell big jars for families. Ours is for people who live alone: small jars, clear expiry dates, no leaks.",
      },
      pricing: {
        label: "Price and positioning",
        placeholder:
          "e.g. Rp25 ribu a jar, the homemade sambal for people who cook for one",
      },
      pitchScript: {
        label: "Pitch script",
        placeholder:
          "e.g. Hi, I'm Ani from Sambal Dapur Ani. If you live alone…",
      },
      bestPrompt: {
        label: "Best prompt",
        placeholder:
          "e.g. Kamu brand strategist untuk UMKM makanan. Kami menjual sambal bawang rumahan di Surabaya, Rp25 ribu, lewat WhatsApp…",
      },
    },
    files: {
      logoFileId: { label: "Logo", hint: "An image." },
      posterFileId: { label: "Positioning board", hint: "Image or PDF." },
      slidesFileId: { label: "Slides", hint: "PDF or PowerPoint." },
    },
    sections: {
      ...SECTIONS_SHARED,
      basics: {
        title: "Your brand",
        hint: "The basics. Keep each answer short.",
      },
      prompt: {
        title: "Your best prompt",
        hint: "The judges score your prompting on efficiency, info gained and accuracy. Paste the prompt your team is proudest of, word for word.",
      },
    },
    linkField: null,
  },
  uc: {
    fields: {
      companyName: { label: "Business name", placeholder: "e.g. Kala Keramik" },
      targetCountry: {
        label: "Who it's for",
        placeholder: "e.g. Office workers in their 20s",
      },
      problem: {
        label: "Theme & feel, and why",
        placeholder:
          "e.g. Warm, handmade, calm. Raw-clay grey and celadon green like the glaze, because our guests come to slow down.",
      },
      pricing: {
        label: "Prototype link",
        placeholder: "https://claude.ai/…",
      },
      pitchScript: {
        label: "Pitch script",
        placeholder:
          "e.g. This is Kala Keramik's booking page. We chose clay colours because…",
      },
      bestPrompt: {
        label: "Build prompt",
        placeholder:
          "e.g. Halaman booking workshop Kala Keramik. Satu tujuan: pengunjung booking lewat tombol WhatsApp…",
      },
    },
    files: {
      logoFileId: {
        label: "Prototype screenshot",
        hint: "In case the link doesn't open.",
      },
      posterFileId: {
        label: "References",
        hint: "Your 3 references or moodboard. Image or PDF.",
      },
      slidesFileId: { label: "Slides", hint: "PDF or PowerPoint." },
    },
    sections: {
      ...SECTIONS_SHARED,
      basics: {
        title: "Your page",
        hint: "The basics, the link to your prototype, and why it looks the way it does.",
      },
      prompt: {
        title: "Your build prompt",
        hint: "The judges score how much of your position, what buyers get and the feel it carried. Paste the prompt that built your prototype, word for word.",
      },
    },
    linkField: "pricing",
  },
}

export function submissionCopy(site: CiputraSite): SubmissionCopy {
  return SUBMISSION_COPY[site]
}
