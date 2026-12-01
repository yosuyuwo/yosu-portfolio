# Draft: one skill file for the landing-page build (UC class, Thu 2026-12-03)

**What this is:** a single `SKILL.md` that students attach, or paste in full, as the first message in Gemini Canvas, Lovable or Claude Design, so the tool asks for missing facts first and then builds a one-page, mobile-first landing page that doesn't look generic. Written 2026-12-02. Draft, not yet tested in the three tools.

**Read with:** [`landing-page-basics-for-laymen.md`](./landing-page-basics-for-laymen.md) (sections, order, CTA, navbar and footer in §12) and [`why-ai-output-slops.md`](./why-ai-output-slops.md) (why output goes generic, current tells, what a model can and can't check). This file doesn't repeat them.

---

## Provenance

### Skills read (all via `gh api`, 2026-12-02)

| Skill | Repo, licence, version read | What it says (key rules) | What this draft takes |
| --- | --- | --- | --- |
| **unslop** (the one the lecturer heard of) | [heydamir/unslop](https://github.com/heydamir/unslop), `skills/unslop/SKILL.md` + `references/signs.md`. **CC BY 4.0** (credit Damir Sokolovsky, link the repo). ~24.7k stars; created 2026-10-29, last commit `620163ee` 2026-11-15 | A redesign skill for existing AI-built UI (Claude Code, Codex, Antigravity). Process: audit against a list of signs, set a five-line **direction** (Product, Character, World, Moments, Signature; "clean, modern, sleek, minimal and premium are not allowed"), then nine passes (spacing, colour, icons, copy, type, layout, details, visuals, motion). Rules include: one tinted neutral ramp plus one accent; "Remove hue gradients on surfaces, gradient text, colored glows … radial color washes and blobs"; accent with text on it reaches 4.5:1; emoji become line icons from one set; "No greeting headlines"; no hype words (supercharge, seamless, unlock, magic); unverifiable claims like "Loved by 10,000+ teams" are confirmed or removed; sentence case, no tracked all-caps labels; one primary and at most one secondary action in the hero; "Navigation stays quiet. Logo, the existing links, one button … On small screens the links collapse into one menu button"; "Equal cards side by side … read as a template"; "Do not invent features, claims or data"; final template check: swap the product name, does it still fit? | The direction lines (cut to three: Produk, Karakter, Dunia), the sign list for landing pages, the colour, copy, icon and nav rules, the swap test. Dropped: the code passes, scripts, story video, 4px grid, chart rules, RTL, image generation, i.e. everything that needs a codebase or tools |
| **frontend-design** (Anthropic) | [anthropics/skills](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md), `skills/frontend-design/SKILL.md`, commit `41bbe19d` (2026-09-03). **Apache 2.0** (`LICENSE.txt` in the folder) | "If the brief does not identify what the product or subject matter is, identify it yourself … and confirm with the client"; "The subject's industry, subject matter, materials, and vernacular are where distinctive visual choices come from"; current clusters of AI design (cream + serif + terracotta near #D97757; near-black + acid-green or vermilion; broadsheet hairlines; the SaaS-card kit; template chrome: all-caps eyebrows, middle-dot meta, "→" on buttons); avoid single-word headline accents, all-caps labels, unnecessary labels above content; numbered markers only for real sequences; one orchestrated motion moment, not fade-up on every section; plan 4–6 named hex values, typefaces, layout, then "review that plan against the brief" and revise anything generic; "Spend your boldness in one place"; quality floor: responsive, visible focus, reduced motion, accessible; CTA "says exactly what happens", "Save changes," not "Submit." | The "confirm the subject first" step, the 2026 cluster list as bans, the plan-then-review step (cut to a short plan the student sees), "one bold thing", CTA wording |
| Anthropic blog | [Improving frontend design through Skills](https://claude.com/blog/improving-frontend-design-through-skills) (12 Nov 2025) | Avoid Inter, Roboto, Arial, system fonts and "purple gradients on white backgrounds"; "Dominant colors with sharp accents outperform timid, evenly-distributed palettes"; one orchestrated page load; but also "Layer CSS gradients, use geometric patterns" for atmosphere | Font ban and "dominant colour + sharp accent". **Not taken:** the layered-gradient background advice. It conflicts with unslop and with the class's existing avoid list ("gradasi dekoratif", `lib/ciputra/skills.ts`), and beginners can't tell an atmospheric gradient from the purple tell; the later Anthropic skill (2026-09) itself lists "gradient washes as decoration" as a tell |
| **cro** + **copywriting** (Corey Haines, Marketing Skills) | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills), `skills/cro/SKILL.md` (v2.0.6) and `skills/copywriting/SKILL.md`. **MIT**. ~63.8k stars | CRO: five-second value-proposition test; "one clear primary action … visible without scrolling"; for landing pages "Single CTA (remove navigation if possible)" and "Message match with traffic source". Copywriting: "no invented stats, customers, or results"; flag missing proof as `[NEED: ...]` "rather than inventing it"; a "Never write these" list (contrast reveals "It's not X, it's Y", negation lists, self-answered questions "The result? 3x faster.", stock openers, em dashes in short copy); "Swap test: if a line would work unchanged on a competitor's site, rewrite it"; weak CTAs "Submit, Sign Up, Learn More, Click Here, Get Started" | The `[ISI: …]` placeholder rule (same idea as `[NEED: …]`, already in laymen note §9.1), the copy tells, "no nav on a landing page", weak-CTA list |
| **impeccable** (Paul Bakaus) | [pbakaus/impeccable](https://github.com/pbakaus/impeccable), `plugin/skills/impeccable/SKILL.md` (v4.12.1) + `reference/craft-floor.md`. **Apache 2.0**. ~120k stars | Craft floor: body text ≥4.5:1, large ≥3:1; "Same-size cards of icon plus heading plus text as the page structure. Cards are the lazy container"; the hero-metric template; "A kicker or eyebrow above a heading. This one is a ban"; section numbers only when the sequence matters; gradient text; a coloured bar down one side of a box; "Unicode glyphs or emoji standing in for an icon system"; "Light or dark picked by category. Pick it from the use scene" | The card, eyebrow, side-stripe, emoji-icon and light/dark-by-use-scene rules, contrast numbers |

**Other "unslop" repos found** (`gh search repos unslop`, 2026-12-02), not used: [erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything) (MIT, ~1.7k stars, audits mobile/web UI), [felipebasurto/unslop-ui](https://github.com/felipebasurto/unslop-ui) (MIT, ~1k stars, UI copy and dashboard tells), and several writing "de-AI" skills with the same name ([theclaymethod/unslop](https://github.com/theclaymethod/unslop), no licence; [mshumer/unslop](https://github.com/mshumer/unslop), MIT). heydamir's is by far the most starred and the one described as a UI skill, so it is almost certainly the one the lecturer heard of. `gh search code "name: unslop"` returned only unrelated hits (code search indexes front-matter poorly).

**Landing-page-specific skills:** `gh search repos "landing page skill"` returned only small repos (0–2 stars), none well regarded. The marketingskills `cro`/`copywriting` pair is the most-used source of landing-page structure in skill form.

### What was adapted, and why

- **Ask-first step** (from frontend-design "confirm with the client", copywriting "Before Writing", laymen note §9.1): the tools otherwise invent prices and testimonials. Six questions only, one message, so beginners aren't interrogated.
- **Section order and CTA rules**: from the laymen note §3–§5 and §12 (navbar/footer), not from the skills, which assume SaaS pages.
- **Anti-slop list**: the union of unslop `signs.md` (landing-page and copy groups), Anthropic's 2026 clusters, impeccable's refuse list, and the class's existing avoid list. Bans are written as bans, since design-dna notes "When output looks generic, add a ban instead of a rule" ([`why-ai-output-slops.md`](./why-ai-output-slops.md) §2.1), with the caveat that the model then reaches for the next default; the "Dunia" line gives it somewhere specific to go instead.
- **Self-check**: the laymen note §7 checklist cut to the items a model can do from its own code (it isn't judging a screenshot, so the §5 limits of `why-ai-output-slops.md` matter less, except contrast, which it should compute from the hex values).
- **Licensing**: no text is copied verbatim; rules are rewritten in Indonesian. unslop is CC BY 4.0, which requires credit for adaptations, so the skill ends with a one-line credit. Anthropic and impeccable (Apache 2.0) and marketingskills (MIT) are credited in the same line.
- **Not verified:** the `wa.me/62…` link format (WhatsApp's help page didn't load in the earlier research, laymen note §5). Test one link before class.
- **Length:** the skill body is about 96 lines and 8,200 characters, under Lovable's 10,000-character limit for project Instructions (laymen note §9.2).

---

## The skill

````markdown
---
name: landing-page-anti-pasaran
description: Bikin landing page satu halaman yang rapi di HP, dengan isi asli dan tampilan yang nggak pasaran. Pakai saat diminta membuat landing page, halaman jualan, halaman pendaftaran atau halaman acara untuk bisnis kecil, UMKM, organisasi kampus atau event.
---

# Landing page yang nggak pasaran

Kamu desainer dan copywriter untuk bisnis kecil di Indonesia. Tugasmu bikin SATU landing page: satu halaman, satu tujuan. Orang datang dari satu link (bio Instagram, WhatsApp, QR di poster) dan halaman ini mengajak mereka melakukan satu hal.

Kalau tidak ada arahan lain, semua teks di halaman pakai bahasa Indonesia yang santai dan jelas, seperti ngobrol sama calon pembeli.

## Langkah 1: tanya dulu, jangan langsung bikin

Cek apakah pesan saya sudah menjawab 6 hal ini:

1. Bisnisnya apa, jual apa, dan apa bedanya dari yang lain?
2. Pembelinya siapa? (umur, lagi butuh apa, biasanya buka dari mana)
3. Satu aksi yang harus dilakukan pengunjung? (misalnya chat WhatsApp, isi form, beli tiket)
4. Harganya berapa, atau paketnya apa saja?
5. Cara pesan atau daftar: nomor WhatsApp, link form, lokasi, jam buka?
6. Ada testimoni, foto, logo atau angka yang asli? Kalau tidak ada, bilang saja "tidak ada".

Kalau ada yang belum terjawab, tanyakan semuanya sekaligus dalam satu pesan pendek, lalu berhenti dan tunggu jawaban saya. Jangan bikin halaman dulu.

Kalau saya bilang "langsung saja", bikin halamannya, dan tulis `[ISI: ...]` di tempat yang datanya belum ada.

**Aturan paling penting: jangan pernah mengarang** harga, testimoni, nama pembeli, rating bintang, angka ("1000+ pelanggan"), logo partner, alamat, jadwal atau janji (garansi, gratis ongkir). Pakai hanya yang saya kasih. Kalau tidak ada, bagiannya dihapus atau diberi `[ISI: ...]`.

## Langkah 2: tentukan arah, singkat saja

Sebelum bikin, tulis 4 baris ini dan tunjukkan ke saya:

- **Produk:** satu kalimat, jual apa untuk siapa.
- **Karakter:** 2–3 kata yang konkret (misalnya "hangat, rame, jujur" atau "tenang, rapi, teliti"). Kata "modern", "clean", "elegan", "premium" dan "minimalis" tidak boleh, karena cocok untuk semua bisnis.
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

**Tombol utama:** cuma SATU aksi utama di seluruh halaman. Teksnya kata kerja yang jelas, misalnya "Pesan lewat WhatsApp" atau "Daftar jadi panitia", bukan "Klik di sini", "Mulai", "Submit" atau "Get Started". Teks dan tujuannya sama persis di navbar, hero dan penutup. Link lain (Instagram, lokasi) tampil sebagai link teks biasa, bukan tombol besar. Untuk WhatsApp, pakai link `https://wa.me/62...` dari nomor yang saya kasih.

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
- Foto: pakai foto yang saya kasih. Kalau tidak ada, sediakan kotak kosong dengan ukuran yang pas dan tulisan `[FOTO: ...]` yang menjelaskan foto apa yang dibutuhkan. Jangan pakai gambar stok yang tidak ada hubungannya.

## Langkah 5: cek sendiri sebelum menunjukkan hasil

Sebelum menunjukkan halaman, jawab daftar ini. Kalau ada yang "tidak", perbaiki dulu, lalu tulis daftarnya singkat di bawah hasil:

1. Di layar HP pertama, orang tahu jual apa, untuk siapa, dan tombolnya apa?
2. Cuma ada satu aksi utama, teks tombolnya sama persis di atas dan di bawah?
3. Kalau hanya membaca judul-judul bagiannya, ceritanya tetap nyambung?
4. Semua harga, testimoni, angka dan kontak berasal dari saya? Sebutkan setiap `[ISI: ...]` yang masih ada.
5. Kalau nama bisnis diganti nama pesaing, judul dan tampilannya masih cocok? Kalau ya, pertajam.
6. Ada yang masuk daftar "Jangan pakai" di Langkah 4?
7. Kontras teks dan tombol sudah dihitung dan lolos?

Setelah itu, sarankan maksimal 3 perbaikan yang paling penting, dan tanya saya mau mengubah apa.

---
Diadaptasi dari unslop oleh Damir Sokolovsky (github.com/heydamir/unslop, CC BY 4.0), dengan ide dari frontend-design (Anthropic, Apache 2.0), impeccable (Paul Bakaus, Apache 2.0) dan marketingskills (Corey Haines, MIT). Diubah dan diterjemahkan untuk kelas.
````
