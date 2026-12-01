import "server-only"

import {
  championCopy,
  JUDGE_VOTE_WEIGHT,
  SCORED_PARTS,
} from "@/lib/ciputra/champion"
import type { ChatMark, ChatMessage, MapItem, Slide } from "@/lib/ciputra/deck"
import {
  CONTACT_EMAIL,
  SITE_DOMAIN_URL,
  SITE_HANDLE,
  SITE_NAME,
} from "@/lib/site-content"

import { SLIDES } from "./slides"

function reuse(id: string): Slide {
  const slide = SLIDES.find((item) => item.id === id)
  if (!slide) throw new Error(`The ciputra deck has no slide "${id}"`)
  return slide
}

const SCORING = championCopy("uc")

const PARTS = [
  { label: "Cara saya kerja", tone: "ink" },
  { label: "Mini hackathon", tone: "brand" },
] as const satisfies readonly MapItem[]

const PERAN: ChatMark = { label: "Peran", accent: "blue" }
const KONTEKS: ChatMark = { label: "Konteks", accent: "violet" }
const TUGAS: ChatMark = { label: "Tugas", accent: "amber" }
const FORMAT: ChatMark = { label: "Format", accent: "rose" }

const BRIEF: ChatMark = { label: "Brief", accent: "blue" }
const PEMBELI: ChatMark = { label: "Pembeli", accent: "violet" }
const ISI: ChatMark = { label: "Isi", accent: "amber" }
const FEEL: ChatMark = { label: "Tema & feel", accent: "rose" }

const KALA_CONTEXT =
  "Kala Keramik, studio keramik kecil di Surabaya. Workshop bikin mug tiap Sabtu, 3 jam, Rp350 ribu, 8 kursi. Booking lewat WhatsApp."

const LAZY_ASK: ChatMessage = {
  id: "lazy-ask",
  from: "user",
  parts: [{ text: "Bikinin website buat studio keramik." }],
}

const LAZY_REPLY: ChatMessage = {
  id: "lazy-reply",
  from: "ai",
  parts: [
    {
      text: "Ini website studio keramikmu: judul besar “Welcome to Our Pottery Studio”, tiga kartu layanan, galeri, dan tombol Contact Us.",
    },
  ],
}

const COPY_FIRST_ASK: ChatMessage = {
  id: "copy-1",
  from: "user",
  parts: [{ text: "Tulis teks buat halaman workshop keramikku." }],
}

const COPY_STRUCTURED_ASK: ChatMessage = {
  id: "copy-2",
  from: "user",
  parts: [
    { text: "Kamu copywriter untuk studio kreatif kecil.", mark: PERAN },
    {
      text: `${KALA_CONTEXT} Pesertanya kebanyakan pekerja muda yang cari kegiatan akhir pekan bareng teman.`,
      mark: KONTEKS,
    },
    { text: "Tulis isi halaman workshop-nya.", mark: TUGAS },
    {
      text: "Dalam tabel: bagian halaman dan teksnya. Judul maksimal 8 kata, gaya hangat.",
      mark: FORMAT,
    },
  ],
}

const SKILL_TASK = "Tulis isi halaman buat workshop edisi Natal."

const SKILL_WEEKLY_ASK: ChatMessage = {
  id: "weekly",
  from: "user",
  parts: [
    { text: "Kamu copywriter untuk studio kreatif kecil.", mark: PERAN },
    { text: KALA_CONTEXT, mark: KONTEKS },
    { text: SKILL_TASK, mark: TUGAS },
    {
      text: "Dalam tabel: bagian halaman dan teksnya. Judul maksimal 8 kata, gaya hangat.",
      mark: FORMAT,
    },
  ],
}

const SKILL_ASK: ChatMessage = {
  id: "weekly",
  from: "user",
  skill: { name: "Copywriter Kala", holds: [PERAN, KONTEKS, FORMAT] },
  parts: [{ text: SKILL_TASK, mark: TUGAS }],
}

const BUILD_ASK: ChatMessage = {
  id: "build",
  from: "user",
  parts: [
    {
      text: "Halaman booking workshop Kala Keramik. Satu tujuan: pengunjung booking lewat tombol WhatsApp.",
      mark: BRIEF,
    },
    {
      text: "Buat Nadia, 26, karyawan di Surabaya yang cari kegiatan Sabtu bareng sahabatnya.",
      mark: PEMBELI,
    },
    {
      text: "Pakai teks ini apa adanya: judul, 3 alasan ikut, jadwal dan harga, FAQ, tombol.",
      mark: ISI,
    },
    {
      text: "Hangat, buatan tangan, tenang. Terracotta, krem dan hijau sage. Judul serif, banyak ruang kosong, foto tangan berlumur tanah liat.",
      mark: FEEL,
    },
    { text: "Satu halaman, rapi di HP dulu." },
  ],
}

export const UC_SLIDES: readonly Slide[] = [
  {
    id: "title",
    title: "Siapin bahannya dulu, baru vibe coding.",
    blocks: [
      {
        kind: "meta",
        items: [
          {
            title: "Yosua Yuwono",
            detail: "Product engineer, co-founder Techova Labs",
          },
        ],
      },
      {
        kind: "figure",
        name: "formulir",
        label:
          "Formulir prompt dengan empat kolom: begitu kolom Konteks diisi, jawaban AI berubah dari umum jadi spesifik",
      },
    ],
    notes:
      "Tampil selama mahasiswa masuk. Minta semua buka situsnya di HP dan login pakai nama dan kode sesi. Habis slide agenda, buka halaman Timer, pilih Creating teams, Show on projector, lalu Start: 3 menit untuk bikin tim.",
  },
  reuse("about-me"),
  {
    id: "agenda",
    title: "Agenda",
    isTitleHidden: true,
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Cara saya kerja",
            accent: "violet",
            text: "Context window, prompt terstruktur dan skill, lalu langkah yang saya siapkan sebelum minta AI bikin halaman.",
            example: "Satu kasus dari awal sampai prototipe jadi.",
          },
          {
            label: "Mini hackathon",
            accent: "amber",
            text: "Satu tim, satu bisnis: tentukan tema dan feel-nya, bikin prototipe halamannya, lalu jelaskan kenapa.",
            example: "Tab Hackathon sudah bisa dibuka dari sekarang.",
          },
        ],
      },
    ],
    notes:
      "Setengah menit. Kiri yang kamu tunjukkan, kanan yang mereka kerjakan. Tunjuk tab Hackathon di HP mereka: mereka sudah bisa baca brief dan pilih ide bisnis sambil kamu ngomong. Setelah slide ini, pindah ke halaman Timer untuk timer bikin tim.",
  },
  reuse("poll-ai-tools"),
  {
    id: "poll-vibe-coding",
    title: "Pernah bikin halaman web pakai AI?",
    blocks: [
      {
        kind: "text",
        text: "Jawab di HP-mu. Website, landing page, atau prototipe aplikasi.",
      },
    ],
    poll: {
      kind: "choice",
      question: "Pernah bikin halaman web pakai AI?",
      options: [
        { id: "never", label: "Belum pernah" },
        {
          id: "tried",
          label: "Pernah coba sekali dua kali",
          hint: "Hasilnya belum sesuai bayangan",
        },
        { id: "often", label: "Lumayan sering" },
      ],
    },
    notes:
      "Buka voting, kasih 30 detik, tampilkan hasil. Tanya satu orang yang pilih 'Pernah coba': hasilnya kenapa belum sesuai? Biasanya jawabannya 'kelihatan template' atau 'nggak kayak yang dibayangin'. Itu yang dibahas hari ini. Sekitar 1,5 menit.",
  },
  {
    id: "part-how-i-work",
    tone: "ink",
    title: "Cara saya kerja",
    blocks: [
      {
        kind: "lead",
        text: "Tiga hal yang bikin jawaban AI jadi milikmu, bukan milik siapa saja.",
      },
      {
        kind: "figure",
        name: "mixer",
        label: "Meja mixer dengan fader yang disetel satu per satu",
      },
      { kind: "map", items: PARTS, active: 0 },
    ],
    notes:
      "Sampul bagian pertama. Tiga halnya: context window, prompt terstruktur, skill. Semua dipakai lagi di hackathon. Sepuluh detik.",
  },
  {
    id: "the-case",
    title: "Kala Keramik mau halaman buat booking workshop",
    blocks: [
      {
        kind: "lead",
        text: "Studio keramik kecil di Surabaya. Tiap Sabtu ada workshop bikin mug: 3 jam, Rp350 ribu, cuma 8 kursi.",
      },
      {
        kind: "bullets",
        items: [
          "Sekarang semua booking lewat DM Instagram, dan pertanyaannya itu-itu saja.",
          "Mereka butuh satu halaman yang menjawab semuanya, dengan satu tombol buat booking.",
        ],
      },
    ],
    notes:
      "Kala Keramik itu kasus karangan, tapi mirip banyak studio kreatif kecil di Surabaya. Semua slide berikutnya pakai kasus ini sampai prototipenya jadi. Sekitar 1 menit.",
  },
  {
    id: "lazy-prompt",
    title: "Cara paling cepat: langsung minta website-nya",
    blocks: [
      {
        kind: "chat",
        frames: [
          { label: "Chat baru", messages: [LAZY_ASK] },
          {
            label: "Chat baru",
            note: "Rapi, tapi bisa jadi website studio keramik mana pun.",
            messages: [LAZY_ASK, LAZY_REPLY],
          },
        ],
      },
      {
        kind: "callout",
        text: "AI nggak tahu apa yang nggak kamu kasih tahu. Jadi dia nebak, dan tebakannya selalu yang paling umum.",
      },
    ],
    notes:
      "Dua kali Next. Pertama promptnya, kedua hasilnya. Tanya ke ruangan: apa yang AI nggak tahu di sini? Biarkan mereka sebut: harga, jadwal, siapa pesertanya, suasananya, mau orang ngapain. Kalau sempat, tunjukkan hasil nyatanya di Claude Design yang sudah kamu siapkan. Sekitar 2 menit.",
  },
  {
    id: "context-window",
    title: "Context window: ingatan satu chat",
    blocks: [
      {
        kind: "context",
        messages: [
          {
            from: "user",
            text: "Kala Keramik, workshop Sabtu Rp350 ribu, 8 kursi",
            isKey: true,
          },
          { from: "user", text: "Tulis teks halaman workshop-nya" },
          { from: "ai", text: "Ini isi halaman workshop Kala Keramik…" },
          { from: "user", text: "Judulnya bikin lebih hangat" },
          { from: "ai", text: "Siap, ini tiga pilihan judul…" },
          { from: "user", text: "Eh, sekalian ide konten Instagram Desember" },
          { from: "ai", text: "Ini 6 ide konten akhir tahun…" },
          { from: "user", text: "Balik ke halaman tadi, tambah FAQ" },
          {
            from: "ai",
            text: "FAQ: Apakah ada kelas private? Ya, Rp1,5 juta…",
          },
        ],
        steps: [
          {
            count: 3,
            note: "Tiap kali menjawab, AI membaca ulang seluruh chat dari atas. Chat masih pendek, jadi brief-nya jelas kebaca.",
          },
          {
            count: 9,
            isBuried: true,
            note: "Chat makin panjang dan pindah-pindah topik. Brief-nya ketimbun, dan AI mulai ngarang detail yang nggak pernah kamu tulis.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Satu tugas, satu chat. Chat mulai ngaco? Buka chat baru, kirim lagi brief-nya.",
      },
    ],
    notes:
      "Context window itu isi chat yang dibaca AI tiap kali menjawab. Tekan Next sekali: chat-nya memanjang dan loncat ke ide konten Instagram, lalu balik lagi. FAQ terakhir mengarang kelas private Rp1,5 juta yang tidak pernah disebut. Jendelanya besar, jadi yang biasanya bikin ngaco itu chat panjang yang campur topik, bukan jendelanya penuh. Makanya brief disimpan di Files: tinggal salin ke chat baru. Sekitar 2 menit.",
  },
  {
    id: "structured",
    tone: "violet",
    accent: "violet",
    title: "Prompt terstruktur: empat bagian",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Peran",
            text: "Kamu mau AI jadi siapa?",
            example: "Kamu copywriter untuk studio kreatif kecil.",
          },
          {
            label: "Konteks",
            text: "Bisnis apa, buat siapa, berapa, lewat mana?",
            example:
              "Workshop keramik Sabtu, Rp350 ribu, 8 kursi, buat pekerja muda di Surabaya.",
          },
          {
            label: "Tugas",
            text: "Apa persisnya yang kamu minta?",
            example: "Tulis isi halaman workshop-nya.",
          },
          {
            label: "Format",
            text: "Jawabannya mau dalam bentuk apa?",
            example:
              "Tabel: bagian halaman dan teksnya. Judul maksimal 8 kata.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Kurang satu aja, jawabannya jadi pasaran.",
      },
    ],
    notes:
      "Sebut empat bagiannya sekilas; slide berikutnya menunjukkan bedanya di chat. Detail itu artinya konteks yang relevan, bukan prompt yang panjang. Sekitar 1,5 menit.",
  },
  {
    id: "structured-example",
    tone: "violet",
    accent: "violet",
    title: "Permintaan yang sama, dua prompt",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Percobaan 1",
            note: "Cocok buat workshop apa pun.",
            messages: [
              COPY_FIRST_ASK,
              {
                id: "reply-1",
                from: "ai",
                parts: [
                  {
                    text: "“Temukan kreativitasmu! Ikuti workshop keramik kami dan rasakan pengalaman yang tak terlupakan.”",
                  },
                ],
              },
            ],
          },
          {
            label: "Percobaan 2",
            note: "Permintaannya sama. Sekarang ada peran, konteks, tugas dan format.",
            messages: [COPY_STRUCTURED_ASK],
          },
          {
            label: "Percobaan 2",
            note: "Teksnya bicara ke orang yang tepat, dan bentuknya siap dipakai.",
            messages: [
              COPY_STRUCTURED_ASK,
              {
                id: "reply-2",
                from: "ai",
                parts: [{ text: "Ini isi halaman workshop Kala Keramik:" }],
                table: {
                  columns: ["Bagian", "Teks"],
                  rows: [
                    ["Judul", "Sabtu ini, bikin mug sendiri"],
                    [
                      "Alasan ikut",
                      "3 jam tanpa HP. Pulang bawa mug buatan tanganmu.",
                    ],
                    ["Jadwal & harga", "Tiap Sabtu 10.00–13.00 · Rp350 ribu"],
                    ["Tombol", "Booking kursimu lewat WhatsApp"],
                  ],
                },
              },
            ],
          },
        ],
      },
    ],
    notes:
      "Tiga kali Next. 1: prompt pertama dan jawabannya: tanya apakah teks ini cocok untuk workshop apa saja (ya). 2: prompt terstruktur; tunjuk Peran, Konteks, Tugas dan Format saat labelnya muncul. Tanya bagian mana yang tidak ada di percobaan pertama. 3: jawabannya, dalam tabel yang diminta. Formatnya datang dari prompt, bukan kebetulan. Sekitar 2,5 menit.",
  },
  {
    id: "skill",
    tone: "violet",
    accent: "violet",
    title: "Tiap bulan Kala butuh teks baru. Konteksnya selalu sama.",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Tanpa skill",
            note: "Peran, konteks dan format diketik ulang tiap kali.",
            messages: [SKILL_WEEKLY_ASK],
          },
          {
            label: "Pakai skill",
            note: "Yang selalu sama disimpan jadi skill. Tinggal panggil, lalu bilang tugasnya.",
            messages: [SKILL_ASK],
          },
          {
            label: "Pakai skill",
            note: "Gayanya tetap sama, bulan ini dan bulan depan.",
            messages: [
              SKILL_ASK,
              {
                id: "christmas",
                from: "ai",
                parts: [{ text: "Ini isi halaman workshop edisi Natal:" }],
                table: {
                  columns: ["Bagian", "Teks"],
                  rows: [
                    ["Judul", "Kado Natal, buatan tanganmu sendiri"],
                    ["Jadwal & harga", "Sabtu 20 Desember · Rp350 ribu"],
                    ["Tombol", "Booking kursimu lewat WhatsApp"],
                  ],
                },
              },
            ],
          },
        ],
      },
    ],
    notes:
      "Tiga kali Next. 1: prompt terstruktur lengkap yang diketik ulang tiap kali. 2: Peran, Konteks dan Format dilipat jadi satu skill, tinggal tugasnya. Ini inti idenya: skill itu prompt terstruktur yang disimpan, jadi hasilnya konsisten dan kamu cukup bilang maumu. 3: jawabannya tetap pakai gaya yang sama. Sekitar 2 menit.",
  },
  {
    id: "skill-where",
    tone: "violet",
    accent: "violet",
    title: "Bikin skill di mana?",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Gemini",
            text: "Settings, lalu Skills. Gratis untuk akun Google pribadi.",
            example: "Skill belum bisa dipakai di dalam Canvas.",
          },
          {
            label: "Claude",
            text: "Skills, atau instruksi di Project.",
            example: "Isinya sama: peran, konteks dan format.",
          },
          {
            label: "ChatGPT",
            text: "Custom GPT, atau instruksi di Project.",
            example: "Namanya beda, idenya sama.",
          },
          {
            label: "Di mana saja",
            text: "Simpan teks skill-nya di Files, lalu salin ke awal chat baru.",
            example: "Selalu bisa, di aplikasi apa pun.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Skill copywriting, brief dan tema sudah ada di tab Handout. Tinggal salin.",
      },
    ],
    notes:
      "Gemini mengganti Gems dengan Skills untuk akun pribadi usia 18+ (Settings, Skills); Gems lama dihapus 17 Desember. Perlu Keep Activity menyala, dan peluncurannya bertahap, jadi mungkin belum muncul di semua akun. Kalau belum ada, pakai kolom terakhir: salin teksnya ke awal chat baru, hasilnya sama. Canvas belum bisa memakai Skills, jadi alurnya: bikin isi dengan skill di chat biasa, lalu bawa hasilnya ke prompt build. Sekitar 1,5 menit.",
  },
  {
    id: "quiz-structured",
    accent: "violet",
    title: "Halaman foto wisuda Tasya terasa pasaran.",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Prompt Tasya",
            messages: [
              {
                id: "ask",
                from: "user",
                parts: [
                  {
                    text: "Kamu web designer. Bikin landing page satu halaman, ada galeri dan tombol WhatsApp.",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
    poll: {
      kind: "quiz",
      question: "Bagian mana yang hilang dari prompt Tasya?",
      questions: [
        {
          id: "q",
          question: "Bagian mana yang hilang dari prompt Tasya?",
          options: [
            {
              id: "a",
              label: "Peran",
              reason: 'Perannya sudah ada: "Kamu web designer."',
            },
            {
              id: "b",
              label: "Konteks",
              reason:
                "AI nggak tahu Tasya jual apa, ke siapa, dan berapa harganya. Hasilnya jadi pasaran.",
            },
            {
              id: "c",
              label: "Tugas",
              reason: "Tugasnya jelas: bikin landing page.",
            },
            {
              id: "d",
              label: "Format",
              reason: "Formatnya sudah disebut: satu halaman, galeri, tombol.",
            },
          ],
          answer: "b",
        },
      ],
    },
    notes:
      "Kuis pertama, jadi jelaskan caranya: satu jawaban per tim, tap anggota tercepat yang dikunci, jawaban benar yang lebih cepat dapat poin lebih banyak (10 turun sampai 5). Yang hilang Konteks: paket foto wisuda Rp750 ribu, 1 jam di kampus, buat mahasiswa di Surabaya. Minta tim tercepat yang benar menambahkan kalimat itu secara lisan. Sekitar 2 menit.",
  },
  {
    id: "part-prep",
    tone: "ink",
    title: "Sebelum vibe coding",
    blocks: [
      {
        kind: "lead",
        text: "Empat bahan yang saya siapkan dulu. Baru setelah itu satu prompt build.",
      },
      {
        kind: "figure",
        name: "rak",
        label:
          "Rak toko berisi kotak pesaing dengan satu slot kosong, lalu kotak baru masuk dan mengisinya",
      },
      { kind: "map", items: PARTS, active: 0 },
    ],
    notes:
      "Sampul bagian kedua dari cara kerja. Keempat bahan ini yang nanti dikerjakan tiap tim di hackathon. Sepuluh detik.",
  },
  {
    id: "prep-steps",
    title: "Empat bahan, satu prompt build",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Brief",
            accent: "blue",
            text: "Apa yang dijual, dan satu hal yang harus dilakukan pengunjung.",
            example: "Booking workshop lewat WhatsApp.",
          },
          {
            label: "Pembeli",
            accent: "violet",
            text: "Satu orang yang jelas, bukan “anak muda 18–35”.",
            example: "Nadia, 26, cari kegiatan Sabtu bareng sahabatnya.",
          },
          {
            label: "Isi",
            accent: "amber",
            text: "Teks asli tiap bagian halaman, bukan lorem ipsum.",
            example: "Dibikin pakai skill copywriter.",
          },
          {
            label: "Tema & feel",
            accent: "rose",
            text: "Kata sifat, warna, huruf, dan 3 referensi.",
            example: "Hangat, buatan tangan, tenang. Terracotta dan krem.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Tiap bahan dibikin di chat sendiri, lalu disimpan di Files.",
      },
    ],
    notes:
      "Ini peta bagian ini; empat slide berikutnya satu bahan per slide. Tiap bahan di chat sendiri, sesuai slide context window tadi. Sekitar 1 menit.",
  },
  {
    id: "prep-brief",
    accent: "blue",
    title: "Brief: satu halaman, satu tujuan",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Apa",
            text: "Workshop bikin mug tiap Sabtu, 3 jam, Rp350 ribu, 8 kursi.",
            example: "Fakta yang harus muncul di halaman.",
          },
          {
            label: "Buat siapa",
            text: "Orang yang cari kegiatan akhir pekan yang tenang dan beda.",
            example: "Detailnya di bahan berikutnya.",
          },
          {
            label: "Satu aksi",
            text: "Pengunjung menekan tombol WhatsApp buat booking.",
            example: "Semua bagian halaman mengarah ke sini.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Kalau satu halaman punya lima tujuan, nggak ada yang jalan.",
      },
    ],
    notes:
      "Brief cukup tiga baris. Tujuannya satu aksi; AI cenderung menambah galeri, blog dan newsletter kalau tidak dibatasi. Tanya: kalau pengunjung cuma melakukan satu hal di halaman ini, apa? Sekitar 1 menit.",
  },
  {
    id: "prep-audience",
    accent: "violet",
    title: "Pembeli: biar AI yang wawancara kamu",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Chat pembeli",
            messages: [
              {
                id: "ask",
                from: "user",
                parts: [
                  { text: KALA_CONTEXT, mark: KONTEKS },
                  {
                    text: "Tanya saya 5 pertanyaan soal peserta workshop kami, satu per satu. Lalu buat 2 persona.",
                    mark: TUGAS,
                  },
                  {
                    text: "Dalam tabel: nama, siapa dia, kenapa datang.",
                    mark: FORMAT,
                  },
                ],
              },
            ],
          },
          {
            label: "Chat pembeli",
            note: "Setelah 5 jawaban, personanya datang dari pelanggan asli, bukan tebakan AI.",
            messages: [
              {
                id: "persona",
                from: "ai",
                parts: [{ text: "Dari jawabanmu, ini 2 persona peserta:" }],
                table: {
                  columns: ["Nama", "Siapa dia", "Kenapa datang"],
                  rows: [
                    [
                      "Nadia, 26",
                      "Karyawan di Surabaya, ngajak sahabatnya",
                      "Cari kegiatan Sabtu tanpa HP",
                    ],
                    [
                      "Raka, 31",
                      "Cari kado buat pasangannya",
                      "Mug buatan sendiri lebih berkesan",
                    ],
                  ],
                },
              },
            ],
          },
        ],
      },
    ],
    notes:
      "Dua kali Next. Triknya: minta AI bertanya dulu, jangan langsung minta persona. Jawabanmu yang bikin personanya nyata. Pilih satu persona untuk halamannya; di sini Nadia. Sekitar 1,5 menit.",
  },
  {
    id: "prep-copy",
    accent: "amber",
    title: "Isi: teks asli dari skill copywriter",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Chat isi",
            messages: [
              {
                id: "ask",
                from: "user",
                skill: {
                  name: "Copywriter Kala",
                  holds: [PERAN, KONTEKS, FORMAT],
                },
                parts: [
                  {
                    text: "Tulis isi halaman booking buat Nadia: judul, 3 alasan ikut, jadwal dan harga, 3 FAQ, tombol.",
                    mark: TUGAS,
                  },
                ],
              },
              {
                id: "reply",
                from: "ai",
                parts: [{ text: "Ini isi halamannya:" }],
                table: {
                  columns: ["Bagian", "Teks"],
                  rows: [
                    ["Judul", "Sabtu ini, bikin mug sendiri"],
                    [
                      "Alasan ikut",
                      "3 jam tanpa HP · Ajak sahabat · Pulang bawa mug",
                    ],
                    ["FAQ", "Belum pernah pegang tanah liat? Justru pas."],
                    ["Tombol", "Booking kursimu lewat WhatsApp"],
                  ],
                },
              },
            ],
          },
        ],
      },
      {
        kind: "callout",
        text: "Cek tiap angka dan janji sebelum dipakai. Hasilnya tetap tanggung jawabmu.",
      },
    ],
    notes:
      "Skill copywriter yang sama dari tadi, sekarang dengan persona Nadia. Teks asli ini yang bikin prototipe tidak kelihatan template, karena AI tidak perlu mengarang isinya. Ingatkan: harga, jadwal dan janji dicek dulu. Sekitar 1,5 menit.",
  },
  {
    id: "prep-feel",
    accent: "rose",
    title: "Tema & feel: kata sifat dan referensi, bukan “yang bagus”",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Kata sifat",
            text: "Tiga kata buat rasanya.",
            example: "Hangat, buatan tangan, tenang.",
          },
          {
            label: "Warna",
            text: "Diambil dari dunia bisnisnya.",
            example: "Terracotta, krem, hijau sage.",
          },
          {
            label: "Huruf",
            text: "Satu buat judul, satu buat teks.",
            example: "Judul serif yang lembut, teks sans yang bersih.",
          },
          {
            label: "Referensi",
            text: "3 contoh yang kamu suka, dan kenapa.",
            example: "Screenshot dari Pinterest atau Instagram studio lain.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Tiap pilihan harus ada alasannya. Itu yang kalian jelaskan waktu pitch nanti.",
      },
    ],
    notes:
      "Ini bagian yang paling sering dilewati. Tanpa kata sifat dan referensi, AI pilih tampilan paling umum: gradasi ungu, kartu-kartu, tombol bulat. Warnanya dari tanah liat dan glasir, jadi ada alasannya. Referensi boleh screenshot, asal kamu bisa bilang apa yang kamu ambil dari situ. Sekitar 2 menit.",
  },
  {
    id: "build-prompt",
    title: "Prompt build: empat bahan jadi satu",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Prompt build",
            note: "Tiap bagian prompt datang dari satu bahan yang sudah disiapkan.",
            messages: [BUILD_ASK],
          },
        ],
      },
      {
        kind: "callout",
        text: "Sekali jalan, karena semua yang perlu AI tahu sudah ada.",
      },
    ],
    notes:
      "Ini prompt yang nanti kamu jalankan live. Di depan kelas, isi tabel teks dari slide Isi dimasukkan utuh di bagian Isi. Tunjuk label satu per satu: Brief, Pembeli, Isi, Tema & feel. Sekitar 1 menit.",
  },
  {
    id: "build-tools",
    title: "Bikin prototipenya, gratis",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Claude Design",
            accent: "violet",
            text: "Prompt masuk, desain jadi. Bagus untuk satu kali jalan.",
            example: "Gratis, tapi kuotanya kecil. Satu tim, satu akun.",
          },
          {
            label: "Gemini Canvas",
            accent: "blue",
            text: "Cadangan kalau kuota Claude habis. Ada preview dan link share.",
            example: "Gratis. Siapa pun yang punya link bisa ikut mengedit.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Kuota gratis cepat habis. Makanya bahannya disiapkan dulu.",
      },
    ],
    notes:
      "Claude Design masuk paket Free sejak awal Oktober 2026, berbagi kuota dengan chat Claude biasa (jendela 5 jam). Gemini Canvas gratis selama login, ada batas pemakaian, dan link share-nya bisa diedit siapa saja. Satu akun builder per tim; anggota lain menyiapkan bahan di chat masing-masing. Coba dua-duanya pakai akun gratis sebelum kelas. Sekitar 1 menit.",
  },
  {
    id: "demo",
    title: "Prompt asal atau prompt siap?",
    blocks: [
      {
        kind: "text",
        text: "Dua halaman dari alat yang sama. Mana yang bakal bikin Nadia booking?",
      },
    ],
    poll: {
      kind: "compare",
      question: "Mana yang bakal bikin Nadia booking?",
      task: "Halaman workshop Kala Keramik",
      a: {
        prompt: "Bikinin website buat studio keramik.",
        output:
          "“Welcome to Our Pottery Studio”, tiga kartu layanan, galeri, tombol Contact Us.",
      },
      b: {
        prompt: "Prompt build dengan brief, pembeli, isi, serta tema & feel.",
        output:
          "“Sabtu ini, bikin mug sendiri”, jadwal dan harga di atas, satu tombol booking WhatsApp.",
      },
    },
    notes:
      "Demo live. Sebelum kelas, jalankan dua prompt ini di Claude Design dan simpan hasilnya di dua tab. Tunjukkan A lalu B, lalu buka voting. Kalau ada yang pilih A, tanya kenapa; jawaban jujurnya sering 'lebih rame', bagus untuk bahas bedanya ramai dan jelas. Lalu tunjukkan satu edit kecil: 'Pindahkan jadwal dan harga ke atas, ganti tombol jadi terracotta.' Edit spesifik lebih hemat kuota daripada 'bikin lebih bagus'. Sekitar 4 menit.",
  },
  {
    id: "recap",
    title: "Gilang buka barbershop kecil di dekat kampus",
    blocks: [
      {
        kind: "lead",
        text: "Dia mau halaman buat booking potong rambut. Bantu dia lewat tiga pertanyaan ini bareng timmu.",
      },
    ],
    poll: {
      kind: "quiz",
      question: "Bantu Gilang: jawab tiga pertanyaan ini bareng timmu.",
      questions: [
        {
          id: "context",
          question:
            "Chat Gilang sudah panjang dan campur topik. AI mulai salah harga. Dia harus apa?",
          options: [
            {
              id: "a",
              label: "Terus lanjut di chat yang sama",
              reason: "Brief-nya makin ketimbun, salahnya makin sering.",
            },
            {
              id: "b",
              label: "Buka chat baru, kirim lagi brief-nya",
              reason: "AI cuma baca yang relevan, jadi detailnya benar lagi.",
            },
            {
              id: "c",
              label: "Marahin AI-nya biar lebih teliti",
              reason: "Isi chat-nya tetap campur aduk.",
            },
          ],
          answer: "b",
        },
        {
          id: "structured",
          question: "Prompt mana yang paling jelas?",
          options: [
            {
              id: "a",
              label: '"Bikin website barbershop yang keren."',
              reason: "Keren menurut siapa? AI cuma bisa nebak.",
            },
            {
              id: "b",
              label:
                '"Kamu web designer. Barbershop dekat kampus, potong Rp35 ribu, buat mahasiswa. Bikin halaman booking. Satu halaman, tombol WhatsApp di atas."',
              reason: "Ada peran, konteks, tugas, dan format.",
            },
            {
              id: "c",
              label: '"Contoh website barbershop terbaik di dunia apa?"',
              reason: "Itu riset, bukan permintaan halaman.",
            },
          ],
          answer: "b",
        },
        {
          id: "skill",
          question:
            "Tiap minggu Gilang minta caption promo dengan gaya yang sama. Paling hemat?",
          options: [
            {
              id: "a",
              label: "Ketik ulang semua detailnya tiap minggu",
              reason: "Bisa, tapi capek dan gampang lupa satu bagian.",
            },
            {
              id: "b",
              label: "Simpan peran, konteks dan format jadi skill",
              reason: "Tinggal panggil skill-nya dan bilang tugasnya.",
            },
            {
              id: "c",
              label: "Pakai caption minggu lalu lagi",
              reason: "Pelanggannya bakal bosan.",
            },
          ],
          answer: "b",
        },
      ],
    },
    notes:
      "Satu kasus, tiga pertanyaan: context window, prompt terstruktur, skill. Anggota mana saja boleh ambil pertanyaan mana saja; tap pertama per pertanyaan dihitung untuk tim. Jawaban benar yang lebih cepat dapat poin lebih banyak. Bahas tiap jawaban setelah semua tim menjawab. Jangan sebut ini ujian. Sekitar 4 menit.",
  },
  {
    id: "questions",
    title: "Any questions?",
    blocks: [
      {
        kind: "meta",
        items: [
          {
            title: SITE_NAME,
            detail: "Product engineer, co-founder Techova Labs",
          },
          { title: CONTACT_EMAIL, detail: "Email" },
          { title: `@${SITE_HANDLE}`, detail: "Instagram dan LinkedIn" },
          { title: SITE_DOMAIN_URL.replace("https://", ""), detail: "Website" },
        ],
      },
    ],
    notes:
      "Penutup bagian cara kerja, sebelum hackathon. Buka tanya jawab dulu. Biarkan kontaknya tampil beberapa detik supaya bisa difoto. Sekitar 1 menit.",
  },
  {
    id: "part-hackathon",
    tone: "brand",
    title: "Mini hackathon",
    blocks: [
      { kind: "lead", text: "Satu halaman. Satu juara." },
      {
        kind: "figure",
        name: "tangga",
        label:
          "Kemasan produk menaiki anak tangga, satu untuk tiap langkah hackathon",
      },
      { kind: "map", items: PARTS, active: 1 },
    ],
    notes: "Sepuluh detik. Langsung lanjut ke tugasnya di slide berikutnya.",
  },
  {
    id: "hackathon",
    tone: "brand",
    title: "Yang kalian kerjakan",
    blocks: [
      {
        kind: "lead",
        text: "Satu tim, satu bisnis. Pilih satu ide di tab Hackathon, atau pakai usaha salah satu anggota tim.",
      },
      {
        kind: "bullets",
        items: [
          "Tulis brief: apa yang dijual, dan satu aksi buat pengunjung.",
          "Kenali pembelinya: minta AI wawancara kalian, lalu pilih satu persona.",
          "Bikin isi halaman pakai skill copywriter dari tab Handout.",
          "Tentukan tema & feel: 3 kata sifat, warna, huruf dan 3 referensi.",
          "Jalankan prompt build di Claude Design (cadangan: Gemini Canvas).",
          "Kirim link prototipe, prompt build dan link chat lewat Submit.",
        ],
      },
    ],
    notes:
      "Langkahnya sama dengan brief di tab Hackathon, jadi mereka bisa baca ulang di HP. Bagi tugas: satu orang pegang akun builder, yang lain menyiapkan bahan di chat masing-masing dan menyimpannya di Files. Pitch 1 menit per tim: tunjukkan prototipenya, lalu jelaskan tema, feel dan kenapa memilihnya. Habis scoring dan hadiah, pilih timer Build di halaman Timer lalu Start. Sekitar 2 menit.",
  },
  {
    id: "scoring",
    tone: "brand",
    title: "Cara juara dipilih",
    blocks: [
      {
        kind: "weights",
        unit: "poin",
        items: SCORED_PARTS.map((part) => ({
          label: SCORING.partLabels[part],
          value: SCORING.rankPoints[part][0],
        })),
      },
      {
        kind: "callout",
        text: `Tiap bagian memberi poin ke tiga tim teratas, ditambah poin kuis tadi. Teman sekelas menilai tema & feel, prototipe dan alasannya; nilai juri dihitung ${JUDGE_VOTE_WEIGHT} suara.`,
      },
    ],
    notes: `Poin untuk peringkat 1/2/3: ${SCORED_PARTS.map((part) => `${SCORING.partLabels[part]} ${SCORING.rankPoints[part].join("/")}`).join(", ")}. Poin kuis ditambahkan di atasnya. Cuma juri (kamu dan dosen) yang menilai prompt build: efisiensi, seberapa lengkap bahannya, dan kecocokan dengan bisnisnya. Sekitar 1 menit.`,
  },
  reuse("prize"),
  {
    id: "happy-building",
    tone: "ink",
    title: "Siapin dulu, baru vibe coding",
    blocks: [
      {
        kind: "lead",
        text: "Brief, pembeli, isi, tema & feel. Lalu satu prompt build.",
      },
    ],
    notes: "Slide terakhir. Biarkan tampil sambil kelas bubar.",
  },
]
