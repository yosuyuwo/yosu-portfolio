# Research: Telling the first section and the AI section as Kala Keramik's story

**Question:** The owner asked: "Can you change the flow of the first section? We need to use Storytelling in this. We can use Kala Keramik as the actor. Then we tell the problem which company profile is the solution. Keep slide 8 to 24. Then we can use storytelling too for bikin pakai AI section if we can." Which story structure fits a single class for lay beginners, what should slides 1–7 become with Kala as the protagonist, how do they hand off to the untouched slides 8–24, and can the "Bikin pakai AI" section (slides 25–35) be told as a story too?

**Written:** 2026-12-02, for the UC session on Thu 2026-12-03. The slides are in Indonesian. This note does not change any slide. It proposes changes for the owner to approve.

**How to read this:** §1 maps the deck as it stands. §2 compares story frameworks from their own sources. §3 says which one to use and why. §4 sorts Kala facts from assumptions. §5 and §6 are the slide-by-slide proposals, with draft copy. §7 lists open questions. Lines marked _synthesis_ are my judgement, not a source's. Draft copy follows the owner's rules: no "tempel", no "Contoh: …" titles, no eyebrow labels, no explaining in the copy why the deck is built this way, and no borrowed voice from any reference. Companion notes: [`company-profile-vs-landing-page.md`](./company-profile-vs-landing-page.md) (cited as "compro §X"), [`landing-page-basics-for-laymen.md`](./landing-page-basics-for-laymen.md) ("basics §X") and [`engaging-slide-structure.md`](./engaging-slide-structure.md) ("engaging §X"), which already covers Duarte and the narrative meta-analysis in brief.

---

## TL;DR

1. **The framework:** use **Kenn Adams's Story Spine** for the beats ("Once upon a time… Every day… But one day… Because of that… Until finally… And ever since then"). Adams built it as an outlining tool for students ([NPR/WUNC, 23 Jun 2026](https://www.wunc.org/2026-06-23/meet-the-creator-of-the-story-spine-an-8-sentence-tool-to-create-and-analyze-stories)). Use **Donald Miller's StoryBrand roles** as the lens: Rani is the hero, the page is the plan, "Pesan lewat WhatsApp" is the call to action ([Miller, Business Made Simple, 2024](https://resources.businessmadesimple.com/the-framework-that-makes-marketing-easy)). For the AI section, Duarte's "what is / what could be" contrast already matches the lazy-prompt vs full-brief slides ([Duarte, 2024](https://www.duarte.com/blog/move-presentation-audience-with-story-techniques-in-presentations/)).
2. **Section 1, recommended:** keep the count at **7 slides**, so slides 8–24 keep their numbers. Slides 1–3 (title, about me, agenda) stay. Slides 4–7 become four story slides: **Rani's garage (cover) → Kala's everyday → the same DM questions every day → "Kala butuh yang mana?" quiz**. The quiz reveal is the resolution: one page that introduces Rani first and then offers one WhatsApp button. Slide 8 ("Tiga bagian besar") then opens that page up.
3. **The seam into slide 8:** slide 7's reveal ends on Rani's one page. Slide 8's navbar band already reads "Kala Keramik · Pesan lewat WhatsApp", and slide 10's visitor questions repeat slide 6's DMs word for word, so the kept slides close the story's loop without any edits.
4. **Sambal Nawang drops out.** Its quiz moves to Kala. Rupa Konveksi (slides 21–23) remains the case for applying the idea to a second business.
5. **AI section:** storytelling fits, and **no slides need adding or removing**. The section is already a before/after ("first try → why it failed → what I gathered → second try → the result → check"). The proposal is new titles and leads that cast it as "saya membantu Rani", and keeps "saya" as the builder because the owner really did the build (`docs/ciputra/presentation-needs.md` §1.4).

---

## 1. The deck as it stands (working tree, 2026-12-02)

Slide numbers follow the projector counter (`NN / total`, 1-based, from `slide-stage.tsx` and `deck-controls.tsx`). They match the numbers in `docs/ciputra/presentation-needs.md`.

| #     | id                                          | What it does                                                                                                      | Zone                          |
| ----- | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| 1     | `title`                                     | Title, presenter, "rak" figure; logistics in notes (log in)                                                       | **First section** (to change) |
| 2     | `about-me`                                  | Presenter credibility                                                                                             | First section                 |
| 3     | `agenda`                                    | Three parts; notes trigger the team-creation timer                                                                | First section                 |
| 4     | `part-landing-page`                         | Cover "Company profile"                                                                                           | First section                 |
| 5     | `profile-vs-landing`                        | Defines company profile vs landing page; callout "mostly menggabungkan keduanya"                                  | First section                 |
| 6     | `quiz-nawang`                               | **First quiz** (notes explain quiz rules); Sambal Nawang case                                                     | First section                 |
| 7     | `case-kala`                                 | Introduces Kala: koleksi, workshop, "halamannya"                                                                  | First section                 |
| 8–10  | `structure`, `navbar-footer`, `main-order`  | Navbar/main/footer; the visitor's questions                                                                       | **Keep**                      |
| 11–20 | `hero` … `cta-example`                      | Each section, then the Kala design for it                                                                         | **Keep**                      |
| 21–23 | `quiz-cta`, `quiz-sections`, `quiz-missing` | Rupa Konveksi quizzes                                                                                             | **Keep**                      |
| 24    | `part-build`                                | Cover "Bikin pakai AI": "Di balik halaman Kala Keramik: apa yang saya kumpulkan, lalu apa yang saya kirim ke AI." | **Keep**                      |
| 25–35 | `poll-ai-tools` … `questions`               | The "Bikin pakai AI" section                                                                                      | **AI section** (story pass)   |
| 36–40 | `part-hackathon` … `happy-building`         | Mini hackathon                                                                                                    | Out of scope                  |

Two things in the kept slides depend on the first section (_synthesis, from reading the notes_):

- **Quiz rules.** `quiz-cta` (21) notes say "Ingatkan lagi: satu jawaban per tim", which assumes the first quiz explained the rules. Whatever replaces slide 6 or 7 must carry that explanation in its notes.
- **The DM callback.** `price-faq` (17) notes say "Sambungkan ke polling tadi: pertanyaan DM yang paling sering itu yang dijawab di sini." Today that points at the Nawang quiz notes. In the new flow it points at Kala's DM slide, which makes the callback stronger.

---

## 2. Story frameworks, from their owners

| Framework                                                | What its owner says                                                                                                                                                                                                                                                                                                                                          | Source                                                                                                                                                                                                                                | Fit for a one-session class of lay beginners                                                                                                                                                                                                |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Story Spine** (Kenn Adams)                             | Eight sentence starters: "once upon a time", "every day", "but one day", "because of that" (three times), "until finally", "and ever since then". Adams calls it "an eight-sentence exercise" that he made because he needed "some type of tool for the kids to use in order to outline their work". The result is "condensed versions of a well-told story" | Interview with Adams, NPR, [WUNC copy](https://www.wunc.org/2026-06-23/meet-the-creator-of-the-story-spine-an-8-sentence-tool-to-create-and-analyze-stories), 23 Jun 2026 (Ozug, Detrow, Hardymon)                                    | **High.** Built for teaching, one beat per sentence, so it maps onto one beat per slide. Often credited to Pixar online; per the interview it is Adams's improv tool. Credit Adams, not Pixar                                               |
| **StoryBrand SB7** (Donald Miller)                       | "A Character / Has a Problem / And Meets a Guide / Who Gives Them a Plan / And Calls Them to Action / That Helps Them Avoid Failure / And Ends in a Success." "Customers aren't looking for a hero. They're looking for a guide."                                                                                                                            | Miller, ["Create a Brand Message That Converts With the StoryBrand Framework"](https://resources.businessmadesimple.com/the-framework-that-makes-marketing-easy), Business Made Simple, 19 Apr 2024 (© Donald Miller Words, LLC)      | **High as a lens, low as a slide outline.** It is a marketing-message framework, not a lesson structure. But its roles fit this case exactly: a small business, a page, one CTA. "Avoid failure" fits the visitor who leaves without asking |
| **"What is / what could be / new bliss"** (Nancy Duarte) | Step 1: state "what everyone knows to be true". Step 2: "introduce 'what could be'", where the audience feels "a heightened sense of cathartic tension". Step 3, new bliss: "your picture of the world with your idea adopted". "You're making your audience the hero of your presentation"                                                                  | Duarte, ["How to move presentation audiences with structure and story"](https://www.duarte.com/blog/move-presentation-audience-with-story-techniques-in-presentations/), 19 Sep 2024 (first published 21 Feb 2018)                    | **Medium.** It is built for persuasion, and the audience is the hero, whereas here a character is. It is a strong fit for the AI section's before/after                                                                                     |
| **Case narrative** (teaching-centre guidance)            | A case "begins with an exposition that introduces the problem and the protagonist and launches the action", then "escalates, with complications … constraining the protagonist's choices", until "the protagonist must decide on a solution"                                                                                                                 | UNSW Teaching, [Case studies](https://www.teaching.unsw.edu.au/case-studies), quoting Hatcher et al. (2018), p. 279 (original not read)                                                                                               | **High.** It is the teaching-world version of the same arc, and it puts a decision in the audience's hands. That matches turning the quiz into Kala's decision                                                                              |
| **Made to Stick, "Stories"** (Chip & Dan Heath)          | Six traits of sticky ideas. The commonly cited list is Simple, Unexpected, Concrete, Credible, Emotional, Stories                                                                                                                                                                                                                                            | The Heath brothers' [book page](https://heathbrothers.com/books/made-to-stick/) says sticky messages "draw their power from the same six traits" **but does not list them**. The list itself comes only from secondary summaries here | **Not relied on.** I could not check the six traits on the authors' own page, so I use it for no claim                                                                                                                                      |

**Evidence that story helps, and its limit:** a meta-analysis of more than 33,000 participants found "stories were more easily understood and better recalled than essays" (average Hedges' g = .55). The authors warn that this "should not be interpreted as a suggestion to force all information into a narrative form" ([Mar, Li, Nguyen & Ta 2021, _Psychonomic Bulletin & Review_](https://pmc.ncbi.nlm.nih.gov/articles/PMC8219577); also engaging §1). _Synthesis:_ the owner's split already respects that limit. Story frames the problem and the build, and the expository middle (8–24) stays as it is.

---

## 3. Chosen approach

**Story Spine for the beats, with SB7 roles as the lens** (_synthesis_):

- The Spine gives one beat per slide in plain words, which beginners can follow and later reuse in their own one-minute pitch.
- SB7 names who is who, which stops the story drifting. **Rani** is the hero. Her **problem** is the same questions in DMs and strangers who doubt the work is handmade. The **plan** is one page that introduces her and then offers one button. The **call to action** is "Pesan lewat WhatsApp". The **failure** is a visitor who leaves without asking. The **success** is an order. In the AI section the **guide** is the presenter (established on slide 2, `about-me`), and the plan becomes brief → materials → one message → check.
- Duarte's what is / what could be drives the AI section, because that section is already a contrast: lazy result vs full brief, then the compare poll (§6).

Why not Duarte for section 1: in her model the audience is the hero ([Duarte 2024](https://www.duarte.com/blog/move-presentation-audience-with-story-techniques-in-presentations/)), but the owner wants Kala as the actor. The students become the heroes later, at the hackathon (slide 37, "Tugas timmu").

---

## 4. What the Kala story rests on: facts vs assumptions

| Story element                                                                                         | Status                                                                                                                                                                                        | Where                                                         |
| ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Small ceramics studio in Surabaya, started by Rani in her garage in 2022                              | **Brief** (fictional business)                                                                                                                                                                | `docs/ciputra/kala-keramik-brief.md`; slide 13 (`about`)      |
| Handmade stoneware; Gelas Pagi Rp165 ribu, Mangkuk Lumut Rp210 ribu, etc.                             | **Brief**                                                                                                                                                                                     | brief, Products                                               |
| Workshop every Saturday 10.00–13.00, Rp350 ribu, 8 seats                                              | **Brief**                                                                                                                                                                                     | brief, Business                                               |
| Buyer: young working people who like handmade things                                                  | **Brief**                                                                                                                                                                                     | brief                                                         |
| One goal: order on WhatsApp, products and workshop seats through one button                           | **Brief**                                                                                                                                                                                     | brief                                                         |
| The workshop is the credibility: people see how it's made "so they trust it's really handmade"        | **Brief**                                                                                                                                                                                     | brief. This is the root of the "beneran buatan tangan?" doubt |
| FAQ: "Aman buat microwave?", "Bisa kirim ke luar kota?"                                               | **Brief** (as page FAQ)                                                                                                                                                                       | brief, section 5                                              |
| Kala sells through Instagram, with **one link in the bio** going to WhatsApp                          | **Assumed.** The brief lists Instagram in the footer but never says how Kala sells today. The same setup is the Nawang case on slide 6, and basics §2 sources it for small sellers in general | flag to owner                                                 |
| Rani answers **the same DM questions every day**                                                      | **Assumed.** The brief implies these questions (FAQ, credibility) but doesn't describe Rani's inbox                                                                                           | flag                                                          |
| Some people **leave without asking**                                                                  | **Assumed for Kala.** The general claim is already on slide 17 ("“DM for price” bikin sebagian orang malas nanya dan pergi"), sourced in compro §4.4                                          | flag                                                          |
| Kala has **no page yet** at the start of the story                                                    | **Assumed.** Implied by the arc; the brief describes only the page to build                                                                                                                   | flag                                                          |
| Small sellers in Indonesia mostly sell by chat, and fewer than 2 in 100 take orders through a website | **Sourced** (BPS 2024, compro §2.2; already in slide 5's notes)                                                                                                                               | can stay in notes                                             |

Speaker notes should keep saying that Kala, Rani and the testimonials are invented, as the current notes do on slides 7, 13 and 15.

---

## 5. Section 1: proposed flow

### 5.1 Current vs proposed

| #   | Current                     | Proposed (recommended, 7 slides)                                                                                                   | Spine beat · SB7 role                       |
| --- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 1   | `title`                     | `title`, unchanged                                                                                                                 | (outside the story)                         |
| 2   | `about-me`                  | `about-me`, unchanged                                                                                                              | Sets up the guide                           |
| 3   | `agenda`                    | `agenda`, unchanged (the team timer cue lives in its notes)                                                                        | (outside the story)                         |
| 4   | `part-landing-page` (cover) | **Cover, new lead:** Rani and her garage                                                                                           | Once upon a time · Character                |
| 5   | `profile-vs-landing`        | **Kala's everyday** (reuses `case-kala` images)                                                                                    | Every day                                   |
| 6   | `quiz-nawang`               | **The same questions every day** (new)                                                                                             | But one day · Problem, failure              |
| 7   | `case-kala`                 | **"Kala butuh yang mana?"**: the compro vs landing definitions plus the first quiz (merges `profile-vs-landing` and `quiz-nawang`) | Because of that → Until finally · Plan, CTA |
| 8 → | `structure` …               | Unchanged                                                                                                                          | (expository middle)                         |

Net: same count, **numbering of 8–24 unchanged**. Removed outright: the Sambal Nawang case and the third `case-kala` column ("Halamannya"), whose content moves into the slide 7 reveal.

**Alternative, 8 slides (+1):** split slide 7 into (7) definitions + quiz and (8) a short "Until finally" slide, "Satu link buat Rani", reusing `case-kala`'s third column and `ai-studio.webp`. Everything from `structure` onward then shifts by one (8–24 → 9–25), and `presentation-needs.md` would need renumbering. Use it only if slide 7 feels too dense in rehearsal.

### 5.2 Slide by slide

**Slide 4: cover (replaces the lead of `part-landing-page`)**

- **Purpose:** open the section on a person, not a definition.
- **Beat:** Once upon a time. Rani, a garage, a wheel.
- **Draft:** title stays **"Company profile"** (it's the part cover). Lead: **"Rani bikin keramik di garasi rumahnya di Surabaya, sejak 2022."** The figure can stay `jendela`, or switch to `ai-workshop-tangan.webp` (open question 3).
- **Notes draft:** "Kenalkan Rani dan Kala Keramik. Bisnis ini karangan, dipakai dari sini sampai akhir. Sepuluh detik."
- **Reuses:** `part-landing-page` (id and tone kept).

**Slide 5: Kala's everyday (replaces `profile-vs-landing` in position, reuses `case-kala`'s first two columns)**

- **Purpose:** show the business working, before anything goes wrong.
- **Beat:** Every day. Rani makes cups, runs a Saturday class, and orders come in on WhatsApp.
- **Draft title:** **"Kala Keramik: gelas buatan tangan, kelas tiap Sabtu"**
- **Draft blocks** (`framework`, three items):
  - **Koleksi** (image `ai-gelas-pagi.webp`): "Gelas, mug, mangkuk dan piring stoneware, dibuat tangan di garasi." Example: "Mulai Rp165 ribu."
  - **Workshop** (image `ai-workshop-kelas.webp`): "Kelas meja putar tiap Sabtu, 10.00–13.00." Example: "Rp350 ribu, 8 kursi."
  - **Jualannya** (image `ai-studio.webp`): "Lewat Instagram. Semua pesanan masuk ke WhatsApp Rani." Example: "Satu link di bio." _(assumed, §4)_
- **Notes draft:** "Pembelinya pekerja muda yang suka barang buatan tangan. Sejauh ini semuanya jalan lewat chat, dan itu wajar: penjual online di Indonesia hampir semua jualan lewat chat, yang terima pesanan lewat website kurang dari 2 dari 100 (BPS 2024). Sekitar 1 menit."
- **Reuses:** `case-kala`'s images and facts. Replaces `profile-vs-landing` in this position.

**Slide 6: the same questions every day (new; replaces `quiz-nawang` in position)**

- **Purpose:** make the problem felt before it gets a name.
- **Beat:** But one day / Because of that. More people find Kala than Rani can answer one by one, and some don't ask at all.
- **Draft title:** **"Tiap hari, pertanyaannya sama"**
- **Draft blocks:** a `bullets` block of DMs whose wording deliberately matches slide 10's bands:
  - "“Kak, ini beneran buatan tangan?”"
  - "“Yang hijau itu harganya berapa?”"
  - "“Bisa kirim ke luar kota?”"
  - "“Workshop Sabtu masih ada kursi?”"
  - "“Pesannya gimana?”"

  Callout: **"Yang nggak sempat nanya, langsung pergi."**

- **Format note:** the existing `chat` block is an AI chat (`from: "user" | "ai"` in `lib/ciputra/deck.ts`), so DMs can't be shown as a WhatsApp thread without a new block variant. `bullets` works with no code change. A DM-style block is optional (open question 4).
- **Notes draft:** "Bacakan pertanyaannya pelan-pelan. Rani jawab satu-satu, tiap hari. Yang lebih mahal: orang yang ragu tapi malas nanya, lalu pindah ke toko lain. Dua jenis pertanyaan di sini: ‘Rani itu siapa, beneran buatan tangan?’ dan ‘berapa, caranya pesan?’. Slide berikutnya memberi nama dua-duanya. Sekitar 1 menit."
- **Reuses:** the DM questions from `quiz-nawang`'s notes and `prompt`'s AI reply ("bisa dikirim ke luar kota?").

**Slide 7: "Kala butuh yang mana?" (replaces `case-kala`; merges `profile-vs-landing` and `quiz-nawang`)**

- **Purpose:** name the two kinds of page through Rani's two kinds of question, let teams decide for her, and resolve the story.
- **Beat:** Because of that → Until finally. SB7: the plan and the call to action.
- **Draft title:** **"Kala butuh yang mana?"**
- **Draft blocks** (`framework`, two items, as in `profile-vs-landing`):
  - **Company profile** (blue): "Ngenalin bisnisnya: siapa, sejak kapan, dibuat gimana." Example: "Menjawab “Rani itu siapa? Beneran buatan tangan?”"
  - **Landing page** (violet): "Ngajak orang ambil satu langkah. Satu halaman, satu tombol utama." Example: "Menjawab “Berapa? Pesannya gimana?”"
- **Poll** (`quiz`, same shape as `quiz-nawang`):
  - Question: "Kala Keramik butuh yang mana?"
  - a. **Company profile**: "Orang jadi kenal Rani, tapi habis itu bingung cara pesannya."
  - b. **Landing page**: "Langsung disuruh pesan, padahal belum percaya gelasnya buatan tangan."
  - c. **Keduanya dalam satu halaman**: "Satu link di bio: kenalan dulu dengan Rani dan studionya, lalu satu tombol Pesan lewat WhatsApp." ✔ answer
- **The old callout** ("Untuk bisnis menengah kebawah, mostly menggabungkan keduanya") is dropped from the slide. Answer c says it through Kala, and the general point moves to the notes.
- **Notes draft (must carry the quiz rules):** "Kuis pertama, jadi jelaskan caranya: satu jawaban per tim, tap anggota tercepat yang dikunci, jawaban benar yang lebih cepat dapat poin lebih banyak (10 turun sampai 5). Company profile (compro) itu profil bisnis versi online; landing page mengarahkan ke satu aksi. Bisnis kecil biasanya cuma punya satu link di bio, jadi satu halaman itu harus menjawab dua-duanya. Ini pengamatan, bukan statistik: jangan sebut angka. Setelah jawabannya keluar: halaman Rani jadi satu, kenalan dulu, lalu pesan. Pertanyaan DM tadi dijawab di halamannya. Sekarang kita bongkar halamannya, mulai dari kerangkanya. Sekitar 3 menit."
- **Reuses:** `profile-vs-landing`'s framework, `quiz-nawang`'s poll and notes, `case-kala`'s "Halamannya" line.

### 5.3 The seam into slide 8

- **Slide 7 ends** with answer c: one page, introduction first, one WhatsApp button. The last spoken line is "kita bongkar halamannya, mulai dari kerangkanya".
- **Slide 8 (`structure`, unchanged)** opens with "Tiga bagian besar: navbar, main, footer". Its navbar band reads "Kala Keramik · Pesan lewat WhatsApp", so the first thing on screen is Rani's page and Rani's button.
- **Slide 10 (`main-order`, unchanged)** shows the visitor's questions ("Siapa di baliknya? Beneran buatan tangan?", "Ada apa aja? Berapa?", "Terus aku ngapain?"). These are slide 6's DMs, now placed as page sections. _Synthesis:_ this is the "ever since then" beat. The DMs are answered on the page before anyone asks. It works without touching slides 8–24.
- **Slide 17 (`price-faq`)** notes ("Sambungkan ke polling tadi: pertanyaan DM…") now point at slide 6/7 and still read correctly.

---

## 6. "Bikin pakai AI" section (slides 25–35): story pass

**Does storytelling fit?** Yes. The section already runs as a contrast: first try (26), why it fails (27), what I gathered (28–30), second try (31), the result (33), check (34). In Spine terms the arc is complete. In Duarte's terms, 26–27 are "what is", 28–31 are "what could be" and 33 is the "new bliss" side by side with the old. What's missing is the **actor**. The slides talk about "AI" and "kamu", not about Rani's page. The cover (24, kept) already says "Di balik halaman Kala Keramik: apa yang saya kumpulkan, lalu apa yang saya kirim ke AI", so the narrator is **"saya", building for Rani**.

**Who acts:** keep "saya" as the builder and Rani as the client. `presentation-needs.md` §1.4 says these slides "present them as your process", and the owner really ran the build, so making Rani the one who prompts would misstate what happened. In SB7 terms the presenter is the guide (Miller: "You're not Luke Skywalker. You're Yoda").

**No slides added or removed. Numbering 25–35 unchanged.**

| #   | id              | Beat                                                               | Proposed title (draft)                              | Other change                                                                                                               |
| --- | --------------- | ------------------------------------------------------------------ | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| 25  | `poll-ai-tools` | (warm-up, outside the story)                                       | Unchanged                                           | None                                                                                                                       |
| 26  | `lazy-prompt`   | But one day: the first try                                         | **"Percobaan pertama buat Rani: satu kalimat"**     | Frame note stays: "Rapi, tapi bisa jadi website studio keramik mana pun."                                                  |
| 27  | `why-generic`   | Because of that: why it misses                                     | **"Kenapa hasilnya bukan Kala?"**                   | Lead stays                                                                                                                 |
| 28  | `gather`        | Because of that: back to the owner                                 | **"Yang saya minta dari Rani sebelum buka AI"**     | Callout stays. Optional notes line: "Kayak wartawan: tanya pemiliknya dulu."                                               |
| 29  | `brief`         | (plan, part 1)                                                     | Unchanged: "Brief Kala Keramik: lima baris"         | None                                                                                                                       |
| 30  | `photos`        | (plan, part 2)                                                     | Unchanged: "Foto Kala: produknya dan prosesnya"     | None                                                                                                                       |
| 31  | `prompt`        | Because of that: the second try, and a complication (AI asks back) | **"Percobaan kedua: semua bahan dalam satu pesan"** | Second frame note stays: "Kalau ada yang kurang, AI bertanya dulu, bukan mengarang."                                       |
| 32  | `build-tools`   | (practical aside)                                                  | Unchanged                                           | Keep it here; it answers "pakai apa?" just before the result                                                               |
| 33  | `demo`          | Until finally: before vs after                                     | **"Percobaan pertama atau kedua?"**                 | Text: "Dua halaman buat Rani, dari alat yang sama. Mana yang bakal bikin orang pesan?" Compare labels can stay as they are |
| 34  | `check`         | And ever since then: the habit                                     | **"Sebelum dikirim ke Rani: cek di HP"**            | Bullets and callout stay                                                                                                   |
| 35  | `questions`     | (close)                                                            | Unchanged                                           | None                                                                                                                       |

**Optional, if the owner wants a visible "new bliss" (+1 slide, shifts 34–40 by one):** after 33, a full-page shot of the finished Kala page titled "Halaman Rani" with the lead "Pertanyaan DM tadi, dijawab sebelum ditanya." This closes the loop back to slide 6. It needs a new full-page export (the existing `design-*.webp` crops are per section). _Synthesis:_ the compare poll on 33 already shows the result live, so this slide is a nice-to-have.

**Where storytelling should stop** (_synthesis_, following Mar et al.'s caution): slides 29, 30 and 32 are reference material the teams will reuse for their own hackathon brief. Their titles stay plain and literal so students can find them again in the Material tab.

---

## 7. Open questions for the owner

1. **7 or 8 slides in section 1?** The recommendation (7) keeps slides 8–24 at their current numbers and keeps `presentation-needs.md` accurate. The 8-slide version gives "Until finally" its own slide but renumbers everything after it.
2. **Drop Sambal Nawang?** The proposal removes it, because Kala now carries the first quiz. Rupa (21–23) still gives a second business to practise on. Keep Nawang only if you want a transfer case _before_ the section breakdown.
3. **Cover figure on slide 4:** keep the `jendela` wireframe figure (which hints at the solution) or show Rani's world (`ai-workshop-tangan.webp`)? The cover block only takes the `figure` kind today, so a photo would need a component change.
4. **DM slide format:** `bullets` (no code) or a new WhatsApp-style message block? The current `chat` block is styled as an AI chat.
5. **Assumed facts (§4):** confirm that Kala sells through Instagram with one link in the bio, and that "same questions every day / some leave without asking" is fair for the story. If yes, consider adding one line to `kala-keramik-brief.md` so the brief stays the source of truth.
6. **Slide ids:** reusing ids (`part-landing-page`, `profile-vs-landing`, `quiz-nawang`, `case-kala`) for new content keeps any rehearsal poll data attached to the wrong question. Renaming (e.g. `kala-everyday`, `kala-dms`, `quiz-kala`) is cleaner if no live session data needs keeping. Nothing outside `slides.ts` references these ids (checked with grep).
7. **AI-section titles:** are "Percobaan pertama / kedua" natural for you on stage? See `natural-indonesian-lecture-wording.md` for the register the deck uses.

---

## Sources

**Story structure (owners' own material)**

- Adams, K., interviewed by S. Detrow (2026, 23 Jun). "Meet the creator of the story spine, an 8-sentence tool to create and analyze stories." NPR, [WUNC copy](https://www.wunc.org/2026-06-23/meet-the-creator-of-the-story-spine-an-8-sentence-tool-to-create-and-analyze-stories) (the [NPR transcript](https://www.npr.org/transcripts/nx-s1-5750619) timed out)
- Miller, D. (2024, 19 Apr). [Create a Brand Message That Converts With the StoryBrand Framework](https://resources.businessmadesimple.com/the-framework-that-makes-marketing-easy). Business Made Simple (© Donald Miller Words, LLC)
- Duarte, N. (2024, 19 Sep; first published 2018, 21 Feb). [How to move presentation audiences with structure and story](https://www.duarte.com/blog/move-presentation-audience-with-story-techniques-in-presentations/). Duarte blog
- Heath, C. & Heath, D. [Made to Stick](https://heathbrothers.com/books/made-to-stick/), book page (read; the six traits are not listed there, so they are not cited in this note)

**Teaching and evidence**

- UNSW Teaching. [Case studies](https://www.teaching.unsw.edu.au/case-studies), quoting Hatcher et al. (2018), p. 279 (original not read)
- Mar, R. A., Li, J., Nguyen, A. T. P. & Ta, C. P. (2021). Memory and comprehension of narrative versus expository texts: A meta-analysis. _Psychonomic Bulletin & Review_ 28(3), 732–749. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8219577)

**Local files (read 2026-12-02)**

- `server/ciputra/slides.ts` (working tree), `lib/ciputra/deck.ts`, `app/(ciputra)/ciputra/_components/slide-stage.tsx`
- `docs/ciputra/kala-keramik-brief.md`, `docs/ciputra/presentation-needs.md`, `public/ciputra/kala/CREDITS.md`
- `docs/research/company-profile-vs-landing-page.md`, `docs/research/landing-page-basics-for-laymen.md`, `docs/research/engaging-slide-structure.md`
