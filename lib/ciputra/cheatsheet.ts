import type { Accent } from "./deck"
import type { CheatsheetLang } from "./handout"

export type CheatsheetPart = {
  label: string
  accent: Accent
  summary: string
  points: readonly string[]
  check: string
}

export type PromptPart = { label: string; example: string }

export type Cheatsheet = {
  title: string
  intro: string
  parts: readonly CheatsheetPart[]
  promptTitle: string
  prompt: readonly PromptPart[]
  skillNote: string
  source: string
}

export const CHEATSHEETS: Record<CheatsheetLang, Cheatsheet> = {
  id: {
    title: "4D Framework",
    intro:
      "Empat kebiasaan biar AI beneran bantu: efektif, efisien, etis dan aman.",
    parts: [
      {
        label: "Delegation",
        accent: "blue",
        summary: "Pilih tugasnya.",
        points: [
          "Serahkan ke AI: riset, rangkuman, dan bikin banyak varian dengan cepat.",
          "Tetap di tanganmu: harga, modal, dan pilihan akhir.",
          "Satu prompt, satu tugas.",
        ],
        check: "Kalau salah langkah bisa bikin rugi, keputusannya di tanganmu.",
      },
      {
        label: "Description",
        accent: "violet",
        summary: "Jelasin yang kamu mau.",
        points: [
          "Peran, konteks, tugas, format. Kurang satu aja, jawabannya jadi pasaran.",
          "Detail itu konteks yang relevan, bukan prompt yang panjang.",
          "Yang selalu sama, simpan jadi skill.",
        ],
        check: "Jawabannya cocok buat brand mana pun? Tambah konteksnya.",
      },
      {
        label: "Discernment",
        accent: "amber",
        summary: "Nilai hasilnya.",
        points: [
          "Fakta: harga, angka penjualan dan nama pesaing bisa dikarang. Cek sendiri.",
          "Kata-kata pasaran: kalau cocok buat semua brand, nggak ada gunanya.",
          "Milik orang lain: nama dan logo dari AI bisa mirip brand yang sudah ada.",
        ],
        check: 'Tanya balik: "Apa kelemahan rekomendasimu sendiri?"',
      },
      {
        label: "Diligence",
        accent: "rose",
        summary: "Tanggung jawab.",
        points: [
          "Bilang terus terang bagian mana yang dibantu AI.",
          "Jangan kirim nama, nomor atau chat pelanggan asli ke AI.",
          "Chat panjang bikin AI lupa awalnya. Buka chat baru, kirim lagi brief-nya.",
        ],
        check: "AI cuma bantu. Hasilnya tetap tanggung jawabmu.",
      },
    ],
    promptTitle: "Rumus prompt",
    prompt: [
      { label: "Peran", example: "Kamu brand strategist untuk UMKM makanan." },
      {
        label: "Konteks",
        example:
          "Kami jual sambal bawang rumahan di Surabaya, Rp25 ribu, lewat WhatsApp.",
      },
      { label: "Tugas", example: "Buat 2 persona pembeli kami." },
      {
        label: "Format",
        example: "Dalam tabel, maksimal 60 kata per persona.",
      },
    ],
    skillNote:
      "Simpan peran, konteks dan format sebagai Skill di Claude, Gem di Gemini, atau custom GPT / Project di ChatGPT.",
    source:
      "Berdasarkan AI Fluency Framework dari Dakan, Feller dan Anthropic (2025).",
  },
  en: {
    title: "4D Framework",
    intro:
      "Four habits that make AI actually help: effective, efficient, ethical and safe.",
    parts: [
      {
        label: "Delegation",
        accent: "blue",
        summary: "Choose the task.",
        points: [
          "Hand to AI: research, summaries, and lots of variations fast.",
          "Keep for yourself: price, budget, and the final pick.",
          "One prompt, one task.",
        ],
        check:
          "If a wrong call could cost you money, the decision stays yours.",
      },
      {
        label: "Description",
        accent: "violet",
        summary: "Say what you want.",
        points: [
          "Role, context, task, format. Miss one and the answer turns generic.",
          "Detail means relevant context, not a longer prompt.",
          "Save what never changes as a skill.",
        ],
        check: "Would the answer fit any brand? Add more context.",
      },
      {
        label: "Discernment",
        accent: "amber",
        summary: "Judge the result.",
        points: [
          "Facts: prices, sales figures and competitor names can be made up. Check them yourself.",
          "Generic words: if it fits every brand, it's no use to yours.",
          "Someone else's: AI names and logos can look like existing brands.",
        ],
        check:
          'Ask back: "What are the weaknesses of your own recommendation?"',
      },
      {
        label: "Diligence",
        accent: "rose",
        summary: "Own the outcome.",
        points: [
          "Be open about which parts AI helped with.",
          "Never send real customer names, numbers or chats to AI.",
          "Long chats make AI forget the start. Open a new chat and resend the brief.",
        ],
        check: "AI only helps. The result is still yours.",
      },
    ],
    promptTitle: "Prompt formula",
    prompt: [
      { label: "Role", example: "You're a brand strategist for food SMEs." },
      {
        label: "Context",
        example:
          "We sell homemade shallot sambal in Surabaya, Rp25k, through WhatsApp.",
      },
      { label: "Task", example: "Write 2 buyer personas for us." },
      { label: "Format", example: "As a table, at most 60 words per persona." },
    ],
    skillNote:
      "Save the role, context and format as a Skill in Claude, a Gem in Gemini, or a custom GPT / Project in ChatGPT.",
    source:
      "Based on the AI Fluency Framework by Dakan, Feller and Anthropic (2025).",
  },
}
