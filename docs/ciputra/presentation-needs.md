# What the UC deck needs from the Kala and Rupa builds

The deck (`server/ciputra/slides.ts`) already tells the story. These are the real artefacts it points at. Slide numbers are the projector order (`NN / total` on each slide). Product, copy and style details for Kala are in [kala-keramik-brief.md](./kala-keramik-brief.md).

## 1. Kala Keramik: the page you build with AI

### 1.1 The page itself

- **A live URL** that opens on a phone. Slide 34 (demo poll, option B) and slide 35 (phone checklist) are shown live from it.
- **Sections in this order:** navbar, hero, tentang, testimoni, koleksi dan harga, CTA, footer. Slide 11 teaches exactly this order, so don't reorder.
- **One button, "Pesan lewat WhatsApp".** It sits in the navbar and the hero, and again in the CTA. Slide 20 says it appears three times with the same words.

### 1.2 Section screenshots (slides 13, 15, 17, 19, 21)

Desktop crops, **1600×1000**, WebP, saved over the placeholders in `public/ciputra/kala/`. Each one has to show what its slide says:

| File | Slide | What it must show |
| --- | --- | --- |
| `design-hero.webp` | 12 | Short headline that stops the scroll ("Dibentuk tangan. Dipakai tiap pagi."), a subheading saying what's sold, a real product photo that doesn't fill the whole screen, and the button |
| `design-tentang.webp` | 14 | Photo of hands at the wheel, one paragraph about Rani and the studio, and the Saturday workshop schedule |
| `design-testimoni.webp` | 16 | A quote with a name and context (when they took the workshop), plus one checkable number |
| `design-koleksi.webp` | 18 | Catalogue grid: photo, name and price under every product; the order still goes through one button |
| `design-cta.webp` | 20 | One closing line plus the same button as the hero |

If a crop isn't 1600×1000, tell me the size (or change `KALA_DESIGN` in `slides.ts`). If the real design makes a different decision, tell me and I'll update that slide's line.

### 1.3 Navbar and footer (slide 10)

Slide 10 draws a coded Kala navbar and footer. Send the final navbar links and footer lines (address, hours, contacts) so it matches your page. You don't need a screenshot for this one.

### 1.4 Behind the scenes (the "Bikin pakai AI" section)

These need to be what you actually did, because the slides present them as your process:

| Slide | Needed from the build session |
| --- | --- |
| 26 lazy prompt | Run "Bikinin website buat studio keramik." in the same tool, and keep the result open in a tab or take a screenshot. The speaker notes tell you to show it |
| 28 what I gathered | Confirm the four inputs you really used: brief, real content, photos, reference |
| 29 brief | The five lines you wrote (business, buyer, goal, facts, feel), if they differ from the slide |
| 30 photos | The photos you attached. The slide shows Gelas Pagi, Mangkuk Lumut and the workshop hands |
| 31 prompt | **The exact first message you sent** and **the AI's first reply** (the questions it asked). The slide shows a shortened version marked Brief / Isi asli / Referensi / Foto; I'll reword it to match yours |
| 32 tools | Which tool you built it in (Gemini Canvas, Lovable or Claude Design). The other two stay as alternatives |
| 33 demo poll | Two tabs ready: A is the lazy result, B is the final Kala page. Also one specific edit you made, e.g. "Pindahkan harga ke bawah foto produk" |
| notes | How many fix rounds it took to finish. The checklist says "maksimal tiga kali", so the number makes a good spoken point |

## 2. Rupa Konveksi: the flawed page for the quizzes (slides 22–24)

Rupa makes class T-shirts and event merch in Surabaya, minimum 24 pcs. It is a different brand from Kala, and it should look like a believable, generic AI template rather than a joke. Each quiz asks about specific mistakes, so **all of these must be visible**:

| Mistake | Asked on |
| --- | --- |
| Navbar with 7 links: Home, About, Services, Products, Gallery, Blog, Contact | 23 Q1 |
| Hero headline "Welcome to Rupa Konveksi", subheading "We provide the best quality for you" | 22 Q1 |
| No button in the hero; the only button is "Submit" at the very bottom | 21, 22 Q2 |
| Price section that only says "DM for price" | 22 Q3 |
| Testimonial "Pelayanannya sangat memuaskan!" signed only "Customer", with no photo of real T-shirts | 23 Q2 |
| Footer with only "© 2026 Rupa Konveksi. All rights reserved.", no address or contact | 23 Q3 |
| Spoken in the notes, not asked: "Kenapa Kami?" with three generic cards (Kualitas Terbaik, Cepat, Terpercaya) and a grey gallery with no real product photos | 23 notes |

**Export:** one full-page **phone** screenshot (390px wide, at 2× = 780px wide, full height) to `public/ciputra/rupa/page.webp`. On the projector it sits in a tall, narrow column next to the questions, so a phone layout fits better than desktop. Once it exists, I'll swap the coded mock on slides 22–24 for the image. Until then, the coded mock already shows every mistake above.

## 3. Already in place

- Product and studio photos: `public/ciputra/kala/*.webp` (Unsplash stand-ins, credits in `CREDITS.md`)
- Style reference values read from snedkernesefteraarsudstilling.dk: see the brief
- Hairline figures fixed (`public/ciputra/hairline/story.js` restored)
