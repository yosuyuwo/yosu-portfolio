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
  MockPage,
  PageBand,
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
  { label: "Company profile", tone: "ink" },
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

const MAIN_SECTIONS = [
  "Hero",
  "Tentang",
  "Testimoni",
  "Koleksi dan harga",
  "CTA",
] as const

type MainSection = (typeof MAIN_SECTIONS)[number]

function pageFocus(focus: MainSection): readonly PageBand[] {
  return [
    { label: "Navbar", region: "navbar" },
    ...MAIN_SECTIONS.map((label): PageBand =>
      label === focus
        ? { label, region: "main", weight: 3, fill: "ink" }
        : { label, region: "main" }
    ),
    { label: "Footer", region: "footer" },
  ]
}

const KALA_DESIGN = {
  width: 1600,
  height: 1000,
  credit: "Desain Kala Keramik, dibuat dengan AI",
} as const

const BRIEF: ChatMark = { label: "Brief", accent: "blue" }
const ISI: ChatMark = { label: "Isi asli", accent: "violet" }
const REFERENSI: ChatMark = { label: "Referensi", accent: "amber" }
const FOTO: ChatMark = { label: "Foto", accent: "rose" }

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

const PROMPT_ASK: ChatMessage = {
  id: "prompt-ask",
  from: "user",
  parts: [
    { text: "Bikin landing page untuk Kala Keramik. " },
    {
      text: "Keramik buatan tangan dari Surabaya, plus workshop tiap Sabtu. Buat pekerja muda. Tujuan: pesan lewat WhatsApp.",
      mark: BRIEF,
    },
    {
      text: " Gelas Pagi Rp165 ribu, Mangkuk Lumut Rp210 ribu, workshop Rp350 ribu.",
      mark: ISI,
    },
    {
      text: " Gayanya seperti katalog snedkernesefteraarsudstilling.dk.",
      mark: REFERENSI,
    },
    { text: " Foto terlampir.", mark: FOTO },
    { text: " Kalau ada yang kurang, tanya dulu." },
  ],
}

const PROMPT_QUESTIONS: ChatMessage = {
  id: "prompt-questions",
  from: "ai",
  parts: [
    {
      text: "Sebelum saya bikin, tiga hal yang belum ada: nomor WhatsApp-nya berapa? Ada testimoni asli dari pembeli atau peserta workshop? Produknya bisa dikirim ke luar kota?",
    },
  ],
}

const RUPA_PAGE: MockPage = {
  brand: "Rupa Konveksi",
  nav: ["Home", "About", "Services", "Products", "Gallery", "Blog", "Contact"],
  hero: {
    title: "Welcome to Rupa Konveksi",
    text: "We provide the best quality for you",
  },
  sections: [
    {
      title: "Kenapa Kami?",
      cards: ["Kualitas Terbaik", "Cepat", "Terpercaya"],
    },
    { title: "Gallery", tiles: 4 },
    { title: "Harga", text: "DM for price" },
    {
      title: "Testimoni",
      text: "“Pelayanannya sangat memuaskan!” — Customer",
    },
    { title: "Hubungi Kami", button: "Submit" },
  ],
  footer: "© 2026 Rupa Konveksi. All rights reserved.",
}

const RUPA_CASE =
  "Rupa Konveksi bikin kaos angkatan dan merch event di Surabaya, minimal 24 pcs."

export const SLIDES: readonly Slide[] = [
  {
    id: "title",
    title: "Building Company Profile using AI",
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
    title: "Product engineer dan co-founder",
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
            label: "Company profile",
            accent: "blue",
            text: "Apa itu company profile, seperti apa strukturnya, dan kegunaan dari setiap bagian.",
            example: "Navbar, hero, tentang, testimoni, koleksi, CTA, footer.",
          },
          {
            label: "Bikin pakai AI",
            accent: "violet",
            text: "Alur pembuatan dari brief, tema, hingga development dengan bantuan AI.",
            example: "Gemini Canvas, Lovable, atau Claude Design.",
          },
          {
            label: "Mini hackathon",
            accent: "amber",
            text: "Implementasi dan pitch didepan tentang bisnis yang team kalian buat.",
            example: "Tab Hackathon sudah bisa dibuka dari sekarang.",
          },
        ],
      },
    ],
    notes:
      "Setengah menit. Tunjuk tab Hackathon di HP mereka: mereka sudah bisa baca brief dan pilih ide bisnis sambil kamu ngomong. Setelah slide ini, pindah ke halaman Timer untuk timer bikin tim.",
  },
  {
    id: "part-landing-page",
    tone: "ink",
    title: "Company profile",
    blocks: [
      {
        kind: "lead",
        text: "Rani bikin keramik di garasi rumahnya di Surabaya, sejak 2022.",
      },
      {
        kind: "figure",
        name: "jendela",
        label:
          "Jendela browser berisi wireframe: navigasi, hero, kartu, dan footer terisi satu per satu",
      },
    ],
    notes:
      "Sampul bagian pertama. Kenalkan Rani dan studionya, Kala Keramik. Bisnis ini karangan, dan dipakai dari sini sampai akhir. Sepuluh detik.",
  },
  {
    id: "kala-everyday",
    title: "Kala Keramik: gelas buatan tangan, kelas tiap Sabtu",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Koleksi",
            accent: "blue",
            text: "Gelas, mug, mangkuk dan piring stoneware, dibuat tangan di garasi.",
            example: "Mulai Rp165 ribu.",
            image: {
              src: "/ciputra/kala/ai-gelas-pagi.webp",
              width: 416,
              height: 520,
              alt: "Gelas Pagi: gelas stoneware hijau berbintik dengan retak emas di tepinya",
            },
          },
          {
            label: "Workshop",
            accent: "violet",
            text: "Kelas meja putar tiap Sabtu, 10.00–13.00.",
            example: "Rp350 ribu, 8 kursi.",
            image: {
              src: "/ciputra/kala/ai-workshop-kelas.webp",
              width: 941,
              height: 627,
              alt: "Peserta workshop Sabtu membentuk tanah liat di meja putar, dibimbing pengrajin",
            },
          },
          {
            label: "Jualannya",
            accent: "amber",
            text: "Lewat Instagram. Semua pesanan masuk ke WhatsApp Rani.",
            example: "Satu link di bio.",
            image: {
              src: "/ciputra/kala/ai-studio.webp",
              width: 941,
              height: 627,
              alt: "Gelas Pagi di depan, pengrajin bekerja di meja putar di belakangnya",
            },
          },
        ],
      },
    ],
    notes:
      "Ini keseharian Kala sebelum ada masalah. Pembelinya pekerja muda yang suka barang buatan tangan. Workshop-nya penting: orang yang lihat (atau ikut) proses bikinnya jadi percaya produknya beneran buatan tangan. Sejauh ini semuanya jalan lewat chat, dan itu wajar: penjual online di Indonesia hampir semua jualan lewat chat, yang terima pesanan lewat website kurang dari 2 dari 100 (BPS 2024). Foto-foto di sini dari Unsplash dan AI, pengganti foto produk asli. Sekitar 1 menit.",
  },
  {
    id: "kala-dms",
    title: "Suatu malam, DM Rani penuh",
    blocks: [
      {
        kind: "lead",
        text: "Seorang pembeli membagikan video Gelas Pagi. Besok paginya ada seratus DM, isinya itu-itu saja:",
      },
      {
        kind: "bullets",
        items: [
          "“Kak, ini beneran buatan tangan?”",
          "“Yang hijau itu harganya berapa?”",
          "“Bisa kirim ke luar kota?”",
          "“Workshop Sabtu masih ada kursi?”",
          "“Pesannya gimana?”",
        ],
      },
      {
        kind: "callout",
        text: "Rani balas satu-satu. Yang nggak sempat dibalas, pindah ke toko lain.",
      },
    ],
    notes:
      "Bacakan pertanyaannya pelan-pelan. Rani cuma satu orang, jadi banyak DM yang baru dibalas besoknya, dan kelas Sabtu tetap nggak penuh. Yang paling mahal: orang yang ragu tapi malas nanya, lalu pergi. Ada dua jenis pertanyaan di sini: ‘Rani itu siapa, beneran buatan tangan?’ dan ‘berapa, caranya pesan?’. Slide berikutnya memberi nama dua-duanya. Sekitar 1 menit.",
  },
  {
    id: "profile-vs-landing",
    title: "Company profile atau landing page?",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Company profile",
            accent: "blue",
            text: "Ngenalin bisnisnya: siapa, sejak kapan, ngerjain apa aja. Biasanya beberapa halaman.",
            example: "Menjawab “Rani itu siapa? Beneran buatan tangan?”",
          },
          {
            label: "Landing page",
            accent: "violet",
            text: "Ngajak orang ambil satu langkah. Satu halaman, satu tombol utama.",
            example: "Menjawab “Berapa? Pesannya gimana?”",
          },
        ],
      },
    ],
    notes:
      "Dua jenis pertanyaan di DM tadi, dua jenis halaman. Company profile (sering disingkat compro) itu profil bisnis versi online: tujuannya dikenal dan dipercaya. Orang datang untuk cari tahu dan bebas jalan-jalan ke halaman mana saja. Landing page kebalikannya: orang datang dari satu link (bio Instagram, QR di poster, broadcast WhatsApp, iklan), sudah penasaran, dan tugas halamannya tinggal mengarahkan ke satu aksi. Jangan kasih tahu dulu Kala butuh yang mana: itu kuis berikutnya. Sekitar 1,5 menit.",
  },
  {
    id: "quiz-kala",
    title: "Satu link di bio buat Rani",
    blocks: [
      {
        kind: "lead",
        text: "Rani mau satu halaman di bio Instagram-nya, supaya DM tadi terjawab sebelum orang sempat bertanya.",
      },
    ],
    poll: {
      kind: "quiz",
      question: "Kala Keramik butuh yang mana?",
      questions: [
        {
          id: "q",
          question: "Kala Keramik butuh yang mana?",
          options: [
            {
              id: "a",
              label: "Company profile",
              reason:
                "Orang jadi kenal Rani, tapi habis itu bingung cara pesannya.",
            },
            {
              id: "b",
              label: "Landing page",
              reason:
                "Langsung disuruh pesan, padahal belum percaya gelasnya buatan tangan.",
            },
            {
              id: "c",
              label: "Keduanya dalam satu halaman",
              reason:
                "Satu link di bio: kenalan dulu dengan Rani dan studionya, lalu satu tombol Pesan lewat WhatsApp.",
            },
          ],
          answer: "c",
        },
      ],
    },
    notes:
      "Kuis pertama, jadi jelaskan caranya: satu jawaban per tim, tap anggota tercepat yang dikunci, jawaban benar yang lebih cepat dapat poin lebih banyak (10 turun sampai 5). Bisnis kecil biasanya cuma punya satu link di bio, jadi satu halaman itu harus menjawab dua-duanya. Ini pengamatan, bukan statistik: jangan sebut angka. Setelah jawabannya keluar: halaman Rani jadi satu, kenalan dulu, lalu pesan. Pertanyaan DM tadi dijawab di halamannya sebelum orang sempat bertanya, jadi yang sampai ke WhatsApp Rani sudah yakin dan tinggal pesan. Sekarang kita bongkar halamannya, mulai dari kerangkanya. Sekitar 3 menit.",
  },
  {
    id: "structure",
    title: "Tiga bagian besar: navbar, main, footer",
    blocks: [
      {
        kind: "page",
        bands: [
          {
            label: "Navbar",
            region: "navbar",
            detail: "Kala Keramik · Pesan lewat WhatsApp",
            fill: "blue",
          },
          {
            label: "Main",
            region: "main",
            detail: "Hero, tentang, testimoni, koleksi, CTA",
            weight: 6,
            fill: "violet",
          },
          {
            label: "Footer",
            region: "footer",
            detail: "Alamat, WhatsApp, Instagram",
            fill: "amber",
          },
        ],
      },
      {
        kind: "framework",
        isRows: true,
        items: [
          {
            label: "Navbar",
            accent: "blue",
            text: "Papan nama di paling atas: logo, link secukupnya, tombol utama.",
            example: "Kala Keramik · Koleksi · Workshop · Pesan lewat WhatsApp",
          },
          {
            label: "Main",
            accent: "violet",
            text: "Isi halamannya, disusun dari atas ke bawah mengikuti pertanyaan pengunjung.",
            example: "Hero, tentang, testimoni, koleksi dan harga, CTA.",
          },
          {
            label: "Footer",
            accent: "amber",
            text: "Kartu nama di paling bawah: alamat, kontak, dan sosial media.",
            example: "Jl. Raya Darmo, Surabaya · WhatsApp · Instagram",
          },
        ],
      },
      {
        kind: "callout",
        text: "Hampir semua halaman navbar dan footer tetap sama, hanya konten di main yang berbeda",
      },
    ],
    notes:
      "Tiga nama ini juga nama aslinya di kode (nav, main, footer), dan AI memakai istilah yang sama, jadi berguna buat ngobrol sama AI nanti. Di website berhalaman banyak, navbar dan footer muncul di semua halaman; yang berganti cuma main-nya. Slide berikutnya membahas navbar dan footer, setelah itu isi main. Sekitar 1 menit.",
  },
  {
    id: "navbar-footer",
    title: "Navbar dan footer: papan nama dan kartu nama",
    isTitleHidden: true,
    blocks: [
      {
        kind: "regions",
        items: [
          {
            label: "Navbar",
            region: "navbar",
            accent: "blue",
            text: "Papan nama di paling atas. Orang cari nama toko dan tombol utamanya di sini.",
            points: [
              "Logo di kiri, diklik balik ke atas",
              "Satu tombol utama di kanan",
              "Link secukupnya: tiap link itu pintu keluar",
              "Di HP cukup logo dan tombol",
            ],
          },
          {
            label: "Footer",
            region: "footer",
            accent: "amber",
            text: "Kartu nama di paling bawah. Bukti ada bisnis nyata di baliknya.",
            points: [
              "Alamat dan jam buka",
              "Kontak yang beneran bisa dihubungi",
              "Sosial media dan marketplace",
              "Nama bisnisnya sekali lagi",
            ],
          },
        ],
      },
    ],
    notes:
      "Navbar: logo di kiri atas karena di situ mata mulai membaca dan di situ orang mencari nama tokonya. Tiap link itu pintu keluar, jadi landing page cukup 2–3 link atau tanpa link. Di HP, menu hamburger menyembunyikan link, jadi cukup logo dan tombol. Footer: pedoman kredibilitas web Stanford menyarankan menunjukkan bahwa ada bisnis nyata di baliknya dan membuatnya mudah dihubungi, jadi alamat dan kontak di sini bukan hiasan. Contoh di bawahnya: Kala Keramik paling atas, lalu dua bisnis karangan lain dengan gaya berbeda. Isinya sama, tampilannya ikut brand. Jangan kutip '5–7 menu': itu mitos. Sekitar 2 menit.",
  },
  {
    id: "main-order",
    title: "Isi main ikut pertanyaan pengunjung",
    blocks: [
      {
        kind: "page",
        isFeatured: true,
        bands: [
          { label: "Navbar", region: "navbar" },
          { label: "Hero", region: "main", detail: "“Apa ini?”", fill: "ink" },
          {
            label: "Tentang",
            region: "main",
            detail: "“Siapa di baliknya? Beneran buatan tangan?”",
            fill: "ink",
          },
          {
            label: "Testimoni",
            region: "main",
            detail: "“Bisa dipercaya?”",
            fill: "ink",
          },
          {
            label: "Koleksi dan harga",
            region: "main",
            detail: "“Ada apa aja? Berapa?”",
            fill: "ink",
          },
          {
            label: "CTA",
            region: "main",
            detail: "“Terus aku ngapain?”",
            fill: "ink",
          },
          {
            label: "Footer",
            region: "footer",
            detail: "“Di mana? Bisa dihubungi?”",
          },
        ],
      },
      {
        kind: "callout",
        text: "Kayak pedagang di bazar: sapa dulu, tunjukkan barangnya, baru sebut harga.",
      },
    ],
    notes:
      "Ini slide paling penting di bagian ini. Bacakan pertanyaannya, bukan nama bagiannya. Pedagang yang baik nggak menyebut harga sebelum kamu tahu barangnya apa, dan nggak minta bayar sebelum kamu percaya. Nielsen Norman Group menulis prinsip yang sama: kasih informasi yang dibutuhkan dulu, baru minta orang melakukan sesuatu. Urutan ini kebiasaan yang umum, bukan aturan mati. Lima slide berikutnya membahas bagian-bagian ini satu per satu, masing-masing dengan desain Kala. Sekitar 2 menit.",
  },
  {
    id: "hero",
    title: "Hero: layar pertama menjawab “apa ini?”",
    blocks: [
      { kind: "page", bands: pageFocus("Hero") },
      {
        kind: "framework",
        items: [
          {
            label: "Judul",
            accent: "blue",
            text: "Kalimat yang bikin orang berhenti scroll, pakai bahasa pembeli.",
            example: "“Dibentuk tangan. Dipakai tiap pagi.”",
          },
          {
            label: "Subjudul",
            accent: "violet",
            text: "Apa yang dijual, dan buat siapa.",
            example:
              "“Gelas, mangkuk dan piring stoneware dari studio kecil di Surabaya.”",
          },
          {
            label: "Foto",
            accent: "amber",
            text: "Produk yang asli, tapi jangan sampai menutup satu layar penuh.",
            example: "Gelas hijau berbintik di meja kayu.",
          },
          {
            label: "Tombol",
            accent: "rose",
            text: "Satu ajakan, kelihatan tanpa scroll.",
            example: "“Pesan lewat WhatsApp”.",
          },
        ],
      },
      {
        kind: "callout",
        text: "57% waktu orang habis di hero. Jadi se-precise mungkin untuk menjelaskan bisnisnya",
      },
    ],
    notes:
      "Judul tugasnya menarik perhatian; subjudul yang menjelaskan. 'Welcome to Kala Keramik' cuma salam: nggak menarik dan nggak menjelaskan apa-apa. Kenapa hero paling penting: Nielsen Norman Group merekam mata 120 orang, sekitar 57% waktu melihat ada di layar pertama dan 74% di dua layar pertama. Orang tetap scroll, tapi cuma kalau bagian atasnya menjanjikan. Studinya di desktop; di HP layarnya lebih kecil, dan lebih dari 8 dari 10 orang Indonesia online lewat HP (APJII 2026), jadi bagian atas makin penting. Jangan pakai mitos 'perhatian 8 detik, kalah sama ikan mas koki'. Sekitar 2 menit.",
  },
  {
    id: "hero-example",
    title: "Kala Keramik: judul yang bikin berhenti, foto produk asli",
    blocks: [
      {
        kind: "lead",
        text: "Judul pendek yang menarik, subjudul yang menjelaskan, dan satu tombol di layar pertama.",
      },
      {
        kind: "example",
        src: "/ciputra/kala/design-hero.webp",
        ...KALA_DESIGN,
        alt: "Hero Kala Keramik: judul besar, subjudul, tombol Pesan lewat WhatsApp dan Ikut workshop Sabtu, dan foto gelas stoneware dengan pengrajin di meja putar",
      },
    ],
    notes:
      "Desain hero Kala. Tunjuk tiga hal: judul yang bikin berhenti, bukan salam; subjudul yang bilang apa yang dijual; satu tombol dengan kata kerja. Sekitar 30 detik.",
  },
  {
    id: "about",
    title: "Tentang: siapa di baliknya, dan kenapa bisa dipercaya",
    blocks: [
      { kind: "page", bands: pageFocus("Tentang") },
      {
        kind: "framework",
        items: [
          {
            label: "Siapa",
            accent: "blue",
            text: "Orang dan tempat di balik bisnisnya. Orang lebih percaya kalau tahu siapa yang jualan.",
            example: "“Dimulai Rani di garasi rumahnya, 2022.”",
          },
          {
            label: "Prosesnya",
            accent: "violet",
            text: "Tunjukkan tempat dan cara barangnya dibuat.",
            example: "Foto meja putar dan tangan berlumur tanah liat.",
          },
          {
            label: "Workshop",
            accent: "amber",
            text: "Kelasnya jadi bukti: orang bisa lihat dan coba sendiri.",
            example: "“Tiap Sabtu, meja yang sama dipakai buat kelas.”",
          },
          {
            label: "Manfaat",
            accent: "rose",
            text: "Apa yang pembeli dapat, bukan cuma apa yang kamu punya.",
            example: "“Tebal, nyaman dipegang, aman buat kopi panas.”",
          },
        ],
      },
      {
        kind: "callout",
        text: "Ini bagian company profile-nya. Workshop-nya bikin produknya dipercaya.",
      },
    ],
    notes:
      "Bagian ini yang membuat halaman campuran: dia menjawab 'kamu siapa?' tanpa jadi website berhalaman-halaman. Di Kala, workshop dipakai sebagai bukti: kalau orang bisa datang dan lihat sendiri cara bikinnya, mereka percaya gelasnya beneran buatan tangan. Manfaat vs fitur: 'tanah liat stoneware' itu fitur, 'aman buat kopi panas' itu manfaat. Jangan jadikan aturan mati: kalau manfaatnya bikin orang bilang 'masa sih?', tunjukkan fiturnya atau buktinya. Rani dan garasinya karangan untuk kasus karangan; di halaman asli, pakai cerita yang benar. Sekitar 2 menit.",
  },
  {
    id: "about-example",
    title: "Kala Keramik: studio dan workshop jadi buktinya",
    blocks: [
      {
        kind: "lead",
        text: "Foto tangan di meja putar, satu paragraf tentang Rani dan studionya, lalu jadwal workshop.",
      },
      {
        kind: "example",
        src: "/ciputra/kala/design-tentang.webp",
        ...KALA_DESIGN,
        alt: "Bagian tentang Kala Keramik: foto tangan di meja putar, cerita singkat Rani dan studionya, dan tiga manfaat produknya",
      },
    ],
    notes:
      "Desain bagian tentang Kala. Cukup segini buat bilang 'ada orang beneran di baliknya, dan kamu bisa datang lihat'. Sekitar 30 detik.",
  },
  {
    id: "testimonial",
    title: "Testimoni: biar orang lain yang bilang",
    blocks: [
      { kind: "page", bands: pageFocus("Testimoni") },
      {
        kind: "framework",
        items: [
          {
            label: "Kutipan",
            accent: "blue",
            text: "Kalimat asli pembeli tentang hasil yang mereka rasakan.",
            example: "“Gelasnya berat dan hangat, beda sama gelas pabrik.”",
          },
          {
            label: "Orangnya",
            accent: "violet",
            text: "Nama, sedikit konteks, dan foto bikin kutipan terasa nyata.",
            example: "Sarah, 24, ikut workshop bulan Maret.",
          },
          {
            label: "Angka",
            accent: "amber",
            text: "Kalau ada, angka yang bisa dicek.",
            example: "“120 orang sudah ikut kelas Sabtu.”",
          },
        ],
      },
      {
        kind: "callout",
        text: "Testimoni karangan AI itu bohong ke pembeli. Belum punya? Lewati bagiannya.",
      },
    ],
    notes:
      "Bukti sosial bekerja karena orang melihat orang lain waktu ragu; justru karena itu testimoni palsu itu curang. Screenshot chat atau DM pembeli boleh, asal minta izin dan nomornya disamarkan. Testimoni di halaman sendiri dibaca dengan curiga; kalau ada, kasih link ke ulasan di Google Maps atau marketplace. Sarah dan angka 120 orang di contoh ini karangan untuk kasus karangan; di halaman asli, pakai yang benar. Ingatkan: AI suka mengisi bagian ini sendiri kalau nggak dilarang. Sekitar 1,5 menit.",
  },
  {
    id: "testimonial-example",
    title: "Kala Keramik: kutipan, orangnya, angkanya",
    blocks: [
      {
        kind: "lead",
        text: "Tiap kutipan punya nama, kapan ikut workshop, dan satu angka yang bisa dicek.",
      },
      {
        kind: "example",
        src: "/ciputra/kala/design-testimoni.webp",
        ...KALA_DESIGN,
        alt: "Bagian testimoni Kala Keramik: nilai 4,9 dari 86 ulasan, dan empat kutipan pembeli dengan nama, kota dan produknya",
      },
    ],
    notes: "Desain testimoni Kala. Sekitar 30 detik.",
  },
  {
    id: "price-faq",
    title: "Koleksi dan harga: biar berani pencet tombolnya",
    blocks: [
      { kind: "page", bands: pageFocus("Koleksi dan harga") },
      {
        kind: "framework",
        items: [
          {
            label: "Harga",
            accent: "blue",
            text: "Tulis harga di tiap produk. “DM for price” bikin sebagian orang malas nanya dan pergi.",
            example: "Gelas Pagi Rp165 ribu · Mangkuk Lumut Rp210 ribu",
          },
          {
            label: "FAQ",
            accent: "violet",
            text: "Jawab keraguan yang benar-benar sering ditanya.",
            example: "“Aman buat microwave?” “Bisa kirim ke luar kota?”",
          },
          {
            label: "Panjangnya",
            accent: "amber",
            text: "Makin mahal atau baru tawarannya, makin banyak yang perlu dijawab.",
            example: "Kue kering: pendek. Paket wedding: panjang.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Jawab pertanyaan DM di halaman, sebelum orang sempat bertanya.",
      },
    ],
    notes:
      "Sambungkan ke DM Rani tadi: pertanyaan yang paling sering itu yang dijawab di sini. FAQ diambil dari pertanyaan DM yang asli, bukan pertanyaan karangan. Soal panjang: kue kering atau oprec cukup pendek (judul, manfaat, bukti, harga, tombol); bootcamp berbayar atau paket wedding butuh lebih banyak penjelasan sebelum harga. Jangan kutip 'halaman panjang naik 363%': itu hasil banyak tes sekaligus; halaman panjangnya sendiri naik 30%. Sekitar 1,5 menit.",
  },
  {
    id: "pricing-example",
    title: "Kala Keramik: tiap produk ada foto, nama, harga",
    blocks: [
      {
        kind: "lead",
        text: "Koleksinya disusun seperti katalog pameran: foto besar, nama, harga. Pesannya tetap satu tombol.",
      },
      {
        kind: "example",
        src: "/ciputra/kala/design-koleksi.webp",
        ...KALA_DESIGN,
        alt: "Bagian koleksi Kala Keramik: grid foto produk dengan nama dan harga di bawah tiap foto",
      },
    ],
    notes:
      "Desain koleksi Kala. Yang ditiru dari referensinya: keterangan kecil di bawah foto. Harganya ditulis, bukan 'DM for price'. Sekitar 30 detik.",
  },
  {
    id: "cta",
    accent: "rose",
    title: "CTA: tombol yang mengajak",
    blocks: [
      {
        kind: "page",
        bands: [
          { label: "Navbar + tombol", region: "navbar", fill: "ink" },
          { label: "Hero + tombol", region: "main", fill: "ink" },
          { label: "Tentang", region: "main" },
          { label: "Testimoni", region: "main" },
          { label: "Koleksi dan harga", region: "main" },
          { label: "CTA", region: "main", fill: "ink" },
          { label: "Footer", region: "footer" },
        ],
      },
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
      "CTA singkatan call to action; di Indonesia disebut CTA atau tombol saja. Tunjuk sketsanya: tombol yang sama muncul tiga kali, di navbar, di hero, dan di akhir. GOV.UK menulis: lebih dari satu ajakan utama melemahkan semuanya. Nielsen Norman Group: tombol 'Get Started' dapat klik tapi bikin orang bingung, karena nggak bilang apa yang terjadi. Di Kala, pesan produk dan booking workshop sama-sama lewat WhatsApp, jadi cukup satu tombol. Sekitar 1,5 menit.",
  },
  {
    id: "cta-example",
    title: "Kala Keramik: satu ajakan di akhir halaman",
    blocks: [
      {
        kind: "lead",
        text: "Tombol yang sama dengan di hero, ditambah satu kalimat yang bikin yakin.",
      },
      {
        kind: "example",
        src: "/ciputra/kala/design-cta.webp",
        ...KALA_DESIGN,
        alt: "CTA penutup Kala Keramik: satu kalimat ajakan dan tombol Pesan lewat WhatsApp",
      },
    ],
    notes: "Desain CTA penutup Kala. Sekitar 30 detik.",
  },
  {
    id: "quiz-cta",
    accent: "rose",
    title: "Rupa Konveksi: tombolnya cuma bilang “Submit”",
    blocks: [
      {
        kind: "text",
        text: RUPA_CASE,
      },
      { kind: "mock", page: RUPA_PAGE },
    ],
    poll: {
      kind: "quiz",
      question: "Tombol mana yang paling jelas buat halaman Rupa?",
      questions: [
        {
          id: "q",
          question: "Tombol mana yang paling jelas buat halaman Rupa?",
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
              label: "Minta penawaran via WhatsApp",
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
      "Ingatkan lagi: satu jawaban per tim, makin cepat benar makin banyak poinnya. Rupa Konveksi itu kasus karangan, halamannya sengaja dibuat penuh kesalahan; dua kuis berikutnya pakai halaman yang sama. Setelah hasilnya keluar, tanya: kenapa 'Get Started' masih sering dipakai? Karena kedengarannya profesional. Tapi panitia yang mau pesan kaos angkatan nggak mau 'mulai', mereka mau tahu harganya. Sekitar 2 menit.",
  },
  {
    id: "quiz-sections",
    title: "Halaman Rupa Konveksi belum dapat pesanan",
    blocks: [
      {
        kind: "lead",
        text: `${RUPA_CASE} Cari salahnya lewat tiga pertanyaan ini bareng timmu.`,
      },
      { kind: "mock", page: RUPA_PAGE },
    ],
    poll: {
      kind: "quiz",
      question: "Bantu Rupa: jawab tiga pertanyaan ini bareng timmu.",
      questions: [
        {
          id: "headline",
          question:
            "Judul halamannya “Welcome to Rupa Konveksi”. Kenapa kurang?",
          options: [
            {
              id: "a",
              label: "Hurufnya kurang besar",
              reason: "Sebesar apa pun, isinya tetap cuma salam.",
            },
            {
              id: "b",
              label: "Nggak bilang apa yang dijual dan buat siapa",
              reason:
                "Judul menjawab “apa ini?”. Misalnya: “Kaos angkatan jadi 14 hari, mulai 24 pcs.”",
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
          question: "Tombolnya cuma ada di paling bawah halaman. Masalahnya?",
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
                "Taruh di hero, lalu ulangi di bawah dengan kata yang sama.",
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
              label: "Tulis harganya: mulai Rp85 ribu per kaos, minimal 24 pcs",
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
      "Satu halaman, tiga pertanyaan: judul, tombol, harga. Anggota mana saja boleh ambil pertanyaan mana saja; tap pertama per pertanyaan dihitung untuk tim. Bahas tiap jawaban setelah semua tim menjawab, dan sambungkan ke pertanyaan pengunjung tadi. Jangan sebut ini ujian. Sekitar 3 menit.",
  },
  {
    id: "quiz-missing",
    title: "Halaman Rupa Konveksi, apa lagi yang salah?",
    blocks: [
      {
        kind: "lead",
        text: "Judul, tombol dan harga sudah dibahas. Sekarang lihat navbar, testimoni dan footer-nya.",
      },
      { kind: "mock", page: RUPA_PAGE },
    ],
    poll: {
      kind: "quiz",
      question: "Cari yang salah dari halaman Rupa, bareng timmu.",
      questions: [
        {
          id: "navbar",
          question: "Navbar-nya punya tujuh link. Masalahnya?",
          options: [
            {
              id: "a",
              label: "Tiap link itu pintu keluar dari tujuan halaman",
              reason: "Cukup logo, dua atau tiga link, dan satu tombol.",
            },
            {
              id: "b",
              label: "Masih kurang, tambah link Promo",
              reason: "Makin banyak pintu, makin gampang orang keluar.",
            },
            {
              id: "c",
              label: "Link-nya harus pakai bahasa Indonesia",
              reason: "Bahasanya bukan masalah utama, jumlahnya yang masalah.",
            },
          ],
          answer: "a",
        },
        {
          id: "proof",
          question:
            "Testimoninya “Pelayanannya sangat memuaskan!” dari “Customer”. Kenapa kurang dipercaya?",
          options: [
            {
              id: "a",
              label: "Kalimatnya kurang panjang",
              reason:
                "Panjang nggak bikin percaya. Orangnya yang bikin percaya.",
            },
            {
              id: "b",
              label: "Nggak ada nama, konteks, atau foto hasilnya",
              reason:
                "Tulis siapa dan pesan apa, misalnya “HIMA Manajemen, 60 kaos”, plus foto kaosnya.",
            },
            {
              id: "c",
              label: "Harusnya pakai bahasa Inggris",
              reason: "Bahasanya bukan masalahnya. Orangnya nggak jelas.",
            },
          ],
          answer: "b",
        },
        {
          id: "footer",
          question: "Footer-nya cuma “© 2026 Rupa Konveksi”. Apa yang hilang?",
          options: [
            {
              id: "a",
              label: "Alamat workshop dan kontak yang bisa dihubungi",
              reason:
                "Itu bukti bisnisnya nyata. Tambah alamat, WhatsApp dan Instagram.",
            },
            {
              id: "b",
              label: "Tahun yang lebih baru",
              reason: "Tahunnya sudah benar. Yang kurang buktinya.",
            },
            {
              id: "c",
              label: "Link ke semua halaman",
              reason:
                "Halamannya cuma satu. Yang dicari orang: alamat dan kontak.",
            },
          ],
          answer: "a",
        },
      ],
    },
    notes:
      "Kuis 'apa lagi yang salah'. Setelah hasilnya keluar, tunjuk satu kesalahan yang nggak ditanya: tiga kartu 'Kualitas Terbaik, Cepat, Terpercaya' yang cocok buat bisnis apa saja (pasaran), dan galeri kotak abu-abu tanpa foto kaos asli. Rupa Konveksi itu kasus karangan. Sekitar 3 menit.",
  },
  {
    id: "part-build",
    tone: "ink",
    title: "Bikin pakai AI",
    blocks: [
      {
        kind: "lead",
        text: "Di balik halaman Kala Keramik: apa yang saya kumpulkan, lalu apa yang saya kirim ke AI.",
      },
      {
        kind: "figure",
        name: "cip",
        label:
          "Chip komputer mengirim sinyal lewat tiga jalur ke otak, lalu lipatan otaknya menyala satu per satu",
      },
      { kind: "map", items: PARTS, active: 1 },
    ],
    notes: "Sampul bagian kedua. Sepuluh detik.",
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
      "Buka voting, kasih 30 detik, lalu tampilkan hasil. Tanya satu orang: biasanya dipakai buat apa? Kalau jawabannya tugas kuliah, bagus: sekarang kita pakai buat bikin halaman bisnis. Sekitar 1,5 menit.",
  },
  {
    id: "lazy-prompt",
    title: "Percobaan pertama buat Rani: satu kalimat",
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
        text: "AI nggak tahu apa yang nggak kamu kasih tahu. Jadi dia nebak, dan tebakannya selalu yang paling pasaran.",
      },
    ],
    notes:
      "Dua kali Next. Pertama promptnya, kedua hasilnya. Tanya ke ruangan pakai yang baru dipelajari: judulnya menjawab 'apa ini'? Tombolnya bilang apa yang terjadi? Testimoninya dari mana? AI mengarangnya. Kalau sempat, tunjukkan hasil nyatanya yang sudah kamu siapkan. Sekitar 2 menit.",
  },
  {
    id: "why-generic",
    title: "Kenapa hasilnya bukan Kala?",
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
            text: "Tanpa arahan, ikut tampilan yang lagi ngetren.",
            example: "Dulu gradasi ungu, sekarang krem dan terracotta.",
          },
        ],
      },
    ],
    notes:
      "Bilang 'paling umum', jangan 'rata-rata': AI nggak mencampur semua pilihan, dia ambil yang paling sering dia lihat. Anthropic sendiri menulis bahwa tanpa arahan, Claude mengambil pilihan desain yang paling aman. Ganti alat nggak menolong: AI yang berbeda cenderung memberi jawaban mirip. Yang menolong: kasih bahan yang kamu kumpulkan sendiri. Itu isi slide berikutnya. Sumber: docs/research/why-ai-output-slops.md. Sekitar 1,5 menit.",
  },
  {
    id: "gather",
    title: "Yang saya minta dari Rani sebelum buka AI",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Brief",
            accent: "blue",
            text: "Bisnisnya apa, buat siapa, dan satu tujuan halamannya.",
            example: "Studio keramik, pekerja muda, pesan lewat WhatsApp.",
          },
          {
            label: "Isi asli",
            accent: "violet",
            text: "Nama produk, harga, jadwal, testimoni. Yang belum ada, bilang belum ada.",
            example: "Gelas Pagi Rp165 ribu, workshop Sabtu 10.00.",
          },
          {
            label: "Foto",
            accent: "amber",
            text: "Foto produk dan proses yang asli. AI nggak bisa motret barangmu.",
            example: "Produk di meja kayu, tangan di meja putar.",
          },
          {
            label: "Referensi",
            accent: "rose",
            text: "Satu website yang feel-nya pas, buat contoh tampilan.",
            example:
              "Katalog pameran furnitur Denmark: putih, huruf tipis, foto besar.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Tiap celah yang kamu isi sendiri, nggak perlu ditebak AI.",
      },
    ],
    notes:
      "Kayak wartawan: tanya pemiliknya dulu. Ini empat bahan yang saya minta dari Rani, dan yang perlu tim kalian siapkan nanti. Brief dan isi asli ditulis sendiri. Foto: pakai foto produk sendiri, dari HP juga cukup. Referensi: pilih satu website yang tampilannya kamu suka, bukan dari bisnis yang sama; untuk Kala saya pakai situs pameran furnitur Denmark (snedkernesefteraarsudstilling.dk) karena tenang dan seperti katalog. Sekitar 2 menit.",
  },
  {
    id: "brief",
    tone: "violet",
    accent: "violet",
    title: "Brief Kala Keramik: lima baris",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Bisnis",
            text: "Jual apa, di mana.",
            example: "Keramik buatan tangan dan workshop, Surabaya.",
          },
          {
            label: "Pembeli",
            text: "Buat siapa, dan kenapa mereka datang.",
            example: "Pekerja muda yang suka barang buatan tangan.",
          },
          {
            label: "Tujuan",
            text: "Satu aksi, dan tulisan tombolnya.",
            example: "“Pesan lewat WhatsApp”.",
          },
          {
            label: "Fakta",
            text: "Harga, jadwal, kontak, testimoni asli.",
            example: "Gelas Pagi Rp165 ribu, workshop Sabtu Rp350 ribu.",
          },
          {
            label: "Feel",
            text: "Tiga kata sifat, plus satu yang jangan.",
            example: "Tenang, rapi, buatan tangan. Jangan ramai.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Brief-nya yang bikin halamannya milikmu, bukan pasaran.",
      },
    ],
    notes:
      "Yang membedakan halaman tiap tim itu brief-nya. Fakta wajib asli: kalau belum ada testimoni, bilang belum ada. Feel diambil dari pembelinya: tenang karena pembeli Kala suka barang yang dibuat pelan-pelan. Simpan brief di Files, biar gampang dibawa ke alat mana pun. Sekitar 1,5 menit.",
  },
  {
    id: "photos",
    title: "Foto Kala: produknya dan prosesnya",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Gelas Pagi",
            text: "Stoneware hijau berbintik, 300 ml.",
            example: "Rp165 ribu",
            image: {
              src: "/ciputra/kala/ai-gelas-pagi.webp",
              width: 416,
              height: 520,
              alt: "Gelas stoneware hijau berbintik dengan retak emas di tepinya",
            },
          },
          {
            label: "Mangkuk Lumut",
            text: "Glasir hijau pucat dengan tepi cokelat.",
            example: "Rp210 ribu",
            image: {
              src: "/ciputra/kala/ai-mangkuk-lumut.webp",
              width: 416,
              height: 520,
              alt: "Mangkuk keramik hijau pucat dengan tepi cokelat",
            },
          },
          {
            label: "Workshop Sabtu",
            text: "Tangan di meja putar, bukan foto model.",
            example: "Rp350 ribu, 3 jam",
            image: {
              src: "/ciputra/kala/ai-workshop-tangan.webp",
              width: 416,
              height: 520,
              alt: "Tangan berlumur tanah liat membentuk mangkuk di meja putar",
            },
          },
        ],
      },
    ],
    notes:
      "Foto yang saya kirim ke AI bareng brief-nya. Kala itu bisnis fiktif, jadi fotonya saya buat di ChatGPT dan dipakai juga di landing page-nya; di bisnis asli, foto barangmu sendiri dari HP sudah cukup, asal cahayanya terang dan latarnya bersih. AI bisa menyusun halaman, tapi nggak bisa motret barangmu. Sekitar 1 menit.",
  },
  {
    id: "prompt",
    tone: "violet",
    accent: "violet",
    title: "Percobaan kedua: semua bahan dalam satu pesan",
    blocks: [
      {
        kind: "chat",
        frames: [
          {
            label: "Prompt Kala",
            note: "Semua bahan tadi masuk di pesan pertama.",
            messages: [PROMPT_ASK],
          },
          {
            label: "Prompt Kala",
            note: "Kalau ada yang kurang, AI bertanya dulu, bukan mengarang.",
            messages: [PROMPT_ASK, PROMPT_QUESTIONS],
          },
        ],
      },
    ],
    notes:
      "Dua kali Next. Ini pesan pertama yang saya kirim waktu bikin halaman Kala. Tunjuk keempat label: brief, isi asli, referensi, foto. Frame kedua yang penting: karena saya minta 'tanya dulu, jangan mengarang', AI bertanya soal nomor WhatsApp dan testimoni, bukan mengisinya sendiri. Di sini sebut sekilas: waktu prompt nanti, lampirkan juga file yang ada di tab Handout. Sekitar 2 menit.",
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
            text: "Di chat Gemini, pilih Canvas. Kirim semua bahan di pesan pertama.",
            example: "Cukup akun Google.",
          },
          {
            label: "Lovable",
            accent: "violet",
            text: "Kirim pesan yang sama, foto bisa dilampirkan.",
            example: "Hasilnya langsung jadi website yang bisa dibuka.",
          },
          {
            label: "Claude Design",
            accent: "amber",
            text: "Lampirkan foto, lalu kirim pesan yang sama.",
            example: "Kuota gratisnya kecil. Satu tim, satu akun.",
          },
        ],
      },
      {
        kind: "callout",
        text: "Cara yang jalan di semua alat: semua bahan dalam satu pesan.",
      },
    ],
    notes:
      "Satu akun builder per tim; anggota lain menyiapkan brief, isi dan foto, lalu mengecek hasil. Versi claude.ai/design yang berdiri sendiri ditutup 14 Desember. Coba ketiganya pakai akun gratis sebelum kelas. Sekitar 1 menit.",
  },
  {
    id: "demo",
    title: "Percobaan pertama atau kedua?",
    blocks: [
      {
        kind: "text",
        text: "Dua halaman buat Rani, dari alat yang sama. Mana yang bakal bikin orang pesan?",
      },
    ],
    poll: {
      kind: "compare",
      question: "Mana yang bakal bikin orang pesan?",
      task: "Halaman Kala Keramik",
      a: {
        prompt: "Bikinin website buat studio keramik.",
        output:
          "“Welcome to Our Pottery Studio”, tiga kartu layanan, testimoni karangan, tombol Contact Us.",
      },
      b: {
        prompt: "Brief Kala, isi asli, referensi gaya, dan foto produk.",
        output:
          "“Dibentuk tangan. Dipakai tiap pagi.”, foto produk asli, harga di tiap produk, satu tombol Pesan lewat WhatsApp di atas dan di bawah.",
      },
    },
    notes:
      "Demo live. Sebelum kelas, jalankan dua prompt ini di alat yang sama dan simpan hasilnya di dua tab. Tunjukkan A lalu B, lalu buka voting. Kalau ada yang pilih A, tanya kenapa; jawaban jujurnya sering 'lebih rame', bagus untuk bahas bedanya ramai dan jelas. Minta mereka menyebut bedanya pakai pertanyaan pengunjung: apa ini, siapa di baliknya, berapa, terus ngapain. Lalu tunjukkan satu edit kecil yang spesifik: 'Pindahkan harga ke bawah foto produk.' Edit spesifik lebih hemat kuota daripada 'bikin lebih bagus'. Sekitar 4 menit.",
  },
  {
    id: "check",
    title: "Sebelum dikirim ke Rani: cek di HP",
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
    title: "Ada pertanyaan?",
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
    title: "Tugas timmu",
    blocks: [
      {
        kind: "lead",
        text: "Satu tim, satu bisnis. Pilih satu ide di tab Hackathon, atau pakai usaha salah satu anggota tim.",
      },
      {
        kind: "bullets",
        items: [
          "Tulis brief lima baris: bisnis, pembeli, tujuan, fakta, feel. Simpan di Files.",
          "Kumpulkan isi asli, foto dan satu referensi, lalu kirim semuanya dalam satu pesan ke Gemini Canvas, Lovable atau Claude Design.",
          "Jawab pertanyaan AI-nya. Jangan biarkan dia mengarang.",
          "Buka hasilnya di HP, cek pakai checklist, maksimal 3 perbaikan.",
          "Kirim link halaman dan prompt-nya lewat Submit, lalu pitch 1 menit.",
        ],
      },
    ],
    notes:
      "Langkahnya sama dengan brief di tab Hackathon, dan checklist-nya ada di tab Handout, jadi mereka bisa baca ulang di HP. Ingatkan lagi untuk melampirkan file dari tab Handout waktu prompt. Satu orang pegang akun builder; yang lain menulis brief dan mengecek hasil di HP. Pitch 1 menit per tim: tunjukkan halamannya di HP, lalu jelaskan urutan bagiannya, tombolnya, dan kenapa. Habis scoring dan hadiah, pilih timer Build di halaman Timer lalu Start. Sekitar 2 menit.",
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
        text: `Tiga tim teratas tiap bagian dapat poin, ditambah poin kuis tadi. Teman sekelas menilai susunan, halaman dan alasannya. Satu suara juri dihitung ${JUDGE_VOTE_WEIGHT} suara.`,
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
