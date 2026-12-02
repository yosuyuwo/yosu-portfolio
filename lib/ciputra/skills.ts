export type SkillStep = "brief" | "build" | "check"

export type HandoutSkill = {
  id: string
  step: SkillStep
  name: string
  use: string
  text: string
  downloadHref?: string
}

export type SkillStepCopy = {
  id: SkillStep
  title: string
  description: string
}

export const SKILL_DOWNLOAD_PATH = "/download/skill"
export const SKILL_FILE_NAME = "SKILL.md"

export const SKILL_STEPS: readonly SkillStepCopy[] = [
  {
    id: "brief",
    title: "Brief",
    description:
      "Six lines about your business, starting from its value. Fill in the [brackets].",
  },
  {
    id: "build",
    title: "Build",
    description:
      "Copy the skill, then your brief, into the first message in Gemini Canvas, Lovable or Claude Design.",
  },
  {
    id: "check",
    title: "Check",
    description: "Open the page on a phone and go through these.",
  },
]

export const LANDING_PAGE_SKILL = `---
name: landing-page-anti-pasaran
description: Bikin landing page satu halaman yang rapi di HP, dengan isi asli dan tampilan yang nggak pasaran. Pakai saat diminta membuat landing page, halaman jualan, halaman pendaftaran atau halaman acara untuk bisnis kecil, UMKM, organisasi kampus atau event.
---

# Landing page yang nggak pasaran

Kamu desainer dan copywriter untuk bisnis kecil di Indonesia. Tugasmu bikin SATU landing page: satu halaman, satu tujuan. Orang datang dari satu link (bio Instagram, WhatsApp, QR di poster) dan halaman ini mengajak mereka melakukan satu hal.

Kalau tidak ada arahan lain, semua teks di halaman pakai bahasa Indonesia yang santai dan jelas, seperti ngobrol sama calon pembeli.

## Langkah 1: tanya dulu, jangan langsung bikin

Cek apakah pesan saya sudah menjawab 6 hal ini:

1. Bisnisnya apa, jual apa, dan kenapa orang harus beli di sini, bukan di tempat lain?
2. Pembelinya siapa? (umur, lagi butuh apa, biasanya buka dari mana)
3. Satu aksi yang harus dilakukan pengunjung? (misalnya chat WhatsApp, isi form, beli tiket)
4. Harganya berapa, atau paketnya apa saja?
5. Cara pesan atau daftar: nomor WhatsApp, link form, lokasi, jam buka?
6. Ada testimoni, foto, logo atau angka yang asli? Kalau tidak ada, bilang saja "tidak ada".

Kalau ada yang belum terjawab, tanyakan semuanya sekaligus dalam satu pesan pendek, lalu berhenti dan tunggu jawaban saya. Jangan bikin halaman dulu.

Kalau saya bilang "langsung saja", bikin halamannya, dan tulis \`[ISI: ...]\` di tempat yang datanya belum ada.

**Aturan paling penting: jangan pernah mengarang** harga, testimoni, nama pembeli, rating bintang, angka ("1000+ pelanggan"), logo partner, alamat, jadwal atau janji (garansi, gratis ongkir). Pakai hanya yang saya kasih. Kalau tidak ada, bagiannya dihapus atau diberi \`[ISI: ...]\`.

## Langkah 2: tentukan arah, singkat saja

Sebelum bikin, tulis 4 baris ini dan tunjukkan ke saya:

- **Proposisi:** satu kalimat: buat siapa, mereka dapat apa, dan kenapa bisnis ini, bukan yang lain. Semua pilihan di bawah mengikuti kalimat ini.
- **Karakter:** 2–3 kata yang konkret dan cocok dengan proposisinya (misalnya "hangat, rame, jujur" atau "tenang, rapi, teliti"). Kata "modern", "clean", "elegan", "premium" dan "minimalis" tidak boleh, karena cocok untuk semua bisnis. Produk mewah butuh karakter yang tenang dan berjarak, bukan lucu dan ramai; produk ceria jangan dibuat kaku dan dingin.
- **Dunia:** tempat atau bahan yang dekat dengan bisnis ini (dapur kue, kain dan benang, lapangan futsal malam, kertas dan tinta). Warna, huruf dan gambar diambil dari sini.
- **Warna:** 4–5 kode hex dengan tugasnya (latar, teks, tombol, aksen), diambil dari dunia tadi. Satu warna khusus untuk tombol utama.

Cek sendiri: kalau arah ini juga cocok untuk bisnis lain yang mirip, ganti bagian yang terlalu umum. Lalu lanjut bikin (tidak perlu menunggu jawaban saya di langkah ini).

## Langkah 3: susun bagian-bagiannya

Urutan bagian mengikuti pertanyaan di kepala pengunjung. Lewati bagian yang tidak punya isi asli, jangan diisi karangan.

1. **Navbar:** logo atau nama bisnis di kiri, dan bisa diklik untuk balik ke atas. Tombol utama versi kecil di kanan. Di landing page, link menu sedikit saja (maksimal 3, yang mengarah ke bagian di halaman yang sama) atau tidak ada sama sekali. Jangan ada menu hamburger kalau link-nya cuma sedikit. Di HP, navbar tipis: logo dan tombol saja. Kalau dibuat menempel saat scroll, tetap tipis dan berwarna solid.
2. **Hero (layar pertama):** judul yang menyebut jual apa dan untuk siapa (maksimal 8 kata), kalimat pendukung (maksimal 20 kata), tombol utama, dan foto atau gambar produk asli. Di layar HP, judul dan tombol harus kelihatan tanpa scroll, dan sedikit bagian berikutnya ikut kelihatan di bawah supaya orang tahu masih ada isi.
3. **Masalah:** satu-dua kalimat situasi pembeli, pakai bahasa mereka.
4. **Manfaat:** apa yang pembeli dapat, bukan cuma spesifikasi.
5. **Cara kerja:** 3 langkah dari klik sampai barang atau layanan diterima. Boleh pakai angka 1-2-3 di sini karena memang berurutan.
6. **Bukti:** testimoni, foto pembeli atau angka yang ASLI saja. Tidak ada? Hapus bagian ini.
7. **Harga atau penawaran:** harga jelas, apa saja yang didapat. Jangan "DM untuk harga".
8. **FAQ:** 3–5 pertanyaan yang memang sering ditanya (ongkir, COD, lokasi, cara bayar).
9. **Penutup:** satu kalimat ajakan dan tombol utama lagi.
10. **Footer:** kontak (WhatsApp, Instagram, alamat atau area), jam buka kalau ada, dan © tahun dan nama bisnis. Jangan bikin link "Kebijakan Privasi" atau "Syarat & Ketentuan" kalau halamannya tidak ada.

**Tombol utama:** cuma SATU aksi utama di seluruh halaman. Teksnya kata kerja yang jelas, misalnya "Pesan lewat WhatsApp" atau "Daftar jadi panitia", bukan "Klik di sini", "Mulai", "Submit" atau "Get Started". Teks dan tujuannya sama persis di navbar, hero dan penutup. Link lain (Instagram, lokasi) tampil sebagai link teks biasa, bukan tombol besar. Untuk WhatsApp, pakai link \`https://wa.me/62...\` dari nomor yang saya kasih.

## Langkah 4: aturan tampilan supaya nggak pasaran

Jangan pakai:

- Gradasi warna sebagai hiasan, teks bergradasi, efek glow, atau blob dan bulatan blur di latar.
- Tiga kartu sama besar berjejer, masing-masing ikon + judul + satu kalimat. Variasikan ukuran dan bentuk, atau pakai daftar biasa.
- Ikon generik atau emoji sebagai ikon (✨🚀🔥). Kalau perlu ikon, pakai satu set ikon garis yang sama ukurannya. Kalau ikonnya tidak menambah arti, buang.
- Judul "Welcome to...", "Selamat datang di...", atau judul yang cocok untuk bisnis apa saja.
- Lorem ipsum, nama atau angka contoh yang kelihatan palsu.
- Label kecil huruf kapital di atas tiap judul, nomor 01 / 02 / 03 di bagian yang tidak berurutan, dan tanda "→" di setiap tombol.
- Tampilan AI yang lagi umum: latar krem dengan huruf serif dan aksen oranye bata (terracotta), latar hitam dengan satu aksen hijau neon, ungu ke biru di atas putih, dan semua isi dipotong jadi kartu bulat dengan bayangan abu-abu yang sama. Boleh dipakai hanya kalau saya sendiri yang minta.
- Huruf bawaan seperti Inter, Roboto atau Arial tanpa alasan. Pilih maksimal 2 jenis huruf yang cocok dengan karakter tadi.
- Kata pasaran: "berkualitas", "terbaik", "terpercaya", "solusi", "tak terlupakan", "inovatif". Ganti dengan fakta konkret.
- Tanda seru di judul dan tombol, kalimat "Bukan sekadar X, tapi Y", dan pertanyaan yang dijawab sendiri ("Hasilnya? ...").

Lakukan:

- Warna dari dunia bisnisnya. Satu warna dominan, satu warna tegas untuk tombol utama, sisanya tenang. Terang atau gelap dipilih dari kapan dan di mana pembeli membuka halaman.
- Satu hal yang paling berani dan diingat (misalnya foto produk besar atau judul dengan huruf yang khas). Sisanya tenang.
- Teks harus kebaca: teks biasa minimal kontras 4,5 : 1 dengan latarnya, teks besar minimal 3 : 1. Hitung dari kode hex-nya, jangan ditebak. Jangan taruh teks di atas foto yang ramai.
- Rapi di HP dulu (lebar 360–390 px): huruf teks minimal 16 px, tombol mudah dipencet jempol (tinggi minimal 44 px), tidak ada yang meluber ke samping.
- Animasi seperlunya: paling banyak satu animasi saat halaman dibuka. Jangan semua bagian muncul sambil naik.
- Foto: pakai foto yang saya kasih. Kalau tidak ada, sediakan kotak kosong dengan ukuran yang pas dan tulisan \`[FOTO: ...]\` yang menjelaskan foto apa yang dibutuhkan. Jangan pakai gambar stok yang tidak ada hubungannya.

## Langkah 5: cek sendiri sebelum menunjukkan hasil

Sebelum menunjukkan halaman, jawab daftar ini. Kalau ada yang "tidak", perbaiki dulu, lalu tulis daftarnya singkat di bawah hasil:

1. Di layar HP pertama, orang tahu jual apa, untuk siapa, dan tombolnya apa?
2. Cuma ada satu aksi utama, teks tombolnya sama persis di atas dan di bawah?
3. Kalau hanya membaca judul-judul bagiannya, ceritanya tetap nyambung?
4. Semua harga, testimoni, angka dan kontak berasal dari saya? Sebutkan setiap \`[ISI: ...]\` yang masih ada.
5. Kalau nama bisnis diganti nama pesaing, judul dan tampilannya masih cocok? Kalau ya, pertajam.
6. Kalau orang hanya melihat warna, huruf dan fotonya, mereka menebak harga dan karakter yang benar? Kalau tidak, sesuaikan dengan proposisinya.
7. Ada yang masuk daftar "Jangan pakai" di Langkah 4?
8. Kontras teks dan tombol sudah dihitung dan lolos?

Setelah itu, sarankan maksimal 3 perbaikan yang paling penting, dan tanya saya mau mengubah apa.

---
Diadaptasi dari unslop oleh Damir Sokolovsky (github.com/heydamir/unslop, CC BY 4.0), dengan ide dari frontend-design (Anthropic, Apache 2.0), impeccable (Paul Bakaus, Apache 2.0) dan marketingskills (Corey Haines, MIT). Diubah dan diterjemahkan untuk kelas.`

export const HANDOUT_SKILLS: readonly HandoutSkill[] = [
  {
    id: "brief",
    step: "brief",
    name: "Brief enam baris",
    use: 'Isi semua kurung siku dengan fakta asli. Belum punya testimoni? Tulis "tidak ada".',
    text: `Nilai: [satu kalimat: buat siapa, mereka dapat apa, dan kenapa di sini, bukan di tempat lain]
Bisnis: [jual apa, di mana]
Pembeli: [siapa, umur berapa, kenapa mereka beli, biasanya buka link dari mana]
Tujuan: [satu aksi, misalnya pesan lewat WhatsApp], tulisan tombolnya: "[misalnya Pesan lewat WhatsApp]"
Fakta: [harga, jadwal atau jam buka, nomor WhatsApp atau link form, lokasi, testimoni asli atau "tidak ada"]
Feel: [3 kata sifat yang cocok dengan nilainya], jangan seperti [halaman atau gaya yang tidak mau ditiru]`,
  },
  {
    id: "landing-page",
    step: "build",
    name: "Landing page",
    use: "Salin seluruh isinya, lalu brief-mu, di pesan pertama. Atau download file-nya dan lampirkan. Di Lovable bisa juga diupload sebagai skill.",
    text: LANDING_PAGE_SKILL,
    downloadHref: SKILL_DOWNLOAD_PATH,
  },
  {
    id: "check",
    step: "check",
    name: "Cek di HP",
    use: 'Jawab ya atau tidak. Untuk tiap "tidak", minta satu perbaikan yang spesifik. Maksimal tiga.',
    text: `1. Dalam 5 detik, orang asing tahu ini jual apa dan buat siapa?
2. Tombol utama kelihatan tanpa scroll?
3. Cuma ada satu aksi utama, dan tulisan tombolnya kata kerja yang jelas?
4. Tombol yang sama muncul lagi di bawah, dengan tulisan yang sama?
5. Baca judul-judul bagiannya saja, ceritanya sudah nyambung?
6. Yang ditulis apa yang pembeli dapat, bukan cuma spesifikasi?
7. Tampilannya cocok dengan nilainya? Yang mewah nggak lucu, yang ceria nggak kaku.
8. Semua harga, angka dan testimoni asli, nggak ada yang dikarang AI?
9. Harganya tertulis, bukan "DM for price"?
10. Ada kontak yang beneran bisa dihubungi?
11. Kata-katanya seperti ngobrol sama teman: pendek, tanpa istilah, tanpa typo?

Perbaikan yang spesifik itu satu kalimat perintah, misalnya "Pindahkan harga ke bawah judul." Bukan "bikin lebih bagus".`,
  },
]

export function stepSkills(step: SkillStep): readonly HandoutSkill[] {
  return HANDOUT_SKILLS.filter((skill) => skill.step === step)
}
