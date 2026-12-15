// PROTOTYPE: case-study layout question (docs/career/_tickets/10-case-study-layout.md). Throwaway, wipe on fold-in.

import type { CaseStudy } from "./case-study-types"

export const ELEVATE_CASE_STUDY: CaseStudy = {
  subtitle:
    "A members' booking app for a Megaformer Pilates studio, built around the way its members already booked.",
  overview: {
    lead: "Elevate Former is a Megaformer Pilates studio built around slow resistance training. Through Morfolabs, I built the front end of its landing page and the app members use to book classes.",
    body: [
      "The app covers the whole loop: a timetable to browse, class packages to buy, reservations to make, cancel or review, payment, and an account that holds it all together. The client trusted me with feature decisions, not just layout, so most of this page is about why the app works the way it does rather than how it looks.",
      "I wrote 138 of the booking app's 172 commits, from January to April 2025. A colleague and I put a typed tRPC layer between the app and the studio's external API. An outsourced team built the admin panel, which I reviewed for quality.",
    ],
    facts: [
      { label: "My part", value: "Frontend, with the API layer" },
      { label: "When", value: "Jan to Apr 2025" },
      { label: "Size", value: "22 pages, 12 API routers" },
    ],
  },
  problem: [
    "The owners already ran a Pilates studio. Its members booked at the front desk or through a third-party booking app. That worked, but only as far as the app allowed: the studio could never add a feature the app didn't already have.",
    "Elevate was a new studio, and this time the team built its own booking app, so it could grow with the studio instead of around someone else's product.",
    "That raised the bar. A booking app of your own is only worth having if booking feels at least as easy as walking up to the desk. Every extra screen between picking a class and holding a confirmed spot is a reason to go back to the old way.",
  ],
  audience: {
    body: [
      "Studio members, almost always on their phones, usually fitting a class around work. They think in time slots first: which evenings are free, who is teaching, whether the level is right. Only then do they check that a package covers it.",
      "Many book for more than themselves. Reserving a spot for a friend was normal at the front desk, so the app had to allow it without a second account and without starting over.",
    ],
    flow: [
      "Browse the timetable",
      "Pick a session",
      "Buy or use a package",
      "Pay",
      "Back to the reservation",
    ],
    flowCaption: "The path a member takes, which the app keeps in one piece.",
  },
  research: {
    intro:
      "Most of what shaped the app came from how the owners' first studio already ran. Three habits mattered more than any feature list.",
    findings: [
      {
        seen: "A printed timetable on the studio wall, read by day and time, then instructor.",
        changed:
          "The app opens on that same grid, not on a list of classes, so members start from a free evening the way they always had.",
      },
      {
        seen: "Members at the front desk booking a spot for a friend in the same breath as their own.",
        changed:
          "Who each spot is for became part of the booking itself, so booking for someone else is one flow, not two.",
      },
      {
        seen: "Booking squeezed in on a phone, between other things.",
        changed:
          "Sign-in, filters and scrolling were designed for a small screen first and widened for desktop after.",
      },
    ],
    insight:
      "One rule ran through every screen after that: a member never loses their place.",
  },
  decisions: [
    {
      id: "timetable-first",
      navLabel: "Timetable first",
      heading: "The timetable is the front door",
      body: [
        "Most booking apps open on a list of classes. Members of this studio don't start there; they start from a free evening. So the timetable is the main way in: sessions grouped by day, with filters for difficulty, class, instructor and package.",
        "The same timetable is reused on each class page and package page, already filtered for the page you're on. Filters live in the URL, so a filtered view can be shared, and the back button returns to exactly the list you left.",
      ],
      figure: {
        src: "/works/elevate/schedule.webp",
        alt: "Elevate Former schedule listing sessions by day with filters",
        caption:
          "The schedule, with the filters that also drive the class and package pages.",
      },
    },
    {
      id: "booking-survives-payment",
      navLabel: "Booking survives payment",
      heading: "A booking survives the payment page",
      body: [
        "The riskiest moment was a member without the right package. They pick a session, learn they need a package first, buy one, pay on a separate payment page, and come back. Each of those hops was a chance to lose the session they had picked.",
        "So the booking in progress is kept on the device, including who each spot is for. After paying, the member lands back on the same reservation with the new package applied, instead of searching the timetable again.",
      ],
      figure: {
        src: "/works/elevate/package-checkout.webp",
        alt: "Elevate Former package page with quantity and total",
        caption: "Buying a package in the middle of a booking.",
      },
    },
    {
      id: "sign-in-sheet",
      navLabel: "Sign-in as a sheet",
      heading: "Sign-in slides up instead of sending you away",
      body: [
        "Members are only asked to sign in when they try to book. On phones, sign-in slides up as a sheet over the page rather than opening a sign-in page.",
        "The page underneath never moves, so there is nothing to remember and nowhere to send the member back to. It was also simpler to build than redirect-and-return, which made it an easy trade.",
      ],
      figure: {
        src: "/works/elevate/sign-in.webp",
        alt: "Elevate Former sign-in page",
        caption:
          "Sign-in, which opens as a sheet over the current page on phones.",
      },
    },
    {
      id: "moving-to-trpc",
      navLabel: "Moving to tRPC",
      heading: "Replacing the data layer halfway through",
      body: [
        "Sign-in kept dropping between staging and production, mostly on phones. Weeks of cookie and middleware changes, including a console on the device just to read the logs, never pinned down the cause. Meanwhile, calling the API straight from the browser was slowing down every new screen.",
        "Rather than keep chasing the bug, I replaced the layer. In one day all data fetching moved to tRPC, with the sign-in token handled only on the server. The change touched 152 files and went to production the same day.",
        "Since then every screen talks to the API the same way: inputs checked with Zod, responses mapped into the app's own shapes, and API errors turned into messages on the right form field. The cost is that I never learned what the original bug was.",
      ],
      figure: {
        src: "/works/elevate/classes.webp",
        alt: "Elevate Former classes page with search, level and category filters",
        caption:
          "The classes page, one of the screens moved onto tRPC that day.",
      },
    },
  ],
  outcome: {
    numbers: [
      { value: "38 days", label: "from the first commit to production" },
      { value: "152 files", label: "moved onto tRPC in a single day" },
      { value: "300+", label: "members booking in the first months" },
    ],
    body: [
      "Before, members booked at the front desk or through someone else's app. After, they browse the timetable, pick a session, buy or use a package, pay, and manage their reservations from one account. Over 300 members booked hundreds of sessions in its first months.",
      "The live link now opens a demo copy I made in January 2026, with sample data and fictional instructors, so the whole flow can still be tried end to end.",
    ],
  },
  questions: [
    "Why move everything to tRPC in the middle of the build?",
    "How does a booking survive the payment page?",
    "Why make the timetable the main way in?",
  ],
}
