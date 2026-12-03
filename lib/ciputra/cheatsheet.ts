export type CheatsheetTerm = {
  term: string
  meaning: string
}

export type CheatsheetGroup = {
  id: string
  title: string
  terms: readonly CheatsheetTerm[]
}

export const CHEATSHEET_GROUPS: readonly CheatsheetGroup[] = [
  {
    id: "page",
    title: "On the page",
    terms: [
      {
        term: "Navbar",
        meaning: "Menu di paling atas: logo, link, dan satu tombol utama.",
      },
      {
        term: "Hero",
        meaning: "Bagian pertama halaman: judul besar, foto, dan tombol.",
      },
      {
        term: "Above the fold",
        meaning:
          "Yang terlihat sebelum scroll. Di sini orang memutuskan lanjut atau pergi.",
      },
      {
        term: "Section",
        meaning:
          "Satu blok isi halaman, misalnya tentang, testimoni, atau harga.",
      },
      {
        term: "Testimoni",
        meaning: "Kata pelanggan asli, bukti bisnisnya bisa dipercaya.",
      },
      {
        term: "CTA",
        meaning:
          "Call to action: tombol yang mengajak bertindak, misalnya Pesan sekarang.",
      },
      {
        term: "Footer",
        meaning: "Bagian paling bawah: alamat, kontak, dan sosial media.",
      },
    ],
  },
  {
    id: "kinds",
    title: "Kinds of website",
    terms: [
      {
        term: "Company profile",
        meaning:
          "Website yang mengenalkan bisnis: siapa, jual apa, di mana, dan cara menghubungi.",
      },
      {
        term: "Landing page",
        meaning:
          "Satu halaman dengan satu tujuan, biasanya dibuka dari satu link: bio, iklan, atau QR.",
      },
      {
        term: "E-commerce",
        meaning:
          "Website toko online: pembeli bisa lihat katalog, masukkan ke keranjang, dan bayar langsung di situ.",
      },
    ],
  },
  {
    id: "live",
    title: "Going live",
    terms: [
      {
        term: "Responsive",
        meaning: "Tampilannya menyesuaikan layar, rapi di HP maupun laptop.",
      },
      {
        term: "SEO",
        meaning:
          "Search engine optimization: supaya halamannya ketemu di Google.",
      },
      {
        term: "Domain",
        meaning: "Alamat website, misalnya namabisnis.com.",
      },
      {
        term: "Hosting",
        meaning: "Tempat website disimpan supaya bisa dibuka orang.",
      },
    ],
  },
  {
    id: "document",
    title: "Before you build",
    terms: [
      { term: "Bisnis", meaning: "Jual apa, dan di mana." },
      {
        term: "Pembeli",
        meaning: "Siapa target customernya, dan apa yang mereka cari.",
      },
      { term: "Pembeda", meaning: "Apa yang kompetitor belum lakukan." },
      { term: "Fakta", meaning: "Harga, jadwal, kontak, dan testimoni asli." },
      {
        term: "Feel",
        meaning: "Tema, warna, style yang dapat dicari dari referensi.",
      },
    ],
  },
]
