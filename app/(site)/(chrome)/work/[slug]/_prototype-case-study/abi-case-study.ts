// PROTOTYPE: ABI's case-study copy. Portal described in general terms only: no status flow, roles or member names.

import type { CaseStudy } from "./case-study-types"

export const ABI_CASE_STUDY: CaseStudy = {
  subtitle:
    "A bilingual site for Indonesia's blockchain association, and a portal to file and follow complaints about crypto services.",
  overview: {
    lead: "Asosiasi Blockchain Indonesia (ABI) is a non-profit that brings Indonesia's blockchain companies and people together. Through Morfolabs, I built the front end of two products for it.",
    body: [
      "The first is the association's site, in English and Indonesian: every home section, the events and dictionary pages, a CMS the staff edit, and a WebGL gradient behind it all. The second is a portal where people file a complaint about a crypto service and follow it as it is handled, with admin screens that work the same tickets.",
      "I built the front end of both on my own, admin screens included, against a backend built by a tech lead. I wrote 98 of the 100 commits across the two repos.",
    ],
    facts: [
      { label: "My part", value: "Frontend, end to end" },
      { label: "Products", value: "Public site and complaint portal" },
      { label: "Size", value: "24 pages, 2 languages" },
    ],
  },
  problem: [
    "Someone with a complaint about a crypto app or exchange had to take it to each one separately. ABI wanted to bridge that: one place to report, to the association, which takes the complaint up with the exchange and the regulator.",
    "The association's own site had a smaller version of the same problem. Members, partners, boards and events were lists written into the code, so every change waited on a developer.",
    "So the work had two sides: a portal that asks a lot of people at a bad moment, and a site that the association can keep current on its own.",
  ],
  audience: {
    body: [
      "Two very different groups. The first is someone who has just lost money on a crypto service and now has to explain it in a form: which exchange, what happened, how much, with evidence.",
      "The second is the association's staff. They keep the site current in two languages, and they work the complaints that come in from their own screens.",
    ],
    flow: [
      "Sign in",
      "Read the risk disclaimer",
      "File in two steps",
      "Confirm with a code",
      "Follow it on a timeline",
    ],
    flowCaption: "The path someone takes to file a complaint.",
  },
  decisions: [
    {
      id: "complaint-in-steps",
      navLabel: "A form in two steps",
      heading: "A complaint in two steps, not one long form",
      body: [
        "ABI asked for a form, and the team was fine with a single long one. But the form asks for a lot: which exchange, a title, a category, the date, who was affected and how much money was lost, then the full story and the evidence.",
        "Someone who has just lost money shouldn't face all of that at once. I split it into two steps, the basics first and then the story with the files, so each step asks for one kind of thing.",
      ],
      steps: [
        {
          title: "The basics",
          detail:
            "Exchange, title, category, date, who was affected, money lost.",
        },
        {
          title: "The story and the evidence",
          detail: "What happened, in their own words, with files attached.",
        },
      ],
    },
    {
      id: "lists-into-cms",
      navLabel: "Lists into a CMS",
      heading: "From lists in code to a site the staff edit",
      body: [
        "Members, partners, boards, events, important files and a dictionary of blockchain terms all started as lists in the code. The content kept changing, and every edit came to me as a commit.",
        "Building the lists in code first made the content model clear, so moving it was quick. I set up Sanity with ten content types, English and Indonesian side by side in every field, and wrote scripts that moved the existing lists over in about a week. The staff now keep the site current without a developer.",
      ],
      figure: {
        src: "/works/abi/members.webp",
        alt: "Asosiasi Blockchain Indonesia member logo grid",
        caption: "The members section, now edited in the CMS.",
      },
    },
    {
      id: "one-domain",
      navLabel: "One app, one domain",
      heading: "One portal for users and admins",
      body: [
        "The portal first had separate subdomains for users and admins. The backend's session cookie made that fragile: it had to be shared across subdomains and set up with care, with DNS for each environment.",
        "I folded both into one app, with the admin screens under their own path. One domain means one cookie and one deploy. The cost is that user and admin screens ship together.",
      ],
    },
  ],
  outcome: {
    numbers: [
      { value: "1 week", label: "to move every list into the CMS" },
      { value: "24 pages", label: "across the site and the portal" },
      { value: "98 of 100", label: "commits across both repos" },
    ],
    body: [
      "The site is live in English and Indonesian, and the association keeps it current without a developer. The portal was handed over ready to launch; I haven't had access to it since, so I can't say how it is used.",
      "The portal's screens are described here rather than shown, because they handle real complaints.",
    ],
  },
  questions: [
    "Why split the complaint form into two steps?",
    "How did the lists move into a CMS in a week?",
    "Why one portal instead of separate subdomains?",
  ],
}
