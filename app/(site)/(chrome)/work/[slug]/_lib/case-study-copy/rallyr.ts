// Rallyr's case-study copy. Under NDA: the client, chains, services and people stay unnamed; screens are redrawn with invented data.

import type { CaseStudy } from "../../_types/case-study"

const NDA_CAPTION =
  "Redrawn with invented data; name, logo, colours and copy changed under NDA."

export const RALLYR_CASE_STUDY: CaseStudy = {
  subtitle:
    "A quest platform where web3 communities reward members for taking part, and pay them in a way that can be verified.",
  overview: {
    lead: "Rallyr is a quest platform for web3 communities. Through Morfolabs, I planned its front end, owned the UI/UX and built the member app, twice, over more than two years.",
    body: [
      "What you see here is a replica, not the real product. The work is under NDA, so the name Rallyr, the logo, colours and copy are all changed, and every screen is redrawn from scratch with invented data.",
      "A community runs missions: sets of social and on-chain tasks. Each submission is checked or queued for review, and winners are paid real tokens from an escrow pool, which they claim themselves.",
    ],
    facts: [
      { label: "My part", value: "Front-end lead, product and UI/UX" },
      {
        label: "Team",
        value: "A backend engineer and two outsourced developers",
      },
      { label: "Shown as", value: "A replica, renamed and redrawn under NDA" },
    ],
  },
  problem: [
    "A web3 community lives on its members taking part: following, joining, learning, doing things on-chain. Getting them to do it, and to keep doing it, is the hard part.",
    "The platforms communities used were built around one-off campaigns that paid in points, NFTs or raffle tickets. A campaign ends, and the community is left with nothing of its own.",
    "So Rallyr had to give each community a home that lasts, and pay members for real work in a way they could trust.",
  ],
  audience: {
    body: [
      "Members, who want to know what a mission asks of them, what it pays and how close they are to finishing.",
      "Community admins, who build the missions, review submissions and pay the winners. Many of them were not crypto natives, and paying out real money from a wallet was the step they were least sure of.",
    ],
    flow: [
      "Join a community",
      "Pick a mission",
      "Finish its steps",
      "Get checked or reviewed",
      "Claim the prize",
    ],
    flowCaption: "The path from joining a community to a prize in the wallet.",
  },
  research: {
    intro:
      "Before we built anything, I went through QuestN and Galxe, the platforms communities already used, and told the team what to take and what to do differently.",
    findings: [
      {
        seen: "Both organise the work as missions made of tasks, with XP and leaderboards to keep people coming back.",
        changed:
          "We kept all three: they already worked, and members knew them.",
      },
      {
        seen: "Galxe is built around one-off campaigns; the community is only the name on top.",
        changed:
          "I pointed that out, and together the team put the community first: each one has its own page with its members, leaderboard and missions.",
      },
      {
        seen: "Prizes were mostly points, NFTs or raffles.",
        changed:
          "Real tokens from an escrow pool, paid to the winners, who claim them with a proof.",
      },
    ],
    insight:
      "Taking part has to add up to something: a community that grows, and a prize that arrives.",
  },
  decisions: [
    {
      id: "stepped-payout",
      navLabel: "A payout in steps",
      heading: "Turn a real-money payout into steps anyone can follow",
      body: [
        "Paying winners from the escrow pool takes more than one wallet signature. For an admin new to crypto, each one is a moment to wonder whether something went wrong.",
        "I split the payout and the claim into numbered steps that show where you are and what comes next, and added a way to reconnect, with the same wallet or another, if it drops halfway.",
        "I came to the project with no web3 experience. The payout logic was the backend's; my job was making it legible, and it's the part I'm proudest of.",
      ],
      steps: [
        { title: "Fund", detail: "The prize goes into the escrow pool" },
        { title: "Pick winners", detail: "Fastest finishers or a random draw" },
        { title: "Distribute", detail: "The admin signs the payout" },
        { title: "Claim", detail: "Each winner claims with a proof" },
      ],
      figure: {
        src: "/works/rallyr/payout.webp",
        alt: "A Rallyr prize panel with spots left, the token prize, XP and finishers so far, beside two mission cards",
        caption: `A mission's prize, and the missions paying out. ${NDA_CAPTION}`,
      },
    },
    {
      id: "cookie-session",
      navLabel: "One sign-in truth",
      heading:
        "Let the session cookie, not the wallet, decide who is signed in",
      body: [
        "In the second version, people kept getting signed out when they reloaded. The wallet reconnects a moment after the page loads, and the old rule signed out anyone with a session but no wallet yet.",
        "After several smaller fixes, I made the server's cookie the only source of truth: the page knows who is signed in before it renders, and the wallet catches up. It was the hardest problem of the rebuild.",
      ],
    },
    {
      id: "errors-with-fields",
      navLabel: "Errors that know their field",
      heading: "Ask the API to say which field an error belongs to",
      body: [
        "I agreed a fixed list of error causes with the backend engineer, and proposed that each error also name the field it belongs to.",
        "The layer between the app and the API maps them onto the form, so an error shows under the right input on every screen, whoever built that screen.",
      ],
      figure: {
        src: "/works/rallyr/steps.webp",
        alt: "A Rallyr mission with its five steps and the XP each one earns",
        caption: `A mission's steps. ${NDA_CAPTION}`,
      },
    },
    {
      id: "template-and-scopes",
      navLabel: "One template, small tasks",
      heading:
        "One template, and small written-out tasks for outsourced developers",
      body: [
        "Two outsourced developers built parts of the integration and admin. I built a shared template with a code style guide and snippets, and handed them small pieces of work with the steps written down.",
        "With little left to invent, mistakes dropped and my review could focus on the logic. When work still didn't follow the template, I redid it.",
      ],
      figure: {
        src: "/works/rallyr/communities.webp",
        alt: "Three Rallyr community cards above three mission cards",
        caption: `Communities and their missions. ${NDA_CAPTION}`,
      },
    },
  ],
  outcome: {
    numbers: [
      { value: "2", label: "versions shipped over more than two years" },
      { value: "34", label: "pages in the rebuilt member app" },
      { value: "691", label: "of the front end's 1,125 commits were mine" },
    ],
    body: [
      "When the owner wanted a new look, the team rebuilt the app on current libraries, and I designed the second version straight in code. The owner kept every implementation we shipped, and I handed the app over to the backend engineer at the end of 2025.",
      "Two things I'd do differently. I built features and left most of the testing to others, and the front end has no tests of its own. And we never recorded how many communities and members used it, so I can't show the outcome in numbers.",
    ],
  },
  questions: [
    "Why put communities first instead of campaigns?",
    "How did you make a payout legible to admins new to crypto?",
    "Why did the wallet keep signing people out?",
  ],
}
