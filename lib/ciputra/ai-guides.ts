export type GuideTip = {
  title: string
  text: string
}

export type AiGuide = {
  id: string
  title: string
  description: string
  meaning: string
  analogy: string
  signsTitle: string
  signs: readonly string[]
  tipsTitle: string
  tips: readonly GuideTip[]
}

const CONTEXT_WINDOW_GUIDE: AiGuide = {
  id: "context-window",
  title: "Context window",
  description:
    "How much the AI can remember in one chat, and what to do when it starts to forget.",
  meaning:
    "Context window adalah batas ingatan AI dalam satu chat. Semua pesanmu, semua jawaban AI, dan file yang kamu kirim mengisi ingatan ini. Kalau sudah penuh, AI mulai lupa atau mencampur hal-hal dari awal chat.",
  analogy:
    "Seperti papan tulis di kelas: kalau sudah penuh, tulisan yang paling lama dihapus supaya ada tempat untuk yang baru.",
  signsTitle: "Signs it's full",
  signs: [
    "AI lupa nama bisnis, warna, atau aturan yang kamu sebut di awal.",
    "Hal yang sudah diperbaiki muncul lagi.",
    "Jawabannya makin melenceng dari yang kamu minta.",
  ],
  tipsTitle: "What to do",
  tips: [
    {
      title: "Satu tugas, satu chat",
      text: "Mulai chat baru untuk tugas baru, misalnya satu chat untuk warna, satu chat untuk menulis judul.",
    },
    {
      title: "Simpan brief-mu",
      text: "Tulis bisnis, pembeli, pembeda, fakta, dan feel di catatan. Kirim lagi di awal setiap chat baru.",
    },
    {
      title: "Minta ringkasan sebelum pindah",
      text: "Tulis “Ringkas semua keputusan kita sejauh ini”, lalu bawa ringkasannya ke chat baru.",
    },
    {
      title: "Kirim yang perlu saja",
      text: "Mau ubah satu bagian? Kirim bagian itu saja, bukan seluruh kode halamanmu.",
    },
  ],
}

const AI_SLOP_GUIDE: AiGuide = {
  id: "ai-slop",
  title: "AI slop",
  description:
    "What it is, how to spot it, and how to keep it out of your page.",
  meaning:
    "AI slop adalah hasil AI yang asal jadi. Kelihatannya rapi, tapi mirip ribuan website lain dan tidak menceritakan bisnismu. Ini terjadi kalau AI tidak diberi arahan yang jelas, jadi ia memakai pilihan yang paling umum.",
  analogy:
    "Seperti brosur template yang tinggal ganti nama toko: rapi, tapi tidak ada yang ingat.",
  signsTitle: "Signs of slop",
  signs: [
    "Warna gradasi ungu-biru dan emoji di mana-mana.",
    "Judul yang terdengar bagus tapi kosong, seperti “Solusi terbaik untuk Anda”.",
    "Kalimat yang cocok untuk bisnis apa saja.",
    "Testimoni dan angka yang dikarang AI.",
    "Foto stok, bukan foto produk asli.",
  ],
  tipsTitle: "How to avoid it",
  tips: [
    {
      title: "Kumpulkan 2–3 referensi",
      text: "Cari 2–3 website yang kamu suka, lalu ambil satu hal dari masing-masing: layout dari A, warna dari B, gaya judul dari C. Satu referensi saja hasilnya jadi tiruan.",
    },
    {
      title: "Jelaskan, jangan cuma kirim link",
      text: "Tulis bagian yang kamu suka, misalnya “hero dengan foto produk besar seperti di website A”. Kirim screenshot-nya juga.",
    },
    {
      title: "Pakai data dan foto asli",
      text: "Harga, jam buka, alamat, testimoni, dan foto produkmu sendiri. Kalau belum ada, minta AI mengosongkan bagian itu, bukan mengarang.",
    },
    {
      title: "Sebutkan yang tidak boleh",
      text: "Contoh: “Tanpa emoji, tanpa gradasi ungu, jangan pakai kata ‘terbaik’.”",
    },
    {
      title: "Cek ulang sebagai pembeli",
      text: "Kalau satu kalimat bisa dipakai bisnis lain, ganti dengan detail bisnismu.",
    },
  ],
}

export const AI_GUIDES: readonly AiGuide[] = [
  CONTEXT_WINDOW_GUIDE,
  AI_SLOP_GUIDE,
]
