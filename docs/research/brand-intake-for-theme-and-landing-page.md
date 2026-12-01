# Research: The smallest brand intake that covers a theme and a landing page

**Question:** What is the *minimum sufficient* set of documents and inputs a business owner should collect before a designer or developer builds (a) a theme or brand system (colour, type, logo use, voice) and (b) a landing page, so that nothing about branding or design gets missed? Which items are must-have and which are nice-to-have, and what goes wrong when each one is missing?

**Written:** 2026-12-01. Applied to the UC class in §6.

**How to read this:** §1 is the short answer. §2 maps each item to theme tokens and landing-page sections. §3 compares the user's own skills and rules with the external sources. §4 is a one-page template the owner fills in. §5 lists what this note does not cover. §6 turns the intake into the class workflow and the checks students run. External claims are cited inline. Lines marked *synthesis* are my judgement, not a source's. This note does not repeat [`brand-identity-and-ai.md`](./brand-identity-and-ai.md), which covers *how to build* a brand (positioning, Wheeler's five phases, distinctive assets, the "minimum viable brand" in its §4, trademark law in its §5.3). This note covers *what to collect* before design work starts. Where the two overlap (positioning sentence, voice pairs, one distinctive asset, PDKI name search), it links back instead of repeating.

---

## 1. TL;DR: the intake, 11 items

Must = design should not start without it. A "you pick" answer is allowed, but it has to be written down so it counts as a decision (design-gate's `provisional` rule, §3.1). Nice = the work can start without it, but expect rework.

| # | Group | Item (what the owner hands over) | Must / nice | What breaks if it's missing |
| --- | --- | --- | --- | --- |
| 1 | Business and audience | **One positioning sentence + one primary audience**: for whom, what need, against what alternative (template in [`brand-identity-and-ai.md`](./brand-identity-and-ai.md) §2.1) | Must | The hero headline comes out generic and swappable. Tone, density and colour choices can't be defended, so they fall back to defaults. The interface-design skill's test, "Who is this human? … What must they accomplish? … What should this feel like?", can't be answered |
| 2 | Business and audience | **The one action the landing page exists for** (sign up, WhatsApp, buy, book) and how success is counted | Must | Several equal CTAs compete. NN/g says to reserve the top of the page for "key business and user goals": users spent "about 57% of their page-viewing time above the fold" in NN/g's 2018 eyetracking study ([Fessenden 2018](https://www.nngroup.com/articles/scrolling-and-attention/)) |
| 3 | Business and audience | **3–5 competitors or alternatives**, with screenshots of their sites and colours | Must | The palette and layout land on the category look. The swap test (does it still fit with a competitor's name on it?) can't be run |
| 4 | Brand assets | **Logo files**: a vector master (SVG), a one-colour version, a version for dark backgrounds, and a square icon | Must | Favicon, social share image and Google's logo slot can't be made properly. Google wants a favicon that is square and "visually representative of your website's brand", ideally larger than 48×48 ([Google: favicon](https://developers.google.com/search/docs/appearance/favicon-in-search)). An organisation logo must be at least 112×112 and look right on white ([Google: Organization](https://developers.google.com/search/docs/appearance/structured-data/organization)). Without a dark version, the logo disappears in dark mode |
| 5 | Brand assets | **Brand colours with a job each** (main, supporting, any that already mean something) plus colours to avoid (competitors' colours, unwanted associations) | Must | The designer invents colours with no meaning. Contrast problems show up late: text needs 4.5:1 (3:1 for large text), and UI parts need 3:1 ([WCAG 2.2 SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [SC 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)). The logo itself is exempt: "Text that is part of a logo or brand name has no contrast requirement", so a logo colour may not work as a button colour |
| 6 | Brand assets | **Fonts with their licence** (files, or the name and where it was licensed), or a written "you pick" | Must (can be "you pick") | Licence risk on the web, or a different font gets swapped in later. Apple's guidance: if a custom font is used, "be sure that it's legible at all sizes", and pair a custom headline face with system fonts for small text ([Apple HIG: Branding](https://developer.apple.com/design/human-interface-guidelines/branding)) |
| 7 | Voice and content | **Voice on one card**: 3 "we are X, not Y" pairs, how to address the reader (Anda / kamu / you), which languages, and banned words | Must | Copy drifts from page to page, and the AI writes in its own default voice. Mailchimp: "You have the same voice all the time, but your tone changes" ([Mailchimp style guide](https://styleguide.mailchimp.com/voice-and-tone/)). NN/g's four tone dimensions (formal–casual, serious–funny, respectful–irreverent, matter-of-fact–enthusiastic) are a quick way to pin it down ([Moran 2016](https://www.nngroup.com/articles/tone-of-voice-dimensions/)) |
| 8 | Voice and content | **Real content for the page**: the main claim, proof (numbers, testimonials, client logos *with permission*), pricing, 5–8 FAQ, product screenshots or photos | Must (placeholders allowed, but marked as such) | Lorem ipsum, or invented proof. Layout made for a fake 6-word headline breaks when the real 14-word one arrives. Placeholder prices or numbers end up shipped |
| 9 | References | **1–3 references** ("we like *this specific part* of *this URL*") and 1 "not like this" | Must | Without a concrete bar, output falls back to the template look. design-loop calls a vague bar "By far the most common failure" (`E:\design-gate\skills\design-loop\SKILL.md`) |
| 10 | Landing-page specifics | **Practical facts**: domain, page title and one-line description, social share image text, contact details, social profile URLs, legal pages (privacy, terms), analytics | Must for launch, nice for the first draft | No preview card when the link is shared: Open Graph needs `og:title`, `og:type`, `og:image` and `og:url` ([ogp.me](https://ogp.me/)). Weak or duplicate titles in search: Google wants every page to have a "descriptive and concise" title and wants you to "Brand your titles concisely" ([Google: title links](https://developers.google.com/search/docs/appearance/title-link)). Descriptions should be unique per page ([Google: snippets](https://developers.google.com/search/docs/appearance/snippet)). The site name Google shows comes mostly from `WebSite` structured data on the home page ([Google: site names](https://developers.google.com/search/docs/appearance/site-names)) |
| 11 | Constraints | **Constraints and sign-off**: main devices and connection, light/dark, accessibility target (WCAG 2.2 AA), deadline, and *who approves* | Must (the approver at least) | Endless revision with no one able to say "approved". Theme built light-only, then dark mode is bolted on later. Touch targets too small (24×24 CSS px minimum at AA, [WCAG 2.2 SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)) |

**Nice-to-have** (ask for these, but don't wait for them): photo and illustration style (3 rules); a signature or distinctive asset (see [`brand-identity-and-ai.md`](./brand-identity-and-ai.md) §2.1, Romaniuk); how motion should feel; a name and trademark check (PDKI, [`brand-identity-and-ai.md`](./brand-identity-and-ai.md) §5.3); a tagline only if it passes the swap test.

**Why 11 and not 40 (synthesis):** each item either sets a token the theme needs (§2.1) or fills a section the landing page needs (§2.2). Anything that does neither (mission statement, brand history, archetypes, a full persona deck) belongs to brand strategy, not to the intake.

---

## 2. How each item feeds the theme and the page

### 2.1 Theme tokens

The token vocabulary below follows the shared conventions: shadcn's "semantic background and foreground pairs" (`--background`/`--foreground`, `--primary`/`--primary-foreground`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, `--radius`, `--chart-1…5`) ([shadcn theming](https://ui.shadcn.com/docs/theming)); Tailwind v4 `@theme` namespaces (`--color-*`, `--font-*`, `--text-*`, `--radius-*`, `--shadow-*`, `--ease-*`, `--animate-*` …), which "influence which utility classes exist" ([Tailwind: theme](https://tailwindcss.com/docs/theme)); Material 3's colour scheme, typography and shapes, with "on" colours paired to their base ("Use on-primary on top of primary") ([Android: Material 3 in Compose](https://developer.android.com/develop/ui/compose/designsystems/material3)). For handing tokens between tools, the W3C Design Tokens Community Group format defines a token as "information associated with a human readable name, at minimum a name/value pair", with types for color, dimension, fontFamily, fontWeight, duration, cubicBezier and number, plus composites (typography, shadow, border, transition, gradient, strokeStyle). Its latest published version is 2025.10, a Community Group report, not a W3C standard ([DTCG format draft](https://www.designtokens.org/tr/drafts/format/)).

| Token group | Fed by intake item | Notes |
| --- | --- | --- |
| `background`/`foreground`, `card`, `popover`, `muted` (neutrals) | 5, 1 (the feel), 11 (light/dark) | Neutrals are most of the screen. Ask for "warm or cool, paper or screen", not for hex values |
| `primary` / `primary-foreground`, `ring` | 5, 2 | Apple: "Apply your app's accent color judiciously … for primary actions or status indicators" ([HIG](https://developer.apple.com/design/human-interface-guidelines/branding)). Check the pair against WCAG 1.4.3 / 1.4.11 |
| `accent`, `chart-*`, status (`destructive`, success, warning) | 5, 3 | Keep status colours different from the brand colour |
| `--font-*` (display, body, mono) | 6 | Fallback stack required |
| `--text-*` scale + line heights | 1, 6, 8 (real headline length) | Base size and ratio are a design decision (design-hub decisions table, §3.1), not an owner input |
| `--radius-*`, shape | 1 (feel), 9 (references) | Material calls shape something that can "express brand" ([Android M3](https://developer.android.com/develop/ui/compose/designsystems/material3)) |
| `--shadow-*`, elevation | 9 | Usually a reference question |
| `--ease-*`, durations, `--animate-*` | nice-to-have (motion feel), 11 | Honour reduced motion: WCAG 2.2 SC 2.3.3 (AAA) says interaction-triggered motion "can be disabled, unless the animation is essential" ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)) |
| Logo usage rules (clear space, minimum size, on dark) | 4 | Apple: "Resist the temptation to display your logo throughout your app" ([HIG](https://developer.apple.com/design/human-interface-guidelines/branding)) |
| Voice file + glossary | 7 | Lives beside the tokens. design-hub treats voice as a foundation (§3.1) |

### 2.2 Landing-page sections

| Section | Fed by | What the owner must supply |
| --- | --- | --- |
| `<head>`: title, description, OG tags, favicon, `WebSite` + `Organization` JSON-LD | 4, 10 | Final name, domain, one-line description, logo ≥112px, share image, social URLs (`sameAs`) ([Google: Organization](https://developers.google.com/search/docs/appearance/structured-data/organization)) |
| Hero (headline, sub-line, primary CTA) | 1, 2, 7 | The claim, the one action |
| Problem / story | 1, 3 | The alternative the buyer uses today |
| How it works | 8 | Real screenshots or photos |
| Proof | 8 | Numbers, testimonials, logos, with permission and a source |
| Pricing | 8 | Final prices, or an explicit "sample price" label |
| FAQ | 8 | 5–8 real questions customers ask |
| Closing CTA | 2 | Same action as the hero |
| Footer | 10 | Contact, legal pages, social links |

---

## 3. What the user's own skills and rules already ask for

### 3.1 design-gate (`E:\design-gate\`)

`C:\Users\yosuyuwo\.claude-design-gate\` holds only Claude Code config (settings, plugin cache, sessions). It has no skills, rules or CLAUDE.md of its own, so the skills below all come from `E:\design-gate\skills\`.

| Skill / file | Intake it asks for | Maps to item |
| --- | --- | --- |
| `design-setup/SKILL.md` | Four project questions: UI library, native hub or Storybook, where component files live, how components are grouped. "Visual choices … are not asked here: they need real rendering." Unanswered: "use each recommendation, record it as `provisional`" | 11 (technical constraints) |
| `design-dna/SKILL.md` Step 0 | Mode; "The ONE reference … One per extract"; purpose (brand identity, post template, reference); for adapt, "the brand facts to apply (palette, name, audience, voice)", and the user's own "weird move" ("Do not decide it for them"). Compose mode recommends 2–4 references, "No source supplies more than two decisions" | 9, 5, 1, 7 |
| `design-dna/SKILL.md` dna.json keys | `palette` with **coverage %**, `type` with required fallback and "licence risk", `voice` (register, address term, languages, banned words), `bans[]` ≥5, `tests[]` ≥8, `meta.not_copied` (real logos, licensed images, proprietary fonts) | 5, 6, 7, 4 |
| `design-hub/references/voice.md` | Four-question voice interview: who reads it and who it should sound like; languages and "Anda or kamu"; "Three words it must sound like, three it must never sound like"; one product with the right voice. Per-surface tone includes "Marketing" | 7 |
| `design-hub/references/decisions.md` | Base text size, type ratio, smallest text, control heights, corners, skeleton, spacing unit, motion, colour mode, each with a fallback ("1.333 for a marketing site") | Designer decisions, derived from 1, 9, 11 |
| `design-loop/SKILL.md` Phase 1 | "What are you building … Name something that already does this brilliantly. A specific URL … Any files I should work from? … Budget". "If the reference is vague … push once for the specific page or section" | 9, 2 |
| `README.md` | "Nothing blocks on an unanswered question: the skills use their recommendation, mark it `provisional`" | The "you pick" rule in §1 |

### 3.2 This repo's skills and rules

| File | What it asks for | Maps to item |
| --- | --- | --- |
| `.claude/skills/grill-ux/SKILL.md` | Eight-item checklist written to `docs/ux/brief.md`: target market and buyer vs user, personas, jobs-to-be-done, competitive/alternative landscape, core journeys, success metrics, constraints, and "Tone / feel … earned from 1–7, not asserted" | 1, 2, 3, 11, 7 |
| `.claude/skills/interface-design/SKILL.md` | "Who is this human? … What must they accomplish? … What should this feel like?". Domain, colour world, signature, defaults. **Scope: "Not for: Landing pages, marketing sites"** | 1, 5 |
| `.claude/skills/grill-ui/SKILL.md` | Structure and behaviour per page. "The design system is already decided — never ask about roundedness, spacing scale, or color" | Runs after the intake |
| `.claude/rules/22-web-design-quality.md` | "Before Writing Frontend Code: 1. Pick a specific style direction … 2. Define a palette intentionally. 3. Choose typography deliberately. 4. Gather at least a small set of real references." | 5, 6, 9 |

### 3.3 Gaps between the user's tooling and the external sources

| Missing from the user's skills | External source that requires it | Item |
| --- | --- | --- |
| **Logo files and formats** (vector master, mono, dark, square icon). design-dna only lists real logos under `not_copied` | Google favicon and Organization logo rules | 4 |
| **Font licence** as an owner input. design-dna records "licence risk" but nobody is asked for the licence | Apple HIG on custom fonts (legibility); licence is a legal check *(synthesis)* | 6 |
| **The landing page's one conversion goal**. grill-ux has success metrics for a product, design-loop asks "what are you building" | NN/g above-the-fold attention | 2 |
| **Proof and real content** (testimonials, numbers, permission to use logos) | Google: descriptions should include key details such as prices | 8 |
| **SEO and share metadata** (title, description, OG, site name, JSON-LD) | Google Search Central; ogp.me | 10 |
| **Legal and contact** (privacy, terms) | Not researched here; local law applies (e.g. UU PDP in Indonesia) *(flagged, not sourced)* | 10 |
| **No landing-page skill**. interface-design excludes landing pages and grill-ui is for app pages, so landing pages go through design-loop with no intake of their own | — | All |
| **Contrast of brand colours used as UI colours** is only a check after the fact (design-hub, project docs) | WCAG 1.4.3 / 1.4.11; Material's on-colour pairing | 5 |

**Suggestion (synthesis):** the cheapest fix is to put the template in §4 into the grill-ux brief (or a `docs/ux/landing-brief.md`). Items 1–3 and 11 already overlap grill-ux, items 5–7 and 9 overlap design-dna and voice, so only items 4, 8 and 10 are new.

---

## 4. One-page template for the owner

Copy this, fill it in, and attach the files. A blank answer means "you pick". It gets recorded as provisional, not skipped.

```markdown
# Brand intake: {business name}
Filled in by: {name}, {date}. Approves design: {name}

## 1. Business and audience
- For {who}, who {need}, {name} is a {category} that {benefit}. Unlike {alternative}, we {difference}.
- Main audience (one): {role, age, where they are when they find us, which device}
- The ONE action the landing page is for: {sign up / chat / buy / book}. We'll count it by: {metric}
- Competitors or alternatives (3–5): {name + URL}; screenshots attached: yes / no

## 2. Brand assets (attach files)
- Logo: [ ] SVG master  [ ] one-colour  [ ] for dark backgrounds  [ ] square icon ≥512px
- Colours we already use, and what each one means: {hex, meaning}
- Colours to avoid, and why: {…}
- Fonts: {name, where licensed, licence file attached} or "you pick"
- Photos / illustrations we own: {folder link}. Style in 3 rules: {light, background, props}

## 3. Voice
- We are {X}, not {Y} (×3)
- We call the reader: {Anda / kamu / you}. Languages: {…}. Mixing rule: {…}
- Words we never use: {…}
- A brand whose writing we like: {URL}

## 4. Landing-page content (placeholders are fine if marked)
- Headline claim: {…}   Proof: {numbers with source, testimonials with permission, logos with permission}
- Prices: {final / sample}   FAQ (5–8 real questions): {…}
- Screenshots or product photos: {attached}

## 5. Practical facts
- Domain: {…}   Page title: {…}   One-line description: {…}
- Contact (email / WhatsApp): {…}   Social profile URLs: {…}
- Privacy policy / terms: {exists at … / needed}   Analytics: {tool / none}

## 6. References and constraints
- We like {this part} of {URL} (1–3). Not like this: {URL}
- Main devices and connection: {…}   Light / dark / both: {…}
- Accessibility target: WCAG 2.2 AA   Deadline: {…}
- Name checked in PDKI / trademark search: yes / no
```

---

## 5. What this note does not cover

- **Brand strategy itself** (how to arrive at the positioning, voice and distinctive asset): see [`brand-identity-and-ai.md`](./brand-identity-and-ai.md) §§2–4.
- **Legal pages**: what a privacy policy or terms must contain under Indonesian law was not researched.
- **Material 3 colour roles**: m3.material.io didn't render for the fetcher, so the M3 facts come from the Android developer page cited above.
- **Fontshare licence terms**: the licence page didn't render for the fetcher.
- **DTCG status**: the page fetched was a preview draft. The published version is 2025.10, a Community Group report.

---

## 6. Applied: the UC class workflow

Students can't wait for a designer's review, so the intake becomes two guardrails: steps they must work through *before* the build prompt, and a check they run *after* it. Both live as copyable skills in `lib/ciputra/skills.ts`, shown on the UC Handout page grouped by step.

**Before: four steps, each feeding the next** (slides `prep-*` and `build-prompt` in `server/ciputra/slides-uc.ts`). The order follows how the owner works: position against competitors first, then what the buyer gets, then a feel chosen for that buyer, then the build. Logo files, font licences, legal pages and search metadata (items 4, 6, 10) are dropped on purpose: a classroom prototype doesn't ship.

| Step | Intake item | Skills |
| --- | --- | --- |
| Posisi: buyer persona from an AI interview, 3 competitors checked by hand, one positioning line that passes the swap test | 1, 3 | Posisi |
| Yang didapat: what the buyer gets, ranked by what they ask first, as page sections, then real text | 2, 7, 8 | UI/UX halaman, Copywriter halaman |
| Feel: adjectives, colours with roles, type, references and one "not like this", each tied back to the buyer | 5, 9 | Pedoman desain |
| Build: one prompt from the three steps plus an avoid list, then the check | all of the above | Prompt build, Cek hasil |

**After: the check** (skill "Cek hasil"). Each question tests one failure the intake exists to prevent, so a "no" points to the step that was weak:

| Check | Grounded in |
| --- | --- |
| 1. Clear in 5 seconds what's sold and what to do | Item 1; NN/g: the top of the page gets most attention ([Fessenden 2018](https://www.nngroup.com/articles/scrolling-and-attention/)) |
| 2. The main action is visible without scrolling on a phone | Item 2; same NN/g study |
| 3. Only one main action | Item 2 |
| 4. Headline fails the swap test with a competitor's name | Item 3; swap test in [`brand-identity-and-ai.md`](./brand-identity-and-ai.md) |
| 5. Colours, type and imagery match the design guideline | Items 5, 9 |
| 6. Free of template patterns | `.claude/rules/22-web-design-quality.md` banned patterns; the generic output the deck's `prep-feel` notes predict |
| 7. Every price, number, testimonial and promise is in the brief | Item 8; Discernment in the 4D framework (`lib/ciputra/cheatsheet.ts`) |
| 8. All text readable on its background, buttons included | Item 5; WCAG 4.5:1 ([SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)) |

The check ends in at most 3 specific edits, because a specific edit ("move the schedule and price to the top") costs less free quota than "make it nicer" (deck `demo` notes). *Synthesis:* an AI judging a screenshot is weaker than a human reviewer, especially on contrast (it can't measure ratios from pixels reliably), so the checks are phrased as yes/no with one line of evidence that a student can verify by looking.

---

## Sources

**User's own skills and rules (local, read 2026-12-01)**
- `E:\design-gate\README.md`; `E:\design-gate\skills\design-setup\SKILL.md`; `…\design-dna\SKILL.md`; `…\design-hub\SKILL.md`; `…\design-hub\references\voice.md`, `decisions.md`, `full-pack.md`; `…\design-loop\SKILL.md`. `C:\Users\yosuyuwo\.claude-design-gate\` checked: config only, no skills or rules
- `E:\yosu-portfolio\.claude\skills\grill-ux\SKILL.md`, `grill-ui\SKILL.md`, `interface-design\SKILL.md`; `E:\yosu-portfolio\.claude\rules\22-web-design-quality.md`

**Accessibility (W3C)**
- [WCAG 2.2 Understanding SC 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [WCAG 2.2 Understanding SC 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- [WCAG 2.2 Understanding SC 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [WCAG 2.2 Understanding SC 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)

**Tokens and theming**
- [Design Tokens Community Group, Format Module (preview draft; published version 2025.10)](https://www.designtokens.org/tr/drafts/format/)
- [shadcn/ui: Theming](https://ui.shadcn.com/docs/theming)
- [Tailwind CSS v4: Theme variables](https://tailwindcss.com/docs/theme)
- [Android Developers: Material Design 3 in Compose](https://developer.android.com/develop/ui/compose/designsystems/material3)
- [Apple Human Interface Guidelines: Branding](https://developer.apple.com/design/human-interface-guidelines/branding) (read via the page's JSON data; updated 2026-09-09 per the page)

**Voice**
- [Mailchimp Content Style Guide: Voice and tone](https://styleguide.mailchimp.com/voice-and-tone/)
- Moran, K. (2016, reviewed 2023). [The Four Dimensions of Tone of Voice](https://www.nngroup.com/articles/tone-of-voice-dimensions/). Nielsen Norman Group

**Landing page and search**
- Fessenden, T. (2018). [Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/). Nielsen Norman Group
- Google Search Central: [Title links](https://developers.google.com/search/docs/appearance/title-link); [Snippets and meta descriptions](https://developers.google.com/search/docs/appearance/snippet); [Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization); [Site names](https://developers.google.com/search/docs/appearance/site-names); [Favicon in search](https://developers.google.com/search/docs/appearance/favicon-in-search)
- [The Open Graph protocol](https://ogp.me/)
