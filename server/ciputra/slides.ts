import "server-only"

import { CHAMPION_COPY, SCORED_PARTS } from "@/lib/ciputra/champion"
import type { CompanyLogo, MapItem, Slide } from "@/lib/ciputra/deck"
import {
  CONTACT_EMAIL,
  SITE_DOMAIN_URL,
  SITE_HANDLE,
  SITE_NAME,
} from "@/lib/site-content"

const SCORING = CHAMPION_COPY

const PARTS = [
  { label: "Company profile", tone: "ink" },
  { label: "Behind the scene", tone: "violet" },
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

const WORK_COVER = { width: 1536, height: 864 } as const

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
        src: "/ciputra/profile/portrait.webp",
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
    blocks: [{ kind: "map", items: PARTS }],
    notes:
      "Setengah menit. Tunjuk tab Hackathon di HP mereka: mereka sudah bisa baca brief dan pilih ide bisnis sambil kamu ngomong. Setelah slide ini, pindah ke halaman Timer untuk timer bikin tim.",
  },
  {
    id: "part-landing-page",
    title: "Company profile",
    blocks: [
      {
        kind: "figure",
        name: "jendela",
        label:
          "Jendela browser berisi wireframe: navigasi, hero, kartu, dan footer terisi satu per satu",
      },
    ],
    notes: "Sampul bagian pertama. Sepuluh detik.",
  },
  {
    id: "key-terms",
    title: "Istilah yang sering dipakai",
    blocks: [
      {
        kind: "page",
        bands: [
          { label: "Navbar", region: "navbar" },
          {
            label: "Hero",
            region: "main",
            detail: "Judul, foto, tombol",
            weight: 3,
            fill: "ink",
            isFoldEnd: true,
          },
          { label: "Tentang", region: "main" },
          { label: "Testimoni", region: "main" },
          { label: "Penawaran", region: "main" },
          {
            label: "CTA",
            region: "main",
            detail: "Pesan lewat WhatsApp",
            fill: "ink",
          },
          { label: "Footer", region: "footer" },
        ],
      },
      {
        kind: "framework",
        items: [
          {
            label: "Navbar",
            text: "Menu di paling atas: logo, link, dan satu tombol utama.",
          },
          {
            label: "Hero",
            text: "Bagian pertama halaman: judul besar, foto, dan tombol.",
          },
          {
            label: "Above the fold",
            text: "Yang terlihat sebelum scroll. Di sini orang memutuskan lanjut atau pergi.",
          },
          {
            label: "CTA",
            text: "Call to action: tombol yang mengajak bertindak, misalnya Pesan sekarang.",
          },
          {
            label: "Footer",
            text: "Bagian paling bawah: alamat, kontak, dan sosial media.",
          },
          {
            label: "SEO",
            text: "Search engine optimization: supaya halamannya ketemu di Google.",
          },
        ],
      },
    ],
    notes:
      "Tunjuk satu-satu di gambar kiri, dari atas ke bawah. Garis putus-putus itu fold: batas layar pertama sebelum orang scroll. Istilah ini juga dipakai AI, jadi berguna waktu ngobrol sama AI nanti. SEO cukup disebut: supaya ketemu di Google, judul dan teksnya harus jelas menyebut jual apa dan di mana. Sekitar 2 menit.",
  },
  {
    id: "storefront",
    title: "Depan toko",
    blocks: [
      { kind: "lead", text: "tapi versi digital" },
      {
        kind: "figure",
        name: "toko",
        label:
          "Depan toko: kanopi bergaris digelar, papan jam buka dipasang di pintu, lalu poster promo ditempel di kaca",
      },
      { kind: "text", text: "Apa yang biasanya disiapkan owner?" },
      {
        kind: "bullets",
        items: [
          "Didekor sesuai dengan target customernya",
          "Menampilkan detail toko seperti jam buka tutup",
          "Menampilkan promo untuk menarik customer",
        ],
      },
    ],
    notes:
      "Tanya ke ruangan dulu: kalau kalian buka toko, apa yang disiapkan di depannya? Biarkan beberapa orang jawab, lalu tunjuk tiga poin ini. Gambarnya ikut urutan yang sama: kanopi digelar (dekor), papan jam buka dipasang di pintu (detail toko), poster promo masuk ke kaca (promo). Kafe buat mahasiswa beda dekornya dengan kafe buat eksekutif, walau kopinya sama: dekor ikut siapa yang mau diajak masuk. Sekitar 2 menit.",
  },
  {
    id: "storefront-customers",
    title: "Dekornya ikut target customernya",
    blocks: [
      {
        kind: "example",
        src: "/ciputra/examples/kopicat.webp",
        width: 495,
        height: 619,
        alt: "Kafe kucing dengan lantai kayu, menara garukan, dan beberapa kucing bersantai",
        credit: "",
        label: "Kopicat",
      },
      {
        kind: "example",
        src: "/ciputra/examples/tansan-magnesium.webp",
        width: 447,
        height: 447,
        alt: "Toko tansanmagnesium berfasad putih dengan batu raksasa di balik kaca depan",
        credit: "",
        label: "Tansan Magnesium",
      },
    ],
    notes:
      "Tanya dulu: dua tempat ini buat siapa? Kopicat: dari menara garukan sampai gambar di dinding, semuanya buat pecinta kucing; yang tidak suka kucing juga langsung tahu ini bukan tempatnya. Tansan Magnesium: fasad putih bersih dengan satu batu raksasa di balik kaca, buat orang yang datang karena penasaran dan mau foto. Dua-duanya memutuskan siapa yang diajak masuk sebelum orang lihat menunya. Setengah menit.",
  },
  {
    id: "storefront-contrast",
    title: "Toko yang depannya saja sudah jelek, pasti customer ogah mau masuk",
    blocks: [
      {
        kind: "example",
        src: "/ciputra/examples/bad-shop.webp",
        width: 1000,
        height: 566,
        alt: "Butik dengan dinding batu gelap dan etalase yang penuh sesak",
        credit: "",
        label: "Jelek",
      },
      {
        kind: "example",
        src: "/ciputra/examples/good-shop.webp",
        width: 1600,
        height: 900,
        alt: "Butik terang dengan etalase lapang dan beberapa manekin",
        credit: "",
        label: "Bagus",
      },
    ],
    notes:
      "Tanya dulu: kalian mau masuk yang mana? Yang kiri belum tentu barangnya jelek, tapi orang sudah memutuskan dari depan. Yang kanan belum kelihatan harganya, tapi orang sudah penasaran. Setengah menit.",
  },
  {
    id: "website-same",
    title: "Sama seperti website",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Tampilan",
            accent: "blue",
            text: "Warna, huruf, dan foto dipilih sesuai target customer.",
            example: "Seperti dekor toko.",
          },
          {
            label: "Info bisnis",
            accent: "violet",
            text: "Alamat, jam buka, dan kontak gampang ditemukan.",
            example: "Seperti papan jam buka di pintu.",
          },
          {
            label: "Penawaran",
            accent: "amber",
            text: "Promo atau keunggulan utama di layar pertama, dengan satu tombol yang jelas.",
            example: "Seperti poster promo di kaca depan.",
          },
        ],
      },
    ],
    notes:
      "Tarik garis satu-satu dari slide sebelumnya. Tampilan: website buat ibu-ibu yang pesan kue ulang tahun anak beda dengan website kantor pengacara; mulai dari siapa yang mau diajak masuk, baru warna dan fotonya. Info bisnis: biasanya di footer atau halaman tentang, dan ini yang bikin orang percaya ada bisnis nyata di baliknya. Penawaran: layar pertama (hero) itu kaca depannya; satu promo atau alasan kuat, plus satu tombol (CTA) seperti 'Pesan lewat WhatsApp'. Nama kerennya user-centered design: website ditata buat yang datang, bukan buat pemiliknya. Sekitar 2 menit.",
  },
  {
    id: "website-contrast",
    title: "Website juga sama",
    blocks: [
      {
        kind: "example",
        src: "/ciputra/examples/site-bad.webp",
        width: 1200,
        height: 1250,
        alt: "Halaman depan banchmarketing.com",
        credit: "banchmarketing.com",
        href: "https://banchmarketing.com/",
        label: "Jelek",
        isFaded: true,
      },
      {
        kind: "example",
        src: "/ciputra/examples/site-good.webp",
        width: 1200,
        height: 1250,
        alt: "Halaman depan doubleplay.studio",
        credit: "doubleplay.studio",
        href: "https://www.doubleplay.studio/",
        label: "Bagus",
        isFaded: true,
      },
    ],
    notes:
      "Sama seperti dua toko tadi: tanya dulu mau masuk yang mana. Kalau sempat, buka dua-duanya di tab dan scroll sedikit. Setengah menit.",
  },
  {
    id: "part-behind",
    title: "Behind the scene",
    blocks: [
      {
        kind: "figure",
        name: "syuting",
        label:
          "Lokasi syuting kecil: lampu menyala ke meja produk, lalu kamera di atas pedestal bergerak mendekat",
      },
    ],
    notes: "Sampul bagian kedua. Sepuluh detik.",
  },
  {
    id: "brief",
    title:
      "Sebelum eksekusi, saya brainstorm dan research dengan AI untuk dokumen ini",
    blocks: [
      {
        kind: "framework",
        items: [
          { label: "Bisnis", text: "Jual apa, dan di mana." },
          {
            label: "Pembeli",
            text: "Siapa target customernya, dan apa yang mereka cari.",
          },
          { label: "Pembeda", text: "Apa yang kompetitor belum lakukan." },
          {
            label: "Fakta",
            text: "Harga, jadwal, kontak, dan testimoni asli.",
          },
          {
            label: "Feel",
            text: "Tema, warna, style yang dapat dicari dari referensi.",
          },
        ],
      },
    ],
    notes:
      "Bisnis: jual apa, di mana. Pembeli: siapa target customernya, dan apa yang mereka cari. Pembeda: lihat dua atau tiga kompetitor, lalu cari yang belum mereka lakukan; itu yang ditonjolkan di halaman. Fakta: harga, jadwal, kontak, testimoni asli; kalau belum ada testimoni, bilang belum ada, jangan biarkan AI mengarang. Feel: cari satu atau dua website referensi yang suasananya pas, boleh dari bisnis lain, lalu ambil tema, warna dan style-nya. Ditambah foto asli. Tiga website setelah ini masing-masing punya dokumen seperti ini, dan ini yang tim kalian siapkan nanti. Sekitar 1,5 menit.",
  },
  {
    id: "work-terbit",
    title: "Terbit",
    blocks: [
      {
        kind: "example",
        src: "/ciputra/works/terbit.webp",
        ...WORK_COVER,
        alt: "Halaman depan Terbit: judul di atas lukisan langit dan perbukitan",
        credit: "terbit.techovalabs.com",
        href: "https://terbit.techovalabs.com",
      },
    ],
    notes:
      "Kenalkan proyeknya: produk pertama Techova Labs, aplikasi AI yang mengubah satu artikel jadi carousel, post, dan story Instagram. Saya kerjakan landing page, logo, tema, dan tampilan studionya. Habis slide dokumennya, baru buka situsnya. Setengah menit.",
  },
  {
    id: "doc-terbit",
    title: "Dokumen Terbit",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Bisnis",
            text: "Aplikasi AI yang mengubah satu artikel jadi carousel, post, dan story Instagram, dari Surabaya.",
          },
          {
            label: "Pembeli",
            text: "Brand, agensi, dan redaksi yang tiap hari harus mengubah artikel jadi konten Instagram.",
          },
          {
            label: "Pembeda",
            text: "Teks tiap slide ditulis pas ke template brand sendiri, lalu langsung dijadwalkan.",
          },
          {
            label: "Fakta",
            text: "Cara kerja langkah demi langkah, satu artikel jadi tiga gaya, kalender posting, harga, dan FAQ.",
          },
          {
            label: "Feel",
            text: "Writer's window: meja penulis di dekat jendela, dengan lukisan pemandangan di sekeliling produknya.",
          },
        ],
      },
    ],
    notes:
      "Penulis suka menaruh mejanya di dekat jendela dan melihat ke luar sambil menulis. Itu feel-nya: produknya AI, jadi gampang terasa dingin, dan lukisan langit dan perbukitan itu yang menyeimbangkannya. Halaman ini juga bukan daftar fitur: video yang bergerak ikut scroll menunjukkan produknya dari kirim link sampai post terjadwal. Lalu pindah ke tab terbit.techovalabs.com. Scroll pelan di bagian Cara kerja, tunjukkan Satu naskah (satu artikel, tiga gaya brand), lalu ganti ke tema gelap: lukisannya jadi langit malam. Sekitar 5 menit.",
  },
  {
    id: "work-gaiana",
    title: "Gaiana",
    blocks: [
      {
        kind: "example",
        src: "/ciputra/works/gaiana.webp",
        ...WORK_COVER,
        alt: "Halaman depan Gaiana",
        credit: "gaiana.id",
        href: "https://gaiana.id",
      },
    ],
    notes:
      "Kenalkan proyeknya: toko sewa dan jual gaun di Surabaya, saya kerjakan lewat Quanta Labs dari desain sampai sistem di baliknya. Habis slide dokumennya, baru buka situsnya. Setengah menit.",
  },
  {
    id: "doc-gaiana",
    title: "Dokumen Gaiana",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Bisnis",
            text: "Sewa dan jual gaun untuk acara, di Surabaya.",
          },
          {
            label: "Pembeli",
            text: "Perempuan yang butuh gaun untuk satu acara, termasuk yang berhijab dan sedang hamil.",
          },
          {
            label: "Pembeda",
            text: "Cukup pilih tanggal acara, lalu cari gaun dari ukuran badan sendiri.",
          },
          {
            label: "Fakta",
            text: "Harga sewa per 4 hari, cara sewa enam langkah, WhatsApp, dan alamat di Citraland.",
          },
          {
            label: "Feel",
            text: "Elegan dan lapang, berkaca ke Kindred of Ireland dan toko lama Brunello Cucinelli.",
          },
        ],
      },
    ],
    notes:
      "Dokumen yang saya pegang sebelum desain. Sebelumnya semua jalan di Excel dan Google Drive, jadi bagian tersulit justru menggali cara kerja pemiliknya. Pembeda: kalender sewa cuma tanya satu hal, kapan acaramu, dan filter ukurannya pakai ukuran badan pembeli sendiri. Kategori seperti Garden Party, Hijab Friendly dan Maternity datang dari siapa pembelinya. Lalu pindah ke tab gaiana.id. Sebelumnya bisnisnya jalan di Excel dan Google Drive. Referensinya Kindred of Ireland (bagian bercerita dan grid produk) dan toko lama Brunello Cucinelli (banyak ruang kosong, header tenang). Tunjukkan katalog: filter tanggal, ukuran dari ukuran badan, warna, acara. Lalu halaman produk: kalendernya cuma tanya satu hal, kapan acaramu. Sekitar 5 menit.",
  },
  {
    id: "work-wilmots",
    title: "Wilmot's Warehouse",
    blocks: [
      {
        kind: "example",
        src: "/ciputra/works/wilmots.webp",
        width: 1584,
        height: 891,
        alt: "Halaman depan Wilmot's Warehouse",
        credit: "wilmots-warehouse-landing.vercel.app",
        href: "https://wilmots-warehouse-landing.vercel.app/",
      },
    ],
    notes:
      "Kenalkan proyeknya: halaman promosi tidak resmi untuk board game Wilmot's Warehouse, saya kerjakan berdua dengan Fernando Manuel. Gim, artwork dan teksnya milik pembuat dan penerbitnya. Habis slide dokumennya, baru buka situsnya. Setengah menit.",
  },
  {
    id: "doc-wilmots",
    title: "Dokumen Wilmot's Warehouse",
    blocks: [
      {
        kind: "framework",
        items: [
          {
            label: "Bisnis",
            text: "Board game kooperatif: pemain menata gudang bersama, lalu harus ingat letak barangnya.",
          },
          {
            label: "Pembeli",
            text: "Pemain board game yang mau tahu cara mainnya sebelum membeli.",
          },
          {
            label: "Pembeda",
            text: "Aturan mainnya dipelajari dengan langsung bermain di halaman, bukan membaca buku aturan.",
          },
          {
            label: "Fakta",
            text: "Isi kotak, cara main, galeri, kutipan pemain, dan link untuk order.",
          },
          {
            label: "Feel",
            text: "Main-main dan hidup: produknya langsung jadi hero yang bergerak mengikuti kursor.",
          },
        ],
      },
    ],
    notes:
      "Aturan main itu susah dibaca tapi gampang dimainkan, jadi bagian cara main dibuat jadi papan kecil, bukan buku aturan. Hero-nya juga bukan judul, tapi produknya sendiri: grid ubin barang yang mengikuti kursor. Lalu pindah ke tab wilmots-warehouse-landing.vercel.app. Gerakkan kursor di hero, scroll ke cara main, seret satu kartu pelanggan ke ubin yang benar dan lihat skornya bergerak. Tunjukkan juga bagian isi kotak. Sekitar 3 menit.",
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
          "Brainstorm sama AI buat tiap dokumen.",
          "Siapkan tiap files, referensi, lalu kirim ke Gemini Canvas.",
          "Kirim link halaman lewat Submit, lalu pitch 5–15 menit: siapa yang datang, dan kenapa halamannya ditata begitu.",
        ],
      },
    ],
    notes:
      "Langkahnya sama dengan brief di tab Hackathon, dan di tab Handout ada cheatsheet istilah, cara menyusun prompt, dan situs referensi untuk cari feel, jadi mereka bisa baca ulang di HP. Satu orang pegang akun builder; yang lain menulis brief dan mengecek hasil di HP. Pitch 5–15 menit per tim: tunjukkan halamannya di HP, lalu jawab empat pertanyaan tadi: siapa yang datang, suasananya, apa yang dipajang di depan, apa yang disimpan. Habis scoring dan hadiah, pilih timer Build di halaman Timer lalu Start. Sekitar 2 menit.",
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
        text: "Tiga tim teratas tiap bagian dapat poin. Yang menilai cuma juri: saya dan dosen kalian.",
      },
    ],
    notes: `Poin untuk peringkat 1/2/3: ${SCORED_PARTS.map((part) => `${SCORING.partLabels[part]} ${SCORING.rankPoints[part].join("/")}`).join(", ")}. Prompt-nya tidak dinilai. Sekitar 1 menit.`,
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
          { label: "Trip ke Thailand", fineprint: "dari Google streetview" },
        ],
      },
    ],
    notes:
      "Trip ke Thailand itu bercanda: tunjuk tulisan kecil 'dari Google streetview'. Umumkan juaranya dari halaman Results, lalu lanjut ke slide terakhir.",
  },
  {
    id: "happy-building",
    tone: "brand",
    title: "Happy building",
    blocks: [
      {
        kind: "lead",
        text: "Tata halamannya buat yang datang, seperti menata toko. Lalu kasih satu tombol.",
      },
    ],
    notes: "Slide terakhir. Biarkan tampil sambil kelas bubar.",
  },
]
