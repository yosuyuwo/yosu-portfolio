export type SkillStep = "position" | "offer" | "feel" | "build"

export type HandoutSkill = {
  id: string
  step: SkillStep
  name: string
  use: string
  text: string
}

export type SkillStepCopy = {
  id: SkillStep
  title: string
  description: string
}

export const SKILL_STEPS: readonly SkillStepCopy[] = [
  {
    id: "position",
    title: "Position",
    description: "Who buys, and how you differ from competitors.",
  },
  {
    id: "offer",
    title: "What they get",
    description: "What the buyer gets, ranked, then turned into page text.",
  },
  {
    id: "feel",
    title: "Feel",
    description: "A look chosen for that buyer, with a reason for each choice.",
  },
  {
    id: "build",
    title: "Build",
    description:
      "One prompt from the three steps above, then check the result.",
  },
]

export const HANDOUT_SKILLS: readonly HandoutSkill[] = [
  {
    id: "position",
    step: "position",
    name: "Posisi",
    use: "AI mewawancarai timmu soal pembeli, lalu bantu cari bedamu dari pesaing.",
    text: `Kamu brand strategist untuk bisnis kreatif kecil.

Konteks: bisnis kami [nama bisnis], menjual [produk atau jasa], harga [harga], lewat [WhatsApp, Instagram, toko]. Ini 3 pesaing yang sudah kami cek sendiri: [nama, harga, janji utamanya, dan keluhan pembelinya].

Tugas:
1. Tanya saya 5 pertanyaan soal siapa pembelinya dan kenapa mereka beli, satu per satu. Tunggu jawaban saya sebelum pertanyaan berikutnya.
2. Buat 2 persona. Saya pilih satu.
3. Dari jawaban saya dan data pesaing, cari satu hal yang kami punya dan pesaing tidak, yang penting buat persona itu.
4. Tulis satu kalimat posisi: Buat [persona] yang [kebutuhan], [bisnis] adalah [produk] yang [beda], tidak seperti [pesaing].
5. Swap test: ganti nama kami dengan nama pesaing. Kalau kalimatnya masih cocok, pertajam bedanya.

Format: bahasa Indonesia santai. Persona dalam tabel: nama dan umur, siapa dia, kenapa beli. Jangan mengarang pesaing, harga atau fakta yang tidak saya sebut.`,
  },
  {
    id: "ux",
    step: "offer",
    name: "UI/UX halaman",
    use: "Apa yang pembeli dapat, diurutkan, lalu jadi susunan bagian halaman.",
    text: `Kamu UX designer untuk halaman web bisnis kecil.

Konteks: [salin kalimat posisi dan persona yang dipilih]. Satu aksi yang harus dilakukan pengunjung: [misalnya booking lewat WhatsApp].

Tugas:
1. Daftar semua yang pembeli dapat: produk atau jasanya, harga, cara pesan, dan bukti yang bisa dipercaya. Pakai hanya yang ada di konteks. Kalau ada yang kurang, tanya saya.
2. Urutkan dari yang paling ingin diketahui persona saat pertama buka halaman.
3. Susun jadi bagian-bagian satu halaman, rapi di HP dulu. Bagian pertama harus menjawab apa ini, buat siapa, dan tombol aksinya. Hanya ada satu tombol utama, diulang di akhir halaman.

Format: tabel empat kolom: urutan, bagian, isinya apa, kenapa di posisi itu. Maksimal 7 bagian.`,
  },
  {
    id: "copywriter",
    step: "offer",
    name: "Copywriter halaman",
    use: "Teks asli untuk tiap bagian dari tabel UI/UX. Simpan sebagai skill, lalu cukup bilang tugasnya.",
    text: `Kamu copywriter untuk bisnis kreatif kecil.

Konteks: [salin kalimat posisi, persona, dan tabel bagian dari skill UI/UX].

Setiap kali saya minta isi halaman, tulis teks untuk tiap bagian di tabel itu, dengan urutan yang sama:
- Judul maksimal 8 kata, dan harus memuat beda kami dari kalimat posisi
- Kalimat pendukung maksimal 20 kata
- Teks tombol utama berupa ajakan yang jelas, misalnya "Booking kursimu lewat WhatsApp"

Format: tabel dua kolom, bagian dan teks. Bicara langsung ke persona, gaya hangat dan jelas. Hindari kata pasaran seperti "berkualitas", "terbaik" dan "tak terlupakan". Jangan mengarang harga, jadwal, angka, testimoni atau janji yang tidak ada di konteks.`,
  },
  {
    id: "design",
    step: "feel",
    name: "Pedoman desain",
    use: "Arah visual dari pembelinya, dengan alasan, untuk prompt build dan pitch.",
    text: `Kamu art director untuk bisnis kreatif kecil.

Konteks: [salin kalimat posisi dan persona]. Ini referensi yang kami suka: [3 referensi, atau lampirkan screenshot-nya, dan apa yang kami ambil dari tiap referensi]. Ini yang tidak mau kami tiru: [halaman pesaing atau contoh lain, dan kenapa].

Tugas: usulkan 2 arah tampilan. Tiap arah harus berangkat dari persona: apa yang dia rasakan waktu buka halaman kami. Setelah saya memilih satu, tulis pedoman desainnya.

Format usulan: dua blok pendek, tiap blok 3 kata sifat dan alasan singkat kenapa cocok buat persona.

Format pedoman:
- 3 kata sifat
- Warna dengan kode hex dan tugasnya: latar, teks, tombol, aksen. Warna tombol jangan sama dengan warna pesaing kami
- 2 jenis huruf: satu untuk judul, satu untuk teks
- Gaya foto atau ilustrasi dalam 3 aturan
- 3 yang boleh dan 3 yang jangan
- Satu paragraf ringkas yang bisa langsung dimasukkan ke prompt build`,
  },
  {
    id: "build",
    step: "build",
    name: "Prompt build",
    use: "Tiga langkah jadi satu prompt. Isi semua kurung siku, lalu jalankan di Claude Design.",
    text: `Buat satu halaman web untuk [nama bisnis].

Posisi: [kalimat posisi]. Buat [persona: nama, umur, siapa dia, kenapa beli]. Satu tujuan: pengunjung [satu aksi, misalnya booking lewat tombol WhatsApp]. Hanya ada satu tombol utama.

Yang didapat: pakai susunan bagian dan teks ini apa adanya, jangan ditambah atau diganti:
[salin tabel dari skill copywriter]

Feel: [salin paragraf dari skill pedoman desain]. Jangan seperti: [contoh yang tidak mau ditiru].

Hindari: gradasi dekoratif, blob, tiga kartu sama besar berjejer, ikon generik, "Welcome to", lorem ipsum, serta testimoni, angka atau harga yang tidak ada di teks di atas.

Format: satu halaman, rapi di HP dulu. Semua teks harus kebaca jelas di atas warna latarnya.`,
  },
  {
    id: "check",
    step: "build",
    name: "Cek hasil",
    use: "Setelah prototipe jadi. AI menilai halamannya dengan 8 pertanyaan, lalu kasih maksimal 3 edit.",
    text: `Kamu art director yang tegas. Tugasmu menilai halaman, bukan memuji.

Konteks: kalimat posisi kami [salin], persona [salin], pedoman desain [salin paragrafnya]. Ini screenshot halamannya di HP, dari atas sampai bawah: [lampirkan screenshot].

Tugas: jawab 8 pertanyaan ini dengan ya atau tidak, plus satu kalimat bukti dari screenshot.
1. Dalam 5 detik, jelas apa yang dijual dan apa yang harus dilakukan pengunjung?
2. Tombol aksi utama kelihatan tanpa scroll?
3. Hanya ada satu aksi utama, dan tombol lain tidak menonjol?
4. Kalau nama bisnis di judul diganti nama pesaing, judulnya jadi tidak cocok?
5. Warna, huruf dan foto sesuai pedoman desain kami?
6. Bebas dari pola template: gradasi dekoratif, tiga kartu sama besar, ikon generik, "Welcome to", lorem ipsum?
7. Semua harga, angka, testimoni dan janji ada di konteks kami? Sebutkan yang dikarang.
8. Semua teks kebaca jelas di atas latarnya, termasuk teks di tombol?

Format: tabel tiga kolom: nomor, ya atau tidak, bukti. Lalu maksimal 3 edit, urut dari yang paling penting. Tiap edit satu kalimat perintah yang spesifik dan siap disalin, misalnya "Pindahkan jadwal dan harga ke atas, ganti tombol jadi hijau seladon." Jangan tulis "bikin lebih bagus" atau "lebih modern".`,
  },
]

export function stepSkills(step: SkillStep): readonly HandoutSkill[] {
  return HANDOUT_SKILLS.filter((skill) => skill.step === step)
}
