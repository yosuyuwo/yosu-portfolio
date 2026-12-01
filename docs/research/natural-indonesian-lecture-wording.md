# Research: Indonesian slide copy that doesn't read like a translation

**Question:** Why does the deck's Bahasa Indonesia read as if it were translated from English ("bahasa terjemahan"), and what do natural, professional but warm Indonesian slides sound like for a guest lecturer talking to undergraduates? This covers (1) the recognisable markers of English-shaped Indonesian, and which ones Badan Bahasa or linguistics papers actually flag; (2) register: spoken vs written, formal vs casual, and how to address the students; (3) English terms: when to keep them and how to write them; (4) slide text vs spoken notes; (5) before/after rewrites of real deck lines.

**Written:** 2026-12-01, for the AI Fluency class on Thursday 2026-12-03 (about 16 third-semester creative business management students at Universitas Ciputra, Surabaya; 90 minutes; meant to feel light, with polls, small activities and a mini hackathon; the guest lecturer is a product engineer, not a career academic). The slides are in `server/ciputra/slides.ts` (the shape is in `lib/ciputra/deck.ts`). The audit quotes the file as it stood on this date.

**How to read this:** Sections 1–4 are sourced: each row names the source and how much of it was read. Section 5 (the checklist, house style and the line-by-line audit) is **my synthesis, not sourced**. Several Indonesian papers are only reachable as compressed PDFs or blocked pages. Where a claim rests on an abstract, a search-result summary or a secondary citation, the row says so. The official EYD V web app (ejaan.kemendikdasmen.go.id) returned a bot check, and the old kbbi/ejaan.kemdikbud.go.id hosts no longer resolve. So the spelling rules are quoted from PUEBI 2015 (Permendikbud 50/2015, via Wikisource), and KBBI from kbbi.kemendikdasmen.go.id.

**The headline finding:** the deck has **none** of the textbook markers of translated Indonesian. It contains zero instances of *di mana* or *yang mana* as connectors, and none of *adalah*, *memiliki*, *melakukan*, *sebuah*, *apakah*, *merupakan* or *tersebut* (I counted). The "translated" feel comes from four quieter things:

1. **A register see-saw.** Formal and casual forms sit in the same line: *tidak* (4) next to *nggak* (5), *untuk* (13) next to *buat* (18, a few of them the verb), *memakai* (5) next to *pakai*, and *kalian* next to *kamu*.
2. **English sentence architecture.** Trailing add-ons like ", bersama AI." and ", termasuk salahnya.", fronted adverbs ("Persisnya, …"), and abstract "it means" clauses ("artinya …").
3. **Calqued collocations.** "Act as", "for you", "generic", "without AI skills", "scratching the surface", and *dari* used for English *of*.
4. **Mixed title punctuation.**

---

## 1. What makes Indonesian read as translated

### 1.1 Translationese in general

| Claim | What the source says | Source | Strength |
| --- | --- | --- | --- |
| **Translated text is measurably different from text written in the language** | Baker proposed that translations share features unrelated to the source language: **simplification**, **explicitation** (spelling out what original writing leaves implicit), **normalisation** (exaggerating target-language conventions) and **levelling-out** | Baker, M. (1993), "Corpus linguistics and translation studies: Implications and applications", in Baker, Francis & Tognini-Bonelli (eds.), *Text and Technology*, Benjamins, pp. 233–250. *Not read. The feature list comes from secondary accounts (e.g. [Xiao & Dai, Lancaster](https://eprints.lancs.ac.uk/id/eprint/64330/1/02_Xiao_and_Dai.pdf)), which also note the "universals" are contested (House 2008)* | Moderate. Widely cited, and contested as universals |
| **Source-language structure leaks into the translation by default** | Toury's **law of interference**: lexical and syntactic patterns of the source text tend to be copied into the target text, either as non-normal patterns or as normal-but-overused ones. Interference is tolerated **more when the source language has prestige** | Toury, G. (1995), *Descriptive Translation Studies and Beyond*, Benjamins, pp. 274–279. *Not read. Paraphrase and page range via search-result summaries of [Pym's critique](https://docdrop.org/static/drop-pdf/Pym-A.-On-Tourys-norms-hkpcr.pdf) and course materials* | Moderate. The prestige point fits English in Indonesian business and tech talk |
| **Translated text tends to be more formal and more repetitive** | A corpus classifier study reports that translated English is more formal and repetitive, uses more cohesive markers, and stays structurally closer to the source | EMNLP 2014 translationese paper ([ACL mirror](https://mirror.aclweb.org/emnlp2014/papers/pdf/EMNLP2014018.pdf)). *Summary via search results only; not read* | Weak for this purpose: English as the target language, not Indonesian |
| **English *you* and *I* force a choice in Indonesian** | Indonesian translators render English personal pronouns in many ways (names, *kita* for *I*, omission), using amplification, reduction, discursive creation and particularisation. No single equivalent exists | Saehu, A. (2020), "Berbagai kemungkinan potensial dalam penerjemahan *personal pronoun*", *Jurnal Penerjemahan* 7(1), pp. 73ff. (abstract and conclusion read from the PDF) | Good on the point that pronoun choice is a decision, not a lookup |

### 1.2 Indonesian markers: which are flagged, and by whom

| Marker | What the source says | Source | Strength |
| --- | --- | --- | --- |
| ***di mana* / *yang mana* as relative connectors** ("…sekolah di mana …") | Students use *di mana* beyond its question role, as a relative-clause marker and more. The abstract says this use is **"strongly influenced by English word *where*"** | Wijana, I. D. P. (2006), "Pemakaian kata *di mana* dalam tulisan mahasiswa", *Humaniora* 18(3) ([UGM](https://journal.ugm.ac.id/jurnal-humaniora/article/view/881/0)). *Abstract only* | Strong on the English link |
| | Badudu (1981) called *di mana* and *yang mana* as connectors **"pengaruh struktur bahasa Inggris"**, tracing them to calques of *in which* and *on which*. KBBI and *Tata Bahasa Baku* list both words only as question words. The paper adds that this use is "semakin diterima oleh umum" | Widiatmoko, B. (2015), "Pemakaian *di mana* dan *yang mana* sebagai kata hubung dalam kalimat bahasa Indonesia", *Jurnal Pujangga* 1(2), pp. 65–74 ([UNAS](https://journal.unas.ac.id/pujangga/article/view/319/217); read in full). Badudu, *Pelik-pelik Bahasa Indonesia* (1981), via Widiatmoko | Strong. Badudu is secondary here |
| | Using *di mana* as a relative marker "dianggap sebagai suatu bentuk kesalahan yang harus dihindari karena … merupakan kata tanya, bukan kata hubung". Ramlan says *yang* and *tempat* are the proper connectors. **Not every *di mana* can be replaced**: "cara di mana mereka dapat mengontrol orang lain" breaks with either *yang* or *tempat* | Andriyani, F. (2018), "Klausa relatif bahasa Indonesia dengan penanda relatif *di mana*, *yang mana* dan *dalam mana*", *Nuansa Indonesia* 20(1), p. 83 ([UNS PDF](https://jurnal.uns.ac.id/ni/article/download/35802/23187); introduction read). Ramlan, M. et al. (1990), *Bahasa Indonesia yang Salah dan yang Benar*, via Andriyani | Strong as prescriptive guidance. The paper itself is descriptive and finds some uses unavoidable |
| | Pusat Bahasa corrects "…pendidikan **dari** sekolah swasta **di mana memerlukan** ketekunan…" to "**Untuk meningkatkan** mutu pendidikan sekolah swasta **diperlukan** ketekunan…", and drops *yang mana* from another sentence | Pusat Bahasa, *Buku Praktis Bahasa Indonesia 1*, "Kalimat" ([Wikisource](https://id.wikisource.org/wiki/Buku_Praktis_Bahasa_Indonesia_1/Kalimat)). *Read in full; no edition year shown on the page* | Primary (Badan Bahasa's predecessor). Shown as an example, not as a rule |
| ***dari* / *daripada* for English *of*** ("peserta daripada pertemuan", "mutu pendidikan dari sekolah") | The same handbook strikes possessive *daripada* ("Semua peserta **daripada** pertemuan itu" becomes "Semua peserta pertemuan itu") and possessive *dari* (above). It says *dari* marks a place or source, not an instrument: "dibiayai **dengan** obligasi Anda", not "**dari**" | Pusat Bahasa, *Buku Praktis 1*, sections 1, 3, 15 | Primary. Calling it an English *of* calque is my inference; the handbook only corrects it |
| **Nominalisation instead of a verb** ("untuk peningkatan mutu", "tujuannya adalah membantu") | The handbook rewrites "Untuk **peningkatan** mutu…" as "Untuk **meningkatkan** mutu…", and "Tujuan penyusunan buku … **adalah** membantu…" as "Penyusunan buku ini **bertujuan** membantu…" | Pusat Bahasa, *Buku Praktis 1*, section 3 | Primary, by example |
| ***melakukan* + noun** ("melakukan pemeriksaan" for "memeriksa") | Not found in a Badan Bahasa or peer-reviewed source in this search. Only practitioner pages offer "hemat" rewrites of *melakukan demonstrasi* | e.g. [Gramedia Literasi](https://www.gramedia.com/literasi/contoh-kalimat-efektif-2/) | **Folk / practitioner advice** |
| **The passive is not the problem** | Indonesian uses the passive much more than English: about **28–35%** of clauses in child-directed standard Indonesian, against **4–5%** in English (an input estimate). The aphasia study links this to Sneddon (1996). Translation studies note that natural English–Indonesian translation often *turns actives into passives*, and the reverse | MPI-EVA Jakarta Field Station, "The acquisition of passive voice in English and Indonesian" ([project page](https://www.eva.mpg.de/linguistics/past-research-resources/jakarta-field-station/the-acquisition-of-passive-voice-in-english-and-indonesian/)), and a 2016 *Aphasiology* study ([record](https://informahealthcare.com/doi/abs/10.1080/02687038.2016.1148902)). *Both via search-result summaries.* Sneddon, *Indonesian: A Comprehensive Grammar* (1996), not read | Moderate. The direction is clear; the numbers are input estimates |
| **Yes/no questions with *apakah*** | In colloquial conversation, polar questions are mostly **unmarked** (statement order plus intonation) or marked with ***ya*** or ***kan***. Each carries a different stance: unmarked treats the listener as the one who knows, *ya* signals the speaker half-knows, *kan* signals shared knowledge. The study doesn't cover *apakah* | Hamdani, F. & Barnes, S. (2018), "Polar questions in Colloquial Indonesian: A pilot study", *Journal of Pragmatics* 132, 1–20 ([Macquarie record](https://researchers.mq.edu.au/en/publications/polar-questions-in-colloquial-indonesian-a-pilot-study/); abstract) | Good for speech. That *apakah* sounds formal or written comes from learner resources (e.g. [elon.io](https://elon.io/grammar/indonesian/questions/yes-no)), so it's practitioner-level |
| **What an effective sentence is** | "Kalimat efektif" expresses the writer's idea precisely and can be understood precisely. Common faults are a missing or mismatched subject, misplaced modifiers and redundant words ("sudah **pada** hadir", needless plurals) | Pusat Bahasa, *Buku Praktis 1*, "Kalimat Efektif" and section 1 | Primary |

### 1.3 Common advice I could not trace to a primary source

These are often repeated as signs of translated Indonesian. In this search I found **no Badan Bahasa page or peer-reviewed paper** that names them as English interference. Treat them as plausible editor's rules of thumb, not established findings:

- ***memiliki* for every English *have*** (where *punya*, *ada* or a restructured sentence is more natural).
- ***sebuah* / *seorang* for every English *a*.** A Gunadarma study reportedly finds English *a/an* is often left untranslated, but its page would not load (certificate error). Unverified.
- **"Ini adalah…", and *adalah* before an adjective or verb.** Pusat Bahasa only shows *adalah* being restructured away (§1.2).
- **"Bagaimana jika…" for "What if…"**, ***untuk* stacking**, **literal idioms** ("membuat perbedaan" for *make a difference*), and **English noun-modifier order** (Indonesian puts the head noun first, the DM rule). The DM rule is standard grammar, but I found it documented only for interference in the other direction (Indonesian writers' English: [LingTera, UNY 2019](https://jurnal.uny.ac.id/index.php/ljtp/article/view/28457)).
- An English-to-Indonesian interference study of essays by Indonesian students who lived abroad (*Basataka*, Universitas Balikpapan, 2025) reports lexical, syntactic and idiomatic interference. The page returned 403, so its examples are not used here.

---

## 2. Register for this lecture

### 2.1 Findings

| Claim | What the source says | Source | Strength |
| --- | --- | --- | --- |
| **Official guidance puts *Anda* in lectures** | "Kata *Anda* bisa dipakai dalam situasi bicara yang formal", and also when "lawan bicara banyak dan/atau tidak tampak. Misalnya, dalam rapat, **kuliah**, surat, iklan, telepon, atau siaran" | Pusat Bahasa, *Buku Praktis 1*, "Pronomina Persona" | Primary, prescriptive. It describes formal *kuliah*, not a light workshop |
| ***kamu* and *kalian* signal closeness** | *Kamu/engkau* are used "jika tidak ada hambatan psikologis pada pembicara", or when the speaker's status is higher. *Kalian* is used under the same condition. *Saya* is used "dalam situasi resmi"; *aku* is intimate. *Kita* includes the listener; *kami* excludes them | Same section | Primary |
| **KBBI labels the casual forms** | *kalian*: "dalam ragam akrab". *nggak* (variant of *enggak*): "adv **cak**" = *tidak*. *bikin*: verb, ragam cakapan = *membuat*. *buat* as a preposition ("untuk"): "p **cak**". *pasaran* sense 6: "banyak dipakai orang" | KBBI VI Daring ([kalian](https://kbbi.kemendikdasmen.go.id/entri/kalian), [nggak](https://kbbi.kemendikdasmen.go.id/entri/nggak), [bikin](https://kbbi.kemendikdasmen.go.id/entri/bikin), [buat](https://kbbi.kemendikdasmen.go.id/entri/buat), [pasaran](https://kbbi.kemendikdasmen.go.id/entri/pasaran)), checked 2026-12-01 | Primary. "cak" marks colloquial, not wrong |
| **In real use, *kamu* is the peer and friend pronoun, and *Anda* feels impersonal** | *Kamu* is "commonly used to speak to children, among friends or relatives of a similar age". *Anda*, coined in the 1950s as a neutral term, came to "identify the addressee as anonymous or absent" and has an "impersonal character" (ads, interviews). A young speaker is unlikely to use *anda* with an unfamiliar peer. Kin terms (*kakak*, *adik*, *bapak*, *ibu*) carry respect and also warmth. Djenar warns against reducing address to "hierarchical (student-teacher) or flat (peers)" | Djenar, D. N. (2021), "Learning how to say 'you' in Indonesian: why it's time to embrace its complexity", *Melbourne Asia Review* 7 ([link](https://melbourneasiareview.edu.au/?p=10078)). Read in full | Good: an expert essay drawing on her research (Djenar, Ewing & Manns, *Style and Intersubjectivity in Youth Interaction*, De Gruyter 2018, not read) |
| **Colloquial Indonesian is the informal standard for educated speakers** | Sneddon describes "the Indonesian language as spoken by educated Jakartans in everyday interactions". It is "the prestige variety of colloquial Indonesian and is becoming the standard informal style", and it differs significantly "from the formal language of government and education" | Sneddon, J. N. (2006), *Colloquial Jakartan Indonesian*, Pacific Linguistics 581 ([ANU record](https://openresearch-repository.anu.edu.au/items/87a2e806-d4d4-4861-a505-7ad605103a9a/full)). Quotes via the [LINGUIST List announcement](https://linguistlist.org/issues/17/3660); book not read | Good |
| **Mixing English into Indonesian is a youth identity marker** | In "Bahasa Anak JakSel", English words recur as pronouns, adverbs, adjectives, verbs, acronyms and "untranslatable" words. Informants give language pride, social demands, words with no Indonesian equivalent, and practising English as reasons | Rusydah, D. (2020), "Bahasa Anak JakSel: A sociolinguistics phenomena", *Litera Kultura* 8(1), Universitas Negeri Surabaya ([PDF](https://ejournal.unesa.ac.id/index.php/litera-kultura/article/download/33880/30285)). Abstract and introduction read | Moderate: questionnaire study of Jakarta informants |

### 2.2 What I did not find

- **No study of the pronouns a lecturer uses to students in an Indonesian class.** The studies found cover students addressing lecturers (*Pak*/*Bu*; [Sasindo, Unpam 2017](https://openjournal.unpam.ac.id/index.php/Sasindo/article/view/845/704)) or lecturers addressing colleagues: kin terms dominate at Universitas Negeri Gorontalo ([Agustin, Masie & Nuramila, *JBSP* 16(2), 2026](https://ejurnal.ung.ac.id/index.php/JBSP/article/download/40641/14027)). So "kamu vs kalian vs teman-teman in a light class" is answered in §5 by synthesis.
- **Nothing specific to Surabaya or Universitas Ciputra** (e.g. whether Suroboyoan particles like *rek* land well with a mixed-origin student body).

---

## 3. English terms: keep, translate, and how to write them

| Claim | What the source says | Source | Strength |
| --- | --- | --- | --- |
| **Badan Bahasa's order of preference for terms** | Term material comes "terutama dari tiga golongan bahasa", in order: (1) Indonesian, including absorbed words, and Malay; (2) related regional languages; (3) foreign languages such as English | *Pedoman Umum Pembentukan Istilah*, 3rd ed. (Pusat Bahasa; Kepmendiknas 146/U/2004), §II.2 ([Wikisource](https://id.wikisource.org/wiki/Pedoman_Umum_Pembentukan_Istilah)) | Primary |
| **When absorbing a foreign term is fine** | A foreign term may be absorbed when it: makes moving between the languages easier; is already better known; is **shorter** than the Indonesian translation; avoids an equivalent with too many competing synonyms; or is "lebih cocok dan tepat" with no bad connotation | Same, §II.4.2.1 | Primary. *AI*, *prompt*, *brand*, *hackathon*, *pitch* and *positioning* meet "better known" and "shorter" for this audience (my reading) |
| **Foreign words are italic, names are not** | "Huruf miring dipakai untuk menuliskan kata atau ungkapan dalam bahasa daerah atau bahasa asing." Catatan: "Nama diri, seperti nama orang, lembaga, atau organisasi, dalam bahasa asing atau bahasa daerah tidak ditulis dengan huruf miring" | PUEBI, Permendikbud 50/2015, I.G.3 ([Wikisource p. 11](https://id.wikisource.org/wiki/Halaman:Peraturan_Menteri_Pendidikan_dan_Kebudayaan_Nomor_50_Tahun_2015_tentang_Pedoman_Umum_Ejaan_Bahasa_Indonesia.pdf/11)). EYD V (2022) keeps the rule ("Huruf miring **digunakan** untuk…"), per a secondary quote; the EYD V web app was not reachable | Primary (PUEBI). EYD V wording is secondary |
| **…but foreign words already in wide use go upright** | Foreign terms unchanged across many modern languages are italic (*status quo*, *in vitro*). Terms with unchanged spelling and pronunciation that are "sudah luas dipakai" in general vocabulary are set upright: *golf*, *internet*, *lift* | *Pedoman Umum Pembentukan Istilah*, section on italics | Primary. This is the rule that lets a slide set *AI*, *prompt* and *brand* upright |
| **Indonesian affixes on English words take a hyphen** | "Tanda hubung dipakai untuk merangkai unsur bahasa Indonesia dengan unsur bahasa daerah atau bahasa asing": *di-back up*, *me-recall*, *pen-tackle-an* | PUEBI 2015, Tanda Hubung, rule 6 ([Wikisource](https://id.wikisource.org/wiki/Peraturan_Menteri_Pendidikan_dan_Kebudayaan_Republik_Indonesia_Nomor_50_Tahun_2015/Lampiran)) | Primary. The deck's *brand-mu*, *prompt-nya* and *laundry-nya* are correct |
| **No official equivalent for *prompt*** | KBBI VI Daring: "Entri tidak ditemukan" for *prompt* (checked 2026-12-01). No Badan Bahasa equivalent was found in search either | [KBBI](https://kbbi.kemendikdasmen.go.id/entri/prompt) | Primary (absence) |
| ***jenama* exists for *brand*** | KBBI: *jenama* (n) "merek; jenis" | [KBBI](https://kbbi.kemendikdasmen.go.id/entri/jenama) | Primary. Nobody in a business class says *jenama*, so using it would itself sound like a language column, not a lecturer (my judgement) |
| ***AI* vs *kecerdasan artifisial* / *buatan*** | No Badan Bahasa ruling was found. Kominfo SE 9/2023 uses "kecerdasan artifisial"; "kecerdasan buatan" remains common; the spoken abbreviation *AI* dominates | [Shidarta, BINUS Business Law, 2025](https://business-law.binus.ac.id/2025/08/19/kecerdasan-artifisial-artificial-intelligence/) | Practitioner |

---

## 4. Slide text vs spoken notes

| Claim | What the source says | Source | Strength |
| --- | --- | --- | --- |
| **Headings don't end in a full stop; statements do** | "Tanda titik tidak dipakai pada akhir judul yang merupakan kepala karangan, ilustrasi, atau tabel." And: "Tanda titik dipakai pada akhir kalimat pernyataan" | PUEBI 2015, Tanda Titik | Primary. An assertion-style slide title is both a heading and a sentence, so the rule doesn't settle it. It does argue for **one rule across the deck**. Of today's 26 slide titles, 9 end in ".", 4 in "?" and 13 in nothing. Same-kind titles disagree: the case title "Bu Sari jual sambal bawang. Prompt pertamanya meleset." ends in a full stop, while "Rina mau buka kopi susu gerobak di depan kampus" and "Dimas buka laundry antar-jemput buat anak kos" don't |
| **Spoken particles do stance work** | *ya* and *kan* on questions signal what the speaker assumes the listener knows (§1.2) | Hamdani & Barnes 2018 | Good. Particles belong in the talk and in quoted speech on slides, not in headline claims |
| **Short assertion headlines + evidence beat topic + bullets** | See the companion note: about 21 words per slide, a sentence headline of at most two lines | Garner & Alley 2013, summarised in [`engaging-slide-structure.md`](./engaging-slide-structure.md) §1.1 | Moderate (one study, English slides) |
| **The colloquial register is the spoken standard** | §2.1 (Sneddon 2006) | | |

I found no Indonesian-specific study of how slide wording should differ from lecture speech. The rest of this section is in §5.

---

## 5. Synthesis: **MY SYNTHESIS, NOT SOURCED**

### 5.1 Why the deck sounds translated, in one paragraph

Most of the deck is already written in the right register: casual spoken Indonesian with *kamu*, *bikin*, *nggak*, *buat* and named cases. Lines like "AI ngasih daftar 5 toko sambal terlaris di Shopee, lengkap sama omzetnya. Terus?" and "Baru jalan dua minggu, pelanggannya masih 12 orang." sound like a person talking. The lines that jar are the ones that **jump back into formal written Indonesian in the middle of that voice**: *tidak*, *untuk*, *memakai*, *hanyalah*, *bertindak sebagai*, *berbasis*, *ikut serta dalam*. Others **keep an English sentence's skeleton**: a trailing ", bersama AI", ", termasuk salahnya", "Persisnya, …", "…, artinya …", "untukmu" (*for you*), "kelemahan dari…" (*of*). Toury's law (interference is tolerated from a prestige language) and Baker's normalisation (translations lean formal) together predict exactly this mix. So the fix is mostly **consistency of voice**, not grammar.

### 5.2 House style for this deck

- **One register: spoken, casual-polite.** This is the educated informal standard (Sneddon), not *bahasa Jaksel* and not formal *kuliah* Indonesian.
  - Use: *pakai*, *bikin*, *buat* (in short lines), *nggak* (one spelling, not *gak*/*ga*), *aja*, *gimana*, *sama* for "with", *kayak*.
  - Avoid on slides: *tidak*, *memakai*, *hanyalah*, *merupakan*, *tersebut*, *berbasis*, *bertindak sebagai*.
  - Keep heavy slang and Suroboyoan (*rek*, *cak*) for the spoken delivery if at all.
- **Address:**
  - On slides, the reader is one student on their phone: **kamu / -mu** everywhere. Never switch to *kalian* in the same line.
  - Spoken to the room: ***kalian*** or ***teman-teman*** ("Teman-teman, coba buka HP-nya"), and ***kita*** for shared work ("Kita coba bareng").
  - The lecturer refers to himself as ***saya***. *Saya* paired with *kamu* or *kalian* is a normal friendly-teacher combination; *aku* is a choice for closer settings.
  - Not ***Anda***: it is "correct" for *kuliah* (Pusat Bahasa) but reads as an ad or a form (Djenar).
- **Prompts quoted on slides** (what students type to AI) may be tidier, since they are written instructions. Keep each prompt **word-for-word identical** wherever it reappears (today `description` has "Kami **menjual**…" and `description-example` has "Kami **jual**…").
- **English terms:** keep *AI*, *prompt*, *brand*, *positioning*, *persona*, *pitch*, *hackathon*, *caption* and *chat*, since they are shorter and better known (Pedoman Umum Pembentukan Istilah). Set them upright on slides: they are in wide use (the *golf/internet* clause), and italics on a projector add noise. Hyphenate affixes (*brand-mu*). Pick **one term per idea**: the slide copy says *positioning* in five places and "posisi brand" once.
- **Titles:** use one rule. Either all sentence titles end with "." or none do. Section-cover titles ("AI Fluency", "Mini hackathon") never take a full stop.

### 5.3 Line-by-line checklist

Read each line aloud as if saying it to one student across a table, then ask:

1. **Would I say this word out loud?** Replace *tidak, untuk, memakai, membuat, hanyalah, merupakan* with *nggak, buat, pakai, bikin, cuma/baru, itu*, unless the whole line is meant to be formal (a statistic with a source).
2. **Does the line switch between *kamu* and *kalian*,** or between *pakai* and *memakai*? Make it one.
3. **Is there a tail after a comma** that English would put there (", bersama AI", ", termasuk salahnya")? Move it into the sentence, or make it its own short sentence.
4. **Is there a fronted adverb or an "it means" clause** ("Persisnya, …", "…, artinya …")? Turn it into a plain question or a *berarti*/*ya* clause.
5. **Is it a calque?** Common ones: "act as" (*bertindak sebagai*), "for you" (*untukmu*), "generic" (*umum*: use *pasaran*), "without X skills" (*tanpa kemampuan X*), "of" (*dari*), "based" (*berbasis*), "smart X" (*X pintar*), "here's how" (*ini cara*: use *begini*).
6. **Is there a subject?** Agentless passives and subjectless CV fragments ("Membangun produk digital sejak 2020") read like a résumé. Put a person in (*saya*, *kamu*, the case's name).
7. **Is it a noun where a verb would do?** ("untuk peningkatan" becomes "buat ningkatin".)
8. **Two words for one idea?** (*positioning* vs *posisi brand*; *umum* vs *pasaran*.)
9. **Owner's rules:** no *tempel*; example slides are named cases, not "Contoh: …"; no kicker labels above titles; never write the reasoning behind the slide into its copy.

### 5.4 Audit: 24 lines from `slides.ts`

Patterns: **R** = register see-saw · **A** = address switch (*kamu*/*kalian*) · **S** = English sentence shape (tail, fronted adverb, "it means") · **C** = calque · **N** = noun or agentless phrasing · **T** = two terms for one idea.

| # | Slide id | Current line | Pattern | Rewrite |
| --- | --- | --- | --- | --- |
| 1 | `title` (title) | Bangun brand yang tepat untuk produkmu, bersama AI. | S (", with AI" tail), R (*tepat*, *untuk*) | Pakai AI buat bikin brand yang cocok sama produkmu. |
| 2 | `about-me` (lead) | Membangun produk digital sejak 2020. Sekarang AI ikut serta dalam setiap pekerjaan. | N (CV fragment, no agent), C ("is part of every job" as *ikut serta dalam*) | Bikin produk digital sejak 2020. Sekarang semua kerjaan saya dibantu AI. |
| 3 | `poll-ai-tools` (text) | Jawab di HP kalian. Pilih satu yang paling sering kamu pakai untuk bisnismu. | A, R | Jawab di HP-mu. Pilih satu yang paling sering kamu pakai buat bisnismu. |
| 4 | `work-stats` (stat label) | pekerja kantoran di Indonesia memakai AI generatif untuk bekerja | R | pekerja kantoran di Indonesia pakai AI generatif buat kerja |
| 5 | `work-stats` (callout) | 69% pemimpin di Indonesia tidak mau merekrut orang tanpa kemampuan AI. | C ("leaders", "without AI skills"), R | 69% pimpinan perusahaan di Indonesia ogah merekrut orang yang belum bisa pakai AI. |
| 6 | `business-stats` (title) | Bisnisnya sudah mulai, tapi baru di permukaan. | C ("scratching the surface"), *-nya* with no referent | Bisnis juga sudah mulai, tapi kebanyakan masih di tahap dasar. |
| 7 | `business-stats` (chart title) | Dari yang sudah memakai, sejauh apa? | C ("Of those who…"), R | Yang sudah pakai, sejauh mana? |
| 8 | `business-stats` (callout) | Hampir semua orang sudah pakai AI. Bedanya ada di seberapa baik kalian memakainya. | R (*pakai*/*memakai*), A, C ("the difference lies in how well") | Hampir semua orang sudah pakai AI. Bedanya, ada yang jago, ada yang asal pakai. |
| 9 | `levels` (title) | Empat level memakai AI | R | Empat level pakai AI |
| 10 | `levels` (level "Pakai skill") | AI dibekali pengetahuan dan alat yang tetap, jadi tidak perlu dijelaskan ulang. | C (*tetap* for "persistent"), R | AI sudah dibekali panduan dan alat, jadi nggak perlu dijelasin ulang tiap kali. |
| 11 | `id-companies` (title) | Perusahaan Indonesia sudah memakainya | R, *-nya* pointing back across slides | Perusahaan Indonesia sudah pakai AI |
| 12 | `id-companies` (BCA) | VIRA, asisten virtual berbasis AI di WhatsApp, melayani nasabah 24 jam. | C ("AI-based"), S (press-release apposition), R (*melayani*) | VIRA, asisten AI BCA di WhatsApp, siap jawab nasabah 24 jam. |
| 13 | `id-companies` (Tokopedia) | Produk yang muncul untukmu dipilih dari riwayat belanjamu. | C ("for you") | Produk yang muncul di berandamu dipilih dari riwayat belanjamu. |
| 14 | `delegation-example` (lead) | Buka minggu depan, modalnya pas-pasan. Ini cara dia bagi kerjaannya. | C ("Here's how…") | Buka minggu depan, modalnya pas-pasan. Begini dia bagi kerjaannya. |
| 15 | `delegation-example` (callout) | Kalau salahnya bikin rugi, kamu yang mutusin. | S (compressed English conditional; *salahnya* has no referent) | Kalau salah langkah bisa bikin rugi, keputusannya di tanganmu. |
| 16 | `description` (Peran) | AI harus bertindak sebagai siapa? | C ("act as") | Kamu mau AI jadi siapa? |
| 17 | `description` (Konteks) | Produknya apa, untuk siapa, dan bagaimana situasinya? | R, vague "what's the situation" | Jual apa, ke siapa, berapa, lewat mana? |
| 18 | `description` (Tugas) | Persisnya, apa yang kamu mau? | S (fronted "Exactly,") | Apa persisnya yang kamu minta? |
| 19 | `description` (Format) | Jawabannya harus berbentuk apa? | C ("should be in the form of"), R | Jawabannya mau dalam bentuk apa? |
| 20 | `description` (callout) | Satu saja hilang, jawabannya jadi umum. Satu prompt, satu tugas. | C ("generic" as *umum*), R (*saja*) | Kurang satu aja, jawabannya jadi pasaran. Satu prompt, satu tugas. |
| 21 | `discernment` (lead) | Jawaban pertama hanyalah draf. Sebelum dipakai, cek tiga hal ini. | R ("is merely" as *hanyalah*) | Jawaban pertama itu baru draf. Sebelum dipakai, cek tiga hal ini. |
| 22 | `discernment` ("Kata-kata umum" tile) | Kalau cocok untuk brand mana pun, artinya tidak berguna. | S ("…, it means…"), C (label *umum*), R | Label: **Kata-kata pasaran**. Text: Kalau cocok buat semua brand, ya nggak ada gunanya. (Use the same label on `discernment-example`.) |
| 23 | `discernment` (callout) | Tanya balik: "Apa kelemahan dari rekomendasimu sendiri?" | C (*dari* = "of") | Tanya balik: "Apa kelemahan rekomendasimu sendiri?" |
| 24 | `diligence` (lead) | AI yang bantu, tapi hasilnya tetap punyamu, termasuk salahnya. | S (", including its mistakes" tail), C ("it's still yours") | AI cuma bantu. Hasilnya tetap tanggung jawabmu, salahnya juga. |

**Related fixes that follow from the table:**

- **`diligence` bullet** "Jujur bagian mana yang dibantu AI. Nanti disebut waktu pitch." uses an adjective as an imperative ("Be honest about…") plus an agentless passive. Rewrite: "Waktu pitch, bilang terus terang bagian mana yang dibantu AI."
- **`ai-fluency` Diligence tile** has the same "Jujur bagian mana…". Rewrite: "Terus terang soal bantuan AI, dan hasilnya kamu yang tanggung."
- **`hackathon` title** "Mini hackathon: temukan posisi brand-mu" (T, R). Rewrite: "Mini hackathon: cari positioning brand-mu".
- **`hackathon` callout** "Di tab Hackathon, submit semua link chat untuk juri." (fronted locative, *untuk*). Rewrite: "Kirim semua link chat-nya ke juri lewat tab Hackathon." If the app's button literally says "Submit", keep that word so the slide matches the screen.
- **`description-example`, Percobaan 2:** make its prompt identical to the `description` example. Pick either "Kami jual…" or "Kami menjual…" and use it on both.
- **`hackathon-teaser` callout** "Poin buat juara 1 tiap bagian, …" reads as an English list fragment. It also says only first place scores, while the notes pay the top three (50/35/15 …). Rewrite: "Tiga tim teratas tiap bagian dapat poin, ditambah poin kuis sepanjang sesi. Tim juaranya dapat:".
- **`levels` level "Ngobrol"** "Tanya jawab biasa, seperti chat dengan teman." (R). Rewrite: "Tanya jawab biasa, kayak chat sama teman."
- **Titles:** apply one full-stop rule (§5.2).

**Lines to keep as models**, because they already sound like a person talking:

- "Empat kebiasaan biar AI beneran bantu."
- "Kevin nanya ke AI soal pesaing sambalnya. Jawabannya meyakinkan."
- "Baru jalan dua minggu, pelanggannya masih 12 orang."
- "Bagus menurut siapa? AI cuma bisa nebak."
- "Pilih lagi, jujur aja. Habis sesi ini, kamu di level mana?"
- the `recap-ai-fluency` title.

### 5.5 Speaking from the English notes

The notes are in English, so the spoken Indonesian is improvised. A few habits keep it from sounding like a read translation:

- **Ask yes/no questions with intonation, or with *ya*/*kan*, not *apakah*:** "Udah pernah coba, belum?", "Ini cocok buat semua sambal, kan?"
- **Use the room's pronoun:** "Teman-teman, coba buka HP-nya." "Kita lihat hasilnya bareng."
- **Turn English signposts into Indonesian ones:** "So…" becomes "Nah, …"; "Let's…" becomes "Yuk, kita …" or "Coba …"; "The point is…" becomes "Intinya, …". Avoid "Jadi, apa yang kita pelajari hari ini adalah…".
- **Don't read the slide's sentence aloud.** Say the example behind it (the redundancy principle in the companion note).

---

## 6. Gaps and claims not verified from a primary source

- **Not read in full:** Baker 1993, Toury 1995 (via secondary summaries); Wijana 2006 (abstract); Sneddon 1996 and 2006 (via announcements and citing papers); Hamdani & Barnes 2018 (abstract); Djenar, Ewing & Manns 2018.
- **Unreachable:** the official EYD V web app (bot check); the Gunadarma *a/an* study (certificate error); *Basataka* 2025 (403); the Pusat Bahasa 1995 *Kalimat Efektif Bahasa Indonesia* booklet (repository host down).
- **Passive frequency figures** are child-directed-input estimates, from search-result summaries of MPI-EVA and an *Aphasiology* paper.
- **Folk advice not traced** to Badan Bahasa or peer review: *memiliki*, *sebuah*, *melakukan*, "Ini adalah", "bagaimana jika", *untuk* stacking, literal idioms (§1.3).
- **Not found:** any study of the pronouns a lecturer uses to address students, or of slide-copy register in Indonesian.

---

## Sources

**Badan Bahasa / Pusat Bahasa and official references**
- Pusat Bahasa. *Buku Praktis Bahasa Indonesia 1*, chapter "Kalimat". [Wikisource](https://id.wikisource.org/wiki/Buku_Praktis_Bahasa_Indonesia_1/Kalimat)
- Pusat Bahasa (2004/2007). *Pedoman Umum Pembentukan Istilah*, 3rd ed. [Wikisource](https://id.wikisource.org/wiki/Pedoman_Umum_Pembentukan_Istilah)
- Permendikbud No. 50/2015, *Pedoman Umum Ejaan Bahasa Indonesia* (PUEBI). [Wikisource, Lampiran](https://id.wikisource.org/wiki/Peraturan_Menteri_Pendidikan_dan_Kebudayaan_Republik_Indonesia_Nomor_50_Tahun_2015/Lampiran); [p. 11, Huruf Miring](https://id.wikisource.org/wiki/Halaman:Peraturan_Menteri_Pendidikan_dan_Kebudayaan_Nomor_50_Tahun_2015_tentang_Pedoman_Umum_Ejaan_Bahasa_Indonesia.pdf/11)
- Badan Bahasa (2022). *Ejaan Bahasa Indonesia yang Disempurnakan, Edisi V*. [Web app](https://ejaan.kemendikdasmen.go.id) *(not reachable)*; [Wikisource partial text](https://id.wikisource.org/wiki/Ejaan_Bahasa_Indonesia_yang_Disempurnakan_(2022))
- KBBI VI Daring, entries [kalian](https://kbbi.kemendikdasmen.go.id/entri/kalian), [nggak](https://kbbi.kemendikdasmen.go.id/entri/nggak), [bikin](https://kbbi.kemendikdasmen.go.id/entri/bikin), [buat](https://kbbi.kemendikdasmen.go.id/entri/buat), [pasaran](https://kbbi.kemendikdasmen.go.id/entri/pasaran), [jenama](https://kbbi.kemendikdasmen.go.id/entri/jenama), [prompt](https://kbbi.kemendikdasmen.go.id/entri/prompt) (not found). Checked 2026-12-01

**Indonesian linguistics**
- Wijana, I. D. P. (2006). Pemakaian kata *di mana* dalam tulisan mahasiswa. *Humaniora* 18(3). [UGM](https://journal.ugm.ac.id/jurnal-humaniora/article/view/881/0)
- Widiatmoko, B. (2015). Pemakaian *di mana* dan *yang mana* sebagai kata hubung dalam kalimat bahasa Indonesia. *Jurnal Pujangga* 1(2), 65–74. [UNAS](https://journal.unas.ac.id/pujangga/article/view/319/217)
- Andriyani, F. (2018). Klausa relatif bahasa Indonesia dengan penanda relatif *di mana*, *yang mana* dan *dalam mana*. *Nuansa Indonesia* 20(1). [UNS PDF](https://jurnal.uns.ac.id/ni/article/download/35802/23187)
- Badudu, J. S. (1981). *Pelik-pelik Bahasa Indonesia*. Pustaka Prima *(via Widiatmoko)*; Ramlan, M. et al. (1990). *Bahasa Indonesia yang Salah dan yang Benar*. Andi Offset *(via Andriyani)*
- Saehu, A. (2020). Berbagai kemungkinan potensial dalam penerjemahan *personal pronoun*. *Jurnal Penerjemahan* 7(1). [Setneg OJS](https://jurnalpenerjemahan.setneg.go.id/ojp/article/download/62/47/226)
- Hamdani, F. & Barnes, S. (2018). Polar questions in Colloquial Indonesian: A pilot study. *Journal of Pragmatics* 132, 1–20. [doi:10.1016/j.pragma.2018.05.002](https://doi.org/10.1016/j.pragma.2018.05.002)
- Sneddon, J. N. (2006). *Colloquial Jakartan Indonesian*. Pacific Linguistics 581. [ANU](https://openresearch-repository.anu.edu.au/items/87a2e806-d4d4-4861-a505-7ad605103a9a/full); [LINGUIST List](https://linguistlist.org/issues/17/3660)
- Sneddon, J. N. (1996). *Indonesian: A Comprehensive Grammar*. Routledge *(not read)*
- Djenar, D. N. (2021). Learning how to say 'you' in Indonesian. *Melbourne Asia Review* 7. [Link](https://melbourneasiareview.edu.au/?p=10078)
- Rusydah, D. (2020). Bahasa Anak JakSel: A sociolinguistics phenomena. *Litera Kultura* 8(1). [UNESA PDF](https://ejournal.unesa.ac.id/index.php/litera-kultura/article/download/33880/30285)
- MPI-EVA Jakarta Field Station. The acquisition of passive voice in English and Indonesian. [Project page](https://www.eva.mpg.de/linguistics/past-research-resources/jakarta-field-station/the-acquisition-of-passive-voice-in-english-and-indonesian/)

**Translation studies**
- Baker, M. (1993). Corpus linguistics and translation studies. In *Text and Technology*, Benjamins, 233–250 *(not read)*; secondary: [Xiao & Dai, Lancaster](https://eprints.lancs.ac.uk/id/eprint/64330/1/02_Xiao_and_Dai.pdf)
- Toury, G. (1995). *Descriptive Translation Studies and Beyond*. Benjamins, 274–279 *(not read)*; secondary: [Pym, "On Toury's laws"](https://docdrop.org/static/drop-pdf/Pym-A.-On-Tourys-norms-hkpcr.pdf)

**Practitioner**
- Shidarta (2025). Kecerdasan artifisial (*artificial intelligence*). [BINUS Business Law](https://business-law.binus.ac.id/2025/08/19/kecerdasan-artifisial-artificial-intelligence/)
- Gramedia Literasi. Contoh kalimat efektif. [Link](https://www.gramedia.com/literasi/contoh-kalimat-efektif-2/)

**Companion note**
- [`engaging-slide-structure.md`](./engaging-slide-structure.md) (Garner & Alley 2013; Mayer's redundancy principle)
