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

const POSISI: ChatMark = { label: "Posisi", accent: "blue" }
const DIDAPAT: ChatMark = { label: "Yang didapat", accent: "violet" }
const FEEL: ChatMark = { label: "Feel", accent: "amber" }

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
      text: "Halaman booking workshop Kala Keramik, buat Nadia, 26, yang cari kegiatan Sabtu bareng sahabatnya. Bedanya: kelas pemula, 3 jam tanpa HP, pulang bawa mug sendiri. Satu tujuan: booking lewat tombol WhatsApp.",
      mark: POSISI,
    },
    {
      text: "Pakai susunan dan teks ini apa adanya: judul, jadwal dan harga, yang kamu dapat, FAQ, tombol.",
      mark: DIDAPAT,
    },
    {
      text: "Hangat, buatan tangan, tenang. Abu tanah liat, hijau seladon dan putih glasir. Judul sans yang bulat, banyak ruang kosong, foto tangan berlumur tanah liat.",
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
        text: "Skill tiap langkah, dari posisi sampai cek hasil, sudah ada di tab Handout. Tinggal salin.",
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
        text: "Empat langkah yang saya kerjakan dulu. Tiap langkah dipakai langkah berikutnya.",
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
      "Sampul bagian kedua dari cara kerja. Gambarnya pas: cari slot kosong di rak pesaing dulu, baru bikin kotaknya. Keempat langkah ini yang nanti dikerjakan tiap tim di hackathon. Sepuluh detik.",
  },
  {
    id: "prep-steps",
    title: "Empat langkah, tiap langkah dipakai berikutnya",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Posisi",
            accent: "blue",
            text: "Siapa pembelinya, dan apa bedamu dari pesaing.",
            example: "Kelas pemula, pulang bawa mug sendiri.",
          },
          {
            label: "Yang didapat",
            accent: "violet",
            text: "Apa yang pembeli dapat, diurutkan, lalu jadi teks halaman.",
            example: "Jadwal dan harga dulu, baru cerita studionya.",
          },
          {
            label: "Feel",
            accent: "amber",
            text: "Tampilan yang cocok buat pembeli itu, dengan alasan.",
            example: "Hangat dan tenang, karena Nadia cari Sabtu tanpa HP.",
          },
          {
            label: "Build",
            accent: "rose",
            text: "Satu prompt dari tiga langkah tadi, lalu cek hasilnya.",
            example: "Claude Design, lalu skill Cek hasil.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Tiap langkah punya skill di tab Handout. Hasilnya simpan di Files, lalu bawa ke langkah berikutnya.",
      },
    ],
    notes:
      "Ini peta bagian ini. Tekankan urutannya: posisi menentukan apa yang ditonjolkan, yang didapat menentukan isi halaman, feel diambil dari pembelinya. Kalau langsung lompat ke tampilan, AI pilih tampilan paling umum. Tiap langkah di chat sendiri, sesuai slide context window tadi. Sekitar 1 menit.",
  },
  {
    id: "prep-audience",
    accent: "blue",
    title: "Posisi: biar AI yang wawancara kamu dulu",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Chat posisi",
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
            label: "Chat posisi",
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
      "Langkah pertama: posisi dimulai dari pembelinya. Dua kali Next. Triknya: minta AI bertanya dulu, jangan langsung minta persona. Jawabanmu yang bikin personanya nyata. Pilih satu persona; di sini Nadia. Di skill Posisi, wawancara ini dan cek pesaing ada di satu chat. Sekitar 1,5 menit.",
  },
  {
    id: "prep-position",
    accent: "blue",
    title: "Posisi: cari beda yang penting buat Nadia",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Pesaing",
            text: "Cek 3 pesaing sendiri: harga, janji utama, keluhan pembelinya.",
            example:
              "Kelas lain Rp450 ribu, minimal 4 orang, jadwal nggak tetap.",
          },
          {
            label: "Bedanya",
            text: "Satu hal yang kamu punya dan mereka nggak, yang penting buat pembelimu.",
            example: "Kelas pemula tiap Sabtu, boleh datang berdua.",
          },
          {
            label: "Kalimat posisi",
            text: "Buat Nadia yang cari Sabtu tanpa HP, Kala adalah workshop pemula yang pulang bawa mug sendiri, tidak seperti kelas yang minta pengalaman.",
            example:
              "Ganti Kala dengan nama pesaing. Masih cocok? Pertajam bedanya.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Pesaingnya dicek sendiri. AI gampang mengarang nama dan harga pesaing.",
      },
    ],
    notes:
      "Ini langkah yang bikin halamannya beda dari template: AI tahu apa yang harus ditonjolkan. Pesaing di sini karangan, sama seperti Kala. Di hackathon, mereka buka toko atau Instagram pesaing sendiri. Swap test: kalau kalimatnya tetap cocok setelah namanya diganti, bedanya belum ketemu. Sekitar 1,5 menit.",
  },
  {
    id: "prep-offer",
    accent: "violet",
    title: "Yang didapat: urutkan dari yang paling ditanya Nadia",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Judul",
            text: "Apa ini dan buat siapa, langsung di atas.",
            example: "Bedanya dari kalimat posisi masuk ke sini.",
          },
          {
            label: "Jadwal & harga",
            text: "Tiap Sabtu, 3 jam, Rp350 ribu, 8 kursi.",
            example: "Pertanyaan yang paling sering masuk DM.",
          },
          {
            label: "Yang kamu dapat",
            text: "Dipandu dari nol, semua bahan disiapkan, pulang bawa mug.",
            example: "Menjawab: belum pernah pegang tanah liat, bisa?",
          },
          {
            label: "Tombol",
            text: "Satu tombol booking WhatsApp, diulang di akhir.",
            example: "Semua bagian mengarah ke sini.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Skill UI/UX menyusun urutannya. Skill copywriter menulis teksnya.",
      },
    ],
    notes:
      "Langkah kedua. Mulai dari apa yang pembeli dapat, bukan dari daftar bagian website. Urutannya ikut pertanyaan Nadia: dia mau tahu kapan dan berapa sebelum cerita studionya. AI cenderung menambah galeri, blog dan newsletter kalau tidak dibatasi. Sekitar 1,5 menit.",
  },
  {
    id: "prep-copy",
    accent: "violet",
    title: "Yang didapat: teks asli dari skill copywriter",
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
                    text: "Tulis teks buat susunan bagian tadi, buat Nadia.",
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
                    ["Jadwal & harga", "Tiap Sabtu, 3 jam, Rp350 ribu"],
                    [
                      "Yang kamu dapat",
                      "Dipandu dari nol · Bahan disiapkan · Pulang bawa mug",
                    ],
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
      "Skill copywriter yang sama dari tadi, sekarang konteksnya kalimat posisi dan susunan bagian. Teks asli ini yang bikin prototipe tidak kelihatan template, karena AI tidak perlu mengarang isinya. Ingatkan: harga, jadwal dan janji dicek dulu. Sekitar 1,5 menit.",
  },
  {
    id: "prep-feel",
    accent: "amber",
    title: "Feel: dari pembelinya, bukan dari selera",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Kata sifat",
            text: "Apa yang Nadia rasakan waktu buka halamannya.",
            example: "Hangat, buatan tangan, tenang.",
          },
          {
            label: "Warna",
            text: "Diambil dari dunia bisnisnya, beda dari pesaing.",
            example: "Abu tanah liat, hijau seladon, putih glasir.",
          },
          {
            label: "Huruf",
            text: "Satu buat judul, satu buat teks.",
            example: "Judul sans yang bulat dan ramah, teks yang mudah dibaca.",
          },
          {
            label: "Referensi",
            text: "3 yang kamu suka, 1 yang jangan ditiru.",
            example:
              "Studio lain di Instagram, plus halaman pesaing yang terlalu ramai.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Tiap pilihan harus ada alasannya, dan alasannya kembali ke pembeli. Itu yang kalian jelaskan waktu pitch.",
      },
    ],
    notes:
      "Langkah ketiga, dan yang paling sering dilewati. Tanpa pembeli dan referensi, AI pilih tampilan yang lagi umum: tahun lalu gradasi ungu, sekarang krem, judul serif dan aksen terracotta, plus kartu-kartu yang sama. Makanya Kala sengaja tidak pakai terracotta. Tenang karena Nadia cari Sabtu tanpa HP; abu dan seladon dari tanah liat mentah dan glasirnya. Skill Pedoman desain menulisnya jadi aturan: warna dengan tugasnya, huruf, yang boleh dan yang jangan. Sekitar 2 menit.",
  },
  {
    id: "build-prompt",
    accent: "rose",
    title: "Build: tiga langkah jadi satu prompt",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Prompt build",
            note: "Tiap bagian prompt datang dari satu langkah yang sudah dikerjakan.",
            messages: [BUILD_ASK],
          },
        ],
      },
      {
        kind: "callout",
        text: "Setelah jadi, screenshot di HP dan cek pakai skill Cek hasil. Lalu maksimal 3 edit yang spesifik.",
      },
    ],
    notes:
      "Langkah keempat. Ini prompt yang nanti kamu jalankan live. Di depan kelas, tabel teks dari slide copywriter dimasukkan utuh di bagian Yang didapat. Tunjuk label satu per satu: Posisi, Yang didapat, Feel. Skill Cek hasil menggantikan review dari desainer: 8 pertanyaan ya atau tidak, lalu maksimal 3 edit. Sekitar 1,5 menit.",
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
        prompt: "Prompt build dengan posisi, yang didapat, dan feel.",
        output:
          "“Sabtu ini, bikin mug sendiri”, jadwal dan harga di atas, satu tombol booking WhatsApp.",
      },
    },
    notes:
      "Demo live. Sebelum kelas, jalankan dua prompt ini di Claude Design dan simpan hasilnya di dua tab. Tunjukkan A lalu B, lalu buka voting. Kalau ada yang pilih A, tanya kenapa; jawaban jujurnya sering 'lebih rame', bagus untuk bahas bedanya ramai dan jelas. Jangan jelaskan dulu kenapa A pasaran: biar mereka yang menyebut bedanya, penjelasannya di slide berikutnya. Lalu tunjukkan satu edit kecil: 'Pindahkan jadwal dan harga ke atas, ganti tombol jadi hijau seladon.' Edit spesifik lebih hemat kuota daripada 'bikin lebih bagus'. Sekitar 4 menit.",
  },
  {
    id: "why-generic",
    title: "Kenapa hasilnya pasaran?",
    blocks: [
      {
        kind: "lead",
        text: "Tanpa arahan, AI mengisi tiap celah dengan pilihan yang paling umum.",
      },
      {
        kind: "framework",
        items: [
          {
            label: "Posisi",
            accent: "blue",
            text: "Tanpa pembeli dan bedanya, judulnya cocok buat studio mana saja.",
            example: "“Welcome to Our Pottery Studio”.",
          },
          {
            label: "Yang didapat",
            accent: "violet",
            text: "Tanpa teks asli, AI mengisinya dengan isi template.",
            example: "Tiga kartu layanan, galeri, harga karangan.",
          },
          {
            label: "Feel",
            accent: "amber",
            text: "Tanpa pembeli dan referensi, AI pakai tampilan yang lagi umum.",
            example: "Dulu gradasi ungu, sekarang krem dan terracotta.",
          },
          {
            label: "Cek hasil",
            accent: "rose",
            text: "Tanpa dicek, yang umum dan yang dikarang ikut jadi.",
            example:
              "Teks yang susah dibaca dicek pakai mata, bukan ditanya ke AI.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Tiap langkah menutup satu celah. Ganti alat nggak menolong: AI yang berbeda cenderung kasih jawaban yang mirip.",
      },
    ],
    notes:
      "Ini penjelasan untuk demo tadi, jadi tampilkan setelah mereka sendiri menyebut bedanya A dan B. Bilang 'paling umum', jangan 'rata-rata': AI tidak mencampur semua pilihan, dia ambil yang paling sering dia lihat. Anthropic sendiri menulis bahwa tanpa arahan, Claude mengambil dari pilihan desain yang paling aman di data latihannya. Jangan salahkan Tailwind atau satu penyebab; cukup efeknya. Daftar tampilan pasaran berubah tiap tahun, jadi melarang satu pola saja tidak cukup: AI pindah ke pola umum berikutnya. Kontras teks itu angka yang dihitung, jadi cek pakai mata atau DevTools, bukan tanya AI. Ini Discernment di cheatsheet: kalau cocok buat semua brand, nggak ada gunanya. Sumber: docs/research/why-ai-output-slops.md. Sekitar 1,5 menit.",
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
          "Posisi: cek 3 pesaing sendiri, lalu skill Posisi sampai ada satu kalimat posisi.",
          "Yang didapat: skill UI/UX untuk susunan halaman, lalu skill copywriter untuk teksnya.",
          "Feel: skill Pedoman desain dengan persona, 3 referensi dan 1 yang jangan ditiru.",
          "Build: prompt build di Claude Design (cadangan: Gemini Canvas), lalu skill Cek hasil dan maksimal 3 edit.",
          "Kirim link prototipe, prompt build dan link chat lewat Submit.",
        ],
      },
    ],
    notes:
      "Langkahnya sama dengan brief di tab Hackathon, dan semua skill-nya ada di tab Handout, jadi mereka bisa baca ulang di HP. Urutannya penting: tiap langkah pakai hasil langkah sebelumnya, jadi simpan hasilnya di Files. Satu orang pegang akun builder dan menyiapkan prompt build sambil menunggu. Pitch 1 menit per tim: tunjukkan prototipenya, lalu jelaskan posisi, feel dan kenapa memilihnya. Habis scoring dan hadiah, pilih timer Build di halaman Timer lalu Start. Sekitar 2 menit.",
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
        text: "Posisi, yang didapat, feel. Lalu satu prompt build.",
      },
    ],
    notes: "Slide terakhir. Biarkan tampil sambil kelas bubar.",
  },
]
