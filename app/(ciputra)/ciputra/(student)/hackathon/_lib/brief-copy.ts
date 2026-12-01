import type { CiputraSite } from "@/lib/ciputra/host"

type BriefItem = { title: string; detail: string }

export type BriefCopy = {
  title: string
  description: string
  steps: readonly BriefItem[]
  ideas: readonly BriefItem[]
}

const CIPUTRA_STEPS = [
  {
    title: "Pick your business",
    detail:
      "Take one of the business ideas below, or use a teammate's real business.",
  },
  {
    title: "Meet your buyer",
    detail:
      "Ask AI for 3 very different personas, pick one, and change a detail to match people you actually know.",
  },
  {
    title: "Check the market",
    detail:
      "Read real 2–3 star reviews on Shopee or Google Maps. Paste them into AI to group the complaints, and find the most common one nobody fixes.",
  },
  {
    title: "Check 3 competitors yourself",
    detail:
      "Open their stores and note each one's price, its promise in one line, and what buyers complain about.",
  },
  {
    title: "Write your position",
    detail:
      "Let AI interview you for the origin story, then write one line: For [persona] who [need], [brand] is the [product] that [difference], unlike [competitor].",
  },
  {
    title: "Swap test, submit, then pitch",
    detail:
      "Put a competitor's name in your line: if it still fits, sharpen the difference. Put it all on one page (Canva or a note in Files), then in Submit paste your best prompt and every chat link. In your 1-minute pitch, say which parts AI helped with.",
  },
] as const satisfies readonly BriefItem[]

const CIPUTRA_IDEAS = [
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
    title: "Sambal rumahan",
    detail: "Homemade sambal in jars, Rp25 ribu, ordered over WhatsApp.",
  },
  {
    title: "Nail studio",
    detail: "A one-room home studio, Rp80–200 ribu a set, booked through DMs.",
  },
  {
    title: "Laundry antar-jemput",
    detail:
      "Laundry by the kilo with pickup from kos rooms, Rp7 ribu per kg, two-day turnaround.",
  },
  {
    title: "Katering sehat mingguan",
    detail:
      "Weekly lunch boxes for office workers, Rp35 ribu a box, ordered by Sunday night.",
  },
  {
    title: "Foto produk UMKM",
    detail:
      "Product photos for small online sellers, Rp150 ribu for 10 photos, shot at home.",
  },
  {
    title: "Les bahasa Inggris SD",
    detail:
      "Small online English classes for primary school kids, Rp300 ribu a month.",
  },
] as const satisfies readonly BriefItem[]

const UC_STEPS = [
  {
    title: "Pick your business",
    detail:
      "Take one of the business ideas below, or use a teammate's real business.",
  },
  {
    title: "Find your position",
    detail:
      "Check 3 competitors yourself: price, main promise, what buyers complain about. Then run the Posisi skill from Handout: it interviews you about your buyer, you pick one persona, and you end with one line that says how you differ.",
  },
  {
    title: "List what they get",
    detail:
      "Run the UI/UX halaman skill with your position line: it ranks what your buyer gets and turns it into the page's sections. Then run the Copywriter halaman skill on those sections for real text.",
  },
  {
    title: "Set the feel",
    detail:
      "Run the Pedoman desain skill with your persona and 3 references, plus one page you don't want to look like. Pick one of its 2 directions. Every colour and font needs a reason tied to your buyer.",
  },
  {
    title: "Build, check, submit, then pitch",
    detail:
      "One teammate fills in the Prompt build skill and runs it in Claude Design (backup: Gemini Canvas). Screenshot the page on a phone, run the Cek hasil skill, and make its edits once. In Submit, add the prototype link, the build prompt and every chat link. In your 1-minute pitch, show the page and explain its position, feel and why.",
  },
] as const satisfies readonly BriefItem[]

const UC_IDEAS = [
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

const BRIEF_COPY: Record<CiputraSite, BriefCopy> = {
  ciputra: {
    title: "Find the position for one brand",
    description:
      "40 minutes as a team to meet your buyer, check the market and the competition, and say in one line why people should pick you. Here's the plan.",
    steps: CIPUTRA_STEPS,
    ideas: CIPUTRA_IDEAS,
  },
  uc: {
    title: "Build the page for one business",
    description:
      "About 35 minutes as a team. Each step feeds the next: your position, what buyers get, the feel, then one build prompt. Save each result as a note in Files. Here's the plan.",
    steps: UC_STEPS,
    ideas: UC_IDEAS,
  },
}

export function briefCopy(site: CiputraSite): BriefCopy {
  return BRIEF_COPY[site]
}
