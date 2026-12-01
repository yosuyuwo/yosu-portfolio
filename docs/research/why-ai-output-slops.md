# Research: Why AI output looks generic, and what each workflow step does about it

**Question:** Why do AI-built landing pages and their copy come out "pasaran" (generic)? Is "AI fills every gap with the most average answer" a fair one-line claim for students? Which slop patterns are documented by the vendors themselves, which are folklore, and what does the evidence say reduces them? Can a multimodal model be trusted to run the 8 "Cek hasil" checks? What supports an A-vs-B demo slide, and how does this tie to Discernment in the 4D framework?

**Written:** 2026-12-01, for the slide "Kenapa hasilnya pasaran?" in the UC deck (`server/ciputra/slides-uc.ts`).

**How to read this:** §1–§7 answer the seven questions in order. §8 holds the slide-ready claims, the gap table and the claims not to make on stage. External claims are cited inline. Lines marked *synthesis* are my judgement, not a source's. This note does not repeat [`brand-intake-for-theme-and-landing-page.md`](./brand-intake-for-theme-and-landing-page.md), which covers *what to collect* before a build and how the four steps and the 8 checks were derived (its §6). This note covers *why* skipping those inputs produces generic output, and how far the checks can be trusted. Where the two overlap (the 8 checks, WCAG contrast, the swap test), it links back instead of repeating.

---

## 1. The mechanism: why output converges on the typical

### 1.1 What the evidence says

| Finding | Source | What it supports | Limits |
| --- | --- | --- | --- |
| "RLHF significantly reduces output diversity compared to SFT across a variety of measures", implying "a tradeoff … between generalisation and diversity" | [Kirk et al. 2023, arXiv 2310.06452](https://arxiv.org/abs/2310.06452) | Preference tuning (what makes chat models pleasant) narrows the range of outputs | Measured on summarisation and instruction following with specific models, not on web design |
| "Post-training alignment often reduces LLM diversity, leading to a phenomenon known as mode collapse." The authors name a data-level driver, "typicality bias in preference data, whereby annotators systematically favor familiar text", and show "it plays a central role in mode collapse". Asking the model to verbalise a distribution of answers "increases diversity by 1.6-2.1x over direct prompting" in creative writing | [Zhang et al., Verbalized Sampling, arXiv 2510.01171](https://arxiv.org/abs/2510.01171) (ICML 2026 per [PMLR](https://proceedings.mlr.press/v306/zhang26hy.html)) | The default answer is the *familiar* one, because people rating training answers preferred the familiar. The variety is still in the model and a prompt can bring it back | One research group's account. It argues against "the algorithm alone" as the cause, so the cause itself is contested |
| Aligned models "tend towards narrow behaviors", e.g. "prioritizing pleasant writing over creative originality"; base models "consistently outperform their popular aligned forms" on tasks that need unpredictable output | [West & Potts 2025, arXiv 2505.00047](https://arxiv.org/abs/2505.00047) | Same direction as Kirk and Zhang: tuning trades originality for pleasantness | Mostly Llama-3.1 variants |
| "intra-model repetition, where a single model consistently generates similar responses" and "inter-model homogeneity, where different models produce strikingly similar outputs" | [Jiang et al., Artificial Hivemind, arXiv 2510.22954](https://arxiv.org/abs/2510.22954) (NeurIPS 2025 oral, [listing](https://neurips.cc/virtual/2025/oral/121422)) | Switching from Claude to Gemini does not by itself escape the generic answer | Open-ended text queries, not pages |
| The effect is "pervasive but uneven" across 23 open-weight models and 13 languages, and its size "is associated with a model's competence in a language" | [Davey et al., arXiv 2610.16755](https://arxiv.org/abs/2610.16755) | Homogeneity is not an English-only effect | Indonesian is **not** in the 13; the paper's limitations say so explicitly |
| Image models: preference tuning causes "Preference Mode Collapse", where models "converge on narrow, high-scoring outputs", "severely degrading generative diversity", driven by "over-optimization along the reward model's inherent biases" | [Chen et al., arXiv 2512.24146](https://arxiv.org/abs/2512.24146) | The same narrowing happens in text-to-image models | Preprint; a method paper that motivates its own fix. No primary study found on *aesthetic* convergence of real-world image tools |
| Anthropic's own explanation for web pages: "Distributional convergence. During sampling, models predict tokens based on statistical patterns in training data. Safe design choices–those that work universally and offend no one–dominate web training data. Without direction, Claude samples from this high-probability center." | [Anthropic Applied AI, "Improving frontend design through Skills", 12 Nov 2025](https://claude.com/blog/improving-frontend-design-through-skills) | The vendor's own account of why pages look alike, in nearly the words of the slide | A vendor blog, not a measured study. Puts the cause in training data, not in RLHF |

**Homogenisation of human work when people use AI:**

| Finding | Source | Limits |
| --- | --- | --- |
| AI story ideas made stories "more creative, better written, and more enjoyable, especially among less creative writers. However, generative AI–enabled stories are more similar to each other than stories by humans alone." The authors call it a social dilemma: "writers are individually better off, but collectively a narrower scope of novel content is produced." | [Doshi & Hauser 2024, *Science Advances* 10(28), via PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532) | The similarity increase is real but small: 10.7% (one AI idea) and 8.9% (five ideas) of the similarity range seen among human-only stories |
| Writing with InstructGPT (but not base GPT-3) caused "a statistically significant reduction in diversity", "mainly attributable to InstructGPT contributing less diverse text"; the users' own text was not homogenised | [Padmakumar & He, ICLR 2024, arXiv 2309.05196](https://arxiv.org/abs/2309.05196) | Argumentative essays. Points at the tuned model's contributions, not at people |
| ChatGPT users produced less semantically distinct ideas than users of a non-AI creativity tool; they also produced more ideas, in more detail, but felt less ownership | [Anderson, Shah & Kreminski, C&C 2024, arXiv 2402.01536](https://arxiv.org/abs/2402.01536) | 36 participants |
| GPT-4 idea pools were less diverse than human groups', but "prompt engineering" raised diversity; chain-of-thought prompting came closest to human-group diversity | [Meincke, Mollick & Terwiesch 2024, arXiv 2402.01727](https://arxiv.org/abs/2402.01727) | Product-idea task only |
| Across five experiments ChatGPT-assisted brainstorming gave narrower idea sets (37 of 45 comparisons significant), partly because participants wrote similar prompts | Meincke, Nave & Terwiesch 2025, *Nature Human Behaviour*. **Secondary only:** the journal page didn't load; figures are from the authors' institute summary ([Wharton Mack Institute](https://mackinstitute.wharton.upenn.edu/2025/new-in-nature-chatgpt-decreases-idea-diversity-in-brainstorming/)) | Verify against the paper before quoting numbers on stage |

### 1.2 Verdict on "AI picks the average"

**Fair in spirit, wrong in one word.** The evidence supports "without direction, AI goes to the most *typical* or most *familiar* answer" (Anthropic's "high-probability center", Zhang's "typicality bias", Kirk's and West & Potts' reduced diversity). It does not support "average" in the literal sense: the model does not blend all options into a mean; it picks the most common mode. That distinction matters for a design class, because a blend of two good designs and the most common design are different failures (design-dna makes this point the other way round: "The average of two good designs is a bad design", `E:\design-gate\skills\design-dna\SKILL.md`).

Three limits a careful listener could raise:
- **Cause is contested.** Training data (Anthropic), preference data (Zhang), RLHF (Kirk; Juzek & Ward, §3), and people writing similar prompts (Meincke et al. 2025, secondary) are all proposed. The slide should state the effect, not one cause.
- **The variety is still in there.** Verbalized Sampling and Meincke 2024 show prompting recovers much of it. That is exactly why the workflow works, so it helps the slide.
- **Individual vs collective.** Doshi & Hauser found AI help made each story *better* while making the set more alike. "Generic" is a collective problem: your page looks like everyone else's, not necessarily worse.

**Safer wording (slide):** "Tanpa arahan, AI mengisi tiap celah dengan pilihan yang paling umum." (English: "Left without direction, AI fills every gap with the most common choice.") *Synthesis:* "paling umum" is also what "pasaran" means, so the claim and the slide title say the same thing.

---

## 2. Visual slop in AI-built pages

### 2.1 What the vendors themselves document

| Pattern | First-party source (quote) | Date / status |
| --- | --- | --- |
| Inter fonts, purple gradients on white, minimal animation | Unguided, Claude "will almost always conform to Inter fonts, purple gradients on white backgrounds, and minimal animations" ([Anthropic blog](https://claude.com/blog/improving-frontend-design-through-skills)) | Nov 2025 |
| Same list as a system prompt | "Avoid generic AI-generated aesthetics: Overused font families (Inter, Roboto, Arial, system fonts); Clichéd color schemes (particularly purple gradients on white backgrounds); Predictable layouts and component patterns; Cookie-cutter design that lacks context-specific character". It opens "You tend to converge toward generic, 'on distribution' outputs" ([Claude prompting best practices, Frontend design](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)) | Live, read 2026-12-01 |
| Defaults persist even when banned | "You still tend to converge on common choices (Space Grotesk, for example) across generations" (same page) | Live |
| **Current** clusters (replaces the purple list) | "AI-generated design right now clusters around some traits: 1. a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta or warm-clay accent (often near #D97757 …); 2. a near-black background with a single bright acid-green or vermilion accent; 3. a broadsheet-style layout with hairline rules …; 4. the SaaS-card kit: content chopped into identical rounded cards, one border-radius on everything …, the same soft grey shadow …, and gradient washes as decoration; 5. template chrome …: a tracked-out ALL-CAPS eyebrow label above every heading; meta strings joined with middle dots …; a '→' appended to link and button text." They "are defaults rather than choices, and they appear regardless of subject" ([anthropics/skills, `skills/frontend-design/SKILL.md`](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)) | Commit of 2026-09-03. The Dec 2025 version said "NEVER use … (Inter, Roboto, Arial, system fonts), cliched color schemes (particularly purple gradients on white backgrounds)"; the June 2026 version introduced the cream/terracotta cluster |
| Typographic tells | "Accenting just a single word or phrase in a headline …; Using all caps for labels; Adding unnecessary typographic labels above content"; numbered markers "(01 / 02 / 03)" only for real sequences; "fade-and-slide-up entrances on each section and hover transitions on every card are the generic default and read as AI-generated" (same skill) | 2026-09 |
| Default hero | "a big number with a small label, supporting stats, and a gradient accent is the default treatment" (same skill) | 2026-09 |
| Copy | "Copy can make a design feel as templated as the design itself" (same skill) | 2026-09 |
| OpenAI's list | "Use expressive, purposeful fonts and avoid default stacks (Inter, Roboto, Arial, system)"; "Cards: Default: no cards. Never use cards in the hero"; underspecified prompts make models "fall back to high-frequency patterns from the training data" ([OpenAI, Designing delightful frontends with GPT-5.4](https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4), undated page) | — |
| OpenAI, newest | "limit dominant purple/purple-blue gradients, beige/cream/sand/tan, dark blue/slate, and brown/orange/espresso palettes"; "Do not style page sections as floating cards"; hero H1 should be "the brand/product/place/person name or a literal offer/category" ([OpenAI, Frontend prompt instructions](https://developers.openai.com/api/docs/guides/frontend-prompt), targets GPT-5.5) | Live |
| Vercel v0 | No slop list. "The vague prompt forced v0 to guess"; "v0's defaults are good. Specific constraints make them great" ([Vercel, How to prompt v0, 15 Dec 2025](https://vercel.com/blog/how-to-prompt-v0)) | — |
| Claude Design | No slop list. "The more context you give Claude, the better your output will be"; "Be specific about what you're building, who it's for, and what matters most"; "Upload screenshots of existing designs, competitor products, wireframes, or visual inspiration" ([Claude Help: Get started with Claude Design](https://support.claude.com/en/articles/14604416-get-started-with-claude-design)) | Live; "available on Free, Pro, Max …" |
| Gemini Canvas | **Nothing found.** The help page ([Create docs, apps & more with Canvas](https://support.google.com/gemini/answer/16047321?hl=en)) covers how to use and share Canvas, not design quality | — |

**Local rules agree:** `.claude/rules/22-web-design-quality.md` bans "Default card grids with uniform spacing", "Stock hero section with centered headline, gradient blob, and generic CTA", "Uniform radius, spacing, and shadows", and "Default font stacks used without a deliberate reason". `E:\design-gate\skills\design-dna\SKILL.md` adds "When output looks generic, add a ban instead of a rule", and `ask-design-gate` routes "It looks generic / has no taste" to composing from 2–3 references.

**Not found in any first-party source:** emoji as icons, and "Welcome to …" as a named AI tell. They appear in the build prompt's avoid list and in the deck's demo; that is reasonable, but on stage call them common, not documented. *(The closest is OpenAI's hero rule above, which a "Welcome to" headline breaks.)*

### 2.2 The deck's own example is on Anthropic's current list

**Flag for the owner (synthesis, but the source is unambiguous):** the deck's worked case (`prep-feel`: "Terracotta, krem, hijau sage", "Judul serif yang lembut") and the demo's edit ("ganti tombol jadi terracotta") match cluster 1 of the current Anthropic skill almost exactly, including that #D97757 is "Anthropic's own Claude-interaction accent, so on a user's brief it reads as a tell". OpenAI's GPT-5.5 guidance also says to limit "beige/cream/sand/tan" and "brown/orange" palettes. Meanwhile the `prep-feel` speaker note names the *2025* tell ("gradasi ungu, kartu-kartu, tombol bulat").

The skill itself allows it: "Where the brief pins down a visual direction, follow it exactly", and the terracotta is tied to clay and glaze, so it is a choice, not a default. But a student who has seen Claude output will recognise it. Options: keep it and say out loud why (clay, glaze, the buyer); or move the example to a palette that is less of a known tell; and update the note to say purple *was* the 2025 tell and cream-plus-terracotta is the 2026 one.

### 2.3 Is "it's because Tailwind's default colour is indigo" documented?

| Claim | Status |
| --- | --- |
| Tailwind has a default *accent* colour that is indigo | **False as stated.** Tailwind ships a full palette with no designated primary; projects define their own via `--color-*` theme variables ([Tailwind: theme](https://tailwindcss.com/docs/theme), [colors](https://tailwindcss.com/docs/colors)) |
| Tailwind Labs' own example code uses indigo buttons | **Verifiable.** A GitHub code search for `bg-indigo-600` in the `tailwindlabs` org returns dozens of hits in the official Headless UI playgrounds (e.g. `tailwindlabs/headlessui` `playgrounds/react/page-examples/…`), checked 2026-12-01 |
| Tailwind UI used `bg-indigo-500` on every button, and a Tailwind author said so | **Secondary only.** Adam Wathan's post of 7 Aug 2025 ("I'd like to formally apologize for making every button in Tailwind UI use `bg-indigo-500` five years ago") is reported by news sites ([AIbase](https://news.aibase.com/news/20365)), but the original post on X could not be reached, and it was a joke |
| That default *caused* AI pages to turn purple | **Folklore.** No study traces model output colours to Tailwind UI. Anthropic's own explanation is the broader one: safe choices "dominate web training data". The indigo story is plausible as one contributor, not established |

**Verdict:** say "AI learned from millions of pages that look alike" (Anthropic's own wording supports that), not "it's Tailwind's fault".

---

## 3. Copy slop: over-used words and phrasings

| Finding | Source |
| --- | --- |
| In 15M+ PubMed abstracts, LLMs caused "an abrupt increase in the frequency of certain style words": *delves* (r = 28.0, i.e. 28× the expected 2024 frequency), *underscores* (13.8), *showcasing* (10.7). Of 379 excess style words in 2024, "66% were verbs and 14% were adjectives". At least 13.5% of 2024 abstracts were processed with LLMs, up to 40% in some subcorpora | [Kobak et al. 2025, *Science Advances* 11(27); arXiv 2406.07016](https://arxiv.org/html/2406.07016) |
| An estimated "between 6.5% and 16.9% of text submitted as peer reviews" at ICLR 2024, NeurIPS 2023, CoRL 2023 and EMNLP 2023 was substantially LLM-modified; higher near deadlines and in low-confidence reviews | [Liang et al., ICML 2024, arXiv 2403.07183](https://arxiv.org/abs/2403.07183) |
| Why "delve": testing is "consistent with RLHF playing a role"; no evidence for architecture or training-data causes | [Juzek & Ward, COLING 2025, arXiv 2412.11385](https://arxiv.org/abs/2412.11385) |
| Wikipedia's "Signs of AI writing" (WP:AISIGNS) is an **advice page by WikiProject AI Cleanup**, a community primary source, not a study. It lists "AI vocabulary" by era (e.g. 2023–mid-2024: *delve, tapestry, testament, pivotal, vibrant …*) and a section "Promotional and advertisement-like language (2023–2025)": *boasts a, vibrant, rich, profound, nestled, in the heart of, groundbreaking, renowned, diverse array …*. Its own caveats: "this list is descriptive, not prescriptive"; "Not all text featuring these indicators is AI-generated"; the words change over time ("delve" dropped off sharply in 2025), and it says the blatant promotional tone "is no longer common in newer LLM output unless a user specifically asks for it" | [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing), raw text read 2026-12-01 |

*Synthesis:* the promotional list is the one that matters for this class, because students *do* ask for marketing copy, which is the condition under which Wikipedia says the tone comes back.

**Indonesian:** I searched English and Indonesian terms (Garuda-indexed journals, IndoNLP-adjacent work, id.wikipedia). **No primary source lists over-used words in AI-written Indonesian.** What exists:
- [Adani, Rausanfita & Mustaqim 2025, *Scientific Journal of Informatics* 12(3)](https://journal.unnes.ac.id/journals/sji/article/download/27732/6304/112087) (high-school essays, IndoBERT plus lexical diversity, modal use and stopword ratio): "Students' essays show more linguistic diversity, while ChatGPT essays show consistency in the coherence and formality aspects." That supports "AI Indonesian is more uniform and more formal", not a word list.
- Detection studies (e.g. [IndoBERT detection, INTEC](https://journal.unm.ac.id/index.php/INTEC/article/view/14451)) report classifier accuracy, not vocabulary.
- The multilingual homogeneity paper (§1) excludes Indonesian.
- No Indonesian-Wikipedia equivalent of WP:AISIGNS was found.

So the copywriter skill's banned words ("berkualitas", "terbaik", "tak terlupakan") are the owner's editorial judgement, which is fine, but present them as "kata pasaran yang kami hindari", not as "kata khas AI".

---

## 4. What reduces genericness, by gap

Each finding is mapped to exactly one step.

| Finding | Source | Step |
| --- | --- | --- |
| "If the brief does not identify what the product or subject matter is, identify it yourself …: one concrete subject, the design's audience, and the design's primary job"; "The subject's industry, subject matter, materials, and vernacular are where distinctive visual choices come from" | [Anthropic frontend-design skill](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | Posisi |
| "Be specific about what you're building, who it's for, and what matters most" | [Claude Design help](https://support.claude.com/en/articles/14604416-get-started-with-claude-design) | Posisi |
| "v0 optimizes for assumed usage. If you don't define the context of use, it will guess." | [Vercel](https://vercel.com/blog/how-to-prompt-v0) | Posisi |
| "Providing context or motivation behind your instructions … can give Claude more information about your goals and help it deliver more targeted responses" | [Claude prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) | Posisi |
| Section "Ground the design in real content": "Providing the model with real copy, product context, or a clear project goal" | [OpenAI GPT-5.4 frontend blog](https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4) | Yang didapat |
| "Build with the brief's real content and subject matter throughout"; "Copy can make a design feel as templated as the design itself" | [Anthropic skill](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | Yang didapat |
| Hero H1 = "the brand/product/place/person name or a literal offer/category"; "Primary images and media should reveal the actual product, place, object …" | [OpenAI frontend prompt](https://developers.openai.com/api/docs/guides/frontend-prompt) | Yang didapat |
| "Reference screenshots or mood boards help the model infer layout rhythm, typography scale" | [OpenAI GPT-5.4 blog](https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4) | Feel |
| "Upload screenshots of existing designs, competitor products, wireframes, or visual inspiration" | [Claude Design help](https://support.claude.com/en/articles/14604416-get-started-with-claude-design) | Feel |
| Few-shot: "Prompts without few-shot examples are likely to be less effective"; but "if you include too many examples, the model may start to overfit the response to the examples" | [Google AI: Prompt design strategies](https://aistudio.google.com/docs/prompting-strategies) | Feel |
| Examples should be "Diverse: … vary enough that Claude doesn't pick up unintended patterns" | [Claude prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) | Feel |
| Telling Claude to "avoid Inter and Roboto" makes results "improve immediately", but it still converges on the next common choice (Space Grotesk) | [Anthropic blog](https://claude.com/blog/improving-frontend-design-through-skills); [prompting docs](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) | Feel (the avoid list in Build carries it) |
| Design fixation: designers shown an example solution repeat its features, even flawed ones | Jansson & Smith 1991, *Design Studies* 12(1). **Secondary only** (abstract not reachable; described in [a TU Delft review](https://repository.tudelft.nl/file/File_6a026941-2298-42fd-bf7a-dc08eaa73bd5)) | Feel (why the skill asks "what we take from each reference", not "make it like this") |
| Plan, then review it against the brief: "if any part of it reads like the generic default you would produce for any similar page … revise that part" | [Anthropic skill](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | Cek hasil |
| UI critique datasets used as few-shot and visual prompts gave "a 55% performance gain in LLM-generated UI feedback", though "current LLM-based techniques do not yet match the performance of human evaluators" | [Duan et al., UICrit, UIST 2024, arXiv 2407.08850](https://arxiv.org/abs/2407.08850) | Cek hasil |
| Prompting for variety (chain-of-thought, verbalised options) widens the idea pool | [Meincke et al. 2024](https://arxiv.org/abs/2402.01727); [Verbalized Sampling](https://arxiv.org/abs/2510.01171) | Posisi (two personas, two directions: the skills already ask for 2 options) |

*Synthesis:* the vendor docs agree on the direction (specific context, real content, references, constraints) but none measures the effect on a landing page. The measured evidence (Meincke, Verbalized Sampling, UICrit) is on ideas, text and critique. So "each step closes a gap" is well-grounded as vendor guidance and moderately grounded as measured fact.

*Synthesis on teams:* Meincke et al. 2025 suggest convergence partly comes from people writing similar prompts. All teams start from the same build prompt, so their pages will converge unless the bracketed inputs (Posisi, Yang didapat, Feel) differ. That is the strongest argument to students for doing the prep steps properly.

---

## 5. Can the model run Cek hasil on a screenshot?

### 5.1 Evidence

- **Contrast is computed, not perceived.** WCAG defines contrast as "(L1 + 0.05) / (L2 + 0.05)" from relative luminance; the thresholds are exact and "the computed values should not be rounded" (4.499:1 fails 4.5:1) ([WCAG 2.2 Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)). Text over images is a known failure (F83).
- **Models' colour judgement is not calibrated.** Current MLLMs "have useful color words and coarse visual priors" but "their color judgments are not reliably calibrated to CIE-computable color differences" ([Yue et al., arXiv 2610.40212](https://arxiv.org/abs/2610.40212)). On simple low-level visual tasks, four VLMs averaged 58.07%, the best 77.84% vs ~100% for humans ([Rahmanzadehgervi et al., arXiv 2407.06581](https://arxiv.org/abs/2407.06581)).
- **The vendor says so.** Claude "might hallucinate or make mistakes when interpreting low-quality, rotated, or very small images"; localisation is "approximate"; counting "might not always be precisely accurate"; "Do not use Claude for tasks requiring perfect precision … without human oversight". Large images are downscaled before processing ([Claude vision docs](https://platform.claude.com/docs/en/build-with-claude/vision)). A tall full-page phone screenshot gets shrunk, so small text can become unreadable to the model.
- **UI understanding is useful but below humans.** UICrit (above). Design2Code: models "mostly lag in recalling visual elements from the input webpages and generating correct layout designs" ([Si et al., NAACL 2025, arXiv 2403.03163](https://arxiv.org/abs/2403.03163)). General models leave accessibility violations a specialised model cuts by 87% vs GPT-5 ([WebAccessVL, arXiv 2602.03850](https://arxiv.org/abs/2602.03850)).
- **Judging its own work.** LLM evaluators show "self-preference, where an LLM evaluator scores its own outputs higher than others'" ([Panickssery, Bowman & Feng, arXiv 2404.13076](https://arxiv.org/abs/2404.13076)). *Synthesis:* run the check in a fresh chat, ideally on the other tool (build in Claude Design, check in Gemini, or the reverse).
- **The tool that does contrast properly:** Chrome DevTools' Color Picker reports when "the contrast ratio doesn't meet the AA or AAA levels", and CSS Overview lists "Contrast issues" ([Chrome DevTools: contrast](https://developer.chrome.com/docs/devtools/accessibility/contrast)). Both work on the shared Canvas/Claude Design preview in a desktop browser.

### 5.2 Per check (`lib/ciputra/skills.ts`, skill "Cek hasil")

| # | Check | Rating | Reason | Source |
| --- | --- | --- | --- | --- |
| 1 | Clear in 5 seconds what's sold and what to do | **Partly** | The model reads all text at once; it can't experience a 5-second glance. It can judge whether the headline names the offer | UICrit (below human); swap a teammate in for a real 5-second test (*synthesis*) |
| 2 | Main button visible without scrolling | **Partly → trustworthy if fixed** | From one tall screenshot the model can't know where the fold is, and positions are approximate. Attach a separate screenshot of the first screen only, then it's a simple "is it in this image" question | Claude vision docs (spatial reasoning, downscaling) |
| 3 | Only one main action | **Partly** | Small counts are fine; "doesn't stand out" is a visual-salience judgement the model makes coarsely | Vision docs (counting); Design2Code (element recall) |
| 4 | Headline fails the swap test | **Trustworthy** | A text-reasoning task once the headline is read; independent of pixels. Risk: leniency on its own output | Self-preference (Panickssery); swap test in [`brand-identity-and-ai.md`](./brand-identity-and-ai.md) |
| 5 | Colours, type and imagery match the design guide | **Partly; hex and fonts need a human or tool** | "Warm vs cool", "serif vs sans" is fine. Exact hex matches and naming a typeface from pixels are not reliable | Yue et al. (colour not calibrated); Rahmanzadehgervi et al. |
| 6 | Free of template patterns | **Partly** | Listed, visible patterns (gradient, three equal cards, "Welcome to", lorem ipsum) are easy to spot. But the list is incomplete (§2.1: cream/terracotta, eyebrows, numbered markers), and the reviewer shares the same priors that produced them | Anthropic skill (current clusters); Artificial Hivemind (models agree with each other) |
| 7 | Every price, number, testimonial and promise is in the brief | **Trustworthy, if the text is legible** | Reading text and comparing it to a pasted brief is a strong suit. Fails when a long screenshot is downscaled: split it into 2–3 screenshots | Vision docs (small images, downscaling) |
| 8 | All text readable on its background | **Needs a tool** | Pass/fail is a computed ratio with no rounding; model colour perception is uncalibrated; JPEG compression shifts colours. The model can flag *obvious* failures (white on pale yellow, text on a busy photo) | WCAG 1.4.3; Yue et al.; Chrome DevTools |

*Synthesis:* this sharpens the existing note's §6 remark ("an AI judging a screenshot is weaker than a human reviewer, especially on contrast"). Concrete changes to consider for the skill text: ask for a first-screen screenshot for check 2; tell the model to answer "tidak yakin" rather than guess on 5 and 8; tell students check 8 is theirs (DevTools on the preview, or their own eyes in sunlight on a phone).

---

## 6. Teaching: show bad-vs-good before explaining

| Finding | Source |
| --- | --- |
| "Noticing the distinctions between contrasting cases creates a 'time for telling'; learners are prepared to be told the significance of the distinctions they have discovered." Generating distinctions *then* hearing a lecture beat (a) reading about the distinctions and hearing a lecture, (b) summarising a text and hearing a lecture, and (c) analysing the cases twice without a lecture | [Schwartz & Bransford 1998, *Cognition and Instruction* 16(4), 475–522](https://doi.org/10.1207/s1532690xci1604_4) (read from the full text) |
| Telling first, then practising with contrasting cases, gave equal formula use but less transfer than inventing with the cases first and being told after | Schwartz, Chase, Oppezzo & Chin 2011, *J. Educational Psychology* 103(4), 759–775, [doi:10.1037/a0025140](https://doi.org/10.1037/a0025140). **Abstract read via secondary index** (the author PDF failed to load) |
| Comparing two solution methods side by side improved procedural knowledge and flexibility; conceptual gains were comparable to studying them one at a time | Rittle-Johnson & Star 2007, *J. Educational Psychology* 99(3), 561–574. **Secondary only** (described in the authors' 2009 follow-up) |
| Meta-analysis of 57 experiments: case comparison helps, moderated by, among others, "providing principles after comparisons" and perceptual content | Alfieri, Nokes-Malach & Schunn 2013, *Educational Psychologist* 48(2), 87–113. **Secondary only** (publisher page refused; effect size reported inconsistently, so don't quote a number) |
| Studying worked examples beat solving equivalent problems for novices | Sweller & Cooper 1985, *Cognition and Instruction* 2(1), 59–89. **Secondary only** |

**Applied to the A-vs-B slide (synthesis):** the evidence supports the order the deck already uses in `demo` (show A and B, poll, *then* explain), with two conditions from Schwartz & Bransford: students must *name* the differences themselves (the poll plus "why?" does this), and the explanation must follow, because cases alone (their condition c) did worse. So "Kenapa hasilnya pasaran?" works best right after the A-vs-B demo, as the telling, not before it. The pair should differ only in the inputs (same tool, same session), so the difference students notice is the one being taught.

---

## 7. Discernment in the AI Fluency Framework

**Framework one-pager** ([PDF](https://assets.claude.com/b383cf6baddbfc72fdf8b0ed533a518e2872d531.pdf), "Copyright 2025 Rick Dakan, Joseph Feller, and Anthropic. Released under the CC BY-NC-SA 4.0 license"): Discernment = "Accurately assessing the usefulness of AI outputs and behaviors."

**Key Terminology Cheat Sheet** ([PDF](https://assets.claude.com/4396730ed190e691a3712cf2fd6bfe35509deca2.pdf), same licence): "Thoughtfully and critically evaluating AI outputs, processes, behaviors and interactions. Includes assessing quality, accuracy, appropriateness, and determining areas for improvement."
- "Product Discernment: Evaluating the quality of what AI produces (accuracy, appropriateness, coherence, relevance)"
- "Process Discernment: Evaluating how the AI arrived at its output, looking for logical errors, lapses in attention, or inappropriate reasoning steps"
- "Performance Discernment: Evaluating how the AI behaves during your interaction, considering whether its communication style is effective for your needs"

The course also teaches a "Description-Discernment loop" (lesson title on [Anthropic Academy](https://anthropic.skilljar.com/ai-fluency-framework-foundations)); the lesson text is behind a login and was not read. [`ai-fluency-frameworks-and-international-business.md`](./ai-fluency-frameworks-and-international-business.md) already tabulates all four Ds.

**How `lib/ciputra/cheatsheet.ts` phrases it:** summary "Nilai hasilnya." / "Judge the result."; points on made-up facts, generic words ("kalau cocok buat semua brand, nggak ada gunanya"), and look-alike names and logos; check "Tanya balik: 'Apa kelemahan rekomendasimu sendiri?'".

**Match:** good. "Judge the result" is a fair compression of "assessing the usefulness". The three points are all Product Discernment (accuracy; appropriateness and relevance; appropriateness). The "ask back" check leans on Process Discernment. Performance Discernment isn't covered, which is fine for a one-card summary.

**Tie for the slop slide (synthesis):** "pasaran" is a Product Discernment failure of *relevance*: the output is accurate and coherent but fits any brand. The cheatsheet's second point already says this, so the slide can point to it: Description (the four steps) prevents it, Discernment (Cek hasil) catches what gets through, and the loop is the "maksimal 3 edit" step.

---

## 8. For the slide

### 8.1 Slide-ready claims

1. Without direction, AI fills each gap with the most common choice. ([Anthropic blog](https://claude.com/blog/improving-frontend-design-through-skills); [Zhang et al.](https://arxiv.org/abs/2510.01171); [Kirk et al.](https://arxiv.org/abs/2310.06452)) **Strong**
2. Different AI tools give strikingly similar answers, so switching tools doesn't fix it. ([Jiang et al.](https://arxiv.org/abs/2510.22954)) **Moderate** (text tasks, not pages)
3. Pages written with AI help come out more alike, even when each one looks good. ([Doshi & Hauser](https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532); [Anderson et al.](https://arxiv.org/abs/2402.01536)) **Moderate** (stories and ideas, small effects)
4. The AI tool makers themselves list the generic looks, and the list changes: purple gradients and Inter in 2025, cream with terracotta and identical cards in 2026. ([Anthropic blog](https://claude.com/blog/improving-frontend-design-through-skills); [Anthropic skill](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md); [OpenAI](https://developers.openai.com/api/docs/guides/frontend-prompt)) **Strong** (as a statement of what vendors say)
5. Telling AI who it's for and how you differ is what the vendors recommend first. ([Claude Design help](https://support.claude.com/en/articles/14604416-get-started-with-claude-design); [Vercel](https://vercel.com/blog/how-to-prompt-v0)) **Moderate** (guidance, not measured)
6. Real text and real prices stop the AI from inventing template filler. ([OpenAI GPT-5.4 blog](https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4); [Anthropic skill](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)) **Moderate**
7. References steer the look, but copy what you take from each one, not the whole page. ([OpenAI GPT-5.4 blog](https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4); [Google prompting strategies](https://aistudio.google.com/docs/prompting-strategies); Jansson & Smith 1991, secondary) **Moderate**
8. Banning a default helps, but the AI then reaches for the next most common one. ([Claude prompting docs](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)) **Strong** (vendor's own admission)
9. AI can check your text and claims, but not whether text is readable: contrast is a number you measure. ([WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html); [Yue et al.](https://arxiv.org/abs/2610.40212); [Claude vision docs](https://platform.claude.com/docs/en/build-with-claude/vision)) **Strong**
10. Check in a fresh chat: AI tends to rate its own work too kindly. ([Panickssery et al.](https://arxiv.org/abs/2404.13076)) **Moderate**
11. Seeing the bad and good version first, then hearing why, teaches more than hearing why first. ([Schwartz & Bransford 1998](https://doi.org/10.1207/s1532690xci1604_4)) **Strong**

### 8.2 Gap → symptom → step → sources

| Gap the AI fills | Slop symptom | Step that closes it | Sources |
| --- | --- | --- | --- |
| Who buys, and how you differ | Headline fits any competitor; "Welcome to …"; generic claims | Posisi | Anthropic skill ("Ground your designs in the subject matter"); Claude Design help; Vercel; Claude prompting docs ("Add context") |
| What the buyer actually gets | Lorem ipsum, invented prices and testimonials, three equal service cards, stats hero | Yang didapat | OpenAI GPT-5.4 ("Ground the design in real content"); OpenAI GPT-5.5 (H1, no cards); Anthropic skill (real content, copy) |
| How it should feel, and for whom | Purple gradient + Inter (2025); cream + serif + terracotta, near-black + acid green, SaaS card kit (2026) | Feel (plus the Build avoid list) | Anthropic blog and skill; OpenAI mood boards; Claude Design screenshots; Google few-shot; design fixation (secondary) |
| Nobody checked | Defaults and invented facts ship unnoticed; unreadable buttons | Cek hasil | AI Fluency Discernment; UICrit; Claude vision limits; WCAG 1.4.3 + DevTools; self-preference |

### 8.3 Claims not to make on stage

| Sounds right | Why not |
| --- | --- |
| "AI picks the average." | It picks the most common option, not a blend. Say "paling umum" (§1.2) |
| "AI is less creative than people." | Doshi & Hauser found AI help made individual stories *more* creative. The problem is that everyone's work converges |
| "It's RLHF" / "It's the training data" (as *the* cause) | The cause is contested across Kirk, Zhang, Anthropic and Meincke. State the effect |
| "AI pages are purple because Tailwind's default is indigo." | Tailwind has no default accent. The author's "apology" was a joke reachable only through news reports. No study links it to model output |
| "AI always makes purple gradients." | That was the 2025 tell. Anthropic's current list leads with cream, serif and terracotta, the deck's own example palette (§2.2) |
| "Ban the bad patterns and it's fixed." | Anthropic: it then converges on the next common choice (Space Grotesk) |
| "These words prove a text was written by AI." | Wikipedia's own page: "Not all text featuring these indicators is AI-generated"; word lists change by model era |
| "Here are the words AI over-uses in Indonesian." | No primary source exists. Present the banned words as the class's own list |
| "Switch to Gemini (or Claude) for something different." | Artificial Hivemind: different models give strikingly similar outputs |
| "Ask the AI to check if the text is readable." | Contrast is a computed ratio; models' colour judgement is not calibrated. Use DevTools or your eyes |
| "Show them a great page and say 'make it like this'." | Design fixation (copying features, flaws included), and Google warns about overfitting to examples. Say what to take from each reference |
| "Miss one of role, context, task, format and the answer goes generic" (cheatsheet Description point) | The evidence is for context and specificity, not for each of the four parts separately. Fine as a teaching rule; don't present it as a finding |
| Quoting "37 of 45" or "94% overlapping ideas" (Meincke et al. 2025) | Only reached via the authors' institute summary and news coverage, not the paper |

---

## 9. What this note does not cover

- **Sources not reached:** the *Nature Human Behaviour* paper by Meincke, Nave & Terwiesch (journal page didn't load); Adam Wathan's original post on X; the Anthropic Academy lesson text on Discernment and the Description-Discernment loop (login wall, the PDFs above were used instead); the *Science Advances* page for Doshi & Hauser (403, read via PMC); the Schwartz et al. 2011 PDF (certificate error); the Alfieri et al. 2013 meta-analysis (403 and a dead link); the Jansson & Smith 1991 and Sweller & Cooper 1985 abstracts. All are marked secondary where used.
- **Gemini Canvas design guidance:** none found in Google's help pages.
- **Measured effect of briefs on landing pages:** no study measures how much positioning, real content or references reduce genericness on a web page. The vendor guidance is consistent but unmeasured.
- **Image-model aesthetic convergence in consumer tools:** only method papers on preference mode collapse were found.

---

## Sources

**Mechanism: diversity and mode collapse**
- Kirk, R., et al. (2023). [Understanding the Effects of RLHF on LLM Generalisation and Diversity](https://arxiv.org/abs/2310.06452). arXiv 2310.06452
- Zhang, J., et al. (2025). [Verbalized Sampling: How to Mitigate Mode Collapse and Unlock LLM Diversity](https://arxiv.org/abs/2510.01171). arXiv 2510.01171; ICML 2026 ([PMLR](https://proceedings.mlr.press/v306/zhang26hy.html))
- West, P., & Potts, C. (2025). [Base Models Beat Aligned Models at Randomness and Creativity](https://arxiv.org/abs/2505.00047). arXiv 2505.00047
- Jiang, L., et al. (2025). [Artificial Hivemind: The Open-Ended Homogeneity of Language Models (and Beyond)](https://arxiv.org/abs/2510.22954). NeurIPS 2025
- Davey, X. R., et al. (2026). [The Multilingual Artificial Hivemind](https://arxiv.org/abs/2610.16755). arXiv 2610.16755
- Chen, C., et al. (2025). [Taming Preference Mode Collapse via Directional Decoupling Alignment in Diffusion Reinforcement Learning](https://arxiv.org/abs/2512.24146). arXiv 2512.24146

**Homogenisation of human work**
- Doshi, A. R., & Hauser, O. P. (2024). [Generative AI enhances individual creativity but reduces the collective diversity of novel content](https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532). *Science Advances* 10(28)
- Padmakumar, V., & He, H. (2024). [Does Writing with Language Models Reduce Content Diversity?](https://arxiv.org/abs/2309.05196). ICLR 2024
- Anderson, B. R., Shah, J. H., & Kreminski, M. (2024). [Homogenization Effects of Large Language Models on Human Creative Ideation](https://arxiv.org/abs/2402.01536). C&C 2024
- Meincke, L., Mollick, E., & Terwiesch, C. (2024). [Prompting Diverse Ideas: Increasing AI Idea Variance](https://arxiv.org/abs/2402.01727). arXiv 2402.01727
- Meincke, L., Nave, G., & Terwiesch, C. (2025). *Nature Human Behaviour*. Secondary: [Wharton Mack Institute summary](https://mackinstitute.wharton.upenn.edu/2025/new-in-nature-chatgpt-decreases-idea-diversity-in-brainstorming/)

**Vendor guidance on frontend output (read 2026-12-01)**
- Anthropic Applied AI (2025). [Improving frontend design through Skills](https://claude.com/blog/improving-frontend-design-through-skills)
- Anthropic. [`skills/frontend-design/SKILL.md`](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md), commit of 2026-09-03; earlier versions at commits `00756142` (2025-12-04) and `2235be7c` (2026-06-09)
- Claude Docs. [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices); [Vision](https://platform.claude.com/docs/en/build-with-claude/vision)
- Claude Help Center. [Get started with Claude Design](https://support.claude.com/en/articles/14604416-get-started-with-claude-design)
- OpenAI. [Designing delightful frontends with GPT-5.4](https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4); [Frontend prompt instructions](https://developers.openai.com/api/docs/guides/frontend-prompt); [Frontend with GPT-5 (cookbook)](https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_frontend)
- Vercel (2025). [How to prompt v0](https://vercel.com/blog/how-to-prompt-v0)
- Google. [Prompt design strategies](https://aistudio.google.com/docs/prompting-strategies); [Create docs, apps & more with Canvas](https://support.google.com/gemini/answer/16047321?hl=en)
- Tailwind CSS. [Theme variables](https://tailwindcss.com/docs/theme); [Colors](https://tailwindcss.com/docs/colors). GitHub code search `bg-indigo-600` in `tailwindlabs` (e.g. [headlessui](https://github.com/tailwindlabs/headlessui)). Secondary: [AIbase report of Wathan's post](https://news.aibase.com/news/20365)

**Copy**
- Kobak, D., et al. (2025). [Delving into LLM-assisted writing in biomedical publications through excess vocabulary](https://arxiv.org/html/2406.07016). *Science Advances* 11(27)
- Liang, W., et al. (2024). [Monitoring AI-Modified Content at Scale](https://arxiv.org/abs/2403.07183). ICML 2024
- Juzek, T. S., & Ward, Z. B. (2025). [Why Does ChatGPT "Delve" So Much?](https://arxiv.org/abs/2412.11385). COLING 2025
- WikiProject AI Cleanup. [Wikipedia:Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) (advice page, community source)
- Adani, M. H. S., Rausanfita, A., & Mustaqim, T. (2025). [Comparative Analysis of High School Student and AI-Generated Essays Using IndoBERT and Linguistic Features](https://journal.unnes.ac.id/journals/sji/article/download/27732/6304/112087). *Scientific Journal of Informatics* 12(3)

**Screenshot review and contrast**
- [WCAG 2.2 Understanding SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- Chrome for Developers. [Make your website more readable (contrast)](https://developer.chrome.com/docs/devtools/accessibility/contrast)
- Duan, P., et al. (2024). [UICrit](https://arxiv.org/abs/2407.08850). UIST 2024
- Si, C., et al. (2025). [Design2Code](https://arxiv.org/abs/2403.03163). NAACL 2025
- Rahmanzadehgervi, P., et al. (2024). [Vision language models are blind](https://arxiv.org/abs/2407.06581). arXiv 2407.06581
- Yue, S., et al. (2026). [Benchmarking color judgment in multimodal LLMs with CIE-computable ground truth](https://arxiv.org/abs/2610.40212). arXiv 2610.40212
- Zheng, A. Y., et al. (2025). [WebAccessVL](https://arxiv.org/abs/2602.03850). arXiv 2602.03850
- Panickssery, A., Bowman, S. R., & Feng, S. (2024). [LLM Evaluators Recognize and Favor Their Own Generations](https://arxiv.org/abs/2404.13076). arXiv 2404.13076

**Teaching**
- Schwartz, D. L., & Bransford, J. D. (1998). [A Time for Telling](https://doi.org/10.1207/s1532690xci1604_4). *Cognition and Instruction* 16(4)
- Schwartz, D. L., Chase, C. C., Oppezzo, M. A., & Chin, D. B. (2011). [Practicing versus inventing with contrasting cases](https://doi.org/10.1037/a0025140). *J. Educational Psychology* 103(4) (secondary)
- Rittle-Johnson, B., & Star, J. R. (2007). *J. Educational Psychology* 99(3), 561–574 (secondary)
- Alfieri, L., Nokes-Malach, T. J., & Schunn, C. D. (2013). [Learning through case comparisons](https://doi.org/10.1080/00461520.2013.775712). *Educational Psychologist* 48(2) (secondary)
- Sweller, J., & Cooper, G. A. (1985). *Cognition and Instruction* 2(1), 59–89 (secondary)
- Jansson, D. G., & Smith, S. M. (1991). Design fixation. *Design Studies* 12(1), 3–11 (secondary)

**AI Fluency**
- Dakan, R., Feller, J., & Anthropic (2025). [The AI Fluency Framework (one-pager)](https://assets.claude.com/b383cf6baddbfc72fdf8b0ed533a518e2872d531.pdf); [AI Fluency: Key Terminology Cheat Sheet](https://assets.claude.com/4396730ed190e691a3712cf2fd6bfe35509deca2.pdf). CC BY-NC-SA 4.0

**Local files (read 2026-12-01)**
- `E:\yosu-portfolio\server\ciputra\slides-uc.ts` (`prep-feel`, `build-prompt`, `demo`); `lib\ciputra\skills.ts`; `lib\ciputra\cheatsheet.ts`; `.claude\rules\22-web-design-quality.md`
- `E:\design-gate\skills\design-dna\SKILL.md`; `…\ask-design-gate\SKILL.md`
