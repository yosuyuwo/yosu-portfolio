import "server-only"

import {
  CHAMPION_COPY,
  JUDGE_VOTE_WEIGHT,
  SCORED_PARTS,
} from "@/lib/ciputra/champion"
import type {
  ChatMark,
  ChatMessage,
  CompanyLogo,
  MapItem,
  Slide,
} from "@/lib/ciputra/deck"
import {
  CONTACT_EMAIL,
  SITE_DOMAIN_URL,
  SITE_HANDLE,
  SITE_NAME,
} from "@/lib/site-content"

const SCORING = CHAMPION_COPY

const PARTS = [
  { label: "Landing page", tone: "ink" },
  { label: "Bikin pakai AI", tone: "violet" },
  { label: "Mini hackathon", tone: "brand" },
] as const satisfies readonly MapItem[]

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

const URUTAN: ChatMark = { label: "Urutan bagian", accent: "blue" }
const TOMBOL: ChatMark = { label: "Satu tombol", accent: "violet" }
const TEKS_ASLI: ChatMark = { label: "Teks asli", accent: "amber" }
const ANTI_TEMPLATE: ChatMark = { label: "Anti template", accent: "rose" }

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
      text: "Ini website studio keramikmu: judul besar “Welcome to Our Pottery Studio”, tiga kartu layanan, galeri, testimoni pelanggan, dan tombol Contact Us.",
    },
  ],
}

const SKILL_ASK: ChatMessage = {
  id: "skill-ask",
  from: "user",
  skill: {
    name: "Landing page",
    holds: [URUTAN, TOMBOL, TEKS_ASLI, ANTI_TEMPLATE],
  },
  parts: [
    {
      text: "Kala Keramik, studio keramik kecil di Surabaya. Workshop bikin mug tiap Sabtu, 3 jam, Rp350 ribu, 8 kursi. Buat pekerja muda yang cari kegiatan akhir pekan. Tujuannya: booking lewat WhatsApp. Feel: hangat, buatan tangan, tenang.",
    },
  ],
}

const SKILL_QUESTIONS: ChatMessage = {
  id: "skill-questions",
  from: "ai",
  parts: [
    {
      text: "Sebelum saya bikin, tiga hal yang belum ada: nomor WhatsApp-nya berapa? Ada testimoni asli dari peserta? Peserta perlu bawa apa?",
    },
  ],
}

export const SLIDES: readonly Slide[] = [
  {
    id: "title",
    title: "Satu halaman, satu tujuan.",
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
        name: "rak",
        label:
          "Rak toko berisi kotak pesaing dengan satu slot kosong, lalu kotak baru masuk dan mengisinya",
      },
    ],
    notes:
      "Tampil selama mahasiswa masuk. Minta semua buka situsnya di HP dan login pakai nama dan kode sesi. Habis slide agenda, buka halaman Timer, pilih Creating teams, Show on projector, lalu Start: 3 menit untuk bikin tim.",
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
        text: "Bikin produk digital sejak 2020, termasuk banyak landing page. Sekarang semua kerjaan saya dibantu AI.",
      },
      { kind: "logos", items: COMPANIES },
    ],
    notes:
      "Techova Labs bikin aplikasi otomasi AI buat bisnis. Cukup kurang dari semenit.",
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
            label: "Landing page",
            accent: "blue",
            text: "Apa itu, kenapa penting, bagian-bagiannya, dan kenapa urutannya begitu.",
            example: "Tanpa istilah teknis. Cukup pakai HP-mu sendiri.",
          },
          {
            label: "Bikin pakai AI",
            accent: "violet",
            text: "Kenapa hasil AI sering pasaran, dan satu file skill yang mencegahnya.",
            example: "Gemini Canvas, Lovable, atau Claude Design.",
          },
          {
            label: "Mini hackathon",
            accent: "amber",
            text: "Satu tim, satu bisnis, satu landing page. Lalu jelaskan kenapa susunannya begitu.",
            example: "Tab Hackathon sudah bisa dibuka dari sekarang.",
          },
        ],
      },
    ],
    notes:
      "Setengah menit. Tunjuk tab Hackathon di HP mereka: mereka sudah bisa baca brief dan pilih ide bisnis sambil kamu ngomong. Setelah slide ini, pindah ke halaman Timer untuk timer bikin tim.",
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
      question: "Kamu paling sering pakai…",
      options: [
        {
          id: "claude",
          label: "Claude",
          mark: "claude",
          products: ["Claude Design", "Claude Code"],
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
          products: ["Canvas", "NotebookLM", "Nano Banana"],
        },
        {
          id: "other",
          label: "Lainnya",
          mark: "other",
          products: ["Lovable", "Perplexity", "Copilot", "Meta AI"],
        },
        { id: "none", label: "Belum pernah pakai", mark: "none" },
      ],
    },
    notes:
      "Slide ini sekalian ngajarin cara polling: buka voting, kasih 30 detik, lalu tampilkan hasil. Tanya satu orang: biasanya dipakai buat apa? Kalau jawabannya tugas kuliah, bagus: hari ini kita pakai buat hal lain. Sekitar 1,5 menit.",
  },
  {
    id: "poll-dm",
    title: "Kalau jualan online, pembeli paling sering nanya apa?",
    blocks: [
      {
        kind: "text",
        text: "Jawab di HP-mu. Dari jualanmu sendiri, punya teman, atau yang kamu tanyakan waktu beli.",
      },
    ],
    poll: {
      kind: "choice",
      question: "Pertanyaan yang paling sering masuk DM:",
      options: [
        { id: "price", label: "“Harganya berapa, kak?”" },
        { id: "order", label: "“Cara pesannya gimana?”" },
        { id: "ship", label: "“Bisa kirim ke luar kota?”" },
        { id: "stock", label: "“Masih ada?”" },
      ],
    },
    notes:
      "Ini pembuka bagian landing page. Buka voting 30 detik, tampilkan hasil. Apa pun yang menang, poinnya sama: pertanyaannya itu-itu saja, dan dijawab satu-satu lewat DM. Tanya: gimana kalau ada satu link yang sudah menjawab semuanya, lalu langsung mengarahkan ke WhatsApp? Itu landing page. Sekitar 1,5 menit.",
  },
  {
    id: "part-landing-page",
    tone: "ink",
    title: "Landing page",
    blocks: [
      {
        kind: "lead",
        text: "Satu link yang menjawab pertanyaan pembeli, lalu mengajak mereka melakukan satu hal.",
      },
      {
        kind: "figure",
        name: "mixer",
        label: "Meja mixer dengan fader yang disetel satu per satu",
      },
      { kind: "map", items: PARTS, active: 0 },
    ],
    notes: "Sampul bagian pertama. Sepuluh detik.",
  },
  {
    id: "what-is",
    title: "Satu halaman, satu tujuan",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Website biasa",
            accent: "blue",
            text: "Seperti mal: banyak pintu. Ada menu, profil, katalog, blog, kontak.",
            example: "Halaman depannya biasanya punya 10 link lebih.",
          },
          {
            label: "Landing page",
            accent: "violet",
            text: "Seperti satu toko dengan satu pintu. Orang datang dari satu link, lalu diajak melakukan satu hal.",
            example: "Pesan lewat WhatsApp, daftar oprec, beli tiket.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Kalau nggak ada tombol yang mengajak orang melakukan sesuatu, itu brosur, bukan landing page.",
      },
    ],
    notes:
      "Definisinya cukup satu kalimat: satu halaman, satu tujuan. Unbounce mendefinisikannya sebagai halaman untuk satu kampanye dengan satu ajakan dan tanpa menu website; Mailchimp mencatat homepage biasanya punya minimal 10 link, sedangkan landing page hanya mengajak satu aksi. Orangnya datang dari satu link: bio Instagram, QR di poster, broadcast WhatsApp, iklan. Jadi mereka sudah penasaran; tugas halamannya tinggal tidak membuat mereka bingung. Istilah 'landing page' dipakai apa adanya di Indonesia, tidak perlu diterjemahkan. Sekitar 1,5 menit.",
  },
  {
    id: "where",
    title: "Kamu sudah butuh ini",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Jualan di IG",
            text: "Satu tujuan: pesan lewat WhatsApp.",
            example: "Linknya di bio dan story.",
          },
          {
            label: "Bazar kampus",
            text: "Satu tujuan: pre-order, atau datang ke booth.",
            example: "QR code di banner booth.",
          },
          {
            label: "Oprec UKM",
            text: "Satu tujuan: isi form pendaftaran.",
            example: "QR di poster, link di grup angkatan.",
          },
          {
            label: "Seminar",
            text: "Satu tujuan: daftar atau beli tiket.",
            example: "Broadcast WhatsApp dan poster.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Landing page nggak menggantikan Instagram atau WhatsApp. Dia yang dibuka dari link di sana.",
      },
    ],
    notes:
      "Bikin ini relevan buat mereka: hampir semua sudah pernah jualan, jadi panitia, atau promosi acara. Instagram dan TikTok cuma kasih satu link di profil; landing page itu yang dibuka dari link itu. Tanya: siapa yang pernah bikin linktree? Itu versi paling sederhana, tapi isinya daftar pintu, bukan satu tujuan. Sekitar 1 menit.",
  },
  {
    id: "attention",
    title: "Mata orang paling lama di bagian paling atas",
    blocks: [
      {
        kind: "stat",
        value: 57,
        unit: "%",
        label:
          "waktu melihat halaman dihabiskan di layar pertama, sebelum scroll",
      },
      {
        kind: "chart",
        title: "Bagian halaman yang dilihat",
        bars: [
          { label: "Layar pertama", value: 57, isHighlight: true },
          { label: "Dua layar pertama", value: 74 },
        ],
        source: "Nielsen Norman Group, studi eyetracking 2018",
      },
    ],
    notes:
      "Nielsen Norman Group merekam mata 120 orang: sekitar 57% waktu melihat ada di layar pertama, 74% di dua layar pertama. Orang tetap scroll, tapi cuma kalau bagian atasnya menjanjikan. Catatan jujur: studinya di desktop; di HP layar pertamanya lebih kecil, jadi bagian atas makin penting. Jangan pakai klaim 'rentang perhatian 8 detik, kalah sama ikan mas koki': itu mitos tanpa sumber penelitian. Sekitar 1 menit.",
  },
  {
    id: "mobile",
    title: "Dan hampir semua orang membukanya di HP",
    blocks: [
      {
        kind: "stat",
        value: 83,
        unit: "%",
        label: "pengguna internet Indonesia online lewat smartphone",
      },
      {
        kind: "callout",
        text: "Jadi rancang untuk HP dulu. Layar pertama di HP itu etalase tokomu.",
      },
    ],
    notes:
      "Angkanya 83,39%, dari survei APJII 2025 (8.700 responden). Yang dikatakan hanya 'online lewat smartphone', bukan 'x% traffic web dari HP': data traffic web Indonesia saling bertentangan. Buat mahasiswa ini cukup: link-mu ada di bio IG dan WhatsApp, jadi yang buka pakai HP. Sekitar 30 detik.",
  },
  {
    id: "questions-order",
    title: "Urutannya ikut pertanyaan pengunjung",
    blocks: [
      {
        kind: "bullets",
        items: [
          "“Apa ini?” → judul di layar pertama",
          "“Buat aku nggak?” → masalah yang mereka alami",
          "“Dapat apa?” → manfaat dan cara kerjanya",
          "“Bisa dipercaya?” → testimoni dan bukti",
          "“Berapa? Ada risikonya?” → harga dan FAQ",
          "“Terus aku ngapain?” → tombol, di atas dan di bawah",
        ],
      },
      {
        kind: "callout",
        text: "Seperti pedagang di bazar: sapa dulu, tunjukkan barangnya, baru sebut harga.",
      },
    ],
    notes:
      "Ini slide paling penting di bagian ini. Bacakan pertanyaannya, bukan nama bagiannya. Pedagang yang baik nggak menyebut harga sebelum kamu tahu barangnya apa, dan nggak minta bayar sebelum kamu percaya. Nielsen Norman Group menulis prinsip yang sama: kasih informasi yang dibutuhkan dulu, baru minta orang mengisi sesuatu. Tiga slide berikutnya membahas bagiannya dari atas ke bawah. Sekitar 2 menit.",
  },
  {
    id: "navbar",
    title: "Navbar: logo di kiri, tombol di kanan",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Logo di kiri",
            accent: "blue",
            text: "Mata mulai membaca dari kiri atas, dan di situ orang mencari nama tokonya.",
            example: "Diklik, kembali ke paling atas.",
          },
          {
            label: "Link sedikit",
            accent: "violet",
            text: "Tiap link itu pintu keluar. Landing page cukup 2–3 link, atau tanpa link.",
            example: "Harga, FAQ, Kontak.",
          },
          {
            label: "Tombol di kanan",
            accent: "amber",
            text: "Tombol utama ikut di navbar, jadi selalu kelihatan.",
            example: "“Booking via WhatsApp”.",
          },
          {
            label: "Di HP",
            accent: "rose",
            text: "Cukup logo dan tombol. Menu hamburger menyembunyikan link.",
            example: "Navbar tipis, isi langsung kelihatan.",
          },
        ],
      },
    ],
    notes:
      "Bagian paling atas. Navbar itu papan nama toko: orang cari nama dan pintunya. Logo di kiri atas karena di situ mata mulai membaca dan di situ orang terbiasa mencarinya; diklik balik ke atas. Website biasa butuh banyak menu; landing page sengaja sedikit, karena tiap link itu jalan keluar dari satu tujuan. Tombol utama di kanan atas supaya ajakan selalu ada. Sekitar 1,5 menit.",
  },
  {
    id: "hero",
    title: "Hero: layar pertama menjawab “apa ini?”",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Judul",
            accent: "blue",
            text: "Apa yang kamu tawarkan, dalam bahasa pembeli.",
            example: "“Sabtu ini, bikin mug sendiri.”",
          },
          {
            label: "Subjudul",
            accent: "violet",
            text: "Buat siapa, dan kenapa beda.",
            example: "“Kelas pemula 3 jam, pulang bawa mugmu.”",
          },
          {
            label: "Foto",
            accent: "amber",
            text: "Produk atau suasananya yang asli. Jangan menutup satu layar penuh.",
            example: "Tangan berlumur tanah liat.",
          },
          {
            label: "Tombol",
            accent: "rose",
            text: "Satu ajakan, kelihatan tanpa scroll.",
            example: "“Booking via WhatsApp”.",
          },
        ],
      },
      {
        kind: "callout",
        text: "“Welcome to Kala Keramik” bukan judul. Itu cuma salam.",
      },
    ],
    notes:
      "Kasus Kala Keramik: studio keramik kecil di Surabaya, workshop bikin mug tiap Sabtu, 3 jam, Rp350 ribu, 8 kursi, booking lewat WhatsApp. Kasus ini dipakai sampai akhir. Hero itu etalase plus papan nama. Kesalahan paling umum: judul yang cuma salam atau terlalu puitis, dan foto atau video satu layar penuh: Nielsen Norman Group menemukan orang mengira halamannya sudah habis dan nggak scroll. Biarkan sedikit bagian berikutnya mengintip di bawah. Sekitar 1,5 menit.",
  },
  {
    id: "middle",
    title: "Bagian tengah: “buat aku?” dan “bisa dipercaya?”",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Masalah",
            accent: "blue",
            text: "Sebut situasi pembelinya, biar mereka merasa ‘ini aku’.",
            example: "“Sabtu cuma scroll HP di kos?”",
          },
          {
            label: "Manfaat",
            accent: "violet",
            text: "Apa yang mereka dapat, bukan cuma apa yang kamu punya.",
            example: "“Pulang bawa mug buatan tangan sendiri.”",
          },
          {
            label: "Cara kerja",
            accent: "amber",
            text: "Tiga langkah, biar terasa gampang.",
            example: "Pilih tanggal, chat WhatsApp, datang.",
          },
          {
            label: "Bukti",
            accent: "rose",
            text: "Testimoni, foto peserta, angka. Yang asli saja.",
            example: "“120 mug sudah dibawa pulang.”",
          },
        ],
      },
      {
        kind: "callout",
        text: "Testimoni karangan AI itu bohong ke pembeli. Belum punya? Lewati bagiannya.",
      },
    ],
    notes:
      "Manfaat vs fitur: 'tanah liat stoneware' itu fitur, 'mugnya aman buat kopi panas' itu manfaat. Jangan dijadikan aturan mati: kalau manfaatnya bikin orang bilang 'masa sih?', tunjukkan fiturnya atau buktinya. Bukti sosial bekerja karena orang melihat orang lain waktu ragu; justru karena itu testimoni palsu itu curang. Angka 120 mug di contoh ini karangan untuk kasus karangan; di halaman asli, pakai angka yang benar. Sekitar 2 menit.",
  },
  {
    id: "bottom",
    title: "Bagian bawah: biar berani pencet tombolnya",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Harga",
            accent: "blue",
            text: "Tulis harganya. “DM for price” bikin orang pergi.",
            example: "Rp350 ribu, semua bahan termasuk.",
          },
          {
            label: "FAQ",
            accent: "violet",
            text: "Jawab keraguan yang benar-benar sering ditanya.",
            example: "“Belum pernah pegang tanah liat, bisa?”",
          },
          {
            label: "Tombol lagi",
            accent: "amber",
            text: "Tombol yang sama, kata-kata yang sama, tujuan yang sama.",
            example: "Biar nggak perlu scroll balik ke atas.",
          },
          {
            label: "Footer",
            accent: "rose",
            text: "Alamat, WhatsApp, Instagram. Tanda ini bisnis beneran.",
            example: "Jl. Raya Darmo, Surabaya.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Makin mahal atau baru tawarannya, makin banyak yang perlu dijawab sebelum tombol terakhir.",
      },
    ],
    notes:
      "FAQ diambil dari pertanyaan DM yang asli, bukan pertanyaan karangan. Footer itu kartu nama: Stanford menemukan orang lebih percaya kalau kelihatan ada bisnis nyata dan mudah dihubungi. Soal panjang: kue kering atau oprec cukup pendek (judul, manfaat, bukti, harga, tombol). Bootcamp berbayar atau paket wedding butuh lebih banyak penjelasan sebelum harga. Pertanyaannya sama, cuma ruang tiap jawabannya yang beda. Jangan kutip 'halaman panjang naik 363%': itu hasil banyak tes sekaligus; halaman panjangnya sendiri naik 30%. Sekitar 2 menit.",
  },
  {
    id: "cta",
    accent: "rose",
    title: "CTA: tombol yang mengajak",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Satu aksi",
            text: "Satu tombol utama. Yang lain cukup link kecil.",
            example: "Instagram dan lokasi jadi teks biasa.",
          },
          {
            label: "Kata kerja",
            text: "Bilang apa yang terjadi kalau dipencet.",
            example: "“Pesan lewat WhatsApp”, bukan “Klik di sini”.",
          },
          {
            label: "Tanpa scroll",
            text: "Kelihatan di layar pertama HP.",
            example: "Di hero dan di navbar.",
          },
          {
            label: "Diulang",
            text: "Muncul lagi di akhir, dengan kata yang sama.",
            example: "Orang yang sudah yakin nggak perlu balik ke atas.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Halaman tanpa CTA itu toko tanpa kasir.",
      },
    ],
    notes:
      "CTA singkatan call to action; di Indonesia disebut CTA atau tombol saja. GOV.UK menulis: lebih dari satu ajakan utama melemahkan semuanya. Nielsen Norman Group: tombol 'Get Started' dapat klik tapi bikin orang bingung, karena nggak bilang apa yang terjadi. Alasan satu tombol itu fokus dan jelas, bukan 'terlalu banyak pilihan bikin orang nggak beli': studi selai yang terkenal itu nggak konsisten waktu diulang. Sekitar 1,5 menit.",
  },
  {
    id: "quiz-cta",
    accent: "rose",
    title: "Kue kering Natal, pesan lewat WhatsApp.",
    blocks: [
      {
        kind: "text",
        text: "Dinda jual kue kering Natal lewat Instagram. Satu tombol di halamannya. Tulisannya apa?",
      },
    ],
    poll: {
      kind: "quiz",
      question: "Tombol mana yang paling jelas buat halaman Dinda?",
      questions: [
        {
          id: "q",
          question: "Tombol mana yang paling jelas buat halaman Dinda?",
          options: [
            {
              id: "a",
              label: "Klik di sini",
              reason: "Klik terus apa? Nggak ada yang tahu apa yang terjadi.",
            },
            {
              id: "b",
              label: "Get Started",
              reason:
                "Mulai apa? Kedengarannya keren, tapi nggak bilang apa-apa.",
            },
            {
              id: "c",
              label: "Pesan lewat WhatsApp",
              reason: "Ada kata kerja dan jelas: chat WhatsApp terbuka.",
            },
            {
              id: "d",
              label: "Submit",
              reason: "Itu bahasa sistem, bukan bahasa pembeli.",
            },
          ],
          answer: "c",
        },
      ],
    },
    notes:
      "Kuis pertama, jadi jelaskan caranya: satu jawaban per tim, tap anggota tercepat yang dikunci, jawaban benar yang lebih cepat dapat poin lebih banyak (10 turun sampai 5). Setelah hasilnya keluar, tanya: kenapa 'Get Started' masih sering dipakai? Karena kedengarannya profesional. Tapi pembeli kue nggak mau 'mulai', mereka mau pesan. Sekitar 2 menit.",
  },
  {
    id: "quiz-sections",
    title: "Halaman barbershop Gilang belum dapat booking.",
    blocks: [
      {
        kind: "lead",
        text: "Gilang buka barbershop kecil dekat kampus, potong Rp35 ribu. Bantu dia lewat tiga pertanyaan ini bareng timmu.",
      },
    ],
    poll: {
      kind: "quiz",
      question: "Bantu Gilang: jawab tiga pertanyaan ini bareng timmu.",
      questions: [
        {
          id: "headline",
          question:
            "Judul halamannya “Welcome to Gilang Barbershop”. Kenapa kurang?",
          options: [
            {
              id: "a",
              label: "Hurufnya kurang besar",
              reason: "Sebesar apa pun, isinya tetap cuma salam.",
            },
            {
              id: "b",
              label: "Nggak bilang apa yang didapat dan buat siapa",
              reason:
                "Judul menjawab “apa ini?”. Misalnya: “Potong rapi Rp35 ribu, 5 menit dari kampus.”",
            },
            {
              id: "c",
              label: "Harusnya pakai bahasa Inggris semua",
              reason: "Bahasa pembelinya yang penting, bukan bahasanya.",
            },
          ],
          answer: "b",
        },
        {
          id: "button",
          question:
            "Tombol booking cuma ada di paling bawah halaman. Masalahnya?",
          options: [
            {
              id: "a",
              label: "Nggak ada, orang pasti scroll sampai bawah",
              reason: "Kebanyakan perhatian ada di layar pertama.",
            },
            {
              id: "b",
              label: "Tombolnya harus juga ada di layar pertama",
              reason:
                "Taruh di atas, lalu ulangi di bawah dengan kata yang sama.",
            },
            {
              id: "c",
              label: "Tombolnya harus diganti tiga tombol berbeda",
              reason: "Satu tujuan, satu tombol utama.",
            },
          ],
          answer: "b",
        },
        {
          id: "price",
          question: "Bagian harga ditulis “DM for price”. Lebih baik?",
          options: [
            {
              id: "a",
              label: "Tulis harganya: potong Rp35 ribu, cuci Rp10 ribu",
              reason:
                "Harga itu pertanyaan nomor satu di DM. Jawab di halaman.",
            },
            {
              id: "b",
              label: "Biarkan, biar orang chat dulu",
              reason: "Banyak yang pergi daripada nanya.",
            },
            {
              id: "c",
              label: "Hapus bagian harganya",
              reason: "Pertanyaannya tetap ada, cuma nggak dijawab.",
            },
          ],
          answer: "a",
        },
      ],
    },
    notes:
      "Satu kasus, tiga pertanyaan: judul, tombol, harga. Anggota mana saja boleh ambil pertanyaan mana saja; tap pertama per pertanyaan dihitung untuk tim. Bahas tiap jawaban setelah semua tim menjawab, dan sambungkan ke pertanyaan pengunjung tadi. Jangan sebut ini ujian. Sekitar 3 menit.",
  },
  {
    id: "part-build",
    tone: "ink",
    title: "Bikin pakai AI",
    blocks: [
      {
        kind: "lead",
        text: "AI bisa bikin halamannya dalam semenit. Tanpa arahan, hasilnya pasaran.",
      },
      {
        kind: "figure",
        name: "formulir",
        label:
          "Formulir prompt dengan empat kolom: begitu kolom Konteks diisi, jawaban AI berubah dari umum jadi spesifik",
      },
      { kind: "map", items: PARTS, active: 1 },
    ],
    notes: "Sampul bagian kedua. Sepuluh detik.",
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
      "Dua kali Next. Pertama promptnya, kedua hasilnya. Tanya ke ruangan pakai yang baru dipelajari: judulnya menjawab 'apa ini'? Tombolnya bilang apa yang terjadi? Testimoninya dari mana? AI mengarangnya. Kalau sempat, tunjukkan hasil nyatanya yang sudah kamu siapkan. Sekitar 2 menit.",
  },
  {
    id: "why-generic",
    title: "Kenapa hasilnya pasaran?",
    blocks: [
      {
        kind: "lead",
        text: "Tiap celah yang nggak kamu isi, diisi AI dengan pilihan yang paling sering dia lihat.",
      },
      {
        kind: "framework",
        items: [
          {
            label: "Judul",
            accent: "blue",
            text: "Tanpa tahu pembelinya, judulnya cocok buat siapa saja.",
            example: "“Welcome to…”, “Elevate your…”.",
          },
          {
            label: "Susunan",
            accent: "violet",
            text: "Tanpa tujuan, semua bagian template ikut masuk.",
            example: "Tiga kartu sama besar, galeri, blog, newsletter.",
          },
          {
            label: "Isi",
            accent: "amber",
            text: "Tanpa data asli, AI mengarang.",
            example: "Testimoni, angka dan harga yang nggak pernah ada.",
          },
          {
            label: "Tampilan",
            accent: "rose",
            text: "Tanpa arahan, tampilan yang lagi umum.",
            example: "Dulu gradasi ungu, sekarang krem dan terracotta.",
          },
        ],
      },
    ],
    notes:
      "Bilang 'paling umum', jangan 'rata-rata': AI nggak mencampur semua pilihan, dia ambil yang paling sering dia lihat. Anthropic sendiri menulis bahwa tanpa arahan, Claude mengambil pilihan desain yang paling aman. Ganti alat nggak menolong: AI yang berbeda cenderung memberi jawaban mirip. Yang menolong: kasih tahu hal-hal yang tadi kita bahas. Sumber: docs/research/why-ai-output-slops.md. Sekitar 1,5 menit.",
  },
  {
    id: "skill",
    tone: "violet",
    accent: "violet",
    title: "File skill: aturan main buat AI",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Pakai skill",
            note: "Semua yang tadi dibahas sudah ditulis di file skill. Kamu cukup kasih brief bisnisnya.",
            messages: [SKILL_ASK],
          },
          {
            label: "Pakai skill",
            note: "Skill-nya menyuruh AI bertanya dulu, bukan mengarang.",
            messages: [SKILL_ASK, SKILL_QUESTIONS],
          },
        ],
      },
    ],
    notes:
      "Dua kali Next. File skill itu instruksi yang disimpan dan dipakai ulang. Isinya semua yang dibahas di bagian pertama: urutan bagian, satu tombol, teks asli saja, dan daftar pola template yang dilarang. Tunjuk keempat label di skill. Frame kedua yang penting: kalau ada yang kurang, AI bertanya, bukan mengarang testimoni atau nomor WhatsApp. File-nya ada di tab Handout. Sekitar 2 menit.",
  },
  {
    id: "brief",
    tone: "violet",
    accent: "violet",
    title: "Yang kamu siapkan: brief lima baris",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Bisnis",
            text: "Jual apa, di mana.",
            example: "Workshop mug, Surabaya.",
          },
          {
            label: "Pembeli",
            text: "Buat siapa, dan kenapa mereka datang.",
            example: "Pekerja muda, cari Sabtu tanpa HP.",
          },
          {
            label: "Tujuan",
            text: "Satu aksi, dan tulisan tombolnya.",
            example: "“Booking via WhatsApp”.",
          },
          {
            label: "Fakta",
            text: "Harga, jadwal, kontak, testimoni asli.",
            example: "Rp350 ribu, Sabtu 10.00–13.00.",
          },
          {
            label: "Feel",
            text: "Tiga kata sifat, plus satu yang jangan.",
            example: "Hangat, buatan tangan, tenang. Jangan ramai.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Skill-nya mengatur cara bikin. Brief-nya yang bikin halamannya milikmu.",
      },
    ],
    notes:
      "Skill sama untuk semua tim; yang membedakan halaman tiap tim itu brief-nya. Fakta wajib asli: kalau belum ada testimoni, bilang belum ada, skill-nya akan melewati bagian itu. Feel diambil dari pembelinya: tenang karena pesertanya cari Sabtu tanpa HP. Simpan brief di Files, biar gampang dibawa ke alat mana pun. Sekitar 1,5 menit.",
  },
  {
    id: "build-tools",
    title: "Pilih alatnya, semuanya gratis",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Gemini Canvas",
            accent: "blue",
            text: "Di chat Gemini, pilih Canvas. Salin isi skill, lalu brief-mu, di pesan pertama.",
            example: "Skills Gemini belum jalan di dalam Canvas.",
          },
          {
            label: "Lovable",
            accent: "violet",
            text: "Bisa upload file skill-nya, atau salin isinya di pesan pertama.",
            example: "Upload di Settings, lalu Skills.",
          },
          {
            label: "Claude Design",
            accent: "amber",
            text: "Lampirkan file skill-nya, atau salin isinya di pesan pertama.",
            example: "Kuota gratisnya kecil. Satu tim, satu akun.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Cara yang jalan di semua alat: isi skill dulu, lalu brief-mu, dalam satu pesan.",
      },
    ],
    notes:
      "Canvas: Google bilang Skills Gemini belum bisa dipakai di Canvas, jadi salin teksnya. Lovable: Skills ada di semua paket, upload SKILL.md di Settings, Skills; atau salin di pesan pertama. Claude Design: dokumentasinya nggak menyebut skill, tapi menerima lampiran file; versi claude.ai/design yang berdiri sendiri ditutup 14 Desember. Satu akun builder per tim; anggota lain menyiapkan brief dan mengecek hasil. Coba ketiganya pakai akun gratis sebelum kelas. Sekitar 1 menit.",
  },
  {
    id: "demo",
    title: "Prompt asal atau skill plus brief?",
    blocks: [
      {
        kind: "text",
        text: "Dua halaman dari alat yang sama. Mana yang bakal bikin orang booking?",
      },
    ],
    poll: {
      kind: "compare",
      question: "Mana yang bakal bikin orang booking?",
      task: "Halaman workshop Kala Keramik",
      a: {
        prompt: "Bikinin website buat studio keramik.",
        output:
          "“Welcome to Our Pottery Studio”, tiga kartu layanan, testimoni karangan, tombol Contact Us.",
      },
      b: {
        prompt: "File skill landing page, plus brief lima baris Kala.",
        output:
          "“Sabtu ini, bikin mug sendiri”, harga di atas, satu tombol Booking via WhatsApp di atas dan di bawah.",
      },
    },
    notes:
      "Demo live. Sebelum kelas, jalankan dua prompt ini di alat yang sama dan simpan hasilnya di dua tab. Tunjukkan A lalu B, lalu buka voting. Kalau ada yang pilih A, tanya kenapa; jawaban jujurnya sering 'lebih rame', bagus untuk bahas bedanya ramai dan jelas. Minta mereka menyebut bedanya pakai pertanyaan pengunjung: apa ini, buat siapa, berapa, terus ngapain. Lalu tunjukkan satu edit kecil yang spesifik: 'Pindahkan harga ke bawah judul.' Edit spesifik lebih hemat kuota daripada 'bikin lebih bagus'. Sekitar 4 menit.",
  },
  {
    id: "check",
    title: "Cek hasilnya di HP, bukan di laptop",
    blocks: [
      {
        kind: "bullets",
        items: [
          "Dalam 5 detik, orang asing tahu ini apa dan buat siapa?",
          "Tombol utama kelihatan tanpa scroll, dan muncul lagi di bawah?",
          "Cuma ada satu aksi utama, dengan kata kerja yang jelas?",
          "Baca judul-judulnya saja, ceritanya sudah nyambung?",
          "Semua harga, angka dan testimoni asli?",
          "Ada kontak yang beneran bisa dihubungi?",
        ],
      },
      {
        kind: "callout",
        text: "Ada yang “nggak”? Minta satu perbaikan yang spesifik. Maksimal tiga kali.",
      },
    ],
    notes:
      "Checklist ini juga ada di tab Handout. Buka hasilnya di HP, bukan di preview laptop. Tes 'baca judulnya saja' datang dari cara orang memindai halaman: lompat dari judul ke judul. Edit yang baik itu satu kalimat perintah: 'Ganti judul jadi ...', bukan 'bikin lebih modern'. Sekitar 1,5 menit.",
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
      "Penutup materi, sebelum hackathon. Buka tanya jawab dulu. Biarkan kontaknya tampil beberapa detik supaya bisa difoto. Sekitar 1 menit.",
  },
  {
    id: "part-hackathon",
    tone: "brand",
    title: "Mini hackathon",
    blocks: [
      { kind: "lead", text: "Satu landing page. Satu juara." },
      {
        kind: "figure",
        name: "tangga",
        label:
          "Kemasan produk menaiki anak tangga, satu untuk tiap langkah hackathon",
      },
      { kind: "map", items: PARTS, active: 2 },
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
          "Tulis brief lima baris: bisnis, pembeli, tujuan, fakta, feel. Simpan di Files.",
          "Salin file skill dari tab Handout, lalu brief-mu, ke Gemini Canvas, Lovable atau Claude Design.",
          "Jawab pertanyaan AI-nya. Jangan biarkan dia mengarang.",
          "Buka hasilnya di HP, cek pakai checklist, maksimal 3 perbaikan.",
          "Kirim link halaman dan prompt-nya lewat Submit, lalu pitch 1 menit.",
        ],
      },
    ],
    notes:
      "Langkahnya sama dengan brief di tab Hackathon, dan skill serta checklist-nya ada di tab Handout, jadi mereka bisa baca ulang di HP. Satu orang pegang akun builder; yang lain menulis brief dan mengecek hasil di HP. Pitch 1 menit per tim: tunjukkan halamannya di HP, lalu jelaskan urutan bagiannya, tombolnya, dan kenapa. Habis scoring dan hadiah, pilih timer Build di halaman Timer lalu Start. Sekitar 2 menit.",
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
        text: `Tiap bagian memberi poin ke tiga tim teratas, ditambah poin kuis tadi. Teman sekelas menilai susunan, halaman dan alasannya; nilai juri dihitung ${JUDGE_VOTE_WEIGHT} suara.`,
      },
    ],
    notes: `Poin untuk peringkat 1/2/3: ${SCORED_PARTS.map((part) => `${SCORING.partLabels[part]} ${SCORING.rankPoints[part].join("/")}`).join(", ")}. Poin kuis ditambahkan di atasnya. Cuma juri (kamu dan dosen) yang menilai prompt-nya: seberapa lengkap brief-nya dan berapa kali perbaikan sampai jadi. Sekitar 1 menit.`,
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
    id: "happy-building",
    tone: "ink",
    title: "Satu halaman, satu tujuan",
    blocks: [
      {
        kind: "lead",
        text: "Jawab pertanyaan pembelinya, satu per satu. Lalu kasih satu tombol.",
      },
    ],
    notes: "Slide terakhir. Biarkan tampil sambil kelas bubar.",
  },
]
