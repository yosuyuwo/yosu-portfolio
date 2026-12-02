# Kala Keramik: demo brief

The case the UC deck (`server/ciputra/slides.ts`) builds in front of the class. It's a fictional studio. Design the page from this, then export each section to the paths at the end so the example slides show it.

## Business

- **Kala Keramik**: a small ceramics studio in Surabaya, started by Rani in her garage in 2022.
- **Sells:** handmade stoneware tableware.
- **Runs:** a wheel workshop every Saturday, 10.00–13.00, Rp350 ribu, 8 seats.
- **How the two fit:** the workshop is the credibility for the products. People can come and see (or try) how each piece is made, so they trust it's really handmade.
- **Buyer:** young working people who like handmade things.
- **One goal:** order on WhatsApp. Product orders and workshop seats both go through the same button, **"Pesan lewat WhatsApp"**.
- **Feel:** calm, tidy, handmade. Not busy.

## Story (deck slides 4–8)

- **Before:** Kala sells through Instagram, with one link in the bio. Every order goes to Rani's WhatsApp.
- **One night:** a buyer shares a video of Gelas Pagi, and by morning there are about a hundred DMs asking the same things: is it really handmade, how much, can it ship out of town, are there workshop seats, how do I order.
- **The cost:** Rani answers one by one, the Saturday class doesn't fill, and people who doubt but don't ask go to another shop.
- **The answer:** one page that does both jobs. The company profile part (Rani, the studio, the workshop, testimonials) earns trust, and the landing page part (prices, FAQ, one WhatsApp button) gets the order.

## Products

| Name          | What                                     | Price      | Photo                                 |
| ------------- | ---------------------------------------- | ---------- | ------------------------------------- |
| Gelas Pagi    | Speckled green stoneware tumbler, 300 ml | Rp165 ribu | `public/ciputra/kala/gelas-pagi.webp` |
| Mug Senja     | White mug with handle                    | Rp185 ribu | `mug-senja.webp`                      |
| Mangkuk Lumut | Pale green glaze, brown rim              | Rp210 ribu | `mangkuk-lumut.webp`                  |
| Piring Tepi   | 24 cm plate, brown rim                   | Rp195 ribu | `piring-tepi.webp`                    |
| Botol Bunga   | Glazed bottle vases                      | Rp240 ribu | `botol-bunga.webp`                    |

Process and studio photos: `workshop-putar.webp`, `workshop-tangan.webp`, `workshop-meja.webp`, `rak-studio.webp`. Every photo is a free Unsplash stand-in; credits are in `public/ciputra/kala/CREDITS.md`.

## Sections (the order the slides teach)

1. **Navbar:** "Kala Keramik" on the left · Koleksi · Workshop · "Pesan lewat WhatsApp" on the right.
2. **Hero:** headline "Dibentuk tangan. Dipakai tiap pagi."; subheading "Gelas, mangkuk dan piring stoneware dari studio kecil di Surabaya."; photo of Gelas Pagi; the button.
3. **Tentang:** a photo of hands at the wheel, one paragraph about Rani and the studio, and the Saturday workshop schedule ("Tiap Sabtu, meja yang sama dipakai buat kelas.").
4. **Testimoni:** "Gelasnya berat dan hangat, beda sama gelas pabrik." from Sarah, 24, who took the March workshop; "120 orang sudah ikut kelas Sabtu." (Both are fictional for the demo.)
5. **Koleksi dan harga:** a catalogue grid with a photo, name and price per piece. Add an FAQ: "Aman buat microwave?", "Bisa kirim ke luar kota?"
6. **CTA:** one line plus the same button as the hero.
7. **Footer:** Jl. Raya Darmo 112, Surabaya · Workshop Sabtu 10.00–13.00 · WhatsApp · Instagram · "Kala Keramik".

## Style reference: snedkernesefteraarsudstilling.dk

These values were read from the site's CSS (`/assets/css/0.styles.86973b18.css`).

- **Colour:** white `#fff` background, black `#000` text, grey `#757575` for secondary text and captions, light grey rules `#cccfd2`. No accent colour.
- **Type:** Helvetica Now Text, Light for headings and Regular for body (fallback Helvetica, Arial).
  - Headings are small and tight: h1 about 42px, `letter-spacing: -0.065em`, `line-height: 1.1`.
  - h2 about 35px at `-0.045em`.
  - Body 20–24px at `-0.03em`, `line-height: 1.2`.
  - Small text 17px at `-0.02em`.
  - Almost nothing is uppercase.
- **Layout:** a catalogue grid. Each object is a plain, uncropped-looking image cell with a fixed row height and the title in body size underneath, then the maker in grey. Lots of white space and no cards, shadows or corner radius. The header is sticky.
- **Mood:** quiet, editorial, museum-like.

## Design exports for the deck

Replace these placeholders with screenshots of your design at 1600×1000 (or update the sizes in `KALA_DESIGN` in `slides.ts`):

- `public/ciputra/kala/design-hero.webp`: slide "Kala Keramik: judul yang bikin berhenti, foto produk asli"
- `design-tentang.webp`: "Kala Keramik: studio dan workshop jadi buktinya"
- `design-testimoni.webp`: "Kala Keramik: kutipan, orangnya, angkanya"
- `design-koleksi.webp`: "Kala Keramik: tiap produk ada foto, nama, harga"
- `design-cta.webp`: "Kala Keramik: satu ajakan di akhir halaman"
