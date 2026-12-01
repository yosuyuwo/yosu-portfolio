import "server-only"

import {
  JUDGE_VOTE_WEIGHT,
  RANK_POINTS,
  SCORED_PARTS,
  type ScoredPart,
} from "@/lib/ciputra/champion"
import type {
  ChatMark,
  ChatMessage,
  CompanyLogo,
  LevelOption,
  MapItem,
  Slide,
} from "@/lib/ciputra/deck"
import {
  CONTACT_EMAIL,
  SITE_DOMAIN_URL,
  SITE_HANDLE,
  SITE_NAME,
} from "@/lib/site-content"

const COMPANIES: readonly CompanyLogo[] = [
  {
    name: "Techova Labs",
    role: "Co-founder",
    period: "2026–sekarang",
    logo: {
      light: "/ciputra/logos/techova-mark.webp",
      dark: "/ciputra/logos/techova-mark.webp",
      width: 588,
      height: 618,
    },
  },
  {
    name: "Quanta Labs",
    role: "Co-founder",
    period: "2026",
    logo: {
      light: "/ciputra/logos/quanta-on-light.svg",
      dark: "/ciputra/logos/quanta-on-dark.svg",
      width: 958,
      height: 958,
    },
  },
  {
    name: "Morfolabs",
    role: "Product Engineer",
    period: "2023–2026",
    logo: {
      light: "/ciputra/logos/morfolabs-on-light.svg",
      dark: "/ciputra/logos/morfolabs-on-dark.svg",
      width: 358,
      height: 426,
    },
  },
]

const PARTS = [
  { label: "AI Fluency", tone: "ink" },
  { label: "Mini hackathon", tone: "brand" },
] as const satisfies readonly MapItem[]

const SCORING_LABELS: Record<ScoredPart, string> = {
  moodboard: "Positioning",
  idea: "Ide",
  pitch: "Pitch",
  prompt: "Prompt",
}

const PERAN: ChatMark = { label: "Peran", accent: "blue" }
const KONTEKS: ChatMark = { label: "Konteks", accent: "violet" }
const TUGAS: ChatMark = { label: "Tugas", accent: "amber" }
const FORMAT: ChatMark = { label: "Format", accent: "rose" }

const SAMBAL: ChatMark = { label: "Sambal", accent: "violet" }
const HAMPERS: ChatMark = { label: "Hampers", accent: "amber" }

const MIXED_CHAT: readonly ChatMessage[] = [
  {
    id: "sambal-ask",
    from: "user",
    parts: [
      { text: "Sambal Bu Sari, Rp25 ribu, buat anak kos.", mark: SAMBAL },
      { text: "Bikin caption Instagram." },
    ],
  },
  {
    id: "sambal-reply",
    from: "ai",
    parts: [{ text: "“Mi instan jam 2 pagi? Sambal Bu Sari, Rp25 ribu aja.”" }],
  },
  {
    id: "hampers-ask",
    from: "user",
    parts: [
      {
        text: "Oh iya, aku juga jual hampers Natal Rp150 ribu buat kantor.",
        mark: HAMPERS,
      },
      { text: "Kasih ide promonya." },
    ],
  },
  {
    id: "hampers-reply",
    from: "ai",
    parts: [{ text: "Ini 3 ide promo hampers buat kantor…" }],
  },
]

const LEVEL_OPTIONS: readonly LevelOption[] = [
  {
    id: "chat",
    label: "Ngobrol",
    text: "Tanya jawab biasa, kayak chat sama teman.",
    example: '"Buatkan caption jualan sambal."',
  },
  {
    id: "structured",
    label: "Prompt terstruktur",
    text: "Kasih peran, konteks, tugas dan format yang jelas.",
    example:
      '"Kamu brand strategist. Produk kami… Buat 2 persona dalam tabel."',
  },
  {
    id: "skills",
    label: "Pakai skill",
    text: "AI sudah dibekali panduan dan alat, jadi nggak perlu dijelasin ulang tiap kali.",
    example:
      "Pasang skill buatan orang lain, misalnya dari Matt Pocock atau Poteto. Atau simpan panduan brand-mu di Gem, GPT atau Project.",
  },
  {
    id: "frameworks",
    label: "Pakai framework",
    text: "AI dirangkai jadi alur kerja yang jalan sendiri di bisnismu.",
    example: "Runneth, Lovable, Kiro, Canva AI.",
  },
  {
    id: "orchestrator",
    label: "Orkestrasi agen",
    text: "Satu AI jadi manajer: kerjaannya dibagi ke beberapa agen, lalu hasilnya digabung.",
    example: "Claude Code dengan subagen, Claude Cowork, Manus.",
  },
]

const ORCHESTRATOR_ASK: ChatMessage = {
  id: "ask",
  from: "user",
  parts: [
    {
      text: "Siapin peluncuran sambal bawang varian baru minggu depan.",
    },
  ],
}

const ORCHESTRATOR_PLAN: ChatMessage = {
  id: "plan",
  from: "ai",
  parts: [
    { text: "Aku bagi ke 4 agen:" },
    {
      text: "Riset 5 toko sambal terlaris di Shopee: harga dan keluhan pembelinya.",
      mark: { label: "Agen riset", accent: "blue" },
    },
    {
      text: "Tulis 10 caption peluncuran dan pesan WhatsApp buat pelanggan lama.",
      mark: { label: "Agen copywriter", accent: "violet" },
    },
    {
      text: "Bikin 3 desain feed Instagram dari foto produk.",
      mark: { label: "Agen desain", accent: "amber" },
    },
    {
      text: "Cek semua angka dan klaim sebelum dikirim ke kamu.",
      mark: { label: "Agen pemeriksa", accent: "rose" },
    },
  ],
}

const SARI_FIRST_ASK: ChatMessage = {
  id: "ask-1",
  from: "user",
  parts: [{ text: "Bikinin persona buat sambalku." }],
}

const SARI_SECOND_ASK: ChatMessage = {
  id: "ask-2",
  from: "user",
  parts: [
    { text: "Kamu brand strategist untuk UMKM makanan.", mark: PERAN },
    {
      text: "Kami menjual sambal bawang rumahan di Surabaya, Rp25 ribu per botol, lewat WhatsApp.",
      mark: KONTEKS,
    },
    { text: "Buat 2 persona pembeli kami.", mark: TUGAS },
    { text: "Tulis dalam tabel: nama, siapa dia, kenapa beli.", mark: FORMAT },
  ],
}

const SARI_CAPTION_TASK = "Bikin 3 caption buat promo 12.12."

const SARI_WEEKLY_ASK: ChatMessage = {
  id: "weekly",
  from: "user",
  parts: [
    { text: "Kamu copywriter untuk UMKM makanan.", mark: PERAN },
    {
      text: "Kami menjual sambal bawang rumahan di Surabaya, Rp25 ribu, lewat WhatsApp. Pembelinya anak kos dan ibu rumah tangga.",
      mark: KONTEKS,
    },
    { text: SARI_CAPTION_TASK, mark: TUGAS },
    { text: "Maksimal 15 kata, gaya santai.", mark: FORMAT },
  ],
}

const SARI_SKILL_ASK: ChatMessage = {
  id: "weekly",
  from: "user",
  skill: { name: "Sambal Bu Sari", holds: [PERAN, KONTEKS, FORMAT] },
  parts: [{ text: SARI_CAPTION_TASK, mark: TUGAS }],
}

const KEVIN_ASK: ChatMessage = {
  id: "ask",
  from: "user",
  parts: [
    {
      text: "Siapa pesaing terbesar sambalku di Shopee? Sekalian kasih ide nama dan tagline.",
    },
  ],
}

const KEVIN_REPLY = [
  "Pesaing terbesarmu Sambal Mak Ijah, laku 12.000 botol sebulan di Shopee.",
  "Nama yang cocok buatmu: Sambal Mak Ijah Pedas.",
  "Tagline: “Pedasnya bikin nagih.”",
] as const

export const SLIDES: readonly Slide[] = [
  {
    id: "title",
    title: "Pakai AI buat bikin brand yang cocok sama produkmu.",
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
        name: "kemasan",
        label:
          "Kemasan polos di samping tiga contoh warna: satu warna dipilih, lalu dibalutkan ke kemasan sebagai label brand",
      },
    ],
    notes:
      "Tampil selama mahasiswa masuk. Minta semua buka situsnya di HP dan login sekarang pakai nama dan kode sesi. Habis slide agenda, buka halaman Timer, pilih Creating teams, Show on projector, lalu Start: 3 menit untuk bikin tim.",
  },
  {
    id: "about-me",
    title: "Product engineer dan co-founder.",
    blocks: [
      {
        kind: "portrait",
        src: "/profile/portrait-cutout-fix.webp",
        width: 1086,
        height: 1448,
        alt: "Yosua Yuwono",
      },
      {
        kind: "lead",
        text: "Bikin produk digital sejak 2020. Sekarang semua kerjaan saya dibantu AI.",
      },
      { kind: "logos", items: COMPANIES },
    ],
    notes:
      "Techova Labs bikin aplikasi otomasi AI buat bisnis; produk pertamanya, Terbit, mengubah satu artikel jadi konten Instagram. Cukup kurang dari semenit.",
  },
  {
    id: "agenda",
    title: "Agenda",
    isTitleHidden: true,
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "AI Fluency",
            accent: "violet",
            text: "Empat kebiasaan biar AI beneran bantu bisnismu: pilih tugasnya, jelasin yang kamu mau, nilai hasilnya, dan tanggung jawab.",
            example: "Lewat kasus kecil dan kuis antar tim.",
          },
          {
            label: "Mini hackathon",
            accent: "amber",
            text: "Satu tim, satu bisnis: cari positioning brand-nya, lalu tutup dengan pitch singkat.",
            example: "Tab Hackathon sudah bisa dibuka dari sekarang.",
          },
        ],
      },
    ],
    notes:
      "Setengah menit. Kiri itu yang kamu ajarkan, kanan itu yang mereka kerjakan. Tunjuk tab Hackathon di HP mereka: mereka sudah bisa baca brief dan pilih kartu bisnis sambil kamu ngomong. Setelah slide ini, pindah ke halaman Timer untuk timer bikin tim (lihat catatan di slide pertama).",
  },
  {
    id: "poll-ai-tools",
    title: "AI apa yang paling sering kamu pakai?",
    blocks: [
      {
        kind: "text",
        text: "Jawab di HP-mu. Pilih satu yang paling sering kamu pakai.",
      },
    ],
    poll: {
      kind: "choice",
      question: "Untuk bisnismu, kamu paling sering pakai…",
      options: [
        {
          id: "claude",
          label: "Claude",
          mark: "claude",
          products: ["Claude Code", "Claude Cowork"],
        },
        {
          id: "chatgpt",
          label: "ChatGPT",
          mark: "chatgpt",
          products: ["Codex", "Sora"],
        },
        {
          id: "gemini",
          label: "Gemini",
          mark: "gemini",
          products: ["Antigravity", "NotebookLM", "Nano Banana"],
        },
        {
          id: "other",
          label: "Lainnya",
          mark: "other",
          products: ["Cursor", "Perplexity", "Copilot", "Meta AI"],
        },
        { id: "none", label: "Belum pernah pakai", mark: "none" },
      ],
    },
    notes:
      "Slide ini sekalian ngajarin cara polling: buka voting, kasih 30 detik, lalu tampilkan hasil. Tanya satu orang yang pilih ChatGPT dan satu yang pilih Claude atau Gemini: sebenarnya dipakai buat apa di bisnisnya? Kalau banyak yang pilih 'Belum pernah pakai', tenangkan: hari ini mulai dari nol. Sekitar 2 menit.",
  },
  {
    id: "work-stats",
    title: "Di Indonesia, mayoritas usia kerja sudah pakai AI.",
    blocks: [
      {
        kind: "stat",
        value: 54,
        unit: "%",
        label: "penduduk usia kerja di Indonesia sudah pakai AI generatif",
      },
      {
        kind: "chart",
        title: "Dibanding tetangga",
        bars: [
          { label: "Indonesia", value: 54, isHighlight: true },
          { label: "Asia Tenggara", value: 58 },
          { label: "Singapura", value: 70 },
        ],
        source: "Google, Temasek & Bain, e-Conomy SEA 2026",
      },
      {
        kind: "callout",
        text: "33% pekerja pengguna AI di Indonesia sudah masuk level lanjut, dua kali rata-rata global (16%).",
      },
    ],
    notes:
      "Sumber: Google, Temasek & Bain, e-Conomy SEA 2026, laporan Indonesia (21 Okt 2026; Asia Tenggara di sini berarti enam pasar terbesar), dan Microsoft Work Trend Index 2026, rilis Indonesia (30 Jun 2026; 33% 'Frontier Professionals' di antara pekerja yang pakai AI, dibanding 16% global). Angka 54% itu pemakaian umum, bukan cuma untuk kerja, dan cuma 16% yang pakai AI tiap hari. Tekankan Indonesia sedikit di bawah tetangganya: banyak yang pakai AI, tapi belum dalam. Sekitar 2 menit.",
  },
  {
    id: "business-stats",
    title: "Bisnis juga sudah mulai, tapi kebanyakan masih di tahap dasar.",
    blocks: [
      {
        kind: "stat",
        value: 28,
        unit: "%",
        label: "bisnis di Indonesia sudah memakai AI, naik dari 28% tahun lalu",
      },
      {
        kind: "chart",
        title: "Yang sudah pakai, sejauh mana? (2025)",
        bars: [
          { label: "Dasar", value: 76, isHighlight: true },
          { label: "Menengah", value: 11 },
          { label: "Transformatif", value: 10 },
        ],
        source:
          "AWS & Strand Partners, Unlocking Indonesia's AI Potential, 2026 dan 2025",
      },
      {
        kind: "callout",
        text: "Hampir semua orang sudah pakai AI. Bedanya, ada yang jago, ada yang asal pakai.",
      },
    ],
    notes:
      "Sumber: AWS dan Strand Partners, 6 Agu 2026 (40% bisnis pakai AI, naik dari 28% di edisi 7 Agu 2025) dan edisi 2025 untuk levelnya (dari yang sudah pakai: 76% dasar, 11% menengah, 10% transformatif; edisi 2026 tidak memecah ke tiga level). Hari ini tujuannya naik melewati level dasar. Sekitar 2 menit.",
  },
  {
    id: "level-chat",
    title: "Level 1: ngobrol",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Chat baru",
            messages: [
              {
                id: "ask",
                from: "user",
                parts: [{ text: "Buatkan caption jualan sambal." }],
              },
              {
                id: "reply",
                from: "ai",
                parts: [
                  {
                    text: "\u201cPedasnya bikin nagih! Sambal homemade, cocok buat semua lauk. Order sekarang!\u201d",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: "lead",
        text: "Tanya jawab biasa, kayak chat sama teman. Jawabannya cocok buat siapa aja.",
      },
    ],
    notes:
      "Singkat, kira-kira 30 detik per level. Ini cuma gambaran, bukan materi. Kebanyakan orang berhenti di sini: minta satu baris, dapat jawaban umum yang cocok buat siapa saja.",
  },
  {
    id: "level-structured",
    title: "Level 2: prompt terstruktur",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Chat baru",
            messages: [
              {
                id: "ask",
                from: "user",
                parts: [
                  { text: "Kamu copywriter untuk UMKM makanan.", mark: PERAN },
                  {
                    text: "Kami jual sambal bawang rumahan di Surabaya, Rp25 ribu, buat anak kos.",
                    mark: KONTEKS,
                  },
                  { text: "Buat caption jualan.", mark: TUGAS },
                  { text: "Maksimal 15 kata, gaya santai.", mark: FORMAT },
                ],
              },
              {
                id: "reply",
                from: "ai",
                parts: [
                  {
                    text: "\u201cMi instan jam 2 pagi? Tambah sambal bawang Surabaya, Rp25 ribu aja.\u201d",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: "lead",
        text: "Kasih peran, konteks, tugas dan format. Jawabannya jadi punya kamu.",
      },
    ],
    notes:
      "Singkat, kira-kira 30 detik per level. Ini cuma gambaran, bukan materi. Permintaannya sama dengan level 1, sekarang dengan empat bagian. Jangan dijelaskan dulu: nanti di Description dibedah bareng Bu Sari.",
  },
  {
    id: "level-skill",
    title: "Level 3: pakai skill",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Chat baru",
            messages: [
              {
                id: "ask",
                from: "user",
                skill: {
                  name: "Sambal Bu Sari",
                  holds: [PERAN, KONTEKS, FORMAT],
                },
                parts: [{ text: "Buat caption jualan.", mark: TUGAS }],
              },
              {
                id: "reply",
                from: "ai",
                parts: [
                  {
                    text: "\u201cMi instan jam 2 pagi? Tambah sambal bawang Surabaya, Rp25 ribu aja.\u201d",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: "lead",
        text: "Peran, konteks dan format disimpan sekali. Tinggal panggil skill-nya, lalu bilang tugasnya.",
      },
    ],
    notes:
      "Singkat, kira-kira 30 detik per level. Ini cuma gambaran, bukan materi. Jawabannya sama dengan level 2, tapi dia cuma mengetik tugasnya. Namanya Skill di Claude, Gem di Gemini, custom GPT atau Project di ChatGPT. Nanti dibahas lagi di Description.",
  },
  {
    id: "level-framework",
    title: "Level 4: Pakai app",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Runneth",
            text: "Rekan kerja AI buat tim marketing. Riset, konten dan laporan dikerjain agen.",
            example: "runneth.com",
            image: {
              src: "/ciputra/products/runneth.webp",
              width: 1600,
              height: 1000,
              alt: "Halaman depan Runneth: The agent that gets marketing",
            },
          },
          {
            label: "Lovable",
            text: "Ketik idenya di chat, jadi website atau aplikasi yang bisa langsung dipakai.",
            example: "lovable.dev",
            image: {
              src: "/ciputra/products/lovable.webp",
              width: 1600,
              height: 999,
              alt: "Lovable: chat di kiri, website kafe yang dibuat AI di kanan",
            },
          },
        ],
      },
    ],
    notes:
      "Singkat, kira-kira 30 detik per level. Ini cuma gambaran, bukan materi. Dua produk nyata: Runneth, rekan kerja AI buat tim marketing, dan Lovable, yang mengubah ide di chat jadi website atau aplikasi. Sebut juga Kiro untuk software dan Canva AI di dalam kerjaan desain. Ini yang Techova Labs bikin untuk bisnis.",
  },
  {
    id: "level-orchestrator",
    title: "Level 5: orkestrasi agen",
    blocks: [
      {
        kind: "chat",
        frames: [
          { label: "Orkestrator", messages: [ORCHESTRATOR_ASK] },
          {
            label: "Orkestrator",
            messages: [ORCHESTRATOR_ASK, ORCHESTRATOR_PLAN],
          },
          {
            label: "Orkestrator",
            messages: [
              ORCHESTRATOR_ASK,
              ORCHESTRATOR_PLAN,
              {
                id: "done",
                from: "ai",
                parts: [
                  {
                    text: "Semua agen selesai. Rangkuman pesaing, 10 caption dan 3 desain feed siap kamu cek.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: "lead",
        text: "Satu AI jadi manajer. Kerjaannya dibagi ke beberapa agen yang jalan bareng, lalu hasilnya digabung.",
      },
    ],
    notes:
      "Singkat, kira-kira 30 detik per level. Ini cuma gambaran, bukan materi. Tiga kali Next: 1: satu brief besar. 2: orkestratornya membagi kerjaan, dan tiap agen dapat labelnya satu per satu. 3: hasilnya digabung jadi satu. Bedanya dengan level 4: level 4 satu alur kerja yang sudah dirancang, level 5 AI yang mengatur sendiri siapa mengerjakan apa. Contoh nyatanya: Claude Code dengan subagen, Claude Cowork, Manus. Hasilnya tetap kamu yang cek: itu Discernment nanti.",
  },
  {
    id: "levels",
    title: "Kamu sekarang di level mana?",
    blocks: [
      {
        kind: "text",
        text: "Jawab di HP-mu. Jujur aja.",
      },
    ],
    poll: {
      kind: "levels",
      question: "Kamu sekarang di level mana?",
      options: LEVEL_OPTIONS,
    },
    notes:
      "Kelima level muncul sekaligus. Buka voting, kasih 30 detik, lalu tampilkan hasil. Kebanyakan bakal di level 1, cocok dengan slide AWS tadi. Sekitar 1 menit.",
  },
  {
    id: "part-ai-fluency",
    tone: "ink",
    title: "AI Fluency",
    blocks: [
      { kind: "lead", text: "Empat kebiasaan biar AI beneran bantu." },
      {
        kind: "figure",
        name: "mixer",
        label: "Meja mixer dengan empat fader yang disetel satu per satu",
      },
    ],
    notes:
      "Sampul bagian ini. Tanya ke ruangan: bagian mana dari kerjaanmu yang mau kamu serahkan ke AI, dan mana yang tetap kamu pegang? Jangan dijawab dulu; penutup nanti balik ke sini. Sekitar 1 menit.",
  },
  {
    id: "chat-app",
    title: "Kenalan sama aplikasi chat AI",
    blocks: [
      {
        kind: "app",
        chats: [
          "Caption sambal bawang",
          "Ide nama varian baru",
          "Balas review Shopee",
          "Harga paket hampers",
          "Rencana konten Desember",
        ],
        messages: [
          {
            from: "user",
            text: "Bikinin 3 caption Instagram buat sambal bawang, santai dan lucu.",
          },
          {
            from: "ai",
            text: [
              "Ini 3 caption buat sambal bawangmu:",
              "1. Nasi putih doang? Tenang, ada kami.",
              "2. Pedesnya bikin lupa mantan.",
              "3. Satu sendok, nambah nasi dua kali.",
            ].join("\n"),
          },
        ],
        callouts: [
          {
            target: "new",
            label: "Chat baru",
            note: "Mulai dari halaman kosong. Satu topik, satu chat.",
          },
          {
            target: "list",
            label: "Daftar chat",
            note: "Semua chat lamamu tersimpan di kiri. Klik salah satu buat lanjut dari situ.",
          },
          {
            target: "chat",
            label: "Isi chat",
            note: "Permintaanmu muncul di kanan, jawaban AI di bawahnya. Kamu bisa terus balas buat memperbaiki.",
          },
          {
            target: "input",
            label: "Kotak ketik",
            note: "Tulis permintaanmu di sini. Bisa juga lampirkan foto atau file.",
          },
        ],
      },
      {
        kind: "text",
        text: "ChatGPT, Claude dan Gemini kelihatannya beda, tapi susunannya sama.",
      },
    ],
    notes:
      "Untuk yang belum pernah pakai AI. Tekan Next empat kali: Chat baru, Daftar chat, Isi chat, Kotak ketik. Tanya siapa yang belum pernah buka aplikasi chat AI sama sekali, dan minta teman setimnya bantu waktu hackathon. Kalau sempat, buka aplikasinya langsung di layar. Sekitar 2 menit.",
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
            text: "Sambal Bu Sari, Rp25 ribu, buat anak kos",
            isKey: true,
          },
          { from: "user", text: "Bikin 5 caption Instagram" },
          { from: "ai", text: "Ini 5 caption buat Sambal Bu Sari…" },
          { from: "user", text: "Yang ketiga bikin lebih lucu" },
          { from: "ai", text: "Siap, ini versi barunya…" },
          { from: "user", text: "Sekarang ide promo Desember" },
          { from: "ai", text: "Ini 4 ide promo akhir tahun…" },
          { from: "user", text: "Balik ke caption tadi, bikin satu lagi" },
          { from: "ai", text: "Pedesnya nampol, cocok buat semua!" },
        ],
        steps: [
          {
            count: 3,
            note: "Tiap kali menjawab, AI membaca ulang seluruh chat dari atas. Chat masih pendek, jadi brief-nya jelas kebaca.",
          },
          {
            count: 9,
            isBuried: true,
            note: "Chat makin panjang dan pindah-pindah topik. Brief-nya masih ada, tapi ketimbun, jadi jawabannya makin umum.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Chat mulai ngaco? Buka chat baru dan kirim lagi brief-nya.",
      },
    ],
    notes:
      "Context window itu isi chat yang dibaca AI tiap kali menjawab. Tekan Next sekali: chat-nya memanjang dan loncat dari caption ke promo lalu balik lagi. Brief di awal masih di dalam jendela, tapi makin kurang diperhatikan, jadi caption terakhir lupa harga dan anak kos. Jendelanya besar, ratusan halaman, jadi yang biasanya bikin ngaco itu chat yang panjang dan campur topik, bukan jendelanya penuh. Kalau sampai penuh, aplikasinya meringkas pesan lama atau minta buka chat baru. Ini nanti muncul lagi di Diligence. Sekitar 2 menit.",
  },
  {
    id: "mixed-topics",
    title: "Satu chat, banyak topik: AI makin gampang ngarang",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Satu chat",
            note: "Brief sambal dan brief hampers sekarang ada di chat yang sama.",
            messages: MIXED_CHAT,
          },
          {
            label: "Satu chat",
            note: "Dua brief kecampur. Harga dan target hampers nyasar ke caption sambal, padahal nggak pernah kamu tulis begitu.",
            messages: [
              ...MIXED_CHAT,
              {
                id: "back-ask",
                from: "user",
                parts: [{ text: "Balik ke sambal, bikin satu caption lagi." }],
              },
              {
                id: "back-reply",
                from: "ai",
                parts: [
                  {
                    text: "“Kado Natal buat rekan kantor? Sambal Bu Sari, cuma Rp150 ribu!”",
                    mark: HAMPERS,
                  },
                ],
              },
            ],
          },
          {
            label: "Chat baru",
            note: "Satu topik, satu chat. AI cuma baca brief sambal, jadi nggak ada yang bisa kecampur.",
            messages: [
              {
                id: "fresh-ask",
                from: "user",
                parts: [
                  {
                    text: "Sambal Bu Sari, Rp25 ribu, buat anak kos.",
                    mark: SAMBAL,
                  },
                  { text: "Bikin satu caption Instagram." },
                ],
              },
              {
                id: "fresh-reply",
                from: "ai",
                parts: [
                  {
                    text: "“Tanggal tua? Nasi anget + Sambal Bu Sari, Rp25 ribu buat sebulan.”",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: "callout",
        text: "Ganti topik? Ganti chat.",
      },
    ],
    notes:
      "Lanjutan slide context window. Tekan Next dua kali. Pertama: Bu Sari minta caption sambal yang bener, lalu iseng nanya promo hampers di chat yang sama. Kedua: dia balik ke sambal, dan AI pakai harga Rp150 ribu dan target kantor dari hampers. Itu ngarang: kedengarannya yakin, tapi salah. Makin banyak hal nggak nyambung di satu chat, makin gampang AI salah ambil detail dan makin jelek jawabannya. Ketiga: chat baru, cuma brief sambal, jawabannya pas lagi. Kalau ada yang nanya, chat panjang yang campur topik memang terbukti bikin jawaban AI turun kualitasnya, tapi besarnya beda-beda per model. Sekitar 1,5 menit.",
  },
  {
    id: "ai-fluency",
    title: "4D Framework",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Delegation",
            accent: "blue",
            text: "Pilih tugasnya.",
            example: "AI riset dan bikin varian, kamu yang milih.",
          },
          {
            label: "Description",
            accent: "violet",
            text: "Jelasin yang kamu mau.",
            example: "Peran, konteks, tugas, format. Lalu simpan jadi skill.",
          },
          {
            label: "Discernment",
            accent: "amber",
            text: "Nilai hasilnya.",
            example: "Bagus? Pas? Beneran?",
          },
          {
            label: "Diligence",
            accent: "rose",
            text: "Tanggung jawab.",
            example:
              "Terus terang soal bantuan AI, dan hasilnya kamu yang tanggung.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Hari ini semuanya kita pakai buat satu hal: positioning brand-mu.",
      },
    ],
    notes:
      "Framework AI Fluency dari Anthropic (Dakan, Feller dan Anthropic, 2025) mendefinisikan AI fluency sebagai cara berinteraksi dengan AI yang efektif, efisien, etis dan aman, dibangun di atas empat kompetensi ini, 4D. Cukup sebut namanya di sini: empat slide berikutnya membahas satu D per slide, dan hackathon memakai keempatnya. Sekitar 1 menit.",
  },
  {
    id: "delegation",
    tone: "blue",
    accent: "blue",
    title: "Delegation: bagian mana yang dikerjain AI?",
    blocks: [
      {
        kind: "lead",
        text: "Rina mau buka kopi susu gerobak di depan kampus minggu depan. Malam ini dia cuma punya 30 menit, dan masih ada dua tugas.",
      },
    ],
    poll: {
      kind: "quiz",
      question: "Mana yang Rina serahkan ke AI?",
      questions: [
        {
          id: "q",
          question: "Mana yang Rina serahkan ke AI?",
          options: [
            {
              id: "a",
              label: "Bikin 20 ide nama gerobak",
              reason:
                "Bikin banyak varian dengan cepat itu kerjaan AI. Rina tinggal pilih.",
            },
            {
              id: "b",
              label: "Nentuin harga per gelas",
              reason:
                "AI nggak tahu modal dan pembeli Rina. Harga tetap dia yang mutusin.",
            },
          ],
          answer: "a",
        },
      ],
    },
    notes:
      "Kuis pertama, jadi jelaskan caranya: satu jawaban per tim, tap anggota tercepat yang dikunci, dan jawaban benar yang lebih cepat dapat poin lebih banyak (10 turun sampai 5). Jawaban dan alasannya muncul sendiri begitu semua tim sudah menjawab, atau saat kamu tampilkan hasil. A itu kerjaan AI: banyak variasi dengan cepat. B itu kerjaan Rina: AI tidak tahu biaya dan pembelinya. Slide berikutnya menunjukkan cara Rina membagi kerjaannya. Sekitar 2 menit.",
  },
  {
    id: "delegation-example",
    tone: "blue",
    accent: "blue",
    title: "Rina mau buka kopi susu gerobak di depan kampus",
    blocks: [
      {
        kind: "lead",
        text: "Buka minggu depan, modalnya pas-pasan. Begini dia bagi kerjaannya.",
      },
      {
        kind: "framework",
        items: [
          {
            label: "AI",
            text: "Rangkum ulasan 5 kedai kopi di sekitar kampus, lalu kasih 10 ide nama gerobak.",
            example: "Beres dalam 2 menit.",
          },
          {
            label: "Rina",
            text: "Mampir sendiri ke 2 kedai itu, pilih satu nama, dan pasang harga Rp15 ribu.",
            example: "Cuma dia yang tahu modal dan pembelinya.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Kalau salah langkah bisa bikin rugi, keputusannya di tanganmu.",
      },
    ],
    notes:
      "Rina itu kasus karangan. Tanya: kenapa harga ada di kolom Rina, bukan di kolom AI? Sekitar 1 menit.",
  },
  {
    id: "description",
    tone: "violet",
    accent: "violet",
    title: "Description: jelasin yang kamu mau",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Peran",
            text: "Kamu mau AI jadi siapa?",
            example: "Kamu brand strategist untuk UMKM makanan.",
          },
          {
            label: "Konteks",
            text: "Jual apa, ke siapa, berapa, lewat mana?",
            example:
              "Kami menjual sambal bawang rumahan di Surabaya, Rp25 ribu, lewat WhatsApp.",
          },
          {
            label: "Tugas",
            text: "Apa persisnya yang kamu minta?",
            example: "Buat 2 persona pembeli kami.",
          },
          {
            label: "Format",
            text: "Jawabannya mau dalam bentuk apa?",
            example: "Dalam tabel. Atau: 5 poin, maksimal 60 kata.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Kurang satu aja, jawabannya jadi pasaran. Satu prompt, satu tugas.",
      },
    ],
    notes:
      "Ini prompt terstruktur, level 2 di slide level tadi. Sebut empat bagiannya sekilas; slide berikutnya menunjukkan cara kerjanya di chat. Minta satu mahasiswa membacakan prompt yang baru-baru ini dia pakai untuk bisnisnya, lalu biar kelas menebak bagian mana yang hilang. Lalu jebakannya: satu prompt panjang yang minta persona, pesaing, nama, slogan, palet, logo dan rencana 30 hari sekaligus dapat jawaban dangkal untuk semuanya. Detail itu artinya konteks yang relevan, bukan panjang. Sekitar 2 menit.",
  },
  {
    id: "description-example",
    tone: "violet",
    accent: "violet",
    title: "Bu Sari jual sambal bawang. Prompt pertamanya meleset.",
    blocks: [
      {
        kind: "chat",
        frames: [
          { label: "Percobaan 1", messages: [SARI_FIRST_ASK] },
          {
            label: "Percobaan 1",
            note: "Cocok buat sambal mana pun.",
            messages: [
              SARI_FIRST_ASK,
              {
                id: "reply-1",
                from: "ai",
                parts: [
                  {
                    text: "Persona: anak muda usia 18–35 tahun yang suka makanan pedas, aktif di media sosial, dan suka mencoba hal baru.",
                  },
                ],
              },
            ],
          },
          {
            label: "Percobaan 2",
            note: "Permintaannya sama. Sekarang ada peran, konteks, tugas dan format.",
            messages: [SARI_SECOND_ASK],
          },
          {
            label: "Percobaan 2",
            note: "Personanya punya nama, kebiasaan, dan alasan beli.",
            messages: [
              SARI_SECOND_ASK,
              {
                id: "reply-2",
                from: "ai",
                parts: [{ text: "Ini 2 persona pembeli sambal bawangmu:" }],
                table: {
                  columns: ["Nama", "Siapa dia", "Kenapa beli"],
                  rows: [
                    [
                      "Dimas, 20",
                      "Anak kos di Surabaya, beli 2 botol sebulan",
                      "Biar mi instan dan nasi telur nggak hambar",
                    ],
                    [
                      "Bu Ratna, 42",
                      "Ibu rumah tangga, pesan lewat WA tetangganya",
                      "Stok lauk buat bekal suami, lebih hemat dari beli jadi",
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
      "Bu Sari itu kasus karangan. Empat kali Next. 1: bacakan prompt pertamanya. 2: jawaban AI muncul; tanya ke ruangan apakah persona ini cocok untuk merek sambal mana saja (ya, cocok). 3: prompt berubah jadi yang terstruktur dan tiap bagian dapat labelnya satu per satu: tunjuk Peran, Konteks, Tugas dan Format saat muncul. Tanya bagian mana yang tidak ada di percobaan pertama (semua kecuali Tugas). 4: jawaban baru, dalam tabel yang dia minta. Formatnya datang dari prompt, bukan kebetulan. Sekitar 3 menit.",
  },
  {
    id: "description-skill",
    tone: "violet",
    accent: "violet",
    title: "Tiap minggu Bu Sari minta caption baru. Konteksnya selalu sama.",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Tanpa skill",
            note: "Peran, konteks dan format diketik ulang tiap minggu.",
            messages: [SARI_WEEKLY_ASK],
          },
          {
            label: "Pakai skill",
            note: "Yang selalu sama disimpan jadi skill. Tinggal panggil, lalu bilang tugasnya.",
            messages: [SARI_SKILL_ASK],
          },
          {
            label: "Pakai skill",
            note: "Gayanya tetap sama, minggu ini dan minggu depan.",
            messages: [
              SARI_SKILL_ASK,
              {
                id: "captions",
                from: "ai",
                parts: [
                  {
                    text: "1. 12.12 di kos? Mi instan plus sambal bawang, beres.",
                  },
                  {
                    text: "2. Rp25 ribu, pedasnya awet seminggu. Chat WA aja.",
                  },
                  { text: "3. Bekal suami aman, tinggal satu sendok sambal." },
                ],
              },
            ],
          },
        ],
      },
    ],
    notes:
      "Level 3 dari slide level. Tiga kali Next. 1: prompt terstruktur lengkap yang dia ketik tiap minggu. 2: Peran, Konteks dan Format dilipat jadi satu skill, tinggal tugasnya. Ini inti idenya: skill bikin prompt tetap konsisten, karena kamu cukup memanggilnya dan bilang maumu. 3: jawabannya tetap pakai gaya dia tanpa dia mengulang apa-apa. Tempat bikinnya: Skill di Claude, Gem di Gemini, custom GPT atau instruksi Project di ChatGPT. Di hackathon, tim bisa simpan brief brand mereka sebagai skill supaya tiap chat mulai dari konteks yang sama. Sekitar 2 menit.",
  },
  {
    id: "quiz-description",
    accent: "violet",
    title:
      "Dodi jual baju thrift lewat Instagram Live. Caption dari AI-nya cocok buat toko mana pun.",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Prompt Dodi",
            messages: [
              {
                id: "ask",
                from: "user",
                parts: [
                  {
                    text: "Kamu social media specialist. Bikin 5 caption, masing-masing satu kalimat.",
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
      question: "Bagian mana yang hilang dari prompt Dodi?",
      questions: [
        {
          id: "q",
          question: "Bagian mana yang hilang dari prompt Dodi?",
          options: [
            {
              id: "a",
              label: "Peran",
              reason: 'Perannya sudah ada: "Kamu social media specialist."',
            },
            {
              id: "b",
              label: "Konteks",
              reason:
                "AI nggak tahu Dodi jual apa, ke siapa, dan berapa harganya. Hasilnya jadi pasaran.",
            },
            {
              id: "c",
              label: "Tugas",
              reason: "Tugasnya jelas: bikin 5 caption.",
            },
            {
              id: "d",
              label: "Format",
              reason: "Formatnya sudah disebut: satu kalimat per caption.",
            },
          ],
          answer: "b",
        },
      ],
    },
    notes:
      "Yang hilang Konteks: AI tidak tahu Dodi jualan baju bekas kurasi lewat Instagram Live seharga Rp50–150 ribu untuk mahasiswa, jadi caption-nya cocok untuk toko mana saja. Minta tim tercepat yang benar menambahkan kalimat yang hilang secara lisan. Sekitar 1 menit.",
  },
  {
    id: "discernment",
    tone: "amber",
    accent: "amber",
    title: "Discernment: nilai hasilnya",
    blocks: [
      {
        kind: "lead",
        text: "Jawaban pertama itu baru draf. Sebelum dipakai, cek tiga hal ini.",
      },
      {
        kind: "framework",
        items: [
          {
            label: "Fakta",
            text: "Harga, angka penjualan dan nama pesaing bisa dikarang.",
            example: "Cek langsung di Shopee, Tokopedia atau Instagram.",
          },
          {
            label: "Kata-kata pasaran",
            text: "Kalau cocok buat semua brand, ya nggak ada gunanya.",
            example: '"Pedasnya bikin nagih" cocok untuk semua sambal.',
          },
          {
            label: "Milik orang lain",
            text: "Nama dan logo dari AI bisa mirip brand yang sudah ada.",
            example:
              "Cek nama brand-mu di pdki-indonesia.dgip.go.id sebelum dicetak.",
          },
        ],
      },
      {
        kind: "callout",
        text: 'Tanya balik: "Apa kelemahan rekomendasimu sendiri?"',
      },
    ],
    notes:
      "Contoh untuk Fakta: minta AI menyebut 3 merek sambal teratas di Shopee beserta penjualan bulanannya, dan bisa jadi dia menjawab dengan yakin pakai nama dan angka karangan, karena dia tidak bisa melihat Shopee. Jawaban yang baik mengakui itu dan bilang di mana bisa dicek. PDKI itu pencarian merek resmi dari DJKI; nama yang sudah terdaftar di kelas mereka tidak bisa jadi milik mereka. Pertanyaan lanjutan bikin AI mencari celahnya sendiri; contoh lain yang bagus: 'Sebelum menjawab, tanyakan 3 hal yang perlu kamu ketahui dari saya.' Sekitar 3 menit.",
  },
  {
    id: "discernment-example",
    tone: "amber",
    accent: "amber",
    title: "Kevin nanya ke AI soal pesaing sambalnya. Jawabannya meyakinkan.",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Chat Kevin",
            note: "Ada tiga masalah. Ketemu?",
            messages: [
              KEVIN_ASK,
              {
                id: "reply",
                from: "ai",
                parts: KEVIN_REPLY.map((text) => ({ text })),
              },
            ],
          },
          {
            label: "Chat Kevin",
            note: "Cek tokonya di Shopee, lalu ganti nama dan tagline-nya.",
            messages: [
              KEVIN_ASK,
              {
                id: "reply",
                from: "ai",
                parts: [
                  {
                    text: KEVIN_REPLY[0],
                    mark: { label: "Fakta", accent: "blue" },
                  },
                  {
                    text: KEVIN_REPLY[1],
                    mark: { label: "Milik orang lain", accent: "rose" },
                  },
                  {
                    text: KEVIN_REPLY[2],
                    mark: { label: "Kata-kata pasaran", accent: "violet" },
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
    notes:
      "Kevin dan Sambal Mak Ijah itu karangan untuk kasus ini. Biarkan chat-nya tampil dan biar ruangan menemukan tiga masalahnya dulu. Lalu tekan Next dan labelnya muncul satu per satu: angka penjualan yang tidak bisa dilihat AI (Fakta), nama yang hampir sama dengan pesaing (Milik orang lain), dan kalimat yang cocok untuk sambal mana saja (Kata-kata pasaran). Sekitar 2 menit.",
  },
  {
    id: "diligence",
    tone: "rose",
    accent: "rose",
    title: "Diligence: tanggung jawab",
    blocks: [
      {
        kind: "lead",
        text: "AI cuma bantu. Hasilnya tetap tanggung jawabmu, salahnya juga.",
      },
      {
        kind: "bullets",
        items: [
          "Bilang terus terang bagian mana yang dibantu AI.",
          "Jangan kirim nama atau chat pelanggan asli ke AI.",
          "AI bisa lupa awal chat yang panjang. Buka chat baru, lalu kirim lagi brief dari Files.",
        ],
      },
    ],
    notes:
      "Bertanggung jawab atas hasil artinya bilang AI bantu di bagian mana, tidak memasukkan data pelanggan, dan tahu batasnya. Laci itu context window: di chat yang sangat panjang, kartu penting pertama (persona mereka) jatuh keluar, jadi simpan brief di Files lalu tempel ke chat baru. Ini juga alasan hackathon menerima beberapa share link. Sekitar 2 menit.",
  },
  {
    id: "diligence-example",
    tone: "rose",
    accent: "rose",
    title: "Tim Nadia pakai AI di hampir tiap langkah. Begini pitch mereka.",
    blocks: [
      {
        kind: "lead",
        text: "Mereka bilang terus terang bagian mana yang dibantu AI.",
      },
      {
        kind: "bullets",
        items: [
          '"AI bantu rangkum ulasan pesaing dan kasih 10 ide tagline. Kami pilih satu dan ubah sendiri."',
          '"Nama pelanggan kami ganti jadi Pelanggan A dan B sebelum dikirim ke AI."',
          '"Tiap langkah kami buka chat baru, lalu kirim lagi brief dari Files."',
        ],
      },
    ],
    notes:
      "Tim Nadia itu tim karangan; tiga kalimat ini contoh pitch hackathon yang bagus. Bilang ke tim mereka boleh pakai hampir kata per kata. Sekitar 1 menit.",
  },
  {
    id: "quiz-diligence",
    accent: "rose",
    title:
      "Mbak Tika punya nail studio di rumah. Dia mau AI merangkum 30 komplain pelanggan.",
    blocks: [
      {
        kind: "lead",
        text: "Semua komplainnya ada di WhatsApp. Sebelum minta tolong AI, dia harus pilih apa yang dikirim.",
      },
    ],
    poll: {
      kind: "quiz",
      question: "Mana yang aman dia kirim ke AI?",
      questions: [
        {
          id: "q",
          question: "Mana yang aman dia kirim ke AI?",
          options: [
            {
              id: "a",
              label: "Chat WhatsApp pelanggan, lengkap dengan nomornya",
              reason:
                "Nomor HP itu data pribadi. Hapus dulu sebelum dikirim ke AI.",
            },
            {
              id: "b",
              label: "Ringkasan keluhan, tanpa nama",
              reason: "Isinya yang AI butuh, tanpa tahu siapa yang ngomong.",
            },
            {
              id: "c",
              label: "Daftar nama dan nomor member",
              reason: "Nama dan nomor member itu data pribadi.",
            },
          ],
          answer: "b",
        },
      ],
    },
    notes:
      "Cuma b: sisanya data pribadi pelanggan. Ringkasan tetap menyimpan yang AI butuhkan (keluhannya) dan membuang siapa yang bilang. Sekitar 1 menit.",
  },
  {
    id: "recap-ai-fluency",
    title:
      "AI ngasih daftar 5 toko sambal terlaris di Shopee, lengkap sama omzetnya. Terus?",
    blocks: [
      {
        kind: "lead",
        text: "Bu Sari mau tahu siapa pesaingnya. Dia nanya ke AI, dan daftar ini muncul dalam 5 detik.",
      },
    ],
    poll: {
      kind: "quiz",
      question: "Langkah pertama Bu Sari?",
      questions: [
        {
          id: "q",
          question: "Langkah pertama Bu Sari?",
          options: [
            {
              id: "a",
              label: "Langsung pakai buat slide pitch",
              reason: "Belum dicek. Kalau angkanya ngarang, dia yang malu.",
            },
            {
              id: "b",
              label: "Cek sendiri di Shopee dulu",
              reason:
                "AI nggak bisa buka Shopee. Nama dan omzetnya bisa saja ngarang.",
            },
            {
              id: "c",
              label: "Minta AI bikin 10 lagi",
              reason:
                "Nambah daftar tanpa ngecek satu pun cuma nambah tebakan.",
            },
          ],
          answer: "b",
        },
      ],
    },
    notes:
      "Rekap Bagian 1, dalam bentuk kuis, bukan daftar. Jawabannya b: AI tidak bisa melihat Shopee, jadi nama dan angkanya bisa karangan (Discernment). Tanya satu mahasiswa kebiasaan mana yang dilewati a dan c: a melewati Discernment dan Diligence, c minta variasi lebih banyak tanpa mengecek satu pun. Sekitar 2 menit.",
  },
  {
    id: "case-laundry",
    title: "Dimas buka laundry antar-jemput buat anak kos",
    blocks: [
      {
        kind: "lead",
        text: "Baru jalan dua minggu, pelanggannya masih 12 orang. Dia mau pakai AI buat promosi di Instagram dan WhatsApp.",
      },
    ],
    poll: {
      kind: "quiz",
      question: "Bantu Dimas: jawab empat pertanyaan ini bareng timmu.",
      questions: [
        {
          id: "delegation",
          question: "Tugas mana yang Dimas serahkan ke AI?",
          options: [
            {
              id: "a",
              label: "Bikin 10 caption Instagram buat minggu pertama",
              reason:
                "Banyak varian dengan cepat. Dimas tinggal pilih dan edit.",
            },
            {
              id: "b",
              label: "Nentuin harga per kilo",
              reason: "Butuh hitungan modal yang cuma Dimas tahu.",
            },
            {
              id: "c",
              label: "Balas pelanggan yang bajunya luntur",
              reason: "Pelanggan yang kecewa perlu dibalas Dimas sendiri.",
            },
          ],
          answer: "a",
        },
        {
          id: "description",
          question: "Prompt mana yang paling jelas?",
          options: [
            {
              id: "a",
              label: '"Bikinin caption laundry."',
              reason:
                "Nggak ada konteks. Hasilnya cocok buat laundry mana pun.",
            },
            {
              id: "b",
              label:
                '"Kamu copywriter. Bikin caption buat laundry antar-jemput Rp7 ribu per kilo, buat anak kos yang sibuk kuliah. 5 caption, maksimal 15 kata."',
              reason: "Ada peran, konteks, tugas, dan format.",
            },
            {
              id: "c",
              label: '"Bikin caption yang viral dan bagus banget ya."',
              reason: "Bagus menurut siapa? AI cuma bisa nebak.",
            },
          ],
          answer: "b",
        },
        {
          id: "discernment",
          question:
            'AI bilang: "80% anak kos di Surabaya pakai jasa laundry tiap minggu." Dimas harus apa?',
          options: [
            {
              id: "a",
              label: "Pakai di caption biar meyakinkan",
              reason: "Kalau angkanya ngarang, pembeli yang jeli bakal tahu.",
            },
            {
              id: "b",
              label: "Tanya sumbernya, lalu cek sendiri",
              reason:
                "AI bisa ngarang angka dengan yakin. Cek dulu sebelum dipakai.",
            },
            {
              id: "c",
              label: "Minta AI bikin angka yang lebih besar",
              reason: "Itu bikin klaim palsu, bukan riset.",
            },
          ],
          answer: "b",
        },
        {
          id: "diligence",
          question:
            "Chat Dimas sama AI sudah panjang banget, dan AI mulai lupa nama laundry-nya. Dia harus apa?",
          options: [
            {
              id: "a",
              label: "Terus lanjut di chat yang sama",
              reason:
                "AI bisa lupa awal chat yang panjang, dan lupanya makin parah.",
            },
            {
              id: "b",
              label: "Buka chat baru, kirim lagi brief-nya",
              reason:
                "Brief yang disimpan di Files bikin AI ingat semuanya lagi.",
            },
            {
              id: "c",
              label: "Ketik ulang semuanya dari ingatan",
              reason: "Brief yang disimpan lebih lengkap dari ingatan.",
            },
          ],
          answer: "b",
        },
      ],
    },
    notes:
      "Satu kasus, empat pertanyaan, satu per D. Tim menjawab di HP, dan anggota mana saja boleh ambil pertanyaan mana saja: tap pertama per pertanyaan dihitung untuk tim, jadi tim yang cepat membagi empat pertanyaannya. Jawaban benar yang lebih cepat dapat poin lebih banyak (10 turun sampai 5, dalam sekitar 80 detik). Semuanya muncul begitu semua tim sudah menjawab keempatnya, atau saat kamu tampilkan hasil. Lalu bahas tiap jawaban dan sebut D-nya. Jangan sebut ini ujian. Sekitar 5 menit.",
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
      "Penutup bagian AI Fluency, sebelum hackathon dimulai. Buka tanya jawab dulu. Lalu kembali ke pertanyaan di sampul: tanya satu mahasiswa bagian mana dari kerjaannya yang sekarang mau dia serahkan ke AI, dan mana yang tetap dia pegang. Biarkan kontaknya tampil beberapa detik supaya bisa difoto. Buat yang mau belajar lebih, kursus AI Fluency gratis di Anthropic Academy. Sekitar 1 menit.",
  },
  {
    id: "part-hackathon",
    tone: "brand",
    title: "Mini hackathon",
    blocks: [
      { kind: "lead", text: "Satu positioning. Satu juara." },
      {
        kind: "figure",
        name: "tangga",
        label:
          "Kemasan produk menaiki lima anak tangga, satu untuk tiap langkah hackathon",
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
        text: "Satu tim, satu bisnis. Ambil satu kartu bisnis di tab Hackathon, atau pakai usaha salah satu anggota tim.",
      },
      {
        kind: "bullets",
        items: [
          "Kenali pembelimu: minta AI 3 persona, pilih satu, ganti satu detail.",
          "Cek pasar: baca ulasan bintang 2–3 di Shopee atau Google Maps, cari keluhan yang belum dijawab siapa pun.",
          "Cek 3 pesaing sendiri: catat harga, janji, dan keluhan pembelinya.",
          "Tulis satu kalimat positioning. Ganti nama brand-mu dengan nama pesaing: kalau kalimatnya masih cocok, berarti belum beda.",
          "Susun jadi satu halaman, lalu kirim prompt terbaik dan semua link chat lewat Submit.",
        ],
      },
    ],
    notes:
      "Langkahnya sama dengan brief di tab Hackathon, jadi mereka bisa baca ulang di HP. Pemetaan ke 4D: persona (Delegation), pasar dan pesaing (Discernment: buka Shopee atau Google Maps sendiri), kalimat positioning (Description), pitch yang bilang AI bantu di bagian mana (Diligence). Board-nya satu halaman di Canva atau note di Files berisi persona, keluhan teratas, tiga pesaing dan kalimat positioning. Tidak perlu generate gambar. Habis scoring dan hadiah, pilih timer Build di tab Timer lalu Start: timernya muncul di pojok kanan bawah slide, atau tampilkan layar penuh lewat Show on projector. Submit dan Pitch juga ada di sana. Sekitar 2 menit.",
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
          label: SCORING_LABELS[part],
          value: RANK_POINTS[part][0],
        })),
      },
      {
        kind: "callout",
        text: `Tiap bagian memberi poin ke tiga tim teratas, ditambah poin kuis tadi. Teman sekelas menilai ide, positioning dan pitch; nilai juri dihitung ${JUDGE_VOTE_WEIGHT} suara.`,
      },
    ],
    notes: `Poin untuk peringkat 1/2/3: ${SCORED_PARTS.map((part) => `${SCORING_LABELS[part]} ${RANK_POINTS[part].join("/")}`).join(", ")}. Poin kuis sepanjang sesi ditambahkan di atasnya. Cuma juri (kamu dan dosen) yang menilai prompt: efisiensi, info yang didapat, dan akurasi, dari prompt terbaik dan link chat yang dikirim. Sekitar 1 menit.`,
  },
  {
    id: "prize",
    tone: "brand",
    title: "Hadiahnya",
    blocks: [
      { kind: "lead", text: "Tim dengan poin terbanyak dapat:" },
      {
        kind: "prizes",
        items: [
          { label: "Snack" },
          { label: "Trip ke Thailand", fineprint: "dari Google Images" },
        ],
      },
    ],
    notes:
      "Trip ke Thailand itu bercanda: tunjuk tulisan kecil 'dari Google Images'. Umumkan juaranya dari halaman Results, lalu lanjut ke slide terakhir.",
  },
  {
    id: "happy-prompting",
    tone: "ink",
    title: "Happy prompting",
    blocks: [
      {
        kind: "lead",
        text: "Pakai peran, konteks, tugas dan format. Lalu cek hasilnya sendiri.",
      },
    ],
    notes: "Slide terakhir. Biarkan tampil sambil kelas bubar.",
  },
]
