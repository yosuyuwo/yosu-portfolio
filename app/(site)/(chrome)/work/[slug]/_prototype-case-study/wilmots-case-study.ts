// PROTOTYPE: Wilmot's case-study copy. Unofficial page: the game, its art and copy belong to its creators and publisher.

import type { CaseStudy } from "./case-study-types"

export const WILMOTS_CASE_STUDY: CaseStudy = {
  subtitle:
    "An unofficial landing page for the co-op board game Wilmot's Warehouse, where the visitor learns the rules by playing.",
  overview: {
    lead: "Wilmot's Warehouse is a co-op board game where players stock a warehouse together and have to remember where everything went. With Fernando Manuel, I built an unofficial landing page for it.",
    body: [
      "I built the hero, the description, the navigation, the kit section and the how-to-play board. Fernando built the gallery, the player quotes and the footer. Two weeks from the first commit to the finished page.",
      "The game, its artwork and its copy belong to its creators and publisher. The page is a fan's pitch for it, not a commission.",
    ],
    facts: [
      {
        label: "My part",
        value: "Frontend and design, five of eight sections",
      },
      { label: "Team", value: "Two people" },
      { label: "Time", value: "Two weeks" },
    ],
  },
  problem: [
    "A board game is a big purchase to make on trust. People who are curious about one usually go looking for reviews and play-throughs before they buy, because a rulebook can't tell them whether they'll enjoy it.",
    "Wilmot's Warehouse is harder still to explain in words. Its fun is in remembering where you put things and the stories players make up to remember them, and that only lands once you try it.",
    "So the page had one job: let people feel how the game plays, quickly enough that they still want the box.",
  ],
  audience: {
    body: [
      "People who might buy a board game, often after hearing of this one somewhere else. They're curious but haven't decided, and they won't read a rulebook to find out.",
      "Most are browsing, not studying. Whatever the page asks of them has to be quick and feel like play, not homework.",
    ],
    flow: [
      "Move a tile in the hero",
      "Read what the game is",
      "Play a short round",
      "See what's in the box",
      "Order it",
    ],
    flowCaption: "The path from curious to ordering.",
  },
  decisions: [
    {
      id: "tiles-as-hero",
      navLabel: "Tiles as the hero",
      heading: "Open on tiles you can move, not a box photo",
      body: [
        "Most game pages open on a headline and a photo of the box. That shows what you'd buy, but nothing about how it plays.",
        'Wilmot\'s is played on a grid of product tiles, so the page opens on one. The tiles react to the pointer and can be picked up and moved. The first thought is "what is this?", the second is "I can move these", and both are reasons to scroll on.',
        "The cost was sizing. The grid works out its own cell size for every screen and only follows the pointer on a mouse.",
      ],
      figure: {
        src: "/works/wilmots/hero.webp",
        alt: "Wilmot's Warehouse hero: a dark warehouse grid of face-down product tiles above the title and an Order now button",
        caption: "The hero: the game's tiles, before any headline.",
      },
    },
    {
      id: "playable-board",
      navLabel: "A board to play",
      heading: "A board to play instead of rules to read",
      body: [
        "The first version of how-to-play was a static board with the week's days drawn on it. It explained the rules, but the visitor still had to imagine playing.",
        "I suggested a board you can play instead, and rebuilt the section the next day. Each step of the rules sits beside the board as you scroll: draw a tile, place it face-down, serve a customer, and watch the score count up.",
        "The hard part was making a board you drag cards onto work on every screen, from a phone to a wide monitor.",
      ],
      figure: {
        src: "/works/wilmots/tutorial-score.webp",
        alt: "The how-to-play board at the scoring step, with four product tiles each marked +10s",
        caption: "The scoring step, after a short round on the board.",
      },
    },
    {
      id: "short-round",
      navLabel: "Only two days",
      heading: "Two days of play, not the whole week",
      body: [
        "A full game runs Monday to Friday, with the warehouse filling up and the memory load growing each day. The page lets you play Monday and Tuesday. The rest of the week sits on the board but can't be played.",
        "That keeps the round quick enough to finish while browsing, and it stops before the page gives the whole game away. The rest of the week is in the box.",
      ],
      figure: {
        src: "/works/wilmots/draw-and-place.webp",
        alt: "The how-to-play board at its first step, with Monday's tile ready to draw and the other days stacked below",
        caption: "The first step: Monday's tile ready to draw.",
      },
    },
    {
      id: "split-by-section",
      navLabel: "Split by section",
      heading: "Two people, one page, split by section",
      body: [
        "We brainstormed the page together, then split it so each of us owned whole sections, design and code. That made the work easy to divide and easy to bring back together.",
        "Fernando was still in college, so owning whole sections also gave him room to learn, with me mentoring him while I built mine. The background music, switched on from the bottom-right corner, was his idea. On the last day I moved both halves into one structure, so the code reads as one project rather than two.",
      ],
    },
  ],
  outcome: {
    numbers: [
      { value: "2 weeks", label: "from first commit to finished page" },
      { value: "1 day", label: "from a static board to a playable one" },
      { value: "5 of 8", label: "sections built by me" },
    ],
    body: [
      "The page is live, and a visitor can try the game before deciding to buy it: move a tile, play two days, see what's in the box, then go to the publisher's store.",
      "It's an unofficial page, so there are no sales or traffic figures to report.",
    ],
  },
  questions: [
    "Why open on tiles instead of the box?",
    "Why only two days of play?",
    "How did you split the page with Fernando?",
  ],
}
