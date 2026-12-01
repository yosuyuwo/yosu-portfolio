type BriefItem = { title: string; detail: string }

export type BriefCopy = {
  title: string
  description: string
  steps: readonly BriefItem[]
  ideas: readonly BriefItem[]
}

const STEPS = [
  {
    title: "Pick your business",
    detail:
      "Take one of the business ideas below, or use a teammate's real business.",
  },
  {
    title: "Write a five-line brief",
    detail:
      "Business: what you sell and where. Buyer: who it's for and why they come. Goal: one action and the button's words. Facts: real price, schedule, contact, testimonials if you have them. Feel: three adjectives, plus one look to avoid. Save it as a note in Files.",
  },
  {
    title: "Build it with the skill",
    detail:
      "One teammate opens Gemini Canvas, Lovable or Claude Design. Copy the Landing page skill from Handout, then your brief, into the first message. Answer the AI's questions with real facts, and never let it make them up.",
  },
  {
    title: "Check it on a phone",
    detail:
      'Open the page on a phone and go through the checklist in Handout. For every "no", ask for one specific edit. Three edits at most.',
  },
  {
    title: "Submit, then pitch",
    detail:
      "In Submit, add the page link, your brief and every chat link. In your 1-minute pitch, show the page on a phone and explain the order of its sections and its button.",
  },
] as const satisfies readonly BriefItem[]

const IDEAS = [
  {
    title: "Kopi susu gerobak",
    detail:
      "A coffee cart near campus, Rp12–18 ribu a cup, busiest before 9 a.m.",
  },
  {
    title: "Thrift shop",
    detail:
      "Curated secondhand clothes sold through Instagram Live, Rp50–150 ribu.",
  },
  {
    title: "Nail studio",
    detail: "A one-room home studio, Rp80–200 ribu a set, booked through DMs.",
  },
  {
    title: "Workshop lilin aromaterapi",
    detail:
      "Weekend candle-making classes, Rp250 ribu a person, 10 seats, take two candles home.",
  },
  {
    title: "Florist wisuda",
    detail:
      "Hand-tied graduation bouquets, Rp150–400 ribu, ordered over WhatsApp two days ahead.",
  },
  {
    title: "Ilustrasi custom",
    detail:
      "Custom portraits of couples and pets, Rp200 ribu a drawing, delivered as a file in 5 days.",
  },
  {
    title: "Foto produk UMKM",
    detail:
      "Product photos for small online sellers, Rp150 ribu for 10 photos, shot at home.",
  },
  {
    title: "Katering sehat mingguan",
    detail:
      "Weekly lunch boxes for office workers, Rp35 ribu a box, ordered by Sunday night.",
  },
] as const satisfies readonly BriefItem[]

export const BRIEF_COPY: BriefCopy = {
  title: "Build a landing page for one business",
  description:
    "About 35 minutes as a team: a short brief, one skill, one landing page, checked on a phone. Save your brief as a note in Files. Here's the plan.",
  steps: STEPS,
  ideas: IDEAS,
}
