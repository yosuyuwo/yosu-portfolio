# Research: AI activities that are useful for the students' own businesses

**Question:** Which simple, hands-on AI activities give creative business management students something they can use in their own business the same day, while still teaching the product engineer's way of working (idea → research → spec → prototype → ship)? This is the **uc variant** of the session. The original activities in [`ai-for-creative-business-product-engineer-angle.md`](./ai-for-creative-business-product-engineer-angle.md) §6 stay as the **ciputra variant**.

**Written:** 2026-11-29, for the class on Thursday 2026-12-03 (about 16 third-semester creative business management students).

**How to read this:** This note is **my synthesis, not new sourcing**. Every lesson point links back to a sourced finding in the companion note (section numbers like "companion §3.1"). Nothing here needs a new tool beyond a free chat AI (Claude or Gemini) on a phone.

---

## 1. Design rules

| Rule | Why |
| --- | --- |
| **Every activity ends with something the student keeps and can use**: a listing, a reply, a price, a post plan, a page | The ciputra variant's games teach the idea but leave nothing behind. This room engages with what pays off for their business, not with curiosity |
| **One fill-in template per activity, pasted as is** | The lecturer says most students don't explore on their own. A template removes the "what do I type?" moment |
| **Same "business card" reused in every prompt** | This is the product engineer's habit of writing the spec once and reusing it. It is also why the outputs get specific instead of generic (NN/g prompt levels, companion §1.1) |
| **5–10 min rounds, one visible result, one vote** | Short wins and peer votes carry the energy instead of curiosity |
| **One check built into every round** | AI output can be wrong and tends to look the same as everyone else's (companion §3.1, §4). The check is the lesson, not an add-on |

---

## 2. Before anything: the business card (3 min, everyone)

Students who run a business fill it in for their own. Students who don't pick one of the sample businesses below, so nobody is stuck.

```
MY BUSINESS
Name: [ ]
What we sell: [product or service]
City: [ ]
Main customer: [who, age, what they care about]
Price range: [Rp ... – Rp ...]
Where we sell: [Instagram / TikTok Shop / Shopee / Tokopedia / WhatsApp / stall]
What makes us different: [one thing only the owner would know]
```

Students save it in their phone notes and paste it at the top of every prompt that follows.

**Sample businesses for students without one** (one per Kemenekraf priority subsector, companion §3.3): a Surabaya iced-coffee cart (culinary), a rattan bag brand (crafts), a modest-wear label (fashion), a mobile puzzle game studio (games), a booking app for barbershops (applications), a wedding videography studio (film), and a local indie band selling merch (music).

The "What makes us different" line matters most. Activity 4 depends on it.

---

## 3. Recommended core: individual, each produces something usable

| # | Activity | What they keep | How it runs | The check (the lesson) | Product step · 4D |
| --- | --- | --- | --- | --- | --- |
| 1 | **Listing makeover** | A better product description or caption, ready to post | Paste the business card, then the current listing or caption (or "none yet"), then the template below. Pick the best of three. Two volunteers show before and after on the projector, and the room votes | "Is every claim in it true for your product?" Delete anything the AI invented, such as a material, award or delivery promise | Prototype · Description, Discernment |
| 2 | **Angry customer reply** | A reply template for the complaint they get most | The presenter projects one complaint (below). Everyone writes a reply with AI in their brand's tone. Three replies go on screen, anonymised, and the room votes which one they'd want to receive | "Would you send it without changing a word?" Usually no: it apologises for things that didn't happen or promises a refund you can't give | Ship · Discernment, Deployment Diligence |
| 3 | **Price check** | A cost-based price for one product, checked by hand | Students type their real costs (or the sample sheet below) and ask the AI for a selling price at a target margin. Then they recheck the sum on the phone calculator | "Did the AI's maths match your calculator?" Spot any mixed-up margin vs markup. First correct, fully checked price wins a small prize | Spec · Discernment |

Prompt templates:

```
1 Listing makeover
[paste business card]
Here is my current listing: [paste, or "none yet"].
Write 3 versions for [Shopee / Instagram / TikTok Shop], each under 60 words, in [English / Bahasa Indonesia].
Version A: practical. Version B: warm. Version C: playful.
Only use facts from my business card. If something is missing, write [ASK OWNER] instead of inventing it.

2 Angry customer reply
[paste business card]
A customer sent this message: "[complaint on screen]"
Write a WhatsApp reply under 50 words, in my brand's tone.
Don't promise a refund or a discount. Offer one concrete next step.

3 Price check
[paste business card]
My costs for one [product]: materials Rp [ ], packaging Rp [ ], labour Rp [ ], platform fee [ ]%.
I want a [30]% profit margin on the selling price.
Show the calculation step by step, then give the selling price rounded to the nearest Rp 1,000.
```

The `[ASK OWNER]` line in template 1 is the product engineer's trick of telling the AI what to do when it doesn't know. Point it out once.

---

## 4. Group activities (teams of about 4, one team member's business)

Each team picks the business of one member, or a sample business. The owner has the final say on every output.

| # | Activity | What they keep | How it runs | The check | Time |
| --- | --- | --- | --- | --- | --- |
| 4 | **One-week content plan, de-generic'd** | 7 post ideas the owner would actually post | The AI drafts 7 posts from the business card. Teams swap plans and mark every post that could belong to **any** brand. The owners then rewrite the 2 most generic ones, using the "What makes us different" line | AI ideas converge (Doshi & Hauser, companion §3.1). Fewest "could be anyone" posts after the rewrite wins | 15 min |
| 5 | **Competitor scan, verified** | A list of 3 real competitors with what they charge | The AI, with web search on, lists 3 competitors and their prices with links. The team opens every link | +1 for each competitor that exists and matches; −1 for each invented one or a wrong price. Usually at least one fails, which is the point (companion §4, hallucination) | 15 min |
| 6 | **Link-in-bio page** | A shareable one-page site for the business | In Claude, the template below makes a one-page site as an artifact. The team fixes one thing by prompt, then shares the link. Pages go up on the projector, and the room votes for the one they'd buy from | Remove any testimonial, number or logo the AI made up. This is the prototype → ship step of a product engineer, done in 15 minutes (companion §2.1) | 20 min |
| 7 | **Pitch to an AI investor, then to the room** | A sharpened one-line pitch | The team gets an AI score out of 30 (NN/g scorecard, companion §6.1), improves the weakest part once, then pitches to the room | Show the AI score next to the room's vote. When they differ, the room wins: AI feedback is for hypotheses, not decisions (companion §4) | 10 min |

Templates:

```
4 Content plan
[paste business card]
Plan 7 Instagram or TikTok posts for next week. For each: day, format (photo / reel / carousel), one-line idea, caption under 20 words.

5 Competitor scan (turn on web search)
[paste business card]
Find 3 real businesses in [city or online] selling something similar. For each: name, link, price of one comparable product, one thing they do better than us.
If you are not sure a business exists, say so.

6 Link-in-bio page (Claude, as an artifact)
[paste business card]
Make a simple one-page mobile website for my business: headline, 3 products with prices, why us, a WhatsApp order button for [number placeholder].
No fake reviews or awards. Use my brand's tone.

7 AI investor
Score this business idea from 1 to 10 on desirability, feasibility and viability, one line each, then the total out of 30. Then name the single weakest point.
[one-line pitch]
```

---

## 5. How the uc variant runs in 90 minutes

It keeps the brief's shape (20 teach, 40 build, 25 pitch, 5 reveal), but every teaching beat is a usable activity instead of a game.

| Min | Beat | Activity |
| --- | --- | --- |
| 0–3 | "How I build a product now": the presenter's live demo, cut to 3 min | Companion §5.1 |
| 3–6 | Business card | §2 |
| 6–12 | Listing makeover. Teaches Description: detailed context beats a vague prompt | Core 1 |
| 12–16 | Angry customer reply. Teaches Discernment: don't send it as is | Core 2 |
| 16–20 | Price check, plus a 1-minute note on owning your assets: you can't own a logo made from one prompt (companion §4) | Core 3 |
| 20–60 | Hackathon: each team does 4 (content plan) and **either** 5 (competitor scan) **or** 6 (link-in-bio page) | §4 |
| 60–85 | Pitches with the AI investor score shown after the room votes | Activity 7 |
| 85–90 | Reveal: everyone leaves with a listing, a reply, a price, a post plan and a page or competitor list | |

If the wifi fails: Core 2 and Core 3 still work with the AI step done once on the presenter's screen and students checking it by hand.

---

## 6. What the presenter prepares

- **The complaint for Core 2.** Write one realistic message, for example: "I ordered 5 days ago, still not here, and the bag in the photo looks different. Very disappointed." Don't use a real customer's message.
- **A sample cost sheet for Core 3.** Choose numbers where margin and markup give clearly different answers (a 30% margin is not a 30% markup), so the check has something to find.
- **The seven sample business cards** printed or on a slide.
- **One privacy line on the first slide:** don't paste customers' names, phone numbers or order details into a free AI (companion §4, data privacy).

---

## 7. Open questions for the lecturer

- **How many students run a real business now?** If most do, drop the sample businesses to a fallback. If few do, assign samples per team so the hackathon starts faster.
- **Which channel do most of them sell on?** Set the templates' default platform (Instagram, TikTok Shop, Shopee or WhatsApp) to match.
- **Language for outputs:** the class is in English, but their customers may want Bahasa Indonesia. The templates leave this as a choice.
- **Age:** Claude's consumer terms require 18+ (companion §4). If anyone is under 18, use Gemini for them.
