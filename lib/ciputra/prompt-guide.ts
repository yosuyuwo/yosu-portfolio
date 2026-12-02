export type PromptPart = {
  label: string
  text: string
  example: string
}

export type PromptExample = {
  name: string
  use: string
  text: string
}

export const PROMPT_PARTS: readonly PromptPart[] = [
  {
    label: "Role",
    text: "Who the AI should be.",
    example: "Kamu adalah color expert.",
  },
  {
    label: "Task",
    text: "One clear question or job.",
    example: "Warna apa yang cocok untuk memberikan kesan elegan?",
  },
  {
    label: "Context",
    text: "What it needs to know about your business.",
    example:
      "Untuk website butik gaun di Surabaya, pembelinya perempuan 25–35 tahun.",
  },
  {
    label: "Format",
    text: "What to give back, and how much.",
    example: "Berikan aku 3 varian kombinasi warnanya untuk website.",
  },
]

export const PROMPT_EXAMPLES: readonly PromptExample[] = [
  {
    name: "Colours",
    use: "For the Feel line of your brief.",
    text: "Kamu adalah color expert. Warna apa yang cocok untuk memberikan kesan elegan untuk website butik gaun di Surabaya? Pembelinya perempuan 25–35 tahun. Berikan aku 3 varian kombinasi warnanya untuk website, masing-masing dengan kode hex dan di bagian mana tiap warna dipakai.",
  },
  {
    name: "Fonts",
    use: "Pick a pair, then name it in your brief.",
    text: "Kamu adalah typography expert. Pasangan font apa dari Google Fonts yang cocok untuk kesan hangat dan buatan tangan, untuk website toko keramik kecil? Berikan 3 pasangan (font judul dan font isi), masing-masing dengan alasan satu kalimat.",
  },
  {
    name: "Hero headline",
    use: "When the first screen needs a headline.",
    text: "Kamu adalah copywriter. Tulis judul hero untuk landing page kedai kopi dekat kampus. Pembelinya mahasiswa yang cari tempat nugas sampai malam. Berikan 5 pilihan judul, maksimal 8 kata, plus satu teks tombol CTA.",
  },
]
