# Research: Slides that aren't boring, and a structure students can follow

**Question:** What makes slides boring, and what does the evidence say keeps an audience engaged (slide variety, pacing and mode changes, interaction, story, visuals vs text)? Which structural devices does the evidence actually support: a "today we'll learn" slide, section covers or dividers, recaps and transitions, a closing slide? Which are only convention? What should change in this deck: an opening, a learning slide, a cover for Part 1 (AI Fluency) and Part 2 (Branding), maybe a hackathon cover, recaps and a close?

**Written:** 2026-11-30, for the AI Fluency class on Thursday 2026-12-03 (about 16 third-semester creative business management students, Universitas Ciputra; 90 minutes; the lecturer says most students don't engage out of curiosity, so the session should feel light, with polls, small activities and a mini hackathon). The slides are in `server/ciputra/slides.ts` (the slide shape, block kinds and layout rules are in `lib/ciputra/deck.ts`) and are written in Bahasa Indonesia.

**How to read this:** Sections 1–4 are sourced. Section 5 (the rhythm audit, the proposed structure and the new slides) is **my synthesis, not sourced**. This note doesn't repeat the companion notes: the content of the branding part and the slide-by-slide teaching plan are in [`brand-identity-and-ai.md`](./brand-identity-and-ai.md) (cited below as "brand note §n"), the 4Ds and other AI fluency frameworks are in [`ai-fluency-frameworks-and-international-business.md`](./ai-fluency-frameworks-and-international-business.md), and the activity ideas are in [`ai-for-creative-business-useful-activities.md`](./ai-for-creative-business-useful-activities.md). Several of the practitioner books (Duarte, Reynolds, Tufte) and some papers could not be read in full. Where a claim rests on an abstract, a publisher page or a secondary summary, the note says so.

**What the deck already does well:** it opens with a poll, plants the hackathon goal early (`hackathon-teaser`), names the 4Ds before teaching them one by one (`ai-fluency`), uses figures that show the idea rather than decorate it, and gives most slides an assertion-style title. **What it doesn't have:** a slide that says what we'll learn, any marker for where Part 1 ends and Part 2 begins, a recap, or a close. The `business-stats` notes say "We come back to these levels on the last slide", but the last slide is now `hackathon`.

---

## 1. What makes slides boring, and what the evidence says works

### 1.1 Findings

| Claim | What the evidence says | Source | Strength |
| --- | --- | --- | --- |
| **Interaction beats listening** | Meta-analysis of **225 studies** of undergraduate STEM courses. Failure rates averaged **21.8% with active learning vs 33.8% with traditional lecturing**, and exam scores rose by about half a letter grade | Freeman et al., "Active learning increases student performance in science, engineering, and mathematics", *PNAS* 111(23), 2014 ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4060683)) | Strong. STEM only, but the effect held in every discipline with enough studies |
| **Short questions during a lecture keep minds on it** | A 21-minute recorded lecture split into four segments of about 5.5 minutes. Students quizzed after every segment reported mind wandering on about **20% of probes vs about 40%** for untested groups. They also took more notes, learned more and felt less anxious about the final test | Szpunar, Khan & Schacter, "Interpolated memory tests reduce mind wandering and improve learning of online lectures", *PNAS* 110(16), 2013 ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3631699)). The 40% → 20% figures are from a commentary, *secondary* | Good, but a single recorded lecture. A later study by the same lab did not replicate the mind-wandering difference |
| **Attention lapses drop during polls and demos** | Students in three general chemistry courses self-reported attention lapses with clickers. Lapses were mostly **one minute or shorter**, and were **less frequent during and just after clicker questions and demonstrations** than during straight lecture | Bunce, Flens & Neiles, "How long can students pay attention in class?", *Journal of Chemical Education* 87(12), 2010 ([ProQuest record](https://www.proquest.com/docview/870288963)). *Full text not reached (401); findings from the abstract and summaries. Secondary accounts give different lapse timings, so none are quoted here* | Moderate. Self-report, one subject |
| **Retrieval beats re-reading** | After 5 minutes, re-studying looked better. After **2 days and 1 week, students who had been tested remembered more**: 61% vs 40% of the passage after a week in one condition | Roediger & Karpicke, "Test-enhanced learning", *Psychological Science* 17(3), 2006 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/16507066/)); the 61/40 figures via a [WashU press release](https://source.washu.edu/2006/04/repeated-testing-better-than-repeated-studying/) | Strong, widely replicated |
| **…including in real classrooms** | Meta-analysis of **222 classroom studies, over 48,000 students**. Class quizzes improved achievement by a medium amount (**Hedges' g ≈ 0.50**). Feedback and matching quiz to test format made it bigger | Yang, Luo, Vadillo, Yu & Shanks, "Testing (quizzing) boosts classroom learning", *Psychological Bulletin* 147(4), 2021 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/33683913/)). *g and counts via a later paper by the same group; PubMed blocked the fetcher* | Strong |
| **Asking before teaching helps, even when students answer wrong** | Students who tried to answer questions *before* reading an essay did better on the final test than students who just read for longer. This held even for items they'd got wrong on the pretest | Richland, Kornell & Kao, "The pretesting effect", *Journal of Experimental Psychology: Applied* 15(3), 2009 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/19751074/)) | Good (5 experiments, lab) |
| **Fun that's off-topic costs learning** | Meta-analysis of 58 studies. "Seductive details" (interesting but irrelevant text or pictures) lowered learning, **g ≈ −0.33** | Sundararajan & Adesope, "Keep it coherent", *Educational Psychology Review* 32(3), 2020 ([WSU news release](https://news.wsu.edu/press-release/2020/03/19/seductive-details-inhibit-learning)). *The g comes from a secondary summary; most included sessions were only 6–12 minutes long* | Good. The same direction as Mayer's coherence effect (below) |
| **Cut extraneous material** | "Weeding: Eliminate interesting but extraneous material." Across Mayer's own experiments (background music, irrelevant video clips) the median effect of removing it was **.90** | Mayer & Moreno, "Nine ways to reduce cognitive load in multimedia learning", *Educational Psychologist* 38(1), 2003, Table 3 and p. 48 ([course copy](https://www.uky.edu/~gmswan3/575/9_ways_to_reduce_CL.pdf)) | Good, from one lab's experiments on short narrated animations |
| **Pictures with words beat words alone, and don't read the slide aloud** | Mayer's multimedia and redundancy principles: "Avoid presenting identical streams of printed and spoken words" | Mayer & Moreno 2003, Table 3 | Good for short multimedia lessons. Garner & Alley (below) carried it over to live slide presentations |
| **Sentence headline + visual evidence beats topic + bullets** | **110 engineering students** saw the same talk with either assertion–evidence slides (sentence headline of no more than two lines, a relevant graphic, **21.2 words per slide**) or common-practice slides (topic phrase + bullets, **41.5 words per slide**). The assertion–evidence group understood more, held fewer misconceptions, reported lower cognitive load and recalled more a week later | Garner & Alley, "How the design of presentation slides affects audience comprehension", *International Journal of Engineering Education* 29(6), 2013, pp. 1564–1579 ([PDF](https://www.ijee.ie/articles/Vol29-6/23_ijee2791ns.pdf)) | Moderate. One study, one technical topic, run by the method's own author |
| **Stories are remembered better than exposition, on average** | Meta-analysis of 150 effect sizes, more than 33,000 participants: memory and comprehension were better for narrative than expository text. The authors warn against turning *all* teaching material into story | Mar, Li, Nguyen & Ta, *Psychonomic Bulletin & Review* 28(3), 2021 ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8219577)) | Good, but about texts, not slide decks |

### 1.2 What I did *not* find evidence for

- **Variety of slide layouts as such.** I found no experiment showing that alternating layouts (stat slide, grid, statement…) improves learning or attention by itself. The evidence above is about *what the audience is doing* (answering, discussing, trying a prompt) and about *removing clutter*, not about the slide's shape. Layout variety is a practitioner convention (Reynolds and Duarte, §3). It is reasonable, but it isn't what the studies tested.
- **"Fun" as decoration.** Jokes, memes and stock images that aren't about the content are exactly what the seductive-details and coherence studies test, and they lower learning. Fun that helps comes from *doing*: guessing, voting, competing, the funny wrong answer in a pair game.

---

## 2. Attention span: the myth and the evidence

| Claim heard | Status | Source |
| --- | --- | --- |
| "Students can only concentrate for 10–15 minutes" | **Weakly supported.** A review of note-taking, observation, self-report and physiological studies found the evidence for a fixed 10–15-minute limit thin; attention may decline, but how long the "span" is remains unknown, and observers measure attention poorly | Wilson & Korn, "Attention during lectures: Beyond ten minutes", *Teaching of Psychology* 34(2), 2007 ([SAGE](https://journals.sagepub.com/doi/10.1080/00986280701291291); *abstract and summaries only*) |
| Same, plus "attention spans are now 8 seconds" | **Not supported.** Bradbury traces the 10–15-minute figure to very few primary sources and argues the data don't support it. He treats the 8-second figure (a 2015 Microsoft Canada marketing report, widely repeated in the press) as no basis for teaching decisions | Bradbury, "Attention span during lectures: 8 seconds, 10 minutes, or more?", *Advances in Physiology Education* 40(4), 2016 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/28145268/); *the full text returned 403, so the argument is from the abstract and summaries*) |
| "Put a change-up every 15–20 minutes" | **Practitioner advice** built on the same attention claim: one break in a 50-minute class, two (at about ⅓ and ⅔) in a 75-minute class | Middendorf & Kalish, "The 'change-up' in lectures", *TRC Newsletter* (Indiana University) 8(1), 1996 ([UNSW copy](https://www.learningenvironments.unsw.edu.au/sites/default/files/documents/2.%20The%20Change%20up%20in%20Lectures.pdf)) |
| "Attention flickers, and activities reset it" | **Supported in direction.** Lapses are short and frequent, and fewer during polls and demos (Bunce et al. 2010); tests between segments reduce mind wandering (Szpunar et al. 2013) | §1.1 |

**What to take from it:** there is no reliable clock that says "change at minute 10". There *is* good evidence that asking the audience to do something (answer, retrieve, predict) keeps more of them with you and improves learning. So the useful rule is about *how long the audience has gone without doing anything*, not about a fixed attention limit. (The "every few minutes" cadence in §5 is my synthesis.)

---

## 3. Structure: which devices the evidence supports

### 3.1 The theory in one paragraph

Working memory is small. Cognitive load theory (Sweller, "Cognitive load during problem solving: Effects on learning", *Cognitive Science* 12(2), 1988, [doi:10.1207/s15516709cog1202_4](https://doi.org/10.1207/s15516709cog1202_4); *abstract and secondary summaries only*) and Mayer's cognitive theory of multimedia learning argue that instruction should spend that capacity on the essential material. Mayer & Moreno (2003) split the demands into **essential processing** (making sense of the material), **incidental processing** (caused by clutter or confusing layout) and **representational holding** (keeping things in mind). Every structural device below either cuts incidental processing (signaling, coherence) or spreads essential processing out (segmenting, pretraining).

### 3.2 Device by device

| Device | Evidence | Source | Verdict |
| --- | --- | --- | --- |
| **Signaling** (cues that show the structure: headings, outlines, highlighted keywords, a map of the lesson's parts) | "Signaling: Provide cues for how to process the material." Mautone & Mayer's signaled version stressed key words, added arrows, added **"an outline and headings"**, and added **"a map showing which of three parts of the lesson was being presented"**. Transfer improved, d = .74 | Mayer & Moreno 2003, p. 48 | Supported, but **one study**, and the map came bundled with other signals, so its own effect can't be separated |
| …in meta-analyses | 103 studies, about 12,200 participants: signaling helped retention (**g ≈ 0.53**) and transfer (**g ≈ 0.33**) | Schneider, Beege, Nebel & Rey, "A meta-analysis of how signaling affects learning with media", *Educational Research Review* 23, 2018 ([doi:10.1016/j.edurev.2017.11.001](https://doi.org/10.1016/j.edurev.2017.11.001)). *Figures from a [secondary umbrella summary](https://www.qic-wd.org/sites/default/files/Umbrella%20Summary%20-%20Signaling%20in%20Training%20111021.pdf); abstract not reached* | Supported |
| | Signals linking text and pictures: small to medium effect (**r = .17**), larger for learners with **low prior knowledge** | Richter, Scheiter & Eitel, *Educational Research Review* 17, 2016 ([CORE](https://core.ac.uk/download/84109201.pdf)) | Supported. This audience is low in prior knowledge on both topics |
| | In printed text, headings, previews, overviews and summaries mainly improve memory for the content they signal, and do little for content they don't | Lorch, "Text-signaling devices and their effects on reading and memory processes", *Educational Psychology Review* 1(3), 1989 ([Springer](https://link.springer.com/doi/10.1007/BF01320135); *abstract only*) | Supported for text; a reason to put the *key* ideas on the signal, not every topic |
| **Segmenting** (bite-size chunks with a pause between) | Meta-analysis of 56 investigations, 88 comparisons: small-to-medium benefits for retention and transfer. The studies are of **learner-paced** multimedia segments | Rey et al., "A meta-analysis of the segmenting effect", *Educational Psychology Review* 31, 2019 ([MPI record](https://is.tuebingen.mpg.de/publications/rey2018segmenting)) | Supported for multimedia. Carrying it over to a live lecture, where a section break or activity is the "pause", is an inference |
| **Pretraining** (teach the names and parts first) | "Provide pretraining in names and characteristics of components." Three experiments, median **d = 1.00** | Mayer & Moreno 2003, p. 47 (Mayer, Mathias & Wetzell 2002) | Supported for systems with named parts. The 4D names on `ai-fluency` before the four D slides is already this |
| **Advance organizer** | Ausubel's organizer is material given *before* the lesson "at a higher level of abstraction, generality, and inclusiveness". He distinguished it from an **overview or summary**, which sits at the same level as the content | Ausubel, *Journal of Educational Psychology* 51, 1960, pp. 267–272 ([doi:10.1037/h0046669](https://doi.org/10.1037/h0046669)); definition via [HKU summary](https://kb.edu.hku.hk/?p=318), *secondary* | **Mixed.** Early meta-analyses found small positive effects (Luiten, Ames & Ackerson, *AERJ* 17, 1980; Stone, 1983), with aural organizers doing better than written ones (*per secondary summaries; effect sizes not checked*). A list of agenda topics is an *overview*, not an Ausubel organizer. A single big idea that ties the parts together is closer |
| **Learning objectives** ("today you'll learn…") | In three lab experiments, reading objectives before passages improved final-test scores compared with none, but **turning the objectives into pretest questions worked best** | Sana, Forrin et al., "Optimizing the efficacy of learning objectives through pretests", *CBE—Life Sciences Education* 19(3), 2020 ([journal page](https://lifescied.org/doi/10.1187/cbe.19-11-0257); *full text 403, findings from the abstract and repository records*) | Supported, modestly. Objectives phrased as **questions** beat plain statements |
| | Gagné's events 1–3: "Gain attention", "Inform students of the objectives" before instruction, "Stimulate recall of prior learning" | Gagné, Briggs & Wager, *Principles of Instructional Design*, 4th ed. 1992, via [NIU's guide](https://www.niu.edu/citl/resources/guides/instructional-guide/gagnes-nine-events-of-instruction.shtml) *(secondary)* | A **design model**, not an experiment. It has a theoretical rationale (expectancy), but the order is convention |
| **Section covers / divider slides** | No study I found tests divider slides as such. They are one form of signaling (the lesson map above) and mark segment boundaries | Inference from the signaling and segmenting rows | **Convention with indirect support.** They help most if they show *where we are in the whole*, not just the next title |
| **Recaps between sections** | Begin with "a short review of previous learning" (Rosenshine's first principle); return to material weekly and monthly | Rosenshine, "Principles of Instruction", *American Educator*, Spring 2012 (*via [Chartered College summaries](https://my.chartered.college/early-career-hub/applying-rosenshine-to-the-secondary-classroom/); the article was not opened*) | Supported **if the recap is retrieval**: a question the audience answers (§1.1). A recap slide that only re-lists points is re-study, which Roediger & Karpicke found weaker after a delay |
| **Closing summary** | Summaries are a signal and help memory for what they signal (Lorch 1989). Retrieval at the end does more | §1.1, §3.2 | A list of takeaways is **convention**; a closing **question or task** is the evidence-backed version |

---

## 4. What the practitioners say, and where it matches the research

| Practitioner | Core idea (owner's words where available) | Source | Matches the research? |
| --- | --- | --- | --- |
| **Nancy Duarte** | A talk moves back and forth between **"what is"** and **"what could be"**, and ends on a call to action (her "new bliss"). Duarte calls this the Presentation Sparkline™ in *Resonate* (2010) | Duarte blog, ["Creating moments of impact: Using Sparklines…"](https://www.duarte.com/blog/creating-moments-of-impact-using-sparklines-for-strategic-conversations/), 6 Sep 2024 (guest post by Lisa Kay Solomon). *The "what is / what could be" and "new bliss" wording comes from secondary summaries; the free [Resonate e-book](https://www.duarte.com/resonate-book/) sits behind a form and wasn't read* | Partly. It's a structure for persuasion and tension, not a learning study. Mar et al. (2021) support narrative's memory advantage in general |
| **Nancy Duarte**, *slide:ology* (2008) | Slides as visual documents designed for glance-reading; the audience can only take in one thing at a time | *Book not read; no primary page found. Mentioned for completeness, not relied on* | Matches coherence and signaling in spirit |
| **Garr Reynolds** | "Restraint in preparation. Simplicity in design. Naturalness in Delivery." "Bullet-point filled slides with reams of text become a barrier to good communication." He also warns against the "slideument": a slide trying to be both a document and a visual | [garrreynolds.com](https://garrreynolds.com/); *Presentation Zen* (3rd ed., [O'Reilly](https://oreilly.com/library/view/presentation-zen-simple/9780135897751)) | Yes, on coherence and redundancy. Its aesthetic claims (empty space, Japanese design ideas) are taste, not tested |
| **Michael Alley** (Penn State) | "The assertion-evidence approach is based on two principles: (1) build the presentation on messages, not topics" and "support the messages with visual evidence rather than bulleted lists" | [Penn State, Teaching Presentations](https://writing.engr.psu.edu/teaching_presentations.html); [research page](https://writing.engr.psu.edu/research.html) | Yes. Tested by Garner & Alley (2013), §1.1 |
| **Edward Tufte** | *The Cognitive Style of PowerPoint* (2003; 2nd ed. 2006, also in *Beautiful Evidence*) argues that slideware's low resolution and nested bullet outlines fragment reasoning and serve the presenter rather than the audience. His Columbia shuttle analysis was cited by the accident investigation board. He prefers dense, high-resolution handouts | [edwardtufte.com ebook page](https://www.edwardtufte.com/?p=579); [Columbia evidence](https://www.edwardtufte.com/notebook/the-columbia-evidence/). *The essay itself wasn't read; the argument is from Tufte's site and from [Farkas's critique](https://faculty.washington.edu/farkas/dfpubs/Farkas-Toward%20A%20Better%20Understanding%20of%20PowerPoint.pdf), which notes that Doumont, Shwom & Keller and Norman challenged him and that the Columbia slide was unusually deep in bullets* | Partly. It agrees with the case against bullets. It disagrees with Reynolds on density: Tufte puts detail on paper, Reynolds keeps it off the screen. This deck already has both: the projected stage and the phone material view |

**Where they all agree:** fewer words on screen, one message per slide, evidence (pictures, data) over bullet lists, and a shape that moves somewhere. That agreement lines up with the coherence, redundancy and signaling research. **Where they're only convention:** specific word limits, the "rule of three", and layout variety for its own sake.

---

## 5. This deck: **MY SYNTHESIS, NOT SOURCED**

### 5.1 Rules carried into the proposals

From the evidence: (1) the audience should *do* something at least every 6–8 minutes (cadence is my choice, §2); (2) recaps and the close are **questions**, not lists; (3) objectives are phrased as **questions**; (4) every section cover shows **where we are in the whole** (the lesson map); (5) fun comes from activities and relevant imagery, never from off-topic decoration.

From the owner's standing design preferences: **no eyebrow or kicker labels**, so no mono/uppercase tags and no numbered tags like "01 / SECTION" above a title or figure. Section covers have to signal the section through **scale, colour, imagery and layout**. The proposed slide copy is written for the students and never carries the reasons behind the design. No rounded-full pill shapes in any new block. Reference decks shape layout only, never wording.

### 5.2 Rhythm audit of the current sequence

Layouts follow `slideLayout()` in `lib/ciputra/deck.ts`. "Do" marks a slide where the audience acts on their phone (a poll). Minutes come from each slide's notes.

| # | Slide id | Tone | Layout | Do | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | `title` | paper | cover | | — |
| 2 | `about-me` | paper | profile | | 1 |
| 3 | `poll-ai-tools` | paper | poll | **yes** | 2 |
| 4 | `levels` | paper | poll | **yes** | 3 |
| 5 | `hackathon-teaser` | brand | weights | | 1 |
| 6 | `work-stats` | ink | stat | | 2 |
| 7 | `business-stats` | paper | stat | | 2 |
| 8 | `id-companies` | paper | grid | | 2 |
| 9 | `ai-fluency` | ink | grid | | 1 |
| 10 | `delegation` | paper | poll | **yes** | 2 |
| 11 | `description` | paper | grid | | 3 |
| 12 | `discernment` | paper | grid | | 3 |
| 13 | `diligence` | paper | split | | 2 |
| 14 | `poll-guess` | paper | poll | **yes** | 2 |
| 15 | `brand-person` | paper | split | | 3 |
| 16 | `brand-story` | paper | split | | 2 |
| 17 | `gap-prompts` | paper | grid | | 2 |
| 18 | `moodboard` | paper | grid | | 3 |
| 19 | `color` | paper | grid | | 2 |
| 20 | `visual-prompt` | paper | grid | | 3 |
| 21 | `signature` | paper | split | | 2 |
| 22 | `swap-test` | ink | statement | | 1 |
| 23 | `hackathon` | brand | split | (40-min build) | 40 |

**Where the rhythm sags:**

1. **Slides 15–22: about 18 minutes with no poll**, at the point in the session where the room is most tired. The "Coba:" callouts invite students to try prompts, but nothing on the phone asks them to. This is the biggest gap.
2. **Slides 17–20: four `grid` slides in a row** (four or five tiles plus a callout each). They look alike and are equally dense, so nothing stands out.
3. **Slides 6–8: two stat slides and a grid with no interaction** (6 minutes), right after the two opening polls.
4. **Slides 11–12: two grids** of four and three tiles, both on paper.
5. **No boundary anywhere.** Tone changes (ink, brand) are spread across stats, frameworks and the hackathon, so colour doesn't mean "new part". The one structural signal, `ai-fluency`'s callout ("Hari ini semuanya kita pakai buat satu hal: moodboard brand-mu."), is buried as the eighth slide of content.

### 5.3 Proposed structure

New slides are in **bold**; existing slides keep their ids. Every existing id is mapped.

| Part | Slides (in order) | What it does | Min |
| --- | --- | --- | --- |
| **Opening** | `title` · `about-me` · `poll-ai-tools` · `work-stats` · `business-stats` · `levels` · `hackathon-teaser` · **`today`** | Attention (poll), "what is" (the stats: most businesses stop at the basic level), "where are you?" (levels poll), "what could be" (the hackathon and its prize), then the map of the session | 12 |
| **Part 1: AI Fluency** | **`part-ai-fluency`** · `id-companies` · `ai-fluency` · `delegation` · `description` · `discernment` · `diligence` · **`recap-ai-fluency`** | The cover opens the part; `id-companies` shows real AI use; the 4D names come first (pretraining), then one D per slide; it closes on a retrieval poll | 14 |
| **Part 2: Branding** | **`part-branding`** · `poll-guess` · `brand-person` · `brand-story` · `gap-prompts` · `moodboard` · `signature` · `color` · `visual-prompt` · `swap-test` | The cover, then the guessing game as the hook (a pretest: they answer before being taught). `signature` moves up to sit right after `moodboard`, which breaks the grid run. `color` and `visual-prompt` gain interaction (§5.5) | 21 |
| **Hackathon** | **`part-hackathon`** · `hackathon` | The cover marks the switch; the brief slide doubles as the recap of Part 2, since each step points back to a slide | 40 |
| **Close** (after the reveal, back in the slides phase) | **`levels-after`** · **`close`** | Bookend: re-vote the same four levels, then one task to take home | 2 |

**Time:** the new slides add about 6 minutes (covers 30 seconds each, `today` 1, `recap-ai-fluency` 2, close 2). To stay inside 90: show `work-stats` and `business-stats` in about 1 minute each (or merge them), keep `id-companies` to 1 minute, cover only the Pesaing and Celah items of `gap-prompts` (already suggested in its notes), and run the close in the last 2 minutes after the reveal. The `business-stats` note ("We come back to these levels on the last slide") becomes true again with `levels-after`.

**Why `work-stats` and `business-stats` move before `levels`:** the `levels` notes already lean on "76% of Indonesian businesses using AI are still at the basic level", which today comes *after* it. Putting the stats first makes the levels vote land: "most businesses are at level 1; where are you?"

**Why `id-companies` opens Part 1** instead of closing the opening: it is the first slide about *using AI well*, and its notes end on "Each one starts from knowing the customer", which is a good thread to pick up again on `part-branding`. If time runs short, cut it.

### 5.4 Section covers without eyebrows

The covers must say "new part" without a label above the title. Three signals, used together:

- **The lesson map.** A new `map` block (§5.6) shows the three parts (AI Fluency, Branding, Hackathon) as three large shapes or words in one row, with the current part filled in and the others drawn in outline. It appears on `today`, on each cover and on `close`, always in the same place, so the room learns to read it. No numbers or "Bagian 1" text: position and fill carry the order. (This is the closest thing to the "map showing which of three parts of the lesson was being presented" in Mautone & Mayer's signaled version, §3.2.)
- **Scale.** The cover title is the part's name alone, set much larger than any content-slide title, with at most one short lead line.
- **Colour and imagery per part.** Give each part one tone and one figure, used *only* on its cover (and the matching map shape): Part 1 in `ink`, the Hackathon in `brand` (it already owns that tone through `hackathon-teaser` and `hackathon`), and Part 2 in a new fourth tone, so the three covers can't be mistaken for each other. Each cover gets its own hairline figure. Reusing `formulir` for Part 1 and `kemasan` for Part 2 works, but a new figure per cover is better, since those two already appear on content slides. For the content slides, take `ink` off `work-stats` and `ai-fluency` so that a dark full-bleed slide means "new part"; `swap-test` can stay `ink`, as it's the part's final check.

### 5.5 New and changed slides (draft copy in Bahasa Indonesia, gloss in English)

| Slide id | Title (ID) / gloss | Blocks | Notes for the lecturer |
| --- | --- | --- | --- |
| **`today`** | **Hari ini kita belajar…** / Today we'll learn… | `map` with three items, each phrased as a question (§3.2: question objectives beat statements). **AI Fluency**: "Bagian mana yang dikerjain AI, bagian mana yang kamu?" · **Branding**: "Gimana bikin brand yang nggak ketuker sama pesaing?" · **Hackathon**: "Bisa nggak kamu bikin moodboard-nya dalam 40 menit?" Callout: "Satu brand, satu moodboard." | Read the three questions; don't answer them. Say we'll come back to them at the end. 1 minute |
| **`part-ai-fluency`** | **AI Fluency** | `map` (first item active), `figure`, one `lead`: "Empat kebiasaan biar AI beneran bantu." | Ten seconds: "Bagian pertama." Then go straight to `id-companies` |
| `ai-fluency` *(changed)* | (unchanged) | Drop `tone: "ink"` (§5.4). Its callout stays | — |
| `description` *(optional change)* | (unchanged) | Make it a **`compare` poll**. The kind already exists in `deck.ts`, unused: `task` "Bikin 2 persona pembeli sambal", A = a one-line prompt with its generic output, B = the four-part prompt with its specific output. "Mana yang lebih kepake?" Keep the four tiles on the phone material view | Breaks the 11–12 grid pair and makes students *judge* (Discernment) before being told. +1 minute |
| **`recap-ai-fluency`** | **Kamu yang ambil keputusan** / You make the call | `choice` poll, scenario: "AI ngasih daftar 5 toko sambal terlaris di Shopee, lengkap sama omzetnya. Terus?" a: "Langsung masukin ke slide pitch" · b: "Cek sendiri di Shopee dulu" · c: "Minta AI bikin 10 lagi". | Answer b (Discernment). Ask one student which D options a and c skip. This is retrieval, not a summary. 2 minutes |
| **`part-branding`** | **Branding** | `map` (second item active), `figure`, `lead`: "Biar orang inget brand-mu, bahkan tanpa baca namanya." *(If `signature`'s lead keeps this line, use "Dari 'orang', cerita, sampai moodboard." here instead.)* | Pick up the `id-companies` thread: all three started from knowing the customer. 20 seconds |
| `signature` *(moved)* | (unchanged) | Moves to right after `moodboard`. Edit `moodboard`'s note "plus one signature (three slides on)" to "(next slide)" | — |
| `color` *(optional change)* | (unchanged) | Add a `choice` poll: "Buat Dimas si anak kos, palet mana?" with two palettes. This needs swatches in the option (a small extension, §5.6). Or keep the slide and run the poll on the phone only | Fills the Part 2 poll gap. +1 minute |
| `visual-prompt` *(optional change)* | (unchanged) | A **`compare` poll**: A = keyword list ("sambal, botol, aesthetic, 4k"), B = the five-part scene prompt; the output of each is an image. "Mana yang lebih kayak brand-mu?" This needs an image output on `PollOption` (§5.6) | The strongest fix for the sag: they *see* why describing the scene works. +1 minute |
| **`part-hackathon`** | **Mini hackathon** | `map` (third item active), the `tangga` figure (moved from `hackathon`), `lead`: "40 menit. Satu moodboard. Satu juara." | Switch the phase to Hackathon after the next slide, not this one |
| `hackathon` *(changed)* | (unchanged) | Drop the `figure` (it's on the cover now). This leaves `lead` + `bullets` + `callout`: one fewer thing to read in the most important brief of the day | — |
| **`levels-after`** | **Sekarang kamu di level mana?** / Which level are you at now? | The same `levels` poll under a new id, so the votes stay separate. Show the opening result next to it | The bookend. Most should move from level 1 to level 2. 1 minute |
| **`close`** | **Satu prompt buat minggu ini** / One prompt for this week | `map` with all three parts filled in, then `callout`: "Tulis satu prompt yang bakal kamu pakai buat bisnismu minggu ini. Pakai peran, konteks, tugas, format." | A closing retrieval task, not a list of takeaways. Mention the free AI Fluency course on Anthropic Academy here, not on `ai-fluency`. 1 minute |

`today`, the covers and the close never say *why* the deck is structured this way. They just show the map.

### 5.6 New or extended block kinds

| Change | Shape | Where it's used | Layout |
| --- | --- | --- | --- |
| **`map`** (new block) | `{ kind: "map"; items: readonly { label: string; text?: string }[]; active?: number }`. `active` omitted = all filled (the close). The `text` shows on `today` only | `today`, the three covers, `close` | A new `"section"` layout when a slide's blocks are `map` + at most a `figure` and a `lead`. `today` can use the same layout with `text` visible. Render the current item filled in its part's tone and the rest as outlines; no numerals, no small caps above the title, square or squircle shapes (no full-round pills) |
| **A fourth `SlideTone`** | e.g. one more tone next to `"paper" \| "ink" \| "brand"` | `part-branding` and the Part 2 shape in `map` | — |
| **`compare` poll with images** | Add an optional image to `PollOption` (`output` stays as the text fallback) | `visual-prompt`; `description` works with text output as it is | The existing `"poll"` layout |
| **Swatches on `ChoiceOption`** (optional) | An optional `colors: readonly string[]` | `color` | The existing `"poll"` layout |

The `map` block is the one that matters: it carries the agenda, the section signal and the close with one component, and it's the only proposal that rests on a direct (if small) piece of evidence. The two poll extensions are what fix the Part 2 sag. If only one can be built before Thursday, build `map`, and run the `color` and `visual-prompt` comparisons by showing two images and voting with the existing `choice` poll (options "A" and "B").

### 5.7 The new rhythm

Opening: poll → stat → stat → poll → weights → map. Part 1: cover → grid → grid → poll → (compare poll) → grid → split → poll. Part 2: cover → poll → split → split → grid → grid → split → (poll) → (compare poll) → statement. That leaves no more than two grids in a row. The longest stretch without a phone poll is still `brand-person` to `signature` (five slides, about 12 minutes). Cover it by making the pair game in `brand-person`'s notes (the partner asks questions, the student answers in character, the partner guesses the business) a fixed part of the slide instead of "if there's time", so the room is doing something at the start of that stretch. Everywhere else the audience acts at least every three slides (about 7 minutes).

---

## 6. Gaps and claims not verified from a primary source

- **Full texts not reached:** Bradbury 2016 (403), Bunce et al. 2010 (401), Sana et al. 2020 (403), Yang et al. 2021 (PubMed blocked), Wilson & Korn 2007, Lorch 1989, Ausubel 1960, Sweller 1988, Hartley & Davies 1976. Their findings come from abstracts, repository records or secondary summaries, as marked.
- **Effect sizes from secondary sources:** Schneider et al. 2018 (g 0.53 / 0.33), Yang et al. 2021 (g 0.50), Sundararajan & Adesope 2020 (g −0.33), Szpunar et al. 2013 (40% → 20%). The advance-organizer meta-analyses (Luiten et al. 1980; Stone 1983) were not checked for numbers at all.
- **Mayer & Moreno 2003:** read in full from a course copy. The effect-size column of Table 3 didn't extract aligned to its rows, so only the effect sizes stated in the body text are quoted (segmenting 1.36 from one study, pretraining median 1.00, coherence median .90, signaling .74 from one study).
- **Duarte:** the "what is / what could be" and "new bliss" terms come from secondary summaries; *Resonate* and *slide:ology* were not read.
- **Tufte:** the essay was not read; the argument comes from his site and from Farkas's critique.
- **Reynolds:** quotes are from his own site; the book was not read.
- **Gagné and Rosenshine:** via university teaching-centre pages and Chartered College summaries.
- **Not found:** any experiment on section-divider slides, agenda slides or layout variety as such. The verdicts in §3.2 that rest on inference say so.

---

## Sources

**Attention and engagement**
- Freeman, S. et al. (2014). Active learning increases student performance in science, engineering, and mathematics. *PNAS* 111(23), 8410–8415. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4060683)
- Szpunar, K. K., Khan, N. Y. & Schacter, D. L. (2013). Interpolated memory tests reduce mind wandering and improve learning of online lectures. *PNAS* 110(16), 6313–6317. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3631699)
- Bunce, D. M., Flens, E. A. & Neiles, K. Y. (2010). How long can students pay attention in class? A study of student attention decline using clickers. *Journal of Chemical Education* 87(12), 1438–1443. [ProQuest record](https://www.proquest.com/docview/870288963) *(abstract only)*
- Wilson, K. & Korn, J. H. (2007). Attention during lectures: Beyond ten minutes. *Teaching of Psychology* 34(2), 85–89. [SAGE](https://journals.sagepub.com/doi/10.1080/00986280701291291) *(abstract only)*
- Bradbury, N. A. (2016). Attention span during lectures: 8 seconds, 10 minutes, or more? *Advances in Physiology Education* 40(4), 509–513. [PubMed](https://pubmed.ncbi.nlm.nih.gov/28145268/) *(abstract only)*
- Middendorf, J. & Kalish, A. (1996). The "change-up" in lectures. *TRC Newsletter* 8(1), Indiana University. [UNSW copy](https://www.learningenvironments.unsw.edu.au/sites/default/files/documents/2.%20The%20Change%20up%20in%20Lectures.pdf)

**Retrieval, pretesting and objectives**
- Roediger, H. L. & Karpicke, J. D. (2006). Test-enhanced learning. *Psychological Science* 17(3), 249–255. [PubMed](https://pubmed.ncbi.nlm.nih.gov/16507066/); [WashU release](https://source.washu.edu/2006/04/repeated-testing-better-than-repeated-studying/)
- Yang, C., Luo, L., Vadillo, M. A., Yu, R. & Shanks, D. R. (2021). Testing (quizzing) boosts classroom learning: A systematic and meta-analytic review. *Psychological Bulletin* 147(4). [PubMed](https://pubmed.ncbi.nlm.nih.gov/33683913/)
- Richland, L. E., Kornell, N. & Kao, L. S. (2009). The pretesting effect: Do unsuccessful retrieval attempts enhance learning? *Journal of Experimental Psychology: Applied* 15(3), 243–257. [PubMed](https://pubmed.ncbi.nlm.nih.gov/19751074/)
- Sana, F., Forrin, N. D. et al. (2020). Optimizing the efficacy of learning objectives through pretests. *CBE—Life Sciences Education* 19(3). [Journal page](https://lifescied.org/doi/10.1187/cbe.19-11-0257)
- Gagné, R. M., Briggs, L. J. & Wager, W. W. (1992). *Principles of Instructional Design*, 4th ed. Via [NIU CITL](https://www.niu.edu/citl/resources/guides/instructional-guide/gagnes-nine-events-of-instruction.shtml) *(secondary)*
- Rosenshine, B. (2012). Principles of instruction. *American Educator* 36(1). Via [Chartered College](https://my.chartered.college/early-career-hub/applying-rosenshine-to-the-secondary-classroom/) *(secondary)*

**Cognitive load, multimedia learning and structure**
- Sweller, J. (1988). Cognitive load during problem solving: Effects on learning. *Cognitive Science* 12(2), 257–285. [doi:10.1207/s15516709cog1202_4](https://doi.org/10.1207/s15516709cog1202_4)
- Mayer, R. E. & Moreno, R. (2003). Nine ways to reduce cognitive load in multimedia learning. *Educational Psychologist* 38(1), 43–52. [Taylor & Francis](https://www.tandfonline.com/doi/abs/10.1207/S15326985EP3801_6); read via [course copy](https://www.uky.edu/~gmswan3/575/9_ways_to_reduce_CL.pdf)
- Schneider, S., Beege, M., Nebel, S. & Rey, G. D. (2018). A meta-analysis of how signaling affects learning with media. *Educational Research Review* 23, 1–24. [doi:10.1016/j.edurev.2017.11.001](https://doi.org/10.1016/j.edurev.2017.11.001); figures via [umbrella summary](https://www.qic-wd.org/sites/default/files/Umbrella%20Summary%20-%20Signaling%20in%20Training%20111021.pdf) *(secondary)*
- Richter, J., Scheiter, K. & Eitel, A. (2016). Signaling text–picture relations in multimedia learning: A comprehensive meta-analysis. *Educational Research Review* 17, 19–36. [CORE](https://core.ac.uk/download/84109201.pdf)
- Rey, G. D. et al. (2019). A meta-analysis of the segmenting effect. *Educational Psychology Review* 31, 389–419. [MPI record](https://is.tuebingen.mpg.de/publications/rey2018segmenting)
- Lorch, R. F. (1989). Text-signaling devices and their effects on reading and memory processes. *Educational Psychology Review* 1(3), 209–234. [Springer](https://link.springer.com/doi/10.1007/BF01320135)
- Ausubel, D. P. (1960). The use of advance organizers in the learning and retention of meaningful verbal material. *Journal of Educational Psychology* 51, 267–272. [doi:10.1037/h0046669](https://doi.org/10.1037/h0046669); definition via [HKU](https://kb.edu.hku.hk/?p=318) *(secondary)*
- Luiten, J., Ames, W. & Ackerson, G. (1980). A meta-analysis of the effects of advance organizers on learning and retention. *American Educational Research Journal* 17, 211–218 *(not read)*
- Hartley, J. & Davies, I. K. (1976). Preinstructional strategies: The role of pretests, behavioral objectives, overviews, and advance organizers. *Review of Educational Research* 46(2), 239–265 *(not read)*
- Sundararajan, N. & Adesope, O. (2020). Keep it coherent: A meta-analysis of the seductive details effect. *Educational Psychology Review* 32(3), 707–734. [WSU news](https://news.wsu.edu/press-release/2020/03/19/seductive-details-inhibit-learning)
- Mar, R. A., Li, J., Nguyen, A. T. P. & Ta, C. P. (2021). Memory and comprehension of narrative versus expository texts: A meta-analysis. *Psychonomic Bulletin & Review* 28(3), 732–749. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8219577)

**Slide design practitioners**
- Garner, J. K. & Alley, M. P. (2013). How the design of presentation slides affects audience comprehension: A case for the assertion–evidence approach. *International Journal of Engineering Education* 29(6), 1564–1579. [PDF](https://www.ijee.ie/articles/Vol29-6/23_ijee2791ns.pdf)
- Alley, M., Penn State: [Teaching Presentations](https://writing.engr.psu.edu/teaching_presentations.html); [Research](https://writing.engr.psu.edu/research.html)
- Duarte, N. *Resonate* (2010), [e-book page](https://www.duarte.com/resonate-book/); Duarte blog, [Creating moments of impact: Using Sparklines for strategic conversations](https://www.duarte.com/blog/creating-moments-of-impact-using-sparklines-for-strategic-conversations/) (2024)
- Reynolds, G. [garrreynolds.com](https://garrreynolds.com/); *Presentation Zen*, 3rd ed. [O'Reilly](https://oreilly.com/library/view/presentation-zen-simple/9780135897751)
- Tufte, E. *The Cognitive Style of PowerPoint: Pitching Out Corrupts Within* (2003; 2nd ed. 2006). [edwardtufte.com](https://www.edwardtufte.com/?p=579); [The Columbia evidence](https://www.edwardtufte.com/notebook/the-columbia-evidence/)
- Farkas, D. K. Toward a better understanding of PowerPoint deck design. [PDF](https://faculty.washington.edu/farkas/dfpubs/Farkas-Toward%20A%20Better%20Understanding%20of%20PowerPoint.pdf) *(critique of Tufte)*
