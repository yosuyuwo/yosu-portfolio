# Research: Landing pages explained for people who have never made one

**Question:** How do you explain a landing page at a layperson's level to students who mostly use AI only for homework? What is it, why does it matter for a student side business, UMKM, event or campus org, what goes on it and in what order, and what makes a good call to action? How mobile is Indonesia? What checklist can students use to judge what the AI made, how should the 15–20 minutes be taught, and what should a prompt or skill file contain for Gemini Canvas, Lovable or Claude Design?

**Written:** 2026-12-01, for the pivoted UC AI Fluency session (Thu 2026-12-03). The slides will be in Indonesian.

**How to read this:** §1–§9 answer the nine questions in order. §10 lists claims not to make on stage. §12 (added 2026-12-02) explains the navbar and footer. External claims are cited inline. Lines marked _synthesis_ are my judgement, not a source's (all analogies are synthesis). This note does not repeat:

- [`brand-intake-for-theme-and-landing-page.md`](./brand-intake-for-theme-and-landing-page.md): _what to collect_ before a build, and the 8 "Cek hasil" checks (its §6).
- [`why-ai-output-slops.md`](./why-ai-output-slops.md): _why_ AI pages look generic, and how far an AI can check its own screenshot (its §5).

This note is the layer underneath both: what a landing page _is_, in plain words.

---

## TL;DR

1. A landing page is **one page with one job**: get a visitor who just clicked a link to do **one thing** (chat on WhatsApp, buy, register). A homepage is a lobby with many doors; a landing page is a single door ([Unbounce](https://unbounce.com/landing-page-articles/what-is-a-landing-page/), [Mailchimp](https://mailchimp.com/marketing-glossary/landing-pages/)).
2. The sections follow the visitor's questions in order: **What is this? → Is it for me? → Why should I believe you? → How much / what's the catch? → What do I do now?**
3. People spend most of their attention at the top: about **57%** of viewing time above the fold, **74%** in the first two screens ([NN/g, Fessenden 2018](https://www.nngroup.com/articles/scrolling-and-attention/)). So the top screen must say what it is and show the button.
4. In Indonesia the visitor is almost always on a phone: **83.39%** of internet users go online mainly through a smartphone (APJII 2025, via press). Design for a thumb first.
5. The **CTA** (the main button) should be one action, named with a specific verb ("Pesan lewat WhatsApp", not "Klik di sini" or "Get started"), and repeated at the end ([NN/g "Get Started" Stops Users](https://www.nngroup.com/articles/get-started/), [GOV.UK Design System](https://design-system.service.gov.uk/components/button/)).

---

## 1. What is a landing page?

|                   | Landing page                                                                                                                                                                            | Homepage / full website                                                                                                              |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Job               | One goal, one action                                                                                                                                                                    | Introduce the whole business, send people onward                                                                                     |
| Links             | Few, often just the one button. "Having fewer links on your landing page increases conversions" ([Unbounce](https://unbounce.com/landing-page-articles/what-is-a-landing-page/))        | Many. "On a typical homepage, you can find at least 10 links" ([Mailchimp](https://mailchimp.com/marketing-glossary/landing-pages/)) |
| Navigation menu   | Usually removed. Unbounce's working definition: a "campaign-specific page with just one single call to action and no website navigation"                                                | Yes                                                                                                                                  |
| How people arrive | From a specific link: an ad, an Instagram bio, a WhatsApp broadcast, a poster QR code. Mailchimp: "a standalone web page that potential customers can 'land' on" after clicking through | Typing the name, search, browsing                                                                                                    |
| Visitor mindset   | Already curious about _this_ offer                                                                                                                                                      | Still looking around                                                                                                                 |

**Plain-words definition (synthesis, for the slide):** _Landing page = satu halaman, satu tujuan. Orang datang dari satu link, dan halaman itu mengajak mereka melakukan satu hal._

Unbounce's formal definition: "a standalone web page created specifically for a marketing campaign", "designed with a single focus or goal, known as a call to action" ([Unbounce](https://unbounce.com/landing-page-articles/what-is-a-landing-page/)). Mailchimp: a high-converting landing page "only encourages users to take one such action" ([Mailchimp](https://mailchimp.com/marketing-glossary/landing-pages/)).

**In Indonesian usage**, "landing page" is used as is, not translated. Indonesian guides use "landing page", "headline" and "CTA (call-to-action)" untranslated (e.g. [Hostinger ID](https://www.hostinger.com/id/tutorial/membuat-landing-page/), [majoo](https://majoo.id/solusi/detail/landing-page-adalah)).

---

## 2. Why it matters for students

_Synthesis:_ most students already sell or promote through Instagram and WhatsApp. A landing page doesn't replace those. It is the **one link** that answers the questions people keep asking in DMs ("harganya berapa?", "kirim ke mana?", "daftarnya gimana?") and then sends them back to WhatsApp ready to order. Instagram reaches 108 million people in Indonesia and TikTok 180 million adults (ad-reach figures, late 2025, [DataReportal Digital 2026: Indonesia](https://datareportal.com/reports/digital-2026-indonesia)), and both allow one link in a profile; the landing page is what that link opens.

| Situation                                             | The one goal                    | The link comes from                      | What the page saves you (synthesis)                         |
| ----------------------------------------------------- | ------------------------------- | ---------------------------------------- | ----------------------------------------------------------- |
| Side business selling cookies or thrift clothes on IG | Order via WhatsApp              | IG bio, story link                       | Answering "price? delivery? how to order?" 50 times a day   |
| UMKM (family warung, laundry, print shop)             | Chat or visit                   | Google Maps listing, WA status, flyer QR | Looking credible to someone who has never heard of you      |
| Bazaar booth or campus expo                           | Pre-order, or come to booth #12 | QR code on the banner                    | Capturing people who walk past but don't stop               |
| Club open recruitment (oprec UKM, BEM, kepanitiaan)   | Fill in the registration form   | Poster QR, Line/WA group, IG             | Explaining roles, schedule and requirements before the form |
| Seminar, workshop or concert                          | Register / buy a ticket         | Poster, broadcast                        | One place for date, venue, speakers, price                  |
| Personal portfolio for internships                    | Contact or download CV          | LinkedIn, email signature                | A recruiter getting the point in seconds                    |

Why it works (cited): visitors arrive already interested, and the page removes the other exits. Unbounce says landing pages remove "navigation menus, extra links, or unrelated content that might distract from the call to action" ([Unbounce](https://unbounce.com/landing-page-articles/what-is-a-landing-page/)). For scale, the median landing page converts **6.6%** of visitors across industries (41,000+ pages, 57 million conversions; [Unbounce Conversion Benchmark Report 2024](https://unbounce.com/conversion-benchmark-report/)). _Synthesis for students:_ out of 100 people who open your link, expect a handful to act, so every confusing section costs real orders.

---

## 3. The standard sections

Order shown is the common default. Sources agree on the core set: headline, focused content, one CTA, visuals, social proof and trust signals, mobile-friendly ([Unbounce](https://unbounce.com/landing-page-articles/what-is-a-landing-page/)); value proposition, headline, CTA above the fold and repeated, social proof, contact info ([Mailchimp](https://mailchimp.com/marketing-glossary/landing-pages/)); clear offer, trust signals, outcome-focused copy, social proof, product media, sticky CTA ([Shopify, 2026](https://www.shopify.com/blog/landing-page-design)).

| #   | Section                                              | What it is                                     | Visitor question it answers                      | Layman analogy (synthesis)                                     | Common mistake                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --- | ---------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Hero**: headline, subheadline, visual, primary CTA | The first screen                               | "What is this, and what can I do here?"          | The shop window plus the sign above the door                   | A clever or vague headline ("Welcome to …", "Elevate your style"); a huge image or video with no text, which makes people think the page has ended ([NN/g illusion of completeness](https://www.nngroup.com/articles/illusion-of-completeness/): 6 of 8 users didn't realise they could scroll past a full-screen video hero)                                                                                                            |
| 2   | **Problem / pain**                                   | Naming the situation the visitor is in         | "Do you get my problem? Is this for me?"         | The seller saying "Lagi cari kado tapi budget mepet?"          | Inventing a dramatic problem, or making it about you ("Kami berdiri sejak…")                                                                                                                                                                                                                                                                                                                                                             |
| 3   | **Solution / benefits**                              | What changes for them                          | "What do I get out of it?"                       | Not "jaket ini 300 gsm" but "tetap hangat di motor jam 6 pagi" | Only listing features. But the reverse rule is also wrong: say the benefit when a feature gets "So what?", and show the feature or proof when a benefit gets "Yeah, right" ([Conversion Rate Experts](https://conversion-rate-experts.com/features/)). Shopify: write about "outcomes, feelings, and solutions" ([Shopify](https://www.shopify.com/blog/landing-page-design))                                                            |
| 4   | **How it works**                                     | 3 simple steps                                 | "Is it complicated? What happens after I click?" | The ordering steps taped to a warung counter                   | Too many steps; steps that don't match what actually happens on WhatsApp                                                                                                                                                                                                                                                                                                                                                                 |
| 5   | **Social proof**: testimonials, logos, numbers       | Evidence from other people                     | "Why should I trust you?"                        | The queue outside a food stall                                 | Fake or anonymous testimonials. People "look to the actions and behaviors of others", especially "when they are uncertain" ([Cialdini, Influence at Work](https://www.influenceatwork.com/7-principles-of-persuasion/)), which is exactly why invented proof is dishonest. Stanford's guidelines: "Show that honest and trustworthy people stand behind your site" ([Fogg 2002](https://credibility.stanford.edu/guidelines/index.html)) |
| 6   | **Offer / pricing**                                  | Price, packages, what's included               | "How much, and what exactly do I get?"           | The price tag                                                  | Hiding the price ("DM for price"); NN/g says to show key terms such as fees prominently, not in footers ([NN/g](https://www.nngroup.com/articles/get-started/))                                                                                                                                                                                                                                                                          |
| 7   | **FAQ / objections**                                 | Short answers to real worries                  | "What's the catch? Delivery? Refunds?"           | The questions every customer asks at the counter               | Made-up questions. NN/g warns against "made-up questions" and notes "People don't search for your solution, they search for their problem" ([Farrell 2014](https://www.nngroup.com/articles/faqs-deliver-value/))                                                                                                                                                                                                                        |
| 8   | **Final CTA**                                        | The button again, with one line of reassurance | "OK, I'm convinced. What now?"                   | The cashier at the exit                                        | A _different_ action from the hero, or no button at the end so people scroll back up. Shopify: keep CTA copy consistent so every instance goes to the same place ([Shopify](https://www.shopify.com/blog/landing-page-design))                                                                                                                                                                                                           |
| 9   | **Footer**                                           | Contact, address, socials, legal               | "Is this a real person or business?"             | The address and phone number on a business card                | No contact at all. Stanford: "Show that there's a real organization behind your site", "Make it easy to contact you" ([Fogg 2002](https://credibility.stanford.edu/guidelines/index.html)); Mailchimp: "Include contact information" ([Mailchimp](https://mailchimp.com/marketing-glossary/landing-pages/))                                                                                                                              |

**Minimum viable version (synthesis):** for a cookie seller or an oprec, sections 1, 3, 5, 6, 8 and 9 are enough. Problem, How it works and FAQ are added when the visitor has more doubts.

---

## 4. Why this order?

### 4.1 The visitor's journey of questions (synthesis, built on the sources below)

| Visitor thinks             | Section that answers   | Stage      |
| -------------------------- | ---------------------- | ---------- |
| "Apa ini?"                 | Hero headline          | Understand |
| "Buat aku nggak?"          | Subheadline, Problem   | Relevance  |
| "Dapat apa?"               | Benefits, How it works | Value      |
| "Bisa dipercaya?"          | Social proof, Footer   | Trust      |
| "Berapa? Ada risikonya?"   | Offer, FAQ             | Commitment |
| "Terus aku harus ngapain?" | CTA (top and bottom)   | Action     |

The order mirrors a good salesperson: you don't quote a price before the customer knows what the product is, and you don't ask for payment before they trust you. NN/g states the same principle for sign-ups: "Give people the information they need before asking them to answer multiple screens of questions" ([NN/g](https://www.nngroup.com/articles/get-started/)).

### 4.2 The evidence on attention

| Finding                                                                                                                                                                                     | Source                                                                                       | What it means for the page                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Users "spent about 57% of their page-viewing time above the fold"; "74% of the viewing time was spent in the first two screenfuls". 120 participants, 130,000+ fixations, desktop 1920×1080 | [Fessenden 2018, NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)            | The first screen carries most of the weight. NN/g: "Reserve the top of the page for high-priority content: key business and user goals" |
| The 100 px just above the fold were "viewed 102% more" than the 100 px just below. "Users do scroll, but only if what's above the fold is promising enough"                                 | [Schade 2015, NN/g Fold Manifesto](https://www.nngroup.com/articles/page-fold-manifesto/)    | People do scroll, if the top gives them a reason                                                                                        |
| "Users often leave Web pages in 10–20 seconds"; communicate the value proposition "within 10 seconds" (based on Microsoft Research dwell-time data, 205,873 pages)                          | [Nielsen 2011, NN/g](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)  | The headline must make the point fast. Note: 2011, desktop browsing                                                                     |
| F-pattern: "many fixations concentrated at the top and the left side"; readers "miss big chunks of content"                                                                                 | [Pernice 2017, NN/g](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/) | Put the most important words first, in headings                                                                                         |
| Layer-cake pattern (scanning headings only) "is by far the most effective way to scan pages"                                                                                                | [Pernice 2019, NN/g](https://www.nngroup.com/articles/layer-cake-pattern-scanning/)          | Each section heading should make sense on its own. _Synthesis:_ test by reading only the headings aloud                                 |
| Full-screen hero videos or images cause the "illusion of completeness"                                                                                                                      | [Flaherty 2016, NN/g](https://www.nngroup.com/articles/illusion-of-completeness/)            | Let the next section peek in at the bottom of the first screen                                                                          |

**Caveat:** the NN/g eyetracking studies were on desktop. NN/g says the F-pattern holds "even on mobile" ([Pernice 2017](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)), but the 57% figure is a desktop measurement. _Synthesis:_ on a phone the first screen holds even less, so the hero has to be shorter, not longer.

### 4.3 When the order changes

| Offer                                                                                                | Shape                                                                                    | Evidence                                                                                                                                                                                                                                                                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Simple, cheap, familiar (cookies, a free seminar, oprec)                                             | Short: hero → benefits → proof → price → CTA. Problem and FAQ can be one line or skipped | Unbounce: word count, reading time and difficult words all correlate _negatively_ with conversion overall ([Unbounce 2024](https://unbounce.com/conversion-benchmark-report/); correlation across customers' pages, not an experiment)                                                                                                                                                                        |
| Unfamiliar, expensive or high-commitment (a paid bootcamp, a wedding package, a new kind of service) | Longer: more problem, how it works, proof and FAQ _before_ the price                     | Conversion Rate Experts' Crazy Egg homepage, "about 20 times as long as the control", beat it by 30% because visitors "wanted their many questions answered": "you cannot have a page that's too long—only one that's too boring" ([CRE case study](https://conversion-rate-experts.com/crazy-egg-case-study/)). The widely quoted **363%** is the cumulative result of many changes, not the long page alone |
| Visitor already convinced (returning customers, a restock announcement)                              | Hero with price and CTA right away                                                       | _Synthesis_                                                                                                                                                                                                                                                                                                                                                                                                   |

_Synthesis rule for students:_ **the more the visitor has to trust you, the more sections you need before the button feels safe to press.** The order of the _questions_ stays the same; only how much space each one gets changes.

---

## 5. CTA deep dive

**CTA = call to action = the main button.** Indonesians say "CTA" or "tombol" ([Hostinger ID](https://www.hostinger.com/id/tutorial/membuat-landing-page/)).

| Principle                            | Source                                                                                                                                                                                                                                                                                                   | Plain words                                                                                              |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| A landing page exists for one action | "designed with a single focus or goal, known as a call to action" ([Unbounce](https://unbounce.com/landing-page-articles/what-is-a-landing-page/))                                                                                                                                                       | Without a CTA it is a brochure, not a landing page                                                       |
| One primary button                   | "Having more than one main call to action reduces their impact" ([GOV.UK Design System](https://design-system.service.gov.uk/components/button/))                                                                                                                                                        | One big button. Anything else (Instagram, location) is a small link                                      |
| Name the action with a verb          | Button text should be a verb phrase that says what happens, e.g. "Save and continue" ([GOV.UK](https://design-system.service.gov.uk/components/button/))                                                                                                                                                 | "Pesan lewat WhatsApp", "Daftar oprec", "Beli tiket"                                                     |
| Be specific about what happens next  | Generic "Get Started" buttons draw clicks but mislead and block users looking for information; label by "stating precisely what users should expect" ([Harley & Flaherty 2017, NN/g](https://www.nngroup.com/articles/get-started/))                                                                     | Not "Mulai" or "Klik di sini". The visitor should know a WhatsApp chat will open                         |
| Visible without scrolling            | "Position CTAs above the fold" ([Mailchimp](https://mailchimp.com/marketing-glossary/landing-pages/)); keep major calls to action above the fold ([NN/g 2018](https://www.nngroup.com/articles/scrolling-and-attention/))                                                                                | The button is on the first phone screen                                                                  |
| Repeat it                            | On longer pages, "Repeat your CTA" top, middle and bottom ([Mailchimp](https://mailchimp.com/marketing-glossary/landing-pages/)); one primary CTA that stays visible, same copy, same destination ([Shopify](https://www.shopify.com/blog/landing-page-design))                                          | Same button, same words, at the top and the end                                                          |
| Button vs link                       | "Buttons trigger actions, while links navigate between pages" ([NN/g video, Wang 2025](https://www.nngroup.com/videos/buttons-vs-links/)). GOV.UK's main Start button is technically a link styled as a button, because it navigates ([GOV.UK](https://design-system.service.gov.uk/components/button/)) | For students: the main action _looks_ like a button (solid, big); secondary options look like text links |
| Don't ask for commitment too early   | "Give people the information they need before asking…" ([NN/g](https://www.nngroup.com/articles/get-started/))                                                                                                                                                                                           | Don't make people fill a long form before they know the price                                            |

**Good vs bad CTAs (examples are synthesis, applying the rules above):**

| Bad                                                       | Why                                                                                                   | Better                                 |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------- |
| "Klik di sini"                                            | No verb about the outcome                                                                             | "Pesan lewat WhatsApp"                 |
| "Get Started" / "Mulai"                                   | Doesn't say what happens ([NN/g](https://www.nngroup.com/articles/get-started/))                      | "Isi form pendaftaran (2 menit)"       |
| "Submit" / "Kirim" on an oprec form                       | Says what the system does, not what the user gets                                                     | "Daftar jadi panitia"                  |
| Three equal buttons: "Beli", "Lihat katalog", "Follow IG" | Competing main actions ([GOV.UK](https://design-system.service.gov.uk/components/button/))            | One solid "Beli", two small text links |
| Button only at the very bottom                            | Most attention is at the top ([NN/g 2018](https://www.nngroup.com/articles/scrolling-and-attention/)) | Top and bottom                         |

**Practical detail for WhatsApp CTAs (not verified from WhatsApp's help page, which did not load):** WhatsApp's click-to-chat links take the form `wa.me/<number>` with the number in international format; check the exact format on [WhatsApp Help](https://faq.whatsapp.com/5913398998672934) before teaching it.

---

## 6. Mobile-first reality in Indonesia

| Figure                                                                                                                                                | Source                                                                                                                                                                                                                                                                                                                                   | Notes                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **83.39%** of internet users access the internet via smartphone; 229.43 million users, 80.66% penetration; 8,700 respondents aged 13+                 | APJII _Survei Penetrasi Internet 2025_, released 6 Aug 2025. **Secondary:** smartphone share via [Gizmologi](https://gizmologi.id/insight/survei-internet-indonesia-2025/); users and penetration via [detikInet](https://inet.detik.com/telecommunication/d-8047759/survei-apjii-pengguna-internet-indonesia-2025-tembus-229-juta-jiwa) | APJII's own site ([survei.apjii.or.id](https://survei.apjii.or.id/)) didn't render the figures for the fetcher. The two press articles give different Gen Z shares (25.54% vs 25.17%), so quote only the headline numbers |
| **84.31%** smartphone; 235.2 million users (2026 survey)                                                                                              | APJII 2026, via a Bisnis.com headline and search snippet only (the page returned 403)                                                                                                                                                                                                                                                    | **Unverified.** Use the 2025 figure on the slide                                                                                                                                                                          |
| 230 million internet users (80.5%) and 180 million social media identities at end-2025; Instagram 108 million, TikTok 180 million aged 18+ (ad reach) | [DataReportal Digital 2026: Indonesia](https://datareportal.com/reports/digital-2026-indonesia) (Kepios, published 5 Nov 2025)                                                                                                                                                                                                           | DataReportal's public page didn't include a mobile share of web traffic                                                                                                                                                   |
| 98.3% of internet users used mobile phones to go online (Jan 2023)                                                                                    | We Are Social via [Databoks](https://databoks.katadata.co.id/en/technologytelecommunications/statistics/78ccfb76c98cd6a/indonesias-proportion-of-mobile-internet-use-higher-than-the-global-average)                                                                                                                                     | Secondary, and older                                                                                                                                                                                                      |
| About 83% of visits to landing pages (all Unbounce customers, global) were on mobile; desktop converted about 8% better                               | [Unbounce 2024](https://unbounce.com/conversion-benchmark-report/)                                                                                                                                                                                                                                                                       | Not Indonesia-specific                                                                                                                                                                                                    |

**Conflicting data to know about:** StatCounter shows desktop _ahead_ of mobile in Indonesian web page views (about 62% vs 38% in June 2026, [StatCounter](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/indonesia)). That counts page views on sites using StatCounter's tracker, not people, so it measures something different from APJII's survey. _Synthesis:_ for a student whose link lives in an Instagram bio or a WhatsApp broadcast, visitors will be on phones; the slide claim "most Indonesians go online through a phone" is safe with APJII, a precise "x% of web traffic" claim is not.

**Load speed:** Google found "53% of visits are likely to be abandoned if pages take longer than 3 seconds to load" (aggregated Google Analytics data, ~3,700 mobile sites, March 2016; [Google, The need for mobile speed](https://blog.google/products/admanager/the-need-for-mobile-speed/)). Old and phrased as "likely", so present it as "pages that load slowly lose people", not as a precise current number. _Synthesis:_ big uncompressed photos from a phone camera are the usual student cause.

---

## 7. Good landing page checklist (for judging what the AI made)

Ten yes/no questions. Items marked → link to the existing "Cek hasil" check in [`brand-intake-for-theme-and-landing-page.md`](./brand-intake-for-theme-and-landing-page.md) §6; the others are new layperson checks.

| #   | Check (open it on a phone)                                                         | Why                                                                         | Source                                                                                                                                                                                                               |
| --- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Without scrolling, a stranger can say **what it is and who it's for** in 5 seconds | Most attention is on the first screen                                       | [NN/g 2018](https://www.nngroup.com/articles/scrolling-and-attention/), [NN/g 2011](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/) (→ check 1)                                               |
| 2   | The **main button is visible** on the first screen                                 | Same                                                                        | [Mailchimp](https://mailchimp.com/marketing-glossary/landing-pages/) (→ check 2)                                                                                                                                     |
| 3   | There is **only one main action**, and the button says it with a verb              | One focus                                                                   | [Unbounce](https://unbounce.com/landing-page-articles/what-is-a-landing-page/), [GOV.UK](https://design-system.service.gov.uk/components/button/), [NN/g](https://www.nngroup.com/articles/get-started/) (→ check 3) |
| 4   | The **same button appears again at the end** and goes to the same place            | Repeat the CTA                                                              | [Mailchimp](https://mailchimp.com/marketing-glossary/landing-pages/), [Shopify](https://www.shopify.com/blog/landing-page-design)                                                                                    |
| 5   | Reading **only the headings** tells the whole story                                | Layer-cake scanning                                                         | [NN/g 2019](https://www.nngroup.com/articles/layer-cake-pattern-scanning/)                                                                                                                                           |
| 6   | It says what **the buyer gets**, not only what the product has                     | Benefits and features together                                              | [Shopify](https://www.shopify.com/blog/landing-page-design), [CRE](https://conversion-rate-experts.com/features/)                                                                                                    |
| 7   | Every **testimonial, number and price is real** (nothing invented by the AI)       | Credibility; AI fills gaps                                                  | [Stanford guidelines](https://credibility.stanford.edu/guidelines/index.html) (→ check 7; [`why-ai-output-slops.md`](./why-ai-output-slops.md) §4)                                                                   |
| 8   | The **price** (or how to get it) is on the page, not "DM for price"                | Show key terms prominently                                                  | [NN/g](https://www.nngroup.com/articles/get-started/)                                                                                                                                                                |
| 9   | There is a **real contact** (WhatsApp, IG, address)                                | "Make it easy to contact you"                                               | [Stanford guidelines](https://credibility.stanford.edu/guidelines/index.html)                                                                                                                                        |
| 10  | **Words a friend would use**: short sentences, no jargon, no typos                 | Simpler copy correlates with higher conversion; "Avoid errors of all types" | [Unbounce 2024](https://unbounce.com/conversion-benchmark-report/) (5th–7th grade reading level converted at 11.1%), [Stanford guidelines](https://credibility.stanford.edu/guidelines/index.html)                   |

Contrast and "does it look generic" are covered by the existing checks 5, 6 and 8, with the limits in [`why-ai-output-slops.md`](./why-ai-output-slops.md) §5.

---

## 8. Teaching notes

### 8.1 A 15–20 minute flow (synthesis)

| Min   | Beat          | What happens                                                                                                                                      |
| ----- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0–2   | Hook          | Show a real student seller's Instagram DMs (or a mock): the same "harga berapa kak?" ten times. Ask: "Gimana kalau satu link menjawab semua ini?" |
| 2–4   | Definition    | "Satu halaman, satu tujuan." Homepage = lobby with many doors; landing page = one door. One slide, the §1 table cut to three rows                 |
| 4–9   | The questions | Walk the visitor's questions (§4.1) one by one, each revealing the section that answers it. End on the full order                                 |
| 9–12  | Attention     | One chart: 57% of attention above the fold, 74% in two screens (NN/g). Then the phone stat (APJII). "Layar pertama di HP adalah etalase kamu"     |
| 12–15 | CTA           | Good vs bad button table (§5). Quick poll: which button would you press?                                                                          |
| 15–20 | Activity      | "Bedah landing page" (below), then the 10-item checklist (§7) as the bridge into building with AI                                                 |

This order (show cases, let students spot the differences, then explain) matches the "time for telling" evidence already summarised in [`why-ai-output-slops.md`](./why-ai-output-slops.md) §6. _Synthesis:_ if time is short, run the activity _before_ the questions slide and let the explanation name what they found.

### 8.2 Analogies (synthesis)

| Analogy                                          | Maps                                                                                                                                                                                                  | Use for                           |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| **Etalase toko** (shop window)                   | Hero = window display + shop sign; CTA = the door; footer = address on the wall                                                                                                                       | Why the first screen matters most |
| **Pedagang di bazar** (a salesperson at a booth) | Greets you (headline), asks about your need (problem), shows the product (benefits), points at the queue (proof), names the price (offer), answers "bisa COD?" (FAQ), hands over the order form (CTA) | Why the order is the order        |
| **Satu pintu, bukan mal** (one door, not a mall) | Homepage = mall directory; landing page = one shop with one door                                                                                                                                      | Why one goal, no menu             |

### 8.3 In-class activities (synthesis)

1. **Bedah landing page (5 min, pairs).** Give each pair a printout or phone screenshot of one real page (a local event registration page, a UMKM product page, a bootcamp page). They label each part with the section names from §3, circle the main button, and write the visitor question each section answers. Debrief: which question did the page _not_ answer?
2. **Tebak tombolnya (2 min, whole class).** Show a first-screen phone screenshot for 5 seconds, hide it, ask: "Ini jualan apa, dan tombolnya suruh kamu ngapain?" Pages where nobody can answer fail check 1. Use it again on their own AI output later.

### 8.4 Glossary for the Indonesian slides

Kept in English where that is what Indonesian guides and sellers actually use (as in [Hostinger ID](https://www.hostinger.com/id/tutorial/membuat-landing-page/) and [majoo](https://majoo.id/solusi/detail/landing-page-adalah)). Indonesian equivalents are my wording (_synthesis_).

| Term                 | Use on slide                   | Plain Indonesian gloss                          |
| -------------------- | ------------------------------ | ----------------------------------------------- |
| Landing page         | landing page                   | satu halaman dengan satu tujuan                 |
| Homepage             | homepage / halaman utama       | halaman depan sebuah website                    |
| Hero                 | hero / layar pertama           | bagian paling atas yang langsung terlihat       |
| Headline             | headline / judul               | kalimat utama paling besar                      |
| Subheadline          | subjudul                       | kalimat pendukung di bawah judul                |
| CTA (call to action) | CTA / tombol utama             | tombol yang mengajak pengunjung bertindak       |
| Above the fold       | layar pertama (tanpa scroll)   | yang terlihat sebelum digeser                   |
| Scroll               | scroll / geser                 | —                                               |
| Social proof         | bukti sosial / testimoni       | bukti dari orang lain bahwa ini bagus           |
| Testimonial          | testimoni                      | (already common)                                |
| Benefit vs feature   | manfaat vs fitur               | apa yang kamu dapat vs apa yang produknya punya |
| FAQ                  | FAQ / pertanyaan umum          | pertanyaan yang sering ditanyakan               |
| Footer               | footer / bagian bawah          | kontak dan info di paling bawah                 |
| Conversion           | konversi                       | pengunjung yang benar-benar melakukan aksinya   |
| Mobile-first         | mobile-first / rapi di HP dulu | dirancang untuk HP dulu                         |
| Prompt               | prompt / perintah              | —                                               |
| Skill file           | file skill / instruksi tetap   | instruksi yang disimpan dan dipakai ulang       |

---

## 9. What to put in the prompt or skill file, and what each tool accepts

### 9.1 Structure content for the skill (synthesis, drawing on §3–§7)

Why AI fills gaps with generic choices, and what fixes that, is covered in [`why-ai-output-slops.md`](./why-ai-output-slops.md) §4 and §8.2. For _structure_ specifically, the skill file should tell the tool:

1. **The one goal and the exact CTA text and destination** (e.g. "Pesan lewat WhatsApp" → wa.me link). One primary button, repeated at the end, nothing else styled as a main button.
2. **The section list in order**, with the visitor question each one must answer (the §3 table), and permission to drop sections the offer doesn't need (§4.3).
3. **Mobile first:** the first phone screen must show what it is, who it's for and the button; the next section should peek in.
4. **Real content only:** use only the prices, testimonials, numbers and contact given; mark anything missing as `[ISI: …]` instead of inventing it.
5. **Plain language:** short sentences in the target language, headings that tell the story on their own.
6. **Self-check before finishing:** run the §7 checklist and list any item that fails.

The existing skills in `lib/ciputra/skills.ts` already carry most of this (the "UI/UX halaman" skill asks for sections ordered by what the persona wants to know first, one main button repeated at the end, max 7 sections, phone first). _Synthesis:_ the pivoted, simpler material can reuse that skill as is; what's new is explaining _why_ those rules exist, which this note supplies.

### 9.2 Does each tool accept a skill file or standing instructions?

| Tool              | What it is                                                                                                                                                                                                                                                                                                                                                                                          | Standing instructions / skills                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Attach files                                                                                                                               | Practical advice for class                                                                                                                                                                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Gemini Canvas** | A side panel in the Gemini app to "create or edit a doc, app, slides, or code", with a Create → "Web page" option, live preview, and share link ([Google Help](https://support.google.com/gemini/answer/16047321?hl=en))                                                                                                                                                                            | Gemini **skills** (which replace Gems) "do not yet work with features like Canvas and Deep research". For personal accounts 18+, Gems became read-only on **17 Nov 2026** and are removed on **17 Dec 2026**. Skills can be imported by uploading a `SKILL.md`, on the web app or Mac app only ([Google Help: Gems to skills](https://support.google.com/gemini/answer/18560919?hl=en))                                                                                                                                                                                                                      | Yes: "click Add files" with the prompt ([Google Help](https://support.google.com/gemini/answer/16047321?hl=en))                            | **Don't rely on a skill or Gem in Canvas.** Have students paste the skill text into the first Canvas prompt, or attach the `.md` file. Under-18 users lose some Canvas Create-menu features ([Google Help](https://support.google.com/gemini/answer/16047321?hl=en)) |
| **Lovable**       | An AI app and website builder (chat-to-build)                                                                                                                                                                                                                                                                                                                                                       | **Instructions** (previously "Knowledge"): workspace, project and personal, each up to 10,000 characters; "in very long conversations … instructions may not always be followed consistently" ([Lovable docs: Instructions](https://docs.lovable.dev/features/knowledge)). **Skills**: a `SKILL.md` folder (up to 100,000 characters), added via Workspace or Account settings → Skills, uploaded as ZIP or imported from GitHub, triggered automatically or with `/`; "Skills are available on all plans" ([Lovable docs: Skills](https://docs.lovable.dev/features/skills))                                | Not checked                                                                                                                                | Best fit for a lecturer-provided `SKILL.md`: upload once as a personal skill, invoke with `/`. Or paste the short version into Project instructions                                                                                                                  |
| **Claude Design** | "create designs, interactive prototypes, one-pagers, and other visual work by chatting with Claude"; examples include landing pages; on Free, Pro, Max, Ultra, Team and Enterprise; export to HTML, PDF, PPTX and more; the standalone claude.ai/design version closes **14 Dec 2026** ([Claude Help: Get started](https://support.claude.com/en/articles/14604416-get-started-with-claude-design)) | **Not documented.** Neither the Claude Design guide nor the design-system guide mentions skills or custom instructions. Design systems can be set up from uploads, Figma, decks, logos, fonts or a codebase (beta, paid plans) ([Claude Help: design system](https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design)). Claude's general Skills (Customize → Skills, ZIP upload, needs code execution) exist on all plans ([Claude Help: Skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude)), but nothing says they apply inside Claude Design | Yes: screenshots, images, decks, documents ([Claude Help](https://support.claude.com/en/articles/14604416-get-started-with-claude-design)) | Paste the skill text into the first message, or attach it as a file. Test before class whether an uploaded Claude skill is picked up in Claude Design                                                                                                                |

_Synthesis:_ the one method that works in **all three** tools is "paste the skill text (or attach the file) in the first message". Teach that as the default, and mention Lovable Skills as the upgrade.

---

## 10. Claims not to make on stage

| Sounds right                                                                | Status                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "You have 8 seconds; people have a shorter attention span than a goldfish." | **Myth.** Traces to a 2015 Microsoft Canada consumer report that cited a third-party stats site; the BBC's 2017 investigation (Simon Maybin) found no evidence attention spans are shrinking or that goldfish have short ones. BBC page could not be fetched; this is from search summaries ([LinkedIn Marketing Blog](https://www.linkedin.com/business/marketing/blog/content-marketing/the-great-goldfish-attention-span-myth-and-why-its-killing-cont), BBC News "Busting the attention span myth", 2017). Say "people decide fast whether to keep reading" and cite NN/g's 10–20 seconds instead |
| "Visitors judge your site in 50 milliseconds."                              | **Real study, narrower claim.** Lindgaard et al. 2006 (_Behaviour & Information Technology_ 25(2), [doi:10.1080/01449290500330448](https://doi.org/10.1080/01449290500330448)) found _visual appeal_ ratings at 50 ms agreed with longer viewings. It is about looks, not whether people understand or trust the page. Say "first impressions of how it looks are almost instant"                                                                                                                                                                                                                     |
| "Too many choices make people buy nothing" (the jam study)                  | **Contested.** A meta-analysis of 50 experiments (N = 5,036) found a mean choice-overload effect of "virtually zero", with large variance ([Scheibehenne, Greifeneder & Todd 2010, _J. Consumer Research_ 37(3)](https://ideas.repec.org/a/oup/jconrs/v37y2010i3p409-425.html)). Mailchimp repeats the general claim. Argue for one CTA from _focus and clarity_ (GOV.UK, Unbounce), not from choice overload                                                                                                                                                                                         |
| "53% of people leave if your page takes over 3 seconds."                    | **Traceable but dated.** Google 2016, "likely to be abandoned", mobile sites in March 2016 ([Google](https://blog.google/products/admanager/the-need-for-mobile-speed/)). Unbounce repeats it without date. Present as old evidence of a real direction                                                                                                                                                                                                                                                                                                                                               |
| "A long page increased conversions 363%."                                   | **Misquoted.** The long Crazy Egg page beat the control by **30%**; 363% is the whole multi-test programme ([CRE](https://conversion-rate-experts.com/crazy-egg-case-study/))                                                                                                                                                                                                                                                                                                                                                                                                                         |
| "Benefits, not features."                                                   | **Oversimplified.** Use both: benefits when a feature gets "So what?", features or proof when a benefit gets "Yeah, right" ([CRE](https://conversion-rate-experts.com/features/))                                                                                                                                                                                                                                                                                                                                                                                                                     |
| "Nobody scrolls."                                                           | **False.** People scroll more than in 2010; attention still concentrates at the top ([NN/g 2018](https://www.nngroup.com/articles/scrolling-and-attention/))                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| "x% of Indonesian web traffic is mobile."                                   | **No clean figure found.** APJII (smartphone as access device) and StatCounter (page views) disagree in direction. Use the APJII device figure                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| "A good landing page converts 10%+."                                        | Unbounce's own "good" threshold, vendor-defined; median is 6.6%, varies by industry ([Unbounce](https://unbounce.com/conversion-benchmark-report/))                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| "Simpler words convert better" (as causal)                                  | Unbounce's reading-level finding is a correlation across customers' pages, not an experiment                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

---

## 11. What this note does not cover

- **Sources not reached:** HubSpot's landing-page guide (404 at the expected URL; search returned only an old post); APJII's own report pages (figures didn't render, press used instead); Bisnis.com's APJII 2026 article (403); BBC's attention-span article (blocked); WhatsApp's click-to-chat help page (body didn't load); CXL's long-vs-short article (403).
- **Baymard Institute:** no Baymard finding specific to landing-page structure was found; Baymard's research is mostly e-commerce checkout and product pages.
- **NN/g on social proof and on benefits vs features:** no NN/g article on either was found; Cialdini, Stanford, Shopify and Conversion Rate Experts are used instead.
- **Wix, Squarespace, Webflow guides:** not consulted; Unbounce, Mailchimp and Shopify already agree on the section set.
- **Indonesian-specific landing-page studies:** none found beyond hosting-company blogs and small applied journal articles on UMKM pages built with Google Sites.
- **Lovable free-plan limits and file attachments in chat:** not checked.

---

## 12. The navbar and footer

_Added 2026-12-02._ The navbar (header) is the strip across the top; the footer is the strip at the very bottom. §3 covers the footer as a section; this adds _why_ both look the way they do. Analogies are _synthesis_. The class skill that applies these rules is [`landing-page-skill-draft.md`](./landing-page-skill-draft.md).

### 12.1 Why is the logo on the left?

**Plain words:** people read a page starting top-left, so that's where they look for "whose page is this?" and for the way back to the start. Put the logo there and they remember the name better and find their way home faster.

**Analogy:** the shop sign hangs above the door, not on the back wall.

**Evidence:**

- Brand recall: "Users are 89% more likely to remember logos shown in the traditional top-left position than logos placed on the right." Average aided recall was 39% (left) vs 21% (right); 128 remote users, 4 hotel sites, each shown in its real and a mirrored version ([Whitenton 2016, NN/g, Logo placement and brand recall](https://www.nngroup.com/articles/logo-placement-brand-recall/)). Right-aligned logos did **not** make sites look more unique or stylish (differences not significant).
- Centred logos: "users were 6 times as likely to fail to navigate to the homepage in a single click" with a centred logo (50 users per site, 14 fashion sites). Centred logos did **not** consistently change brand recall. Conclusion: "logos should lean left" ([Whitenton 2016, NN/g, Centered logos hurt website navigation](https://www.nngroup.com/articles/centered-logos/)).
- Reading pattern: fixations concentrate "at the top and the left side" (F-pattern, §4.2, [Pernice 2017](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)).

**Caveat for the slide:** the 89% is a _relative_ lift (39% vs 21%), on desktop hotel sites, left vs **right**. Say "orang lebih ingat nama brand kalau logonya di kiri", not "89% orang ingat".

### 12.2 Should the logo be clickable?

**Plain words:** yes. Clicking the logo to go "home" is a habit most people have learned, but not everyone, so full websites also keep a visible "Home" link.

**Analogy:** the "Lobby" button in a lift: you expect it to be there and to take you back to the start.

**Evidence:** the logo-to-homepage link is a long-standing convention but "not understood by all users, especially less technical audiences"; offer "both clickable logos and actual Home links" ([Loranger 2017, rev. 2024, NN/g, Homepage links](https://www.nngroup.com/articles/homepage-links/); same advice in [Whitenton, Centered logos](https://www.nngroup.com/articles/centered-logos/)).

_Synthesis for a landing page:_ a one-page landing page has no other "home". Make the logo scroll back to the top of the same page. Linking it to a separate main website adds an exit (see 12.4).

### 12.3 Why are links in the middle or right, and the button top-right?

**Plain words:** after the logo, people look along the top for the menu, and they've learned that the top-right corner is where actions live (log in, cart, contact). A button there is where the eye already goes when someone is ready to act.

**Analogy:** in a shop, the sign is above the door and the cashier is by the exit; you don't have to search for either.

**Evidence:**

- Utility tools (contact, log in, sign up, cart, search, language) "have migrated to the top-right corner of web pages"; place them "either in the top-right corner or next to the content they affect"; "use colors and buttons to emphasize the most important actions and to draw the eye to the utility area" ([Farrell 2015, NN/g, Utility navigation](https://www.nngroup.com/articles/utility-navigation/)).
- Links in the middle or right follow from the logo taking the left (12.1).

**Flag (not traced):** "the CTA button belongs top-right" is a **convention**, not a tested finding. NN/g's utility-navigation article is about secondary tools, not a main CTA, and does not test button placement. Claims that the top-right corner is where users "instinctively check" for the button come from header-design blogs and course pages (e.g. [Uxcel, headers](https://uxcel.com/lessons/headers-best-practices-255), seen only as a search result) with no cited study. On stage: "itu tempat yang sudah biasa dicari orang", not "terbukti paling banyak diklik".

### 12.4 Why does a landing page have fewer links, or none?

**Plain words:** every link is a door out. A landing page has one job, so a full menu ("Tentang kami", "Blog", "Galeri") gives people ways to wander off before they press the one button.

**Analogy:** a bazaar booth has one counter; it doesn't hand you a mall directory.

**Evidence:**

- Definition: the **attention ratio** is "The ratio of links on a landing page to the number of campaign conversion goals"; "In an optimized campaign, your attention ratio should be 1:1" ([Unbounce glossary](https://unbounce.com/conversion-glossary/definition/attention-ratio/), idea from Unbounce co-founder Oli Gardner). Unbounce's working definition of a landing page already says "no website navigation" (§1).
- Mailchimp: landing pages "don't live in the navigation of a website" and have "fewer links, and sometimes only one" ([Mailchimp](https://mailchimp.com/marketing-glossary/landing-pages/)).
- HubSpot test: on five of its own high-traffic landing pages, removing the top nav, footer nav and social share links raised conversion by **0–4%** on three top-of-funnel pages and **16% and 28%** on two middle-of-funnel pages ([Urban, HubSpot](https://blog.hubspot.com/marketing/landing-page-navigation-ht); per-page rates only in an image, no sample sizes).
- Yuppiechef (South African kitchen store): removing the top navigation bar from its wedding-registry page took sign-ups from **3% to 6%** ([Chopra, Wingify/VWO case study](https://wingify.com/blog/a-b-testing-case-study-navigation-menu/), originally Dec 2011). No sample size, duration or significance given; the vendor says "We don't guarantee that you will also increase your conversions by 100%."
- The CRO skill in [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (MIT) gives the same rule: "Single CTA (remove navigation if possible)".

**Flags:**

- "An Unbounce webinar page went from 6:1 to 1:1 and conversions rose over 40%" is repeated widely (e.g. [Qualaroo, 2024](https://qualaroo.com/blog/make-conversion-optimization-work-for-you-landing-page-best-practices/)) but **no primary Unbounce write-up with the data was found**. Don't quote the 40%.
- All three numbers above are single, vendor-run tests (two by the tool sellers). The direction is consistent; the size is not established. On stage: "di beberapa tes, menghapus menu menaikkan jumlah yang mendaftar", no percentages, or cite HubSpot's range.
- Mailchimp's reason ("too many choices can overwhelm your users") leans on choice overload, which is contested (§10). Argue from "every link is an exit", not from choice overload.

_Synthesis, what's still OK:_ links that **stay on the page** (jump to "Harga" or "FAQ") don't leak visitors and help on long pages; 0–3 of them is fine. Instagram and location go in the footer as small text links.

### 12.5 What goes in a mobile header?

**Plain words:** on a phone the header has room for two things: the logo on the left and the button on the right. If there are only a few links, show them; hide them behind a ☰ menu only when there are too many.

**Analogy:** a name tag and a doorbell, nothing else.

**Evidence:**

- Hidden (hamburger) navigation is "less discoverable": "more than 20% drop in discoverability"; on mobile, task time was 15% slower than combo navigation; difficulty ratings 21% higher than visible navigation. "If your site has more than 4 top-level navigation links, the only reasonable solution is to hide some of these", i.e. with four or fewer, show them (179 participants, six sites, phones and desktops; [Pernice & Budiu 2016, NN/g, Hamburger menus and hidden navigation hurt UX metrics](https://www.nngroup.com/articles/hamburger-menus/)).
- unslop's layout pass: "Navigation stays quiet. Logo, the existing links, one button … On small screens the links collapse into one menu button" ([heydamir/unslop](https://github.com/heydamir/unslop), CC BY 4.0; a skill's rule, not research).

_Synthesis for a landing page:_ with 0–3 links there is nothing to hide, so **no hamburger**. A ☰ icon that opens a menu of three items is extra taps for nothing. Logo left, short CTA right ("Pesan" or "Chat WA" if the full text doesn't fit, as long as it leads to the same place).

### 12.6 Sticky header or not?

**Plain words:** a header that stays on screen while you scroll keeps the button within reach, but on a phone it also eats part of a small screen. If it sticks, keep it thin and solid.

**Analogy:** a price tag pinned to your sleeve: handy if it's small, annoying if it covers your hand.

**Evidence:** sticky headers "allow users to quickly access the navigation, search, and utility-navigation elements", but "inherently take up space on the screen that could be used for content", which "is even more important on mobile devices". Recommendations: keep it small; "the sticky header must be an opaque color"; "it's best to not use animation at all"; or use a partially persistent header that reappears when the user scrolls up (≈300–400 ms) ([Laubheimer 2021, NN/g, Sticky headers: 5 ways to make them better](https://www.nngroup.com/articles/sticky-headers/)). Shopify recommends one primary CTA that stays visible (§5, [Shopify](https://www.shopify.com/blog/landing-page-design)).

_Synthesis:_ for students, either a normal (non-sticky) header with the button repeated in the hero and at the end, or a thin, solid sticky header with the button. Not a tall transparent one over photos.

### 12.7 What is a footer for?

**Plain words:** the footer is where people scroll when they want proof you're real and a way to reach you: WhatsApp, Instagram, address or delivery area, opening hours, and the small print. On a landing page it is short.

**Analogy:** the back of a business card: address, phone number, socials.

**Evidence:**

- Users go to the footer to "find information they expect to appear there, such as contact information"; most sites include "utility navigation in the footer" (contact, customer service, "privacy policy", "terms of use"), "social-media links", and copyright; it is "a cost-free addition to the user experience" ([Fessenden 2019, NN/g, Footers 101](https://www.nngroup.com/articles/footers/)). NN/g also lists testimonials or awards in the footer as a credibility device for less-known brands.
- Trust: "Show that there's a real organization behind your site", "Make it easy to contact you" ([Fogg 2002, Stanford](https://credibility.stanford.edu/guidelines/index.html)); "Displaying an email, phone number, or physical address signals that your business is legitimate and accountable" ([Mailchimp](https://mailchimp.com/marketing-glossary/landing-pages/)).
- Footers 101's "doormat navigation" (repeating the full menu at the bottom) is for long pages on full websites. On a landing page that would re-add the exits from 12.4 (HubSpot removed footer nav in its test).

_Synthesis, the landing-page footer:_ contact (WhatsApp, IG), address or area, hours, © year + name. Privacy or terms links only if those pages actually exist; AI tools tend to add dead "Privacy Policy" links. This repeats §3 row 9 and §7 check 9 from the footer's side.

### 12.8 One-slide summary (synthesis)

| Part   | Rule                                   | Why, in one line                                                     |
| ------ | -------------------------------------- | -------------------------------------------------------------------- |
| Logo   | Left, clickable (back to top)          | People look top-left and remember it better there (NN/g)             |
| Links  | 0–3, only to sections on the same page | Every link is a door out (Unbounce, HubSpot)                         |
| Button | Top-right, same words as the main CTA  | Where people already look for actions (convention, NN/g utility nav) |
| Mobile | Logo + button; no ☰ for ≤4 links      | Hidden menus get found less (NN/g)                                   |
| Sticky | Optional; thin and solid if used       | Saves a scroll, costs screen space (NN/g)                            |
| Footer | Contact, socials, area/hours, ©        | People scroll there to check you're real (NN/g, Stanford)            |

---

## Sources

**Attention and reading (Nielsen Norman Group)**

- Fessenden, T. (2018). [Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/)
- Schade, A. (2015). [The Fold Manifesto: Why the Page Fold Still Matters](https://www.nngroup.com/articles/page-fold-manifesto/)
- Flaherty, K. (2016). [The Illusion of Completeness](https://www.nngroup.com/articles/illusion-of-completeness/)
- Nielsen, J. (2011). [How Long Do Users Stay on Web Pages?](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)
- Pernice, K. (2017). [F-Shaped Pattern of Reading on the Web: Misunderstood, But Still Relevant (Even on Mobile)](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)
- Pernice, K. (2019). [The Layer-Cake Pattern of Scanning Content on the Web](https://www.nngroup.com/articles/layer-cake-pattern-scanning/)
- Harley, A., & Flaherty, K. (2017). ["Get Started" Stops Users](https://www.nngroup.com/articles/get-started/)
- Farrell, S. (2014). [FAQs Still Deliver Great Value](https://www.nngroup.com/articles/faqs-deliver-value/)
- Wang, H.-H. (2025). [Buttons vs. Links](https://www.nngroup.com/videos/buttons-vs-links/) (video summary)

**Navbar and footer (§12, read 2026-12-02)**

- Whitenton, K. (2016). [Logo Placement and Brand Recall](https://www.nngroup.com/articles/logo-placement-brand-recall/). NN/g
- Whitenton, K. (2016). [Centered Logos Hurt Website Navigation](https://www.nngroup.com/articles/centered-logos/). NN/g
- Loranger, H. (2017, reviewed 2024). [Homepage Links](https://www.nngroup.com/articles/homepage-links/). NN/g
- Farrell, S. (2015). [Utility Navigation: What It Is and How to Design It](https://www.nngroup.com/articles/utility-navigation/). NN/g
- Pernice, K., & Budiu, R. (2016). [Hamburger Menus and Hidden Navigation Hurt UX Metrics](https://www.nngroup.com/articles/hamburger-menus/). NN/g
- Laubheimer, P. (2021). [Sticky Headers: 5 Ways to Make Them Better](https://www.nngroup.com/articles/sticky-headers/). NN/g
- Fessenden, T. (2019). [Footers 101: Design Patterns and When to Use Each](https://www.nngroup.com/articles/footers/). NN/g
- Unbounce. [Attention ratio (Conversion glossary)](https://unbounce.com/conversion-glossary/definition/attention-ratio/)
- Urban, D. (updated 2025). [Should You Remove Navigation From Your Landing Pages?](https://blog.hubspot.com/marketing/landing-page-navigation-ht). HubSpot
- Chopra, P. (2011). [A/B testing case study: removing navigation menu increased conversions by 100%](https://wingify.com/blog/a-b-testing-case-study-navigation-menu/). Wingify/VWO (vendor case study)
- Qualaroo Editorial Team (2024). [Landing page best practices](https://qualaroo.com/blog/make-conversion-optimization-work-for-you-landing-page-best-practices/) (secondary, for the untraced "40%" claim)
- Uxcel. [Headers best practices](https://uxcel.com/lessons/headers-best-practices-255) (course page, uncited "top-right" claim)
- Haines, C. [marketingskills `cro` skill](https://github.com/coreyhaines31/marketingskills) (MIT); Sokolovsky, D. [unslop](https://github.com/heydamir/unslop) (CC BY 4.0)
- Not reached: CXL, "Should you use navigation on landing pages?" (server error 521); Baymard's mobile navigation guidelines (paywalled; free pages are about e-commerce menus, not landing-page headers)

**Landing-page guides and benchmarks**

- Unbounce. [What is a landing page?](https://unbounce.com/landing-page-articles/what-is-a-landing-page/); [Conversion Benchmark Report 2024](https://unbounce.com/conversion-benchmark-report/)
- Mailchimp. [Landing Page (Marketing Glossary)](https://mailchimp.com/marketing-glossary/landing-pages/)
- Adegbuyi, F. (2026). [Landing page design](https://www.shopify.com/blog/landing-page-design). Shopify Blog
- Conversion Rate Experts. [How we grew Crazy Egg's conversion rate by 363%](https://conversion-rate-experts.com/crazy-egg-case-study/); [Why it's bad advice to "describe benefits, not features"](https://conversion-rate-experts.com/features/)
- GOV.UK Design System. [Button](https://design-system.service.gov.uk/components/button/)
- Indonesian usage: [Hostinger ID, Cara membuat landing page](https://www.hostinger.com/id/tutorial/membuat-landing-page/); [majoo, Landing page adalah](https://majoo.id/solusi/detail/landing-page-adalah)

**Trust and persuasion**

- Fogg, B. J. (2002). [Stanford Guidelines for Web Credibility](https://credibility.stanford.edu/guidelines/index.html)
- Influence at Work (Cialdini). [The 7 Principles of Persuasion](https://www.influenceatwork.com/7-principles-of-persuasion/)

**Indonesia and mobile**

- APJII (2025). _Survei Penetrasi Internet Indonesia 2025_. Secondary: [Gizmologi](https://gizmologi.id/insight/survei-internet-indonesia-2025/); [detikInet](https://inet.detik.com/telecommunication/d-8047759/survei-apjii-pengguna-internet-indonesia-2025-tembus-229-juta-jiwa). Archive: [survei.apjii.or.id](https://survei.apjii.or.id/)
- Kepios / DataReportal. [Digital 2026: Indonesia](https://datareportal.com/reports/digital-2026-indonesia); [Digital 2025: Indonesia](https://datareportal.com/reports/digital-2025-indonesia)
- Databoks (2023). [Indonesia's proportion of mobile internet use higher than the global average](https://databoks.katadata.co.id/en/technologytelecommunications/statistics/78ccfb76c98cd6a/indonesias-proportion-of-mobile-internet-use-higher-than-the-global-average)
- StatCounter. [Desktop vs Mobile vs Tablet market share, Indonesia](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/indonesia)
- Google (2016). [The need for mobile speed](https://blog.google/products/admanager/the-need-for-mobile-speed/)

**Myths and contested claims**

- Lindgaard, G., Fernandes, G., Dudek, C., & Brown, J. (2006). Attention web designers: You have 50 milliseconds to make a good first impression! _Behaviour & Information Technology_ 25(2), 115–126. [doi:10.1080/01449290500330448](https://doi.org/10.1080/01449290500330448) (abstract via indexes)
- Scheibehenne, B., Greifeneder, R., & Todd, P. M. (2010). [Can There Ever Be Too Many Options?](https://ideas.repec.org/a/oup/jconrs/v37y2010i3p409-425.html) _Journal of Consumer Research_ 37(3), 409–425 (abstract)
- LinkedIn Marketing Blog (2016). [The great goldfish attention span myth](https://www.linkedin.com/business/marketing/blog/content-marketing/the-great-goldfish-attention-span-myth-and-why-its-killing-cont); BBC News (2017), "Busting the attention span myth" (not fetched; via search summaries)

**Tools (read 2026-12-01)**

- Google Help. [Create docs, apps & more with Canvas](https://support.google.com/gemini/answer/16047321?hl=en); [About the transition from Gems to skills](https://support.google.com/gemini/answer/18560919?hl=en); [Use Gems in Gemini Apps](https://support.google.com/gemini/answer/15146780?hl=en)
- Lovable Docs. [Instructions (previously Knowledge)](https://docs.lovable.dev/features/knowledge); [Skills](https://docs.lovable.dev/features/skills)
- Claude Help Center. [Get started with Claude Design](https://support.claude.com/en/articles/14604416-get-started-with-claude-design); [Set up your design system in Claude Design](https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design); [Use Skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

**Local files (read 2026-12-01)**

- `docs/research/brand-intake-for-theme-and-landing-page.md`; `docs/research/why-ai-output-slops.md`; `lib/ciputra/skills.ts` ("UI/UX halaman", "Copywriter halaman")
