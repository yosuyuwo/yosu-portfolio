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
    title: "Brainstorm each part with AI",
    detail:
      "Work through the document with AI, one part at a time: bisnis, pembeli, pembeda, fakta, feel. Save it in Files.",
  },
  {
    title: "Build it in Gemini Canvas",
    detail:
      "Get your files and references ready, then send them to Gemini Canvas.",
  },
  {
    title: "Submit, then pitch",
    detail:
      "Add your page link in Submit, then pitch for 5 to 15 minutes: who the page is for, and why it's laid out the way it is.",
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
    "As a team: brainstorm your document with AI, build one landing page in Gemini Canvas, then pitch it. Here's the plan.",
  steps: STEPS,
  ideas: IDEAS,
}
