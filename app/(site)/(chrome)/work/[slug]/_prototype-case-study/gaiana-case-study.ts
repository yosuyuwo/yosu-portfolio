// PROTOTYPE: Gaiana's case-study copy. Back-office features stay undescribed; the owner stays unnamed.

import type { CaseStudy } from "./case-study-types"

export const GAIANA_CASE_STUDY: CaseStudy = {
  subtitle:
    "A storefront and back-office for a Surabaya business that rents and sells occasion dresses, designed and built end to end.",
  overview: {
    lead: "Gaiana rents and sells occasion dresses in Surabaya. Through Quanta Labs, the studio I co-founded, I designed and built its storefront and the back-office behind it.",
    body: [
      "Before, the business ran on Excel and Google Drive. Now customers browse, pick a date, pay and track their order online, and the team runs the catalogue and orders from one place.",
      "I did all of it: design, frontend, backend, moving the old spreadsheets in, and running it in production. It launched in October 2026, five months after the first commit.",
    ],
    facts: [
      { label: "My part", value: "Design, frontend, backend and operations" },
      { label: "Team", value: "Just me, through Quanta Labs" },
      { label: "Time", value: "Five months to launch, maintained since" },
    ],
  },
  problem: [
    "Renting a dress is a date problem as much as a shopping one. A customer doesn't just need the right dress in the right size; they need it free on the day of their event.",
    "The business knew every dress and every booking, but that knowledge lived in spreadsheets and in the owners' heads. Customers had to ask, and wait, to find out what they could wear.",
    "So the site had to answer the customer's real question on its own: which of these dresses can I wear, on my date, in my size?",
  ],
  audience: {
    body: [
      "People with an event coming up, such as a wedding or an engagement. Most arrive with the date already fixed and a look in mind, and want to know quickly what they can wear.",
      "Behind them is a small team that used to keep everything in spreadsheets. The back-office had to be something they could run without a developer.",
    ],
    flow: [
      "Filter by date, size and colour",
      "Choose a dress",
      "Pick the event date",
      "Check out and pay",
      "Track the order and return it",
    ],
    flowCaption:
      "The path from an event on the calendar to a dress at the door.",
  },
  research: {
    intro:
      "Before designing, I went through the rental stores Gaiana competes with, and through the way the business already stored its dresses.",
    findings: [
      {
        seen: "Other rental stores filter by size label, but labels differ from brand to brand, and Gaiana rents many brands.",
        changed:
          "A size filter that matches the customer's own measurements, in centimetres, against each garment, worked out from each brand's size details so staff measure nothing.",
      },
      {
        seen: "Few of them let customers filter properly by colour, though colour is often the first thing a dress code fixes.",
        changed:
          "A real colour filter, alongside occasion, length, neckline and price.",
      },
      {
        seen: "The business stored one row per physical garment, so the same design appeared once for every copy it owned.",
        changed:
          "A product above its garments: the catalogue shows each design once, and size and copy are chosen inside it.",
      },
    ],
    insight:
      "In rental, time is what's sold. The site has to think in dates first and products second.",
  },
  decisions: [
    {
      id: "one-date",
      navLabel: "One event date",
      heading: "Ask for one date: the day of the event",
      body: [
        "A rental period asks the customer to plan around delivery and return themselves. But a customer knows one thing for certain: the day they need the dress.",
        "So the calendar asks only that. Everything else about the rental is worked out from that date, and dates already taken are blocked before the customer chooses.",
        "One rule sits behind it, shared by the product page, checkout and the back-office, so all three always agree about when a dress is free.",
      ],
      figure: {
        src: "/works/gaiana/calendar.webp",
        alt: "Gaiana product page calendar with the event day picked and taken dates blocked",
        caption: "The calendar asks one question: when is your event?",
      },
    },
    {
      id: "product-over-garments",
      navLabel: "Design before copy",
      heading: "Choose a design first, then the size and copy",
      body: [
        "The business kept one row for every physical garment. Shown as it was, the catalogue would repeat the same dress once for every copy in stock.",
        "I put a product above its garments, so customers choose a design first and its size and copy after. To get there, I built an Excel template the owners used to regroup their own data, listing brands and attributes as they went.",
        "Those brands and attributes became the catalogue's filters, so moving the data in also built the way customers search it.",
      ],
      figure: {
        src: "/works/gaiana/filters.webp",
        alt: "Gaiana catalogue with the filter panel open on brand, size, colour and occasion",
        caption:
          "The catalogue's filters, built from the data the owners regrouped.",
      },
    },
    {
      id: "cart-holds-nothing",
      navLabel: "A cart that holds nothing",
      heading: "The cart never holds a dress; checkout claims it",
      body: [
        "In a shop, holding stock in a cart costs little. In rental, a dress held in an abandoned cart blocks real dates that someone else could have booked.",
        "So the cart holds nothing, and a dress is only claimed for its dates at checkout.",
        "The cost is that two customers can have the same dress and date in their carts, and the second learns it's gone at checkout. I took that over a calendar quietly emptied by carts nobody comes back to.",
      ],
    },
    {
      id: "homepage-by-staff",
      navLabel: "A homepage staff compose",
      heading: "A homepage the team composes themselves",
      body: [
        "A shop like this changes its front window often: a new collection, a season, a promotion. With a fixed layout, each of those would need a developer.",
        "So staff build the homepage from sections they add, remove and reorder, with one hero banner or several. They change the layout, not only the words in it.",
      ],
      figure: {
        src: "/works/gaiana/home.webp",
        alt: "Gaiana home page with a full-bleed editorial hero above product rails",
        caption: "The home page, composed by the team from its own sections.",
      },
    },
  ],
  outcome: {
    numbers: [
      { value: "2,000+", label: "orders in the first two months" },
      { value: "1,700+", label: "customer accounts in the same time" },
      { value: "5 months", label: "from first commit to launch" },
    ],
    body: [
      "The site launched on 12 October 2026, with the year's earlier orders moved in from the spreadsheets. It has run without downtime since, and I still maintain it.",
      "Not every idea held. A customer promotion I proposed was built, then retired a week later for vouchers tied to a customer, because it was too much work for the team to run. They had agreed to the proposal easily; now I give clients a prototype to try before I build.",
    ],
  },
  questions: [
    "Why ask for one date instead of a rental period?",
    "Why doesn't the cart hold the dress?",
    "How did you move the spreadsheets into the new catalogue?",
  ],
}
