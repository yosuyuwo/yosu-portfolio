# Research: Building a brand identity, and where AI helps at each step

**Question:** What is a brand, a brand identity and a visual identity? How do you build a brand identity step by step, using which established frameworks? What separates a great brand from a generic one, and what does the evidence say? What is the minimum a small creative business needs? Where can AI help at each step, which vendor features actually support brand work, and what are the risks? How should this go into the deck so that structured prompting becomes the *tool* and brand building the *goal*?

**Written:** 2026-11-29, for the AI Fluency class on Thursday 2026-12-03 (about 16 third-semester creative business management students, Universitas Ciputra). The slides are in `server/ciputra/slides.ts` (the slide shape is in `lib/ciputra/deck.ts`) and are written in Bahasa Indonesia.

**How to read this:** Sections 1–5 are sourced. Section 6 (slide sequence and activities) is **my synthesis, not sourced**. This note does not repeat the companion notes: AI fluency frameworks are in [`ai-fluency-frameworks-and-international-business.md`](./ai-fluency-frameworks-and-international-business.md), and tools, the jagged-frontier study, the USCO Part 2 report, tool terms and the Indonesian copyright bill are in [`ai-for-creative-business-product-engineer-angle.md`](./ai-for-creative-business-product-engineer-angle.md) (cited below as "companion §n"). Activities that already exist are in [`ai-for-creative-business-useful-activities.md`](./ai-for-creative-business-useful-activities.md). Most frameworks below come from books I could not read in full. Where a definition rests on a publisher excerpt or a secondary summary, the note says so.

**What the deck already covers:** prompt structure (`framework`, `poll-focus`, `follow-up`), customer, competitor and gap research (`gap-prompts`), colour (`color`), fact checks and generic wording (`poll-numbers`, `check-work`), the context window, the hackathon, and the four levels. **What it doesn't cover:** what a brand is, positioning, distinctiveness vs differentiation, voice, naming, consistency, and what goes on a brand board. Those are the gaps this note fills.

---

## 1. Definitions: brand, brand identity, visual identity

| Term | Definition | Source |
| --- | --- | --- |
| **Brand** (the marketing definition) | "A name, term, design, symbol or any other feature that identifies one seller's good or service as distinct from those of other sellers." | American Marketing Association, *AMA Dictionary*, as quoted by [marketing-dictionary.org](https://marketing-dictionary.org/brand) *(secondary: the AMA's own dictionary page did not come up)*. Keller uses Kotler's older wording ("a name, term, sign, symbol, or design, or combination of them…") ([Keller 1993, *Journal of Marketing* 57(1)](http://www.jstor.org/stable/1252054), p. 2) |
| **Brand** (the customer's definition) | What a brand is *worth* lives in memory. Customer-based brand equity is "the differential effect of brand knowledge on consumer response to the marketing of the brand". It arises when the consumer "is familiar with the brand and holds some favorable, strong, and unique brand associations in memory". Brand knowledge has two parts: **brand awareness** (recall and recognition) and **brand image** (the set of associations) | [Keller 1993](http://www.jstor.org/stable/1252054), abstract and p. 2 (read via a [Duke course copy](https://people.duke.edu/~moorman/Marketing-Strategy-Seminar-2015/Session%203/Keller.pdf)) |
| **Brand** (the practitioner's shorthand) | "A brand is a person's gut feeling about a product, service, or organization." Neumeier's point is that each customer holds their own brand, so the company doesn't own it | Marty Neumeier, *The Brand Gap* (rev. ed., [Pearson](https://www.pearson.com/en-au/subject-catalog/p/brand-gap-the-revised-edition/P200000000514/9780321648822)). *The wording comes from course readings and summaries, e.g. [eCampusOntario](https://ecampusontario.pressbooks.pub/pr72250/chapter/reading-elements-of-brand/), and varies ("company" vs "organization"); not checked against the book* |
| **Brand identity** | "Brand identity is tangible and appeals to the senses. You can see it, touch it, hold it, hear it, watch it move. Brand identity fuels recognition, amplifies differentiation, and makes big ideas and meaning accessible." | Alina Wheeler, *Designing Brand Identity* (Wiley; ISBN 9781119984818), [publisher's excerpt](https://catalogimages.wiley.com/images/db/pdf/9781119984818.excerpt.pdf), "Brand identity" page |
| **Brand identity vs brand image** | Identity is what the **sender** intends; image is what the **receiver** holds. Kapferer builds his model around identity rather than image ([review in *Journal of Product & Brand Management*](https://www.emerald.com/jpbm/article/15/1/81/237026/Edited-by-Geoffrey-P-LantosThe-New-Strategic-Brand)). Keller's 1993 paper calls the individual components ("name, term, sign…") the "brand identities", and their totality "the brand" | Kapferer, *The New Strategic Brand Management* (5th ed., [Kogan Page](https://www.koganpage.com/product/the-new-strategic-brand-management-9780749465155), 2012); [Keller 1993](http://www.jstor.org/stable/1252054), p. 2 |
| **Visual identity** | The visual part of brand identity. Wheeler lists its elements as **brandmark, colour, typography, imagery, pattern, iconography**. Her "sequence of cognition" runs **shape → colour → words**: "The brain acknowledges and remembers shapes first"; colour is second; "the brain takes more time to process language, so content is third" | [Wheeler excerpt](https://catalogimages.wiley.com/images/db/pdf/9781119984818.excerpt.pdf), "Visual identity", pp. 20–21 |
| **Messaging and voice** | "Messaging is what the brand says; voice is how it says it, from writing style to word choice." | [Wheeler excerpt](https://catalogimages.wiley.com/images/db/pdf/9781119984818.excerpt.pdf), "Messaging and voice", p. 22 |
| **Positioning** | The place the brand takes in the buyer's mind relative to the alternatives. The often-quoted line from Ries & Trout is "Positioning is not what you do to a product. Positioning is what you do to the mind of the prospect." | Al Ries & Jack Trout, *Positioning: The Battle for Your Mind* (1981). *The quote is reproduced in an [O'Reilly book excerpt](https://www.oreilly.com/library/view/brand-positioning-with/9781637425527/text/Chapter01.xhtml) and an [IndustryWeek column](https://www.industryweek.com/leadership/companies-executives/article/21939069/straight-talk) with slightly different wording; not checked against the book* |
| **Mental availability** | "Being easily thought of in buying situations." Category entry points (CEPs) are "the building blocks of Mental Availability": "the thoughts that category buyers have as they transition into making a category purchase" | [Ehrenberg-Bass Institute, CEP research page](https://marketingscience.info/learn-with-us/commercial-research/identifying-and-prioritising-category-entry-points) |

**One-line version for students (synthesis):** the *brand* is what's in the customer's head; the *brand identity* is what you deliberately put out there (name, voice, look) to shape it; the *visual identity* is the look part of that.

---

## 2. How to build a brand identity: the frameworks worth teaching

### 2.1 Frameworks kept

| Framework | Owner and primary source | What it says, in short | Why it's useful for a small creative business |
| --- | --- | --- | --- |
| **Customer-Based Brand Equity (CBBE) pyramid** | Kevin Lane Keller. "Building Customer-Based Brand Equity: A Blueprint for Creating Strong Brands", [MSI Report 01-107](https://www.msi.org/working-paper/building-customerbased-brand-equity-a-blueprint-for-creating-strong-brands/) (2001); theory in [Keller 1993](http://www.jstor.org/stable/1252054) | Brand building runs in **four steps**: identity → meaning → responses → relationships ([MSI abstract](https://www.msi.org/working-paper/building-customerbased-brand-equity-a-blueprint-for-creating-strong-brands/)). It rests on **six building blocks**: salience, performance, imagery, judgments, feelings, resonance *(the block names come from search results describing the report; the full report was not read)* | It gives the right order: be **known** before trying to be **loved**. Most student businesses are stuck at the bottom step (salience): nobody knows them yet |
| **Brand identity / brand vision model** | David Aaker, *Building Strong Brands* ([Simon & Schuster](https://www.simonandschuster.com/books/Building-Strong-Brands/David-A-Aaker/9780029001516), 1996). Now called the "brand vision model" | Wheeler's summary: it "simply prioritizes desired brand associations in concentric circles and captures the brand's central theme in a succinct brand essence" ([Wheeler excerpt](https://catalogimages.wiley.com/images/db/pdf/9781119984818.excerpt.pdf), "Brand strategy"). The 1996 version looks at the brand four ways (as product, organisation, person and symbol) and splits a **core** identity from an **extended** one *(secondary: [Umbrex summary](https://umbrex.com/resources/frameworks/marketing-frameworks/aaker-brand-identity-model/))* | **Core vs extended** is the useful part: pick 2–3 associations you'll never drop; everything else can flex |
| **Brand identity prism** | Jean-Noël Kapferer, *The New Strategic Brand Management* ([Kogan Page](https://www.koganpage.com/product/the-new-strategic-brand-management-9780749465155), 5th ed. 2012; first French edition 1992) | Six facets: **physique, personality, culture, relationship, reflection, self-image**. Physique and personality describe the sender; reflection and self-image describe the receiver, with relationship and culture in between *(facet names from secondary summaries, e.g. [Umbrex](https://umbrex.com/resources/frameworks/marketing-frameworks/kapferer-brand-identity-prism/); the date it first appeared varies by source)* | A good **checklist for a brand board**: is every facet filled in, and do they fit together? Too much for a 2-minute slide, so use it as a prompt scaffold (§5) |
| **Positioning statement** | Ries & Trout (concept); the fill-in template is from Geoffrey Moore, *Crossing the Chasm* (1991) | Template: **For** [target customer] **who** [need] **, [brand] is a** [category] **that** [key benefit]. **Unlike** [main alternative], **we** [difference] *(the template is reproduced by many secondary sources with small wording changes, e.g. [Umbrex](https://umbrex.com/resources/frameworks/marketing-frameworks/positioning-statement-framework-for-target-who-need-our-brand-is/); not checked against the book)* | The single most useful artefact for a small brand. It forces choices and it is a perfect structured-prompt input |
| **Distinctive brand assets + mental availability** | Byron Sharp, *How Brands Grow* (OUP, 2010) and Jenni Romaniuk, *Building Distinctive Brand Assets* ([OUP](https://global.oup.com/academic/product/building-distinctive-brand-assets-9780190311506), 2018), Ehrenberg-Bass Institute, University of South Australia | Brands grow by being easy to **think of** (mental availability) and easy to **buy** (physical availability). Distinctive assets are the non-name cues (colours, shapes, characters, sounds) that make the brand easy to recognise. Romaniuk measures them on two axes, **fame** and **uniqueness**, and plots them on a grid (OUP book chapters 10–12: "Metrics: Fame", "Metrics: Uniqueness", "Metrics: The Grid") | It turns "make it look nice" into a test: *would a buyer recognise this without the name, and would they think of only you?* Romaniuk's advice for new brands: put "the foundations of the brand's desired long term identity embedded right from the start" ([Ehrenberg-Bass Q&A](https://marketingscience.info/news-and-insights/qa-seven-costly-sins-of-brand-identity)) |
| **Five-phase brand identity process** | Alina Wheeler, *Designing Brand Identity* ([Wiley excerpt](https://catalogimages.wiley.com/images/db/pdf/9781119984818.excerpt.pdf)) | **1 Conducting research → 2 Clarifying strategy → 3 Designing identity → 4 Creating touchpoints → 5 Managing assets**. She frames the core questions as "Who are you? Who needs to know? How will they find out? Why should they care?" | The **process spine** for the lesson. Each phase maps onto a hackathon step and onto an AI use (§5) |
| **Golden Circle (purpose)** | Simon Sinek, ["How great leaders inspire action"](https://www.ted.com/talks/simon_sinek_how_great_leaders_inspire_action), TEDxPuget Sound, Sept 2009; *Start With Why* (2009) | Start from **why** (purpose), then **how**, then **what** | **Keep as a prompt, not as science.** Sinek ties "why" to the limbic brain. The layered "reptile brain" model behind that claim "has long been discredited among neurobiologists" ([Cesario, Johnson & Eisthen 2020, *Current Directions in Psychological Science* 29(3)](https://doi.org/10.1177/0963721420917687)). For a small business "why did you start this?" is still a good source of a real, ownable story |

### 2.2 Dropped, and why

| Framework | Why dropped |
| --- | --- |
| **Brand archetypes** (Margaret Mark & Carol S. Pearson, *The Hero and the Outlaw*, 2001) | I found no primary validation study to cite. It adds a 12-option menu that AI fills in instantly and generically ("you are the Explorer"). Voice and personality are covered better by "we are / we are not" pairs (§4). *Not researched further; dropped for teaching time, not on a judgement of the evidence* |
| **Keller's full six-block pyramid with sub-dimensions** | Kept only as "salience first". The full pyramid is a measurement tool for established brands, not a build plan for a 2-month-old business |
| **Kapferer's prism as a slide** | Kept as a prompt checklist, not a slide: six abstract facet names in Indonesian translation would eat a slide's worth of time for little gain |
| **Neumeier's five disciplines** (differentiate, collaborate, innovate, validate, cultivate) | Kept only his definition. The disciplines overlap Wheeler's process, and the book could not be read |

### 2.3 Step by step: one combined process for a small business

Wheeler's phases are the spine. Each step pulls in the one framework that does that job best. Step order is from Wheeler and Keller; the framework mapping is my synthesis.

| # | Step (Wheeler phase) | Questions to answer | Framework that does the job | Output |
| --- | --- | --- | --- | --- |
| 1 | **Research** (conducting research) | Who buys, in which situations do they think of the category, who else sells, and how do the competitors look and sound? | Category entry points ([Ehrenberg-Bass](https://marketingscience.info/learn-with-us/commercial-research/identifying-and-prioritising-category-entry-points)); competitor audit of colours, names and claims | 1–2 personas, 3–5 buying situations, a competitor "wall" of screenshots |
| 2 | **Strategy** (clarifying strategy) | Why do we exist? For whom? Against what alternative? What is the 2–3-word core we will never drop? | Sinek's "why" (as a prompt); Moore positioning statement; Aaker core vs extended | One positioning sentence, 3 core associations |
| 3 | **Identity** (designing identity) | What's it called, how does it talk, how does it look? | Kapferer facets as a checklist; Wheeler's visual identity elements; Romaniuk's fame and uniqueness test | Name, voice rules, palette, type, one mark, one ownable asset |
| 4 | **Touchpoints** (creating touchpoints) | Where does the buyer meet us? Packaging, Instagram grid, Shopee listing, WhatsApp replies | Wheeler | 3 applied mock-ups |
| 5 | **Manage** (managing assets) | How do we stay the same across every post and every helper? | Romaniuk: "Make 'no' your default response to change" ([Ehrenberg-Bass interview](https://marketingscience.info/news-and-insights/interview-with-jenni-romaniuk)) | A one-page brand board, stored where AI can reuse it (§5) |

---

## 3. What makes a brand great rather than generic

### 3.1 The debate: differentiation vs distinctiveness

| Position | Who | Core claim | Evidence offered |
| --- | --- | --- | --- |
| **Differentiation matters** | Keller; Aaker; Ries & Trout; Wheeler | Strong brands hold "favorable, strong, and **unique**" associations ([Keller 1993](http://www.jstor.org/stable/1252054)). Aaker's core identity is the most differentiating elements (per Prophet's description, *secondary*). Wheeler lists **differentiation** among the brand ideals ([excerpt](https://catalogimages.wiley.com/images/db/pdf/9781119984818.excerpt.pdf), contents p. 42) | Mostly conceptual and case-based. Keller's 1993 paper is a conceptual model, not an empirical test |
| **Distinctiveness matters more** | Sharp; Romaniuk; Ehrenberg-Bass | Most buyers don't see the brands they buy as very different, yet they keep buying them. Brands compete through being easy to notice and remember (salience, distinctive assets), not through perceived uniqueness. *How Brands Grow* has a section titled "Distinctiveness beats 'differentiation'" (per the book's table of contents, *secondary*) | Romaniuk, Sharp & Ehrenberg, "Evidence concerning the importance of perceived brand differentiation", *Australasian Marketing Journal* 15(2), 2007, pp. 42–54 ([EconBiz record](https://econbiz.de/Record/evidence-concerning-the-importance-of-perceived-brand-differentiation-romaniuk-jenni/10003924370); full text not read). An article republished by Ehrenberg-Bass reports from this work that **77% of Apple users** in a UK computer study did not see the brand as unique ([Ehrenberg-Bass](https://marketingscience.info/news-and-insights/differentiation-vs-distinctiveness-i-e-stand-out-or-be-distinctive); *republished article, the figure was not checked in the paper*) |
| **Both, at different jobs** | Binet & Field (IPA) | Meta-analysis of the IPA Effectiveness Databank: **996 campaigns, 700 brands, 83 categories**. Rational messages give a "big direct effect, but [it] decays quickly"; emotional priming has a smaller effect that builds over years. "Fame quadruples efficiency." Best budget split about **60:40** brand building to activation ([IPA deck, Binet & Field](https://ipa.co.uk/media/14463/long_and_short_of_it_presentation_final_030424.pdf)). A later report put it at 62:38 ([IPA blog, 13 Sep 2023](https://ipa.co.uk/knowledge/ipa-blog/the-next-chapter-for-the-long-and-the-short-of-it/)) | Award-entry cases, so the sample favours successful campaigns by large advertisers. *60:40 is an average; the IPA blog describes it as an optimum, not a rule for a two-person UMKM* |

### 3.2 What a small creative business should take from it (synthesis)

- **Be distinctive first, because it's cheap and in your control.** A colour no competitor uses, one repeated shape, the same voice in every caption. Romaniuk: "There are no best assets, but there are definitely worse ones", and "it is usually execution that lets assets down" ([interview](https://marketingscience.info/news-and-insights/interview-with-jenni-romaniuk); [Q&A](https://marketingscience.info/news-and-insights/qa-seven-costly-sins-of-brand-identity)).
- **Differentiate where it is real.** A small business usually *does* have one true difference (the owner's recipe, the city, the maker). Put it in the positioning statement, but don't expect buyers to remember a long list of differences.
- **Consistency beats novelty.** Romaniuk warns that customer research tends to "undervalue consistent assets, and over value the new and novel" ([Q&A](https://marketingscience.info/news-and-insights/qa-seven-costly-sins-of-brand-identity)). This matters with AI, which gives a fresh new option on every request.
- **Reach everyone in the category, not just a niche of fans.** Binet & Field's principle 3 is "Talk to all your prospects" ([IPA deck](https://ipa.co.uk/media/14463/long_and_short_of_it_presentation_final_030424.pdf)). This matches Sharp's penetration argument.
- **The generic test.** If a line or a palette would fit any competitor ("Pedasnya bikin nagih", red and yellow with a chili), it is neither different nor distinctive. The deck's `check-work` slide already teaches this for wording; extend it to visuals.

---

## 4. Components and the minimum viable brand

| Component | What it is | Minimum for a student business | Source for the "why" |
| --- | --- | --- | --- |
| **Purpose / why** | Why the business exists beyond making money | One true sentence about why the owner started | Sinek (as a prompt only, §2.1) |
| **Audience** | Who buys and in which situations | 1–2 personas + 3 buying situations (CEPs) | [Ehrenberg-Bass CEPs](https://marketingscience.info/learn-with-us/commercial-research/identifying-and-prioritising-category-entry-points) |
| **Positioning** | For whom, against what, why us | One Moore-template sentence | Ries & Trout; Moore |
| **Core associations** | The 2–3 ideas never dropped | 3 words | Aaker's core identity (via [Wheeler](https://catalogimages.wiley.com/images/db/pdf/9781119984818.excerpt.pdf)) |
| **Personality and voice** | How it talks | 3 "we are X, not Y" pairs + 3 sample sentences | Wheeler: "Messaging is what the brand says; voice is how it says it" |
| **Name** | The word customers say and search | Easy to say in Bahasa Indonesia and English, not generic, **not already registered in your class** ([PDKI search](https://pdki-indonesia.dgip.go.id)) | Law in §5.3 |
| **Logo / brandmark** | The core shape | A wordmark in one chosen typeface is enough to start | Wheeler: shape is remembered first |
| **Colour** | 1 main colour + 1–2 supporting | Chosen against competitors' colours (the deck's `color` slide) | Wheeler: colour is second in the sequence of cognition; distinctive colours "need to be chosen carefully … to stand out from the competition" |
| **Type** | 1–2 fonts | One for headings, one for body text | Wheeler visual identity elements |
| **Imagery** | Photo style | 3 rules (light, background, props) | Wheeler visual identity elements |
| **One distinctive asset** | A cue only you own: pattern, character, packaging shape, sound | One, used everywhere | Romaniuk ([OUP](https://global.oup.com/academic/product/building-distinctive-brand-assets-9780190311506)) |
| **Tagline** (optional) | A short line | Only if it passes the generic test | Wheeler lists taglines as brand elements |
| **Brand guidelines** | The rules on one page | A **brand board**: all of the above on a single page or a Canva Brand Kit | Wheeler phase 5 (managing assets) |

**Minimum viable brand (synthesis):** positioning sentence + 3 core words + voice pairs + a name that passed the PDKI check + wordmark + 3 colours + 2 fonts + 1 distinctive asset, all on one brand board. Everything else waits until there are customers. This fits the deck's hackathon steps (persona → competitors and gap → brand core → visuals) almost exactly; the brand board is what makes them one brand rather than four outputs.

---

## 5. Where AI helps at each step, and where it hurts

### 5.1 AI by step

| Step | What AI does well | What it does badly | Feature that supports it (primary doc) | The check |
| --- | --- | --- | --- | --- |
| **Research: audience** | Turns real reviews and DMs you paste into themes, draft personas, and lists of buying situations | Inventing customers. Synthetic users are for hypotheses, not decisions (companion §4) | Any chat AI; the deck's `follow-up` slide ("Jadilah Dimas…") | Every persona trait traces back to a real review or conversation |
| **Research: competitor audit** | Tells you *what to record* about competitors; summarises screenshots you upload | Current prices, sales numbers and shop names: it can invent them (the deck's `poll-numbers`) | Anthropic's own guidance: "Allow Claude to say 'I don't know'" and "Verify with citations … If it can't find a quote, it must retract the claim" ([Claude docs: Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)) | Open every competitor yourself on Shopee or Instagram |
| **Strategy: positioning** | Drafts many positioning sentences from a filled-in template, then argues against them | Choosing. It gives plausible, interchangeable sentences | Any chat AI | The swap test: put a competitor's name in. If it still fits, it's generic |
| **Identity: naming** | Generates long lists fast, checks pronunciation and meanings across languages | Originality and legal clearance. Names may match existing marks | Any chat AI | PDKI search in your class, plus Instagram, Shopee and domain search |
| **Identity: voice** | Writes "we are / we are not" rules and rewrites a sample in the voice; a reusable voice guide | Holding the voice across a long chat (the deck's `context-window`) | **Claude Projects**: available on free accounts ("Free users can create a maximum of five projects"), with a project knowledge base and per-project instructions ([Claude Help](https://support.claude.com/en/articles/9517075-what-are-projects)). **Gemini Gems**: saved custom Gemini set-ups; "You can add files to give your Gem more context" ([Gemini Help](https://support.google.com/gemini/answer/15146780?hl=en)); free since March 2025 *(secondary: [Tom's Guide](https://www.tomsguide.com/ai/google-gemini-gems-now-available-to-all-users-without-a-subscription))*. **ChatGPT Projects**: instructions "apply only within that project"; Free projects allow 5 files ([OpenAI Help](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)). For teams on paid plans, Anthropic lists a verified **Brand Voice** plugin for Cowork that distills existing documents into one brand reference ([Claude marketplace](https://claude.com/marketplace/plugins/brand-voice)) | Read 3 outputs side by side: same voice? |
| **Identity: visual exploration** | Moodboards, palette options *with reasons*, rough mark directions | A final, ownable logo (§5.3). Visual sameness (§5.2) | **Canva Brand Kit**: logos, palettes, fonts, and a "Brand voice" field (500-character limit) that Canva AI uses for on-brand designs; Brand Kit Builder can draft a kit from a website or PDF ([Canva Help: Brand Kit](https://www.canva.com/help/brand-kit/), [Brand voice](https://www.canva.com/en_au/help/brand-voice/), [Brand Kit Builder](https://www.canva.com/en_au/help/brand-kit-builder/); *Canva returned 403 to the fetcher, so this is from search snippets of those pages. The Free plan's Brand Kit allowance is reported as 1 kit with limited colours on some pricing pages and differently on others; check on the day*). **Adobe Firefly**: "trained on a dataset of licensed content, such as Adobe Stock, and public domain content"; built to be "commercially safe"; IP indemnity is for **enterprise** customers only ([Adobe Firefly approach](https://www.adobe.com/fireflyapproach)) | Blind recognition test (§6.3, Activity 2) |
| **Touchpoints** | Applies the brand to a listing, a post, a reply, a page | Drifting off-brand on each new request | **Google Pomelli** (Labs): "Enter your website, and Pomelli will analyze it and create a 'Business DNA' profile", then generates campaign assets ([Google blog, 28 Oct 2025](https://blog.google/technology/google-labs/pomelli/)). **Available in Indonesia, English only, 18+** ([Google Labs Help](https://support.google.com/labs/answer/16945066?hl=en)). Needs an existing website, so it suits students who already sell | Does it look like the brand board, or like Pomelli's default? |
| **Manage: consistency** | Checks a new caption or design against the brand board ("Which rules does this break?") | Judging taste. It tends to approve | Brand board saved in a Project, Gem or Canva Brand Kit (above) | The owner has the final say |

Wheeler's own book now has a chapter on AI. It says AI "has the potential to increase the efficiency of nearly every task required for brand creation and management", while noting that "risks and intellectual property questions abound" ([excerpt](https://catalogimages.wiley.com/images/db/pdf/9781119984818.excerpt.pdf), "Artificial intelligence"). Use it as the measured framing: AI is fast at drafts at every step, but the choices are still the owner's.

### 5.2 Risk: AI makes brands look the same

This is the central risk for brand work, because a brand's job is to be recognised as itself.

| Study | Finding | Relevance |
| --- | --- | --- |
| Doshi & Hauser, *Science Advances* 10(28), 12 Jul 2024 ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532)) | Stories written with LLM ideas were rated more creative, especially for less creative writers, but were **more similar to each other** than stories written by humans alone. (Already in companion §3.1) | Each student's output gets better while the room's outputs converge |
| Anderson, Shah & Kreminski, ACM Creativity & Cognition 2024 ([arXiv 2402.01536](https://arxiv.org/abs/2402.01536v2)) | 36 participants. With ChatGPT, different users produced **less semantically distinct ideas** than with a non-AI creativity tool. Users may resist this if shown what the model tends to suggest | Directly about ideation, the naming and positioning step |
| Wenger & Kenett, arXiv preprint, 31 Jan 2025 ([arXiv 2501.19361](https://arxiv.org/abs/2501.19361v1)) | "LLM responses are much more similar to other LLM responses than human responses are to each other" | Switching from ChatGPT to Gemini to Claude does **not** fix sameness. *Preprint, not peer-reviewed* |
| Zhou & Lee, *PNAS Nexus* 3(3), Mar 2024 ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10914360)) | More than 4 million artworks by over 50,000 users: text-to-image AI raised productivity by **25%**, but **average content novelty fell** over time and **visual novelty fell** in both peak and average | The visual-identity version of the same problem. Single platform, so generalising is a caveat |

**Practical rule (synthesis):** use AI for *volume* (many options), then add the input only the owner has (the real story, the city, the maker, the one difference) and run the swap test. The deck's business-card "What makes us different" line in the activities note does the same job.

### 5.3 Risk: you may not own an AI logo, and it may clash with someone else's mark

- **Copyright (US guidance, the clearest primary source):** when AI determines the expressive elements, "the generated material is not the product of human authorship". Prompts "function more like instructions to a commissioned artist". Human **selection and arrangement** can be protected, and applicants must disclose AI-generated content that is more than de minimis ([USCO registration guidance, *Federal Register* 88 FR 16190, 16 Mar 2023](https://www.govinfo.gov/content/pkg/FR-2023-03-16/html/2023-05321.htm)). The 2025 Part 2 report and the Indonesian copyright bill (human-author line) are in companion §3.3 and §4.
- **Trademark is a different question.** A trademark protects a sign's role in identifying the seller, not authorship. Law-firm commentary says an AI-generated logo can in principle be registered if it is distinctive and not confusingly similar, while having weak or no copyright protection (*secondary: e.g. [Gerben Law](https://www.gerbenlaw.com/blog/ai-guided-trademark-development-mitigating-infringement-risks/), [Bloomberg Law](https://news.bloomberglaw.com/in-house-counsel/ai-generated-logos-require-careful-steps-to-protect-ip-rights); no USPTO or DJKI text on AI-made marks was found*). The practical risk is that a model trained on existing images produces something close to an existing mark.
- **Indonesia (UU No. 20/2016 on Marks and Geographical Indications):** under Article 21(1)(a), an application is refused if it is similar "pada pokoknya atau keseluruhannya" (in its essentials or in full) to a mark already registered or applied for earlier by another party for similar goods or services. Indonesia is first-to-file (*secondary: [Hukumonline](https://www.hukumonline.com/berita/a/ingin-daftarkan-merek-ini-cara-hindari-kemiripan-pada-merek-lt64e4a2f93cca7?page=2); the statute PDF itself was not opened*). Search first at [PDKI](https://pdki-indonesia.dgip.go.id), DJKI's official IP database.
- **Cost:** online filing for micro and small businesses (UMK) is reported at **Rp500.000 per class**. Reports differ on whether the non-UMK rate rose in 2026 (*secondary: [Izin.co.id](https://izin.co.id/blog/berapa-biaya-daftar-merek-di-indonesia/), [Kontan](https://nasional.kontan.co.id/news/pengusaha-bersiap-pemerintah-naikkan-tarif-pendaftaran-merek-hingga-56); check [merek.dgip.go.id](https://merek.dgip.go.id) before quoting a number on a slide*).
- **Rule for students (synthesis):** AI can explore logo directions. The final mark should be **redrawn or substantially edited by a human**, the drafts kept as a record, and the **name** checked in PDKI before anything is printed. The deck's `check-work` slide already covers the PDKI step.

### 5.4 Risk: hallucinated "research"

- AI-written personas, market sizes and competitor numbers can be invented. The deck's `poll-numbers` slide demonstrates this. Anthropic's own guidance for reducing hallucinations is exactly the habit to teach: give permission to say "I don't know", ask for quotes or sources, and remove any claim it can't support. It also warns the techniques "don't eliminate them entirely. Always validate critical information" ([Claude docs](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)).
- Terms-of-service, privacy and age limits (Claude 18+, Pomelli 18+, Gems 13+) are covered in companion §4 and the links above.

---

## 6. Teaching material: **MY SYNTHESIS, NOT SOURCED** (except §6.2, which cites Google's guides)

### 6.1 Goal and flow

**The goal:** by the hackathon, every student uses AI properly to make **one moodboard for a brand**. Everything before the hackathon either teaches *how to use AI* or produces an *input the moodboard needs*.

The session runs in three parts, in this order:

| Part | What students learn | What they leave the part with |
| --- | --- | --- |
| **A. AI fluency** | What "using AI well" means: the 4Ds | One rule: *AI riset dan bikin varian. Kamu yang milih.* |
| **B. Struktur prompt** | How to write a prompt for text, and then for an image; the first answer is only a draft; check before using | A text prompt form and an image prompt form, both in their team's Files |
| **C. Branding** | The creative side only: brand person, origin story, vibe, signature, the swap test | The pieces their moodboard is built from |
| **Hackathon: moodboard** | All of the above, in one 40-minute build | A moodboard, a 1-minute pitch, and their chat links |

**Tone: play, not theory.** The branding part stays on the creative side: no frameworks named on screen, no statistics, no legal slides. Sections 1–5 are background for the lecturer. Each branding slide is a small game with a prompt the room tries right away.

**AI fluency is explained first and then practised in every game.** Anthropic's AI Fluency framework (Dakan, Feller & Anthropic, 2025) defines AI fluency as "interacting with AI systems in ways that are effective, efficient, ethical and safe", built on four competencies, the 4Ds (full definitions and sources in [`ai-fluency-frameworks-and-international-business.md`](./ai-fluency-frameworks-and-international-business.md) §1.1):

| D | Plain version for the slide | Where students practise it |
| --- | --- | --- |
| **Delegation** | Pilih tugasnya: bagian mana yang dikerjain AI, bagian mana yang kamu | `poll-delegate`, then every game: AI does Riset and Varian, the student chooses |
| **Description** | Jelasin yang kamu mau | Part B: the text prompt form (*framework*) and the image prompt form (`visual-prompt`) |
| **Discernment** | Nilai hasilnya: bagus nggak, pas nggak, beneran nggak | *follow-up*, *poll-numbers*, *check-work*, `swap-test`, and the guess-the-team round at the end |
| **Diligence** | Tanggung jawab: jujur soal bagian yang dibantu AI, dan kamu yang tanggung hasilnya | The hackathon pitch: each team says which parts AI helped with (*Transparency Diligence*) and shares its chat links |

**AI's two jobs** (this is Delegation, made concrete):

| Job | What AI does | What the student does |
| --- | --- | --- |
| **Riset** (research) | Interviews the student, and sorts what they paste in (reviews, DMs, competitor posts) into "what people love" and "what everyone else already does" | Brings the real material and the real story; checks competitors with their own eyes |
| **Varian** (drafts and variants to explore) | Makes many options fast: 3 brand people, 3 moodboard vibes, 6 signature ideas, several image versions | Compares, mixes, picks one, and adds the detail only they know |

Slide titles and on-screen copy are in casual Bahasa Indonesia, the way the students talk ("brand-mu", "bikinin", "nge-stuck"), with an English gloss here. Block kinds use the existing `SlideBlock` types.

### 6.2 Prompting for images: what the official guides say

Part B adds one slide on image prompts, because the moodboard is visual and the existing *framework* slide only covers text. Google's own guidance for Gemini image generation (the free image tool most students will have on their phone):

- **Describe the scene, don't list keywords.** "When starting with a blank canvas, you are the director. A simple list of keywords won't cut it; you need to describe the scene narratively." The suggested order is subject → action → location/context → composition → style ([Google Cloud: Ultimate prompting guide for Nano Banana](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana)).
- **Be specific about subject, lighting and composition**, and use camera words such as "wide-angle shot", "macro shot" or "low-angle perspective" to control framing ([Google Cloud: Gemini image generation best practices](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/multimodal/gemini-image-generation-best-practices); [Gemini app prompting tips](https://blog.google/products/gemini/image-generation-prompting-tips/)).
- **Refine in conversation**: change the style, palette or texture while keeping the subject, and use several input images to transfer a style ([Google Developers Blog: How to prompt Gemini 2.5 Flash Image](https://developers.googleblog.com/en/how-to-prompt-gemini-2-5-flash-image-generation-for-the-best-results/); [Gemini app prompting tips](https://blog.google/products/gemini/image-generation-prompting-tips/)).

*The details differ between model versions; these pages were found by search on 2026-11-29 and read only as search summaries, so open one before quoting it on a slide.*

The slide turns this into the same shape as the text form, so students learn one habit: **Subjek, Suasana, Komposisi, Gaya, Warna**, and change one thing per follow-up.

### 6.3 Slide sequence (existing slides in *italics*)

Opening slides (*title* to *id-companies*) stay as they are.

**Part A: AI fluency (about 5 min)**

| Slide id | Title (ID) / gloss | Content | Min |
| --- | --- | --- | --- |
| `ai-fluency` *(new)* | **AI fluency: bukan cuma jago prompt** / AI fluency is more than prompting | `framework` ×4: **Delegation**: "Pilih tugasnya. AI riset dan bikin varian, kamu yang milih." · **Description**: "Jelasin yang kamu mau. Ini yang kita latih habis ini." · **Discernment**: "Nilai hasilnya. Bagus? Pas? Beneran?" · **Diligence**: "Tanggung jawab. Jujur bagian mana yang dibantu AI, dan kamu yang tanggung hasilnya." Callout: "Hari ini semuanya kita pakai buat satu hal: moodboard brand-mu." Notes: Anthropic's definition, and that the course is free on Anthropic Academy | 3 |
| `poll-delegate` *(new)* | **Ini kerjaan siapa?** / Whose job is this? | `choice` poll: a: "Bikinin 20 ide warna buat brand-ku" · b: "Mutusin warna final brand-ku". Reveal: a is AI's (Varian), b is yours. "Itu Delegation." | 2 |

**Part B: Struktur prompt (about 15 min)**

| Slide id | Title (ID) / gloss | Content | Min |
| --- | --- | --- | --- |
| *framework* | (unchanged) | Notes: "This is Description, the second D." | 2 |
| *poll-focus* | (unchanged) | One task per prompt | 3 |
| *follow-up* | (unchanged) | Notes: "Asking back is Discernment: you're judging the draft." | 2 |
| `visual-prompt` *(new)* | **Prompt gambar: kamu sutradaranya** / Image prompts: you're the director | `framework` ×5 with the sambal example: **Subjek**: "Botol sambal kaca kecil, label kertas krem." · **Suasana**: "Di meja kayu kamar kos, pagi hari, cahaya dari jendela." · **Komposisi**: "Close-up, difoto dari atas." · **Gaya**: "Foto analog, hangat, sedikit grain." · **Warna**: "Krem, hijau tua, sedikit merah bata." Callout: "Jangan cuma kasih kata kunci, ceritain adegannya. Kurang pas? Ubah satu hal aja per chat." Source: §6.2 | 3 |
| *poll-numbers* | (unchanged) | Discernment | 3 |
| *check-work* | (unchanged) | Discernment and Diligence; still carries the PDKI point | 2 |
| *context-window* | (unchanged, or fold into the hackathon callout) | "Simpan brief di Files, kirim lagi di chat baru" | 1 |

**Part C: Branding, the creative side (about 15 min)**

Each game produces one input for the moodboard.

| Slide id | Title (ID) / gloss | AI job | The game and its prompt | Moodboard input | Min |
| --- | --- | --- | --- | --- | --- |
| `poll-guess` *(new)* | **Tebak brand-nya!** / Guess the brand | none | `choice` poll: only a colour, a shape or a sound cue; the room guesses. Reveal: "Tuh kan, kamu langsung tahu brand-nya tanpa baca nama. Moodboard-mu harus bisa kayak gitu." | The goal of the moodboard | 2 |
| `brand-person` *(new)* | **Kalau brand-mu jadi orang…** / If your brand were a person | Varian | "Aku punya bisnis: […]. Bikinin 3 versi 'orang' buat brand ini, yang beda banget satu sama lain. Tiap orang: nama, umur, gaya baju, tempat nongkrong, lagu favorit, dan satu kalimat yang sering dia bilang." Pick one, change one detail | The people and places in the photos | 3 |
| `brand-story` *(new)* | **Gimana awalnya?** / How did it start? | Riset | "Wawancarai aku kayak jurnalis. Tanya satu-satu, 5 pertanyaan, soal kenapa bisnis ini dimulai. Habis itu, tulis cerita awalnya dalam 3 kalimat, cuma dari jawabanku." Must include one detail only the owner knows (resep nenek, kamar kos, batch pertama yang gagal) | The one detail that makes it theirs | 2 |
| *gap-prompts* | (unchanged; trim to the Pesaing and Celah items if time is short) | Riset | Students open 3 competitors themselves | What to avoid looking like | 2 |
| `moodboard` *(new)* | **Tiga vibe buat brand-mu** / Three vibes | Varian | "Dari 'orang' dan cerita brand ini, bikinin 3 arah moodboard yang beda banget. Tiap arah: nama vibe-nya, 3 kata, 3 warna, jenis huruf, gaya foto, dan satu benda yang paling mewakili." Then lists what goes on the board: 3 kata vibe, 3 warna + alasan, 2 font, 4–6 gambar (produk, tempat, orang, tekstur), 1 ciri khas | The direction | 3 |
| *color* | (unchanged) | Varian | Its callout already asks for 3 palettes with reasons | The palette | 2 |
| `signature` *(new)* | **Ciri khas yang nge-stuck** / A signature that sticks | Varian | "Kasih 6 ide ciri khas buat brand ini: maskot, pola, stiker, kemasan, kebiasaan unik, kalimat penutup. Tiap ide, kasih tahu juga kalau ada brand lain yang udah bikin yang mirip." Pick **one** | The one thing people remember | 2 |
| `swap-test` *(new)* | **Tes tukar nama** / The swap test | none (the check) | Put a competitor's name on your moodboard. If it still fits, it isn't yours yet: add the detail only you know. Callout: "AI bisa kasih seribu pilihan. Yang bikin jadi punyamu, cuma kamu yang tahu." Footer: "Ini Discernment." | The final check | 1 |

**Hackathon: moodboard (40 min) and close**

| Slide id | Title (ID) / gloss | Content |
| --- | --- | --- |
| *hackathon* (rewrite) | **Mini hackathon: moodboard brand-mu** / Your brand's moodboard | Lead: "Bikin moodboard buat brand-mu dalam 40 menit. Belum punya usaha? Ambil kartu brief di tab Hackathon." Bullets, each tagged with its D: **1. Kenalan sama brand-mu** (5 min, Delegation): pick a brand person and write the origin story. **2. Cek pesaing** (8 min, Discernment): open 3 competitors yourself on Shopee or Instagram and note their colours and photo style. **3. Pilih vibe** (5 min, Delegation): ask for 3 vibes, pick one, change one thing. **4. Bikin gambarnya** (12 min, Description): image prompts with Subjek, Suasana, Komposisi, Gaya, Warna; one change per follow-up; arrange in Canva with 3 colours, 2 fonts and the signature. **5. Tes tukar nama** (3 min, Discernment). **6. Pitch** (7 min total, Diligence). Callout: "Pamerin moodboard-mu dan pitch 1 menit. Sebutin bagian mana yang dibantu AI, dan kirim semua link chat di tab Hackathon." |
| *levels* | (unchanged, one line added) | Opens with "4D tadi itu yang bikin kamu naik level." The level-3 example (brand board in a Gem, GPT or Project) still works: the moodboard plus its prompts is that brand board |

**Time:** Part A adds about 5 minutes, `visual-prompt` 3, and Part C's new slides about 13. That's about 21 minutes in all. To fit 90 minutes: keep the hackathon at 40 but fold `context-window` into the hackathon callout, and trim *gap-prompts* to two items.

**If time is tight, the minimum is:** `ai-fluency`, *framework*, `visual-prompt`, `brand-person`, `moodboard`, `swap-test`, and the rewritten *hackathon*. These are the slides the moodboard can't be made without.

**Left out on purpose**, to keep the session on the moodboard: the earlier `name-factory` (20 names), `voice-remix` (one line in 3 voices) and `brand-board` slides. Hackathon step 1 asks for a working name instead, and the moodboard replaces the brand board. They can come back as a follow-up session.

### 6.4 Hands-on activities

**Activity 1: Brand person speed-date (5 min, pairs, inside hackathon step 1).**

1. Each student runs the `brand-person` prompt and picks one of the 3 people, then changes one detail by hand.
2. The partner asks 3 questions and the student answers in character ("Kamu nongkrong di mana?", "Apa yang bikin kamu kesel?", "Kamu pesen apa di warkop?").
3. The partner guesses what the business sells. A funny wrong guess is the best moment of the round.

```
Peran: Kamu creative director untuk UMKM [kategori].
Konteks: Aku jualan [produk] di [kota], buat [pembeli]. Satu hal yang cuma kami punya: [fakta asli].
Tugas: Bikinin 3 versi "orang" buat brand ini, yang beda banget satu sama lain.
Tiap orang: nama, umur, gaya baju, tempat nongkrong, lagu favorit, satu kalimat khasnya.
Format: 3 kartu pendek. Jangan ngarang fakta bisnis yang nggak aku tulis; tulis [TANYA AKU] kalau perlu.
```

**Image prompt template (hackathon step 4)**, the same five parts as `visual-prompt`:

```
Bikinin foto untuk moodboard brand [nama].
Subjek: [produk atau orang], [detail yang cuma kami punya].
Suasana: [tempat], [waktu], [cahaya].
Komposisi: [close-up / dari atas / wide shot].
Gaya: [foto analog / ilustrasi / flat lay], [3 kata vibe].
Warna: [3 warna dari palet kami].
```

Follow-ups change one thing at a time: "Sama persis, tapi cahayanya sore", "Sama, tapi ganti jadi ilustrasi".

**Activity 2: Guess the team (inside the pitch step).**

1. Moodboards go on the projector **with the brand name covered**, in random order, next to the team names.
2. The room matches moodboards to teams.
3. Teams that got mixed up compare their prompts. They usually landed on the same category look (§5.2). That's the lesson: AI gives everyone the same starting options, and the detail only you have is what makes a brand yours.

This is a game, not a measurement of recognition (background: Romaniuk's fame and uniqueness, §2.1).

---

## 7. Gaps and claims not verified from a primary source

- **Books not read in full:** Keller's 2001 MSI report (only the abstract; the six block names come from search results), Aaker 1996, Kapferer 2012, Moore 1991, Ries & Trout 1981, Neumeier, Sharp 2010, Romaniuk 2018. Their framework names are well established, but the exact wordings quoted here come from publisher pages, excerpts or secondary summaries, and are labelled where so.
- **AMA definition:** quoted via marketing-dictionary.org, not the AMA site.
- **Romaniuk, Sharp & Ehrenberg 2007:** the year is given as 2007 in the citation lists but 2010 in the EconBiz record. The 77% Apple figure comes from an article republished on the Ehrenberg-Bass site, not from the paper.
- **Fame and uniqueness definitions:** only the OUP chapter titles were confirmed. Quadrant labels on the Distinctive Asset Grid were not used because only secondary sources gave them.
- **Canva:** the help pages returned 403 to the fetcher. Features and the Free-plan Brand Kit allowance come from search snippets and should be checked on 2026-12-02.
- **Gems on the free plan:** the Google help page doesn't state the plan, so this rests on 2025 press coverage.
- **Indonesian trademark details:** the Article 21 wording and the fees come from Hukumonline and news or consultancy sites, not the statute PDF or a DJKI page.
- **Sinek:** the TED page doesn't show the transcript, so the "people don't buy what you do" line is not quoted.
- **Brand archetypes:** not evaluated; dropped for time.

---

## Sources

**Brand definitions and frameworks**
- Keller, K. L. (1993). Conceptualizing, measuring, and managing customer-based brand equity. *Journal of Marketing* 57(1), 1–22. [JSTOR](http://www.jstor.org/stable/1252054) (read via [Duke course copy](https://people.duke.edu/~moorman/Marketing-Strategy-Seminar-2015/Session%203/Keller.pdf))
- Keller, K. L. (2001). Building Customer-Based Brand Equity: A Blueprint for Creating Strong Brands. [MSI Report 01-107](https://www.msi.org/working-paper/building-customerbased-brand-equity-a-blueprint-for-creating-strong-brands/)
- AMA Dictionary "brand", via [marketing-dictionary.org](https://marketing-dictionary.org/brand) *(secondary)*
- Wheeler, A. *Designing Brand Identity* (Wiley, ISBN 9781119984818), [publisher's excerpt PDF](https://catalogimages.wiley.com/images/db/pdf/9781119984818.excerpt.pdf)
- Aaker, D. A. (1996). *Building Strong Brands*. [Simon & Schuster](https://www.simonandschuster.com/books/Building-Strong-Brands/David-A-Aaker/9780029001516); [Umbrex summary](https://umbrex.com/resources/frameworks/marketing-frameworks/aaker-brand-identity-model/) *(secondary)*
- Kapferer, J.-N. (2012). *The New Strategic Brand Management*, 5th ed. [Kogan Page](https://www.koganpage.com/product/the-new-strategic-brand-management-9780749465155); [JPBM review](https://www.emerald.com/jpbm/article/15/1/81/237026/Edited-by-Geoffrey-P-LantosThe-New-Strategic-Brand); [Umbrex prism summary](https://umbrex.com/resources/frameworks/marketing-frameworks/kapferer-brand-identity-prism/) *(secondary)*
- Neumeier, M. *The Brand Gap*, rev. ed. [Pearson](https://www.pearson.com/en-au/subject-catalog/p/brand-gap-the-revised-edition/P200000000514/9780321648822); definition via [eCampusOntario reading](https://ecampusontario.pressbooks.pub/pr72250/chapter/reading-elements-of-brand/) *(secondary)*
- Ries, A. & Trout, J. (1981). *Positioning*, quote via [O'Reilly excerpt](https://www.oreilly.com/library/view/brand-positioning-with/9781637425527/text/Chapter01.xhtml) and [IndustryWeek](https://www.industryweek.com/leadership/companies-executives/article/21939069/straight-talk) *(secondary)*
- Moore, G. (1991). *Crossing the Chasm*, positioning template via [Umbrex](https://umbrex.com/resources/frameworks/marketing-frameworks/positioning-statement-framework-for-target-who-need-our-brand-is/) *(secondary)*
- Sinek, S. (2009). [How great leaders inspire action](https://www.ted.com/talks/simon_sinek_how_great_leaders_inspire_action), TEDxPuget Sound
- Cesario, J., Johnson, D. J. & Eisthen, H. L. (2020). Your brain is not an onion with a tiny reptile inside. *Current Directions in Psychological Science* 29(3), 255–260. [doi:10.1177/0963721420917687](https://doi.org/10.1177/0963721420917687)

**Distinctiveness, differentiation and effectiveness evidence**
- Romaniuk, J. (2018). *Building Distinctive Brand Assets*. [OUP](https://global.oup.com/academic/product/building-distinctive-brand-assets-9780190311506)
- Ehrenberg-Bass Institute: [Category entry points research page](https://marketingscience.info/learn-with-us/commercial-research/identifying-and-prioritising-category-entry-points); [Q&A with Jenni Romaniuk on brand identity](https://marketingscience.info/news-and-insights/qa-seven-costly-sins-of-brand-identity); [Interview with Jenni Romaniuk](https://marketingscience.info/news-and-insights/interview-with-jenni-romaniuk); [Differentiation vs distinctiveness](https://marketingscience.info/news-and-insights/differentiation-vs-distinctiveness-i-e-stand-out-or-be-distinctive) *(republished article)*
- Romaniuk, J., Sharp, B. & Ehrenberg, A. (2007). Evidence concerning the importance of perceived brand differentiation. *Australasian Marketing Journal* 15(2), 42–54. [EconBiz record](https://econbiz.de/Record/evidence-concerning-the-importance-of-perceived-brand-differentiation-romaniuk-jenni/10003924370)
- Binet, L. & Field, P. *The Long and the Short of It: 10 key principles of success*. [IPA deck PDF](https://ipa.co.uk/media/14463/long_and_short_of_it_presentation_final_030424.pdf); [IPA blog, 13 Sep 2023](https://ipa.co.uk/knowledge/ipa-blog/the-next-chapter-for-the-long-and-the-short-of-it/)

**AI homogenisation research**
- Doshi, A. R. & Hauser, O. P. (2024). *Science Advances* 10(28), eadn5290. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532)
- Anderson, B. R., Shah, J. H. & Kreminski, M. (2024). Homogenization effects of large language models on human creative ideation. C&C '24. [arXiv 2402.01536](https://arxiv.org/abs/2402.01536v2)
- Wenger, E. & Kenett, Y. (2025). We're different, we're the same: Creative homogeneity across LLMs. [arXiv 2501.19361](https://arxiv.org/abs/2501.19361v1) *(preprint)*
- Zhou, E. & Lee, D. (2024). Generative artificial intelligence, human creativity, and art. *PNAS Nexus* 3(3). [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10914360)

**Vendor documentation (checked 2026-11-29)**
- Anthropic: [Claude Help, What are projects?](https://support.claude.com/en/articles/9517075-what-are-projects); [Claude docs, Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations); [Brand Voice plugin](https://claude.com/marketplace/plugins/brand-voice)
- Google: [Gemini Help, Use Gems](https://support.google.com/gemini/answer/15146780?hl=en); [Pomelli launch blog, 28 Oct 2025](https://blog.google/technology/google-labs/pomelli/); [Where you can use Pomelli](https://support.google.com/labs/answer/16945066?hl=en); [Tom's Guide on free Gems](https://www.tomsguide.com/ai/google-gemini-gems-now-available-to-all-users-without-a-subscription) *(secondary)*
- OpenAI: [Projects in ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)
- Canva: [Set up Brand Kits](https://www.canva.com/help/brand-kit/); [Brand voice](https://www.canva.com/en_au/help/brand-voice/); [Brand Kit Builder](https://www.canva.com/en_au/help/brand-kit-builder/) *(403 to fetcher; search snippets)*
- Adobe: [Firefly approach](https://www.adobe.com/fireflyapproach)

**Law**
- US Copyright Office. Copyright Registration Guidance: Works Containing Material Generated by Artificial Intelligence. [88 FR 16190, 16 Mar 2023](https://www.govinfo.gov/content/pkg/FR-2023-03-16/html/2023-05321.htm)
- UU No. 20 Tahun 2016 tentang Merek dan Indikasi Geografis, Pasal 21, via [Hukumonline](https://www.hukumonline.com/berita/a/ingin-daftarkan-merek-ini-cara-hindari-kemiripan-pada-merek-lt64e4a2f93cca7?page=2) *(secondary)*
- DJKI: [PDKI search](https://pdki-indonesia.dgip.go.id); [e-Merek](https://merek.dgip.go.id)
- Fees: [Izin.co.id](https://izin.co.id/blog/berapa-biaya-daftar-merek-di-indonesia/); [Kontan](https://nasional.kontan.co.id/news/pengusaha-bersiap-pemerintah-naikkan-tarif-pendaftaran-merek-hingga-56) *(secondary)*
- AI logos and trademarks: [Gerben Law](https://www.gerbenlaw.com/blog/ai-guided-trademark-development-mitigating-infringement-risks/); [Bloomberg Law](https://news.bloomberglaw.com/in-house-counsel/ai-generated-logos-require-careful-steps-to-protect-ip-rights) *(secondary)*

**Image prompting (Part B, `visual-prompt`)**
- Google Cloud: [Ultimate prompting guide for Nano Banana](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana) *(search summary only)*
- Google Cloud: [Gemini image generation best practices](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/multimodal/gemini-image-generation-best-practices) *(search summary only)*
- Google: [Tips for getting the best image generation and editing in the Gemini app](https://blog.google/products/gemini/image-generation-prompting-tips/) *(search summary only)*
- Google Developers Blog: [How to prompt Gemini 2.5 Flash Image Generation for the best results](https://developers.googleblog.com/en/how-to-prompt-gemini-2-5-flash-image-generation-for-the-best-results/) *(search summary only)*
