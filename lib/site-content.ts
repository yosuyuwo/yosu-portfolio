export const SITE_GIVEN_NAME = "Yosua"
export const SITE_FAMILY_NAME = "Yuwono"
export const SITE_NAME = `${SITE_GIVEN_NAME} ${SITE_FAMILY_NAME}`
export const SITE_SHORT_NAME = SITE_GIVEN_NAME

export const SITE_DOMAIN_URL = "https://yosuayuwono.com"

export const CONTACT_EMAIL = "hello@yosuayuwono.com"
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`

export const SITE_LOGO = {
  src: "/brand/logo.svg",
  alt: SITE_NAME,
  width: 54,
  height: 54,
} as const

export const SITE_HANDLE = "yosuyuwo"

export const SITE_SOCIALS = [
  { id: "email", href: CONTACT_MAILTO, label: "Email" },
  { id: "github", href: "https://github.com/yosuyuwo", label: "GitHub" },
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/yosuyuwo",
    label: "LinkedIn",
  },
  {
    id: "instagram",
    href: "https://www.instagram.com/yosuyuwo/",
    label: "Instagram",
  },
] as const

export const HERO = {
  greeting: "I'm Yosua",
  title: "Product Engineer & Frontend Developer",
  bio: "I mold initial ideas into launch-ready products. I work to bridge the gap between what you want and what your users need.",
  ctaLabel: "Let's have a chat",
} as const

export const HERO_PORTRAIT = {
  src: "/profile/portrait.webp",
  alt: "Portrait of Yosua Yuwono",
  width: 960,
  height: 1280,
} as const

export const CONTACT = {
  dialogDescription:
    "Tell me about your idea or the role you're looking to fill. Submitting opens a draft in your email client, addressed straight to me.",
  ctaLabel: "Contact",
} as const

export const ABOUT_INTRO =
  "Began as a Frontend and UI/UX developer in 2020. Since 2023, I have been a full-stack product engineer. I care not only about your product but also about finding the right tools and processes that make it possible."

export const ABOUT_WORKFLOW = {
  headline:
    "Right now, I build with AI agents every day, but nothing ships on autopilot.",
  process:
    "Questions, prototype, spec, tested code. Every change reviewed by hand. This way I can be fast while keeping quality up.",
} as const

export const SITE_LOCATION = "Surabaya, Indonesia"

export const EXPERIENCE = [
  {
    id: "e6",
    organization: "Techova Labs",
    role: "Co-founder, Product Engineer",
    startDate: "2026-08-01",
    endDate: null,
    blurb:
      "Co-founded a Surabaya SaaS company building AI automation; first product Terbit turns articles into Instagram content.",
    highlights: [
      "Co-founded a SaaS company building AI automation apps, one per business workflow.",
      "Building Terbit, which turns one article or script into Instagram carousels, posts and stories fitted to each brand's own template.",
    ],
  },
  {
    id: "e1",
    organization: "Quanta Labs",
    role: "Co-founder, Product Engineer",
    startDate: "2026-01-01",
    endDate: "2026-10-01",
    blurb:
      "Co-founded a product studio; designed and built client products end to end, including Gaiana and Eastern Star Logistics.",
    highlights: [
      "Co-founded a product studio that took client ideas from first brief to launch.",
      "Designed and built Gaiana's rental storefront and back-office end to end (Next.js, tRPC, PostgreSQL), moving the business off spreadsheets and shared drives and going live five months after the first commit.",
      "Covered Gaiana with about 2,500 Vitest and React Testing Library tests, enforcing at least 80% coverage, and hardened it for handling private customer documents.",
      "Led design, frontend and backend for Eastern Star Logistics' freight management system, customer-side shipment tracking and landing page, working with one outsourced developer.",
      "Built with AI agents (Claude Code) in a spec, prototype, test-first pipeline, recording every decision and reviewing and QA-ing each change by hand before it shipped.",
      "Ran production on a self-managed server: Docker images built in GitHub Actions, nightly deploys, backups with restore drills, monitoring and alerts.",
    ],
  },
  {
    id: "e2",
    organization: "Morfolabs",
    role: "UI & Frontend Engineer → Product Engineer",
    startDate: "2023-08-01",
    endDate: "2026-05-01",
    blurb:
      "Planned and built tens of client products with the tech lead; reviewed outsourced work.",
    highlights: [
      "Planned and built tens of client web products with the tech lead, from the features clients asked for through to delivery.",
      "Most of that client work is under NDA and can't be shown; the public pieces include Asosiasi Blockchain Indonesia's landing page and reporting portal, Elevate Former's studio booking site and the Morfolabs company site.",
      "Built React and Next.js frontends on TanStack Query, tRPC and Zustand, with a shared Mantine-based design system, and ran an accessibility pass on the company site.",
      "Reviewed outsourced developers' work to keep it working and on course, and built internal tools for the company.",
      "Grew from implementing finished UI designs to owning what was built and why.",
    ],
  },
  {
    id: "e3",
    organization: "Centrum Ivan Merz",
    role: "Designer & Frontend Developer (contract)",
    startDate: "2022-04-01",
    endDate: "2022-10-01",
    blurb:
      "Designed and built a learning platform for older learners, starting from UX research.",
    highlights: [
      "Designed and built a learning platform for mostly older learners, starting from UX research into how they read and move through a screen.",
    ],
  },
  {
    id: "e4",
    organization: "Kantin Sehat (outclass.id)",
    role: "Frontend Developer (internship program)",
    startDate: "2021-06-01",
    endDate: "2021-10-01",
    blurb:
      "Team of four; built a mobile-first school canteen payment app from scratch.",
    highlights: [
      "Built a mobile-first school canteen payment app from scratch in a team of four; parents could see what their children bought.",
    ],
  },
  {
    id: "e5",
    organization: "Widya Mandala Accounting Games",
    role: "Game Designer & Frontend Developer",
    startDate: "2021-06-01",
    endDate: "2021-10-01",
    blurb:
      "Team of two; designed and built three real-time web games for a university event.",
    highlights: [
      "Designed and built three real-time web games for a university accounting event, plus a Socket.IO admin panel for live rooms and quiz editing.",
    ],
  },
] as const

export type Education = {
  id: string
  institution: string
  credential: string
  startDate: string
  endDate: string | null
}

export const EDUCATION: readonly Education[] = [
  {
    id: "istts-skom",
    institution: "Institut Sains dan Teknologi Terpadu Surabaya (iSTTS)",
    credential: "Bachelor of Computer Science (S.Kom.), Informatics",
    startDate: "2018-01-01",
    endDate: "2023-01-01",
  },
]

export const RESUME = {
  headline: "Product Engineer & Frontend Developer",
  summary:
    "Frontend-first product engineer with five years of building web products end to end: UX research, UI design, React and Next.js frontends, APIs and production. In the past year, the main engineer on two client products from first brief to launch. Co-founder of Techova Labs, an AI automation SaaS; previously co-founded Quanta Labs, a product studio, and spent nearly three years at Morfolabs shipping tens of client products. Builds with AI agents every day, then tests and reviews every change by hand: the goal is work polished enough that people are surprised AI was involved at all.",
} as const

export type ResumeProject = {
  id: string
  title: string
  year: number
  role: string
  status: string
  summary: string
  stack: readonly string[]
  afterWorkSlug: string
}

export const RESUME_PROJECTS: readonly ResumeProject[] = [
  {
    id: "eastern-star-logistics",
    title: "Eastern Star Logistics",
    year: 2026,
    role: "Design, Frontend & Backend",
    status: "Internal system, launching soon",
    summary:
      "Freight management system for a sea-freight forwarder that replaced its spreadsheets: quotations, shipments, billing and payments for staff, plus a tracking page customers open from a link without an account.",
    stack: [
      "Next.js",
      "tRPC",
      "Prisma",
      "PostgreSQL",
      "Better Auth",
      "pdfmake",
    ],
    afterWorkSlug: "gaiana",
  },
]

export const SITE_METADATA = {
  title: `${SITE_NAME} — ${RESUME.headline}`,
  description: `${SITE_NAME} is a product engineer and frontend developer in Surabaya, Indonesia, building web products end to end, from UX and design to deployment.`,
} as const

export const SKILL_GROUPS = [
  {
    id: "s1",
    name: "Languages",
    skills: [
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "SQL",
      "PHP",
      "Java",
      "Dart",
      "Go (learning)",
    ],
  },
  {
    id: "s2",
    name: "Frontend",
    skills: [
      "React",
      "Next.js (App Router, Server Components)",
      "Vue",
      "Nuxt",
      "Astro",
      "Tailwind",
      "shadcn/ui",
      "Mantine",
      "GSAP",
      "Motion",
      "Flutter",
    ],
  },
  {
    id: "s3",
    name: "Data & State",
    skills: [
      "TanStack Query (React Query)",
      "Zustand",
      "tRPC",
      "REST APIs",
      "TanStack Form",
      "Zod",
      "nuqs",
      "Socket.IO",
    ],
  },
  {
    id: "s4",
    name: "Backend & CMS",
    skills: [
      "Node.js",
      "Express",
      "Laravel",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "MongoDB",
      "Firebase",
      "Sanity",
      "Payload",
    ],
  },
  {
    id: "s5",
    name: "Testing & Ops",
    skills: [
      "Vitest",
      "React Testing Library",
      "GitHub Actions",
      "Docker",
      "Turborepo",
      "Vercel",
      "DigitalOcean",
    ],
  },
  {
    id: "s6",
    name: "Design & Tools",
    skills: [
      "Figma",
      "UI Design",
      "Prototyping",
      "Accessibility",
      "Claude (Code, Cowork, Design)",
      "Cursor",
    ],
  },
] as const

export const WORKS_SECTION = {
  title: "Works",
  description:
    "Products I've helped build, solo and in small teams. Each one taught me something about closing the gap between an idea and something people actually use.",
} as const

export const WORKS = [
  {
    id: "ffffffff-ffff-4fff-8fff-ffffffffffff",
    slug: "terbit",
    title: "Terbit",
    summary:
      "Landing site, brand and studio interface for an AI tool that turns articles into on-brand Instagram posts.",
    coverPath: "/works/terbit/cover.webp",
    coverVideoPath: "/works/terbit/cover.webm",
    publishedAt: "2026-10-31",
    sections: [
      {
        heading: "Overview",
        body: "Terbit, from Techova Labs, the company I co-founded, turns an article link into Instagram carousels, posts and stories that fit a brand's own templates. I built its landing page, designed its logo and theme, and redesigned the three studios where teams write, edit and lay out what the AI produces. I co-create the product and keep refining its interface.",
        images: [
          {
            src: "/works/terbit/landing-hero.webp",
            alt: "Top of the Terbit landing page in the light theme, with the headline over a painted meadow and the top of the Naskah app screen",
          },
        ],
      },
      {
        heading: "A landing page that shows the product",
        body: "One scroll-driven video walks a visitor from pasting a link to a scheduled post, so the page demonstrates the product instead of describing it. Copy was written first, in Indonesian, and limited to claims the product can support.",
        figures: [
          {
            kind: "flow",
            title: "What the scroll video walks through",
            steps: [
              {
                title: "Paste an article",
                detail: "One link or script is the only input.",
              },
              {
                title: "AI writes each slide",
                detail:
                  "The text is split into a carousel, a post and a story.",
              },
              {
                title: "Laid out in the brand's template",
                detail: "Each brand's own templates, not a generic theme.",
              },
              {
                title: "Scheduled to Instagram",
                detail: "Posts land on a monthly calendar.",
              },
            ],
          },
        ],
        images: [
          {
            src: "/works/terbit/landing-steps.webp",
            alt: "The Cara kerja section: step 02, AI menulis tiap slide, beside the Studio Konten window showing six generated slides",
          },
        ],
        imageSide: "left",
      },
      {
        heading: "Brand and studio",
        body: "A Techova palette, display type and a dark sidebar across the app, plus a studio shell with its own top bar and AI assistant.",
        images: [
          {
            src: "/works/terbit/landing-hero-dark.webp",
            alt: "The Terbit landing hero in the dark theme, with the painting turned into a moonlit night sky",
          },
        ],
      },
      {
        heading: "Behind the scenes",
        figures: [
          {
            kind: "decisions",
            items: [
              {
                decision:
                  "Show the product in motion instead of in screenshots",
                why: "I prefer interactive pages to plain information. A scroll-driven video lets visitors move through the product themselves, step by step, rather than reading the feature list every generic landing page has.",
              },
              {
                decision: "Paint a landscape around an AI product",
                why: "An AI tool can feel cold and robotic, so I balanced it with scenery. It is also a nod to the writer's window: writers often keep their desk by a window and look out while they write.",
              },
            ],
          },
        ],
      },
      {
        heading: "Screens",
        images: [
          {
            src: "/works/terbit/landing-one-article.webp",
            alt: "The Satu naskah section: one article turned into three Instagram carousels in different brand styles",
            priority: "primary",
          },
          {
            src: "/works/terbit/landing-schedule.webp",
            alt: "The Jadwal section: a monthly Instagram posting calendar with scheduled carousels",
            priority: "primary",
          },
          {
            src: "/works/terbit/auth-login.webp",
            alt: "The Terbit sign-in page: a frosted card over a painted sunlit meadow",
            priority: "secondary",
          },
          {
            src: "/works/terbit/auth-register.webp",
            alt: "The Terbit sign-up page: a frosted card over the same painted meadow",
            priority: "secondary",
          },
        ],
      },
    ],
    role: "Frontend, Design",
    year: 2026,
    liveSite: { status: "live", href: "https://terbit.techovalabs.com" },
    stack: ["Next.js", "Tailwind CSS", "GSAP", "Lenis", "next-intl"],
  },
  {
    id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
    slug: "gaiana",
    title: "Gaiana",
    summary:
      "Dress rental and sale storefront in Surabaya. Designed and built end to end, from catalogue to checkout to operations.",
    coverPath: "/works/gaiana/cover.webp",
    coverVideoPath: "/works/gaiana/cover.webm",
    publishedAt: "2026-10-12",
    sections: [
      {
        heading: "Overview",
        body: "Gaiana rents and sells occasion dresses. I designed and built the storefront and the back-office behind it through Quanta Labs, the studio I co-founded. It launched in October 2026 after five months of work, replacing a business that ran on Excel and Google Drive.",
        images: [
          {
            src: "/works/gaiana/home.webp",
            alt: "Gaiana home page with a full-bleed editorial hero",
          },
        ],
      },
      {
        heading: "Designed for the customer",
        body: "Renting a dress is a date problem as much as a shopping one. Customers filter by rental date, size, colour, price, occasion, length and neckline, and the size filter works from their own measurements.",
        images: [
          {
            src: "/works/gaiana/filters.webp",
            alt: "Gaiana catalogue with the filter panel open",
          },
        ],
        imageSide: "left",
      },
      {
        heading: "One dress, one calendar",
        body: "I wanted the calendar to ask one question: when is your event? Everything else about a rental is worked out from that date, so the customer never has to plan around it, and taken dates are blocked before they choose. One rule sits behind it, so the product page, checkout and the back-office always agree.",
        images: [
          {
            src: "/works/gaiana/calendar.webp",
            alt: "Gaiana product page calendar showing arrival, event day and return",
          },
        ],
      },
      {
        heading: "How it was built",
        body: "I work with AI agents, and I don't ship slop. Each feature went from questioning to prototype to spec to tested code, with the decisions written down along the way. The goal is a product nobody would guess was built that way.",
      },
      {
        heading: "Behind the scenes",
        figures: [
          {
            kind: "decisions",
            items: [
              {
                decision: "Ask for one event date, not a rental period",
                why: "A customer knows the day they need the dress, not the logistics around it. Working everything else out from that one date keeps booking simple for them and leaves a single rule to keep right across the system.",
              },
              {
                decision: "Show a design first, then its size and copy",
                why: "The business kept one row for every physical garment, so the catalogue would have repeated a dress once per copy in stock. Customers choose a design, then its size and copy, and moving the data across also gave the catalogue its filters.",
              },
              {
                decision: "Let the team compose the homepage themselves",
                why: "A rental shop changes its front window often: a new collection, a season, a promotion. The team rearranges the homepage, layout included, without needing a developer.",
              },
              {
                decision: "Set an elegant visual direction",
                why: "I chose elegance for the store and looked to fashion houses for how to carry it. Kindred of Ireland shaped the story-led sections and the product grid. Brunello Cucinelli's earlier, minimal shop set the restraint: generous whitespace and a quiet header and navigation.",
              },
            ],
          },
        ],
      },
      {
        heading: "Screens",
        images: [
          {
            src: "/works/gaiana/catalogue.webp",
            alt: "Gaiana catalogue with search and sorting",
            priority: "primary",
          },
          {
            src: "/works/gaiana/product.webp",
            alt: "Gaiana product page with gallery, colour, size and measurements",
            priority: "secondary",
          },
          {
            src: "/works/gaiana/how-to-rent.webp",
            alt: "Gaiana How to Rent page explaining the six rental steps",
            priority: "secondary",
          },
          {
            src: "/works/gaiana/home-id.webp",
            alt: "Gaiana home page in Indonesian",
            priority: "primary",
          },
        ],
      },
    ],
    role: "Fullstack, Design",
    year: 2026,
    liveSite: { status: "live", href: "https://gaiana.id" },
    stack: [
      "Next.js",
      "shadcn/ui",
      "Prisma",
      "tRPC",
      "PostgreSQL",
      "GSAP",
      "Nuqs",
      "Zod",
      "Claude",
    ],
  },
  {
    id: "dddddddd-dddd-4ddd-8ddd-dddddddddddd",
    slug: "wilmots",
    title: "Wilmot's Warehouse",
    summary:
      "Unofficial promotional landing page for the co-op board game Wilmot's Warehouse, where the visitor learns the rules by playing.",
    coverPath: "/works/wilmots/cover.png",
    coverVideoPath: "/works/wilmots/cover.webm",
    publishedAt: "2026-08-03",
    sections: [
      {
        heading: "Overview",
        body: "Wilmot's Warehouse is a co-op board game where players stock a warehouse together and have to remember where everything went. I built the hero, the how-to-play tutorial, the navigation and the kit section of an unofficial landing page for it, and Fernando Manuel built the footer, the player quotes and the gallery. Two weeks from first commit to finished page. The game, its artwork and its copy belong to its creators and publisher.",
        images: [
          { src: "/works/wilmots/cover.png", alt: "Wilmot's Warehouse cover" },
        ],
      },
      {
        heading: "The hero is the product",
        body: "The page opens on a live grid of the game's product tiles instead of a headline. It follows the pointer on a mouse and works out its own size for every screen, so the first thing a visitor sees and touches is the thing being sold.",
        images: [
          {
            src: "/works/wilmots/hero.webp",
            alt: "Wilmot's Warehouse hero: a dark warehouse grid of face-down product tiles above the title and an Order now button",
          },
        ],
      },
      {
        heading: "Learn by playing",
        body: "Rules are hard to read and easy to play, so the how-to-play section is a small board instead of a rulebook. The visitor drags a customer card onto the right tile, the score moves, and speech bubbles explain each step as they scroll. I rebuilt it from a static first draft into the playable board in a single day.",
        figures: [
          {
            kind: "flow",
            title: "The tutorial, one step per screen",
            steps: [
              { title: "Draw & place" },
              { title: "Discuss & strategise" },
              { title: "Open the next day" },
              { title: "Repeat until empty" },
              { title: "Start the timer" },
              { title: "Calculate score" },
            ],
          },
        ],
        images: [
          {
            src: "/works/wilmots/tutorial-score.webp",
            alt: "The how-to-play board at the scoring step, with four product tiles each marked +10s",
          },
        ],
        imageSide: "left",
      },
      {
        heading: "Motion approach",
        body: "Smooth scrolling runs through Lenis on GSAP's clock, so scroll-linked motion and the tutorial steps share one timeline. Scrolling locks while the menu or a sheet is open, and the description section respects reduced-motion settings.",
        images: [
          {
            src: "/works/wilmots/description.webp",
            alt: "The description section mid-scroll, its words lighting up one by one over the tile grid",
          },
        ],
      },
      {
        heading: "Two people, one page",
        body: "Fernando Manuel and I brainstormed the page together, then split it by section. He is creative, open-minded and eager to learn new things, and the background music, switched on from the bottom-right corner, was his idea. On the last day I moved both halves into one structure, with each section's copy in its own typed file, so the finished code reads as one project rather than two.",
        figures: [
          {
            kind: "ownership",
            title: "Who built which section, top to bottom",
            otherLabel: "Fernando Manuel",
            parts: [
              { label: "Navigation and menu", owner: "me" },
              { label: "Hero tile grid", owner: "me" },
              { label: "Description", owner: "me" },
              { label: "What you get", owner: "me" },
              { label: "How to play", owner: "me" },
              { label: "Gallery", owner: "other" },
              { label: "Player quotes", owner: "other" },
              { label: "Footer conveyor", owner: "other" },
            ],
          },
        ],
      },
      {
        heading: "Behind the scenes",
        figures: [
          {
            kind: "decisions",
            items: [
              {
                decision: "Let visitors play the game before they buy it",
                why: "People choosing a board game look for reviews and play-throughs before they commit. A playable board lets them try it first-hand on the page, so the page does the job a review would instead of describing rules they still have to imagine.",
              },
              {
                decision: "Split the page by section, not by task",
                why: "Giving each of us whole sections made the work easy to divide and to merge back together. Fernando was still in college, so owning complete sections also let me mentor him through his while building mine.",
              },
            ],
          },
        ],
      },
      {
        heading: "Screens",
        images: [
          {
            src: "/works/wilmots/how-to-play.webp",
            alt: "How to play intro: the four product tiles, four customer cards and one rule card the tutorial uses",
            priority: "primary",
          },
          {
            src: "/works/wilmots/what-you-get.webp",
            alt: "What you get: the warehouse board, product tiles, customer cards, idea cards and rulebook in a bento grid",
            priority: "tertiary",
          },
          {
            src: "/works/wilmots/navigation.webp",
            alt: "The navigation overlay with the game box photo, section links, creators and publisher",
            priority: "tertiary",
          },
          {
            src: "/works/wilmots/gallery.webp",
            alt: "On the table: gallery of the game box and tiles in play, built by Fernando Manuel",
            priority: "tertiary",
          },
        ],
      },
    ],
    role: "Frontend, Design",
    year: 2026,
    liveSite: {
      status: "live",
      href: "https://wilmots-warehouse-landing.vercel.app/",
    },
    github: {
      status: "live",
      href: "https://github.com/WeCipta/Wilmots-warehouse-landing",
    },
    stack: ["Next.js", "GSAP", "Lenis", "dnd-kit", "Tailwind CSS"],
  },
  {
    id: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
    slug: "morfolabs",
    title: "Morfolabs",
    summary:
      "Marketing site for a blockchain consulting and marketing agency in Indonesia.",
    coverPath: "/works/morfolabs/cover.webp",
    coverVideoPath: "/works/morfolabs/cover.webm",
    publishedAt: "2026-06-11",
    sections: [
      {
        heading: "Overview",
        body: "Morfolabs is a blockchain consulting and marketing agency in Indonesia. The owner asked me to redesign its site, an older WordPress site made by an outsourced team. I designed and built the new one on my own, with a CMS the team can edit without a developer, plus illustrations and motion. I built it with an AI coding workflow, writing a plan and a spec for the animation work before the code.",
        images: [
          {
            src: "/works/morfolabs/hero.webp",
            alt: "Morfolabs home page with the outlined FIRM wordmark under the headline",
          },
        ],
      },
      {
        heading: "Motion with a purpose",
        body: "The hero and the logo marquee move with the scroll, and a three.js grid distortion gives the visuals depth.",
        images: [
          {
            src: "/works/morfolabs/exchanges.webp",
            alt: "Morfolabs logo marquee of exchanges and aggregators above the services section",
          },
        ],
        imageSide: "left",
      },
      {
        heading: "From code to CMS in six days",
        body: "I first gathered every line of copy into one place in code, then moved it into Payload CMS running inside the same Next.js app: nine collections and thirteen globals, with fields editors understand, such as an icon name, a button style and whether a link opens in a new tab. A seed script and a media migration carried the content across, and media is served from a CDN.",
        images: [
          {
            src: "/works/morfolabs/services.webp",
            alt: "Morfolabs services cards for marketing, listing and market management",
          },
        ],
      },
      {
        heading: "Readable by people and machines",
        body: "An accessibility pass, a sitemap, FAQ structured data and an llms.txt, so the site works for keyboard and screen-reader users and is easy for search engines and AI tools to read.",
        images: [
          {
            src: "/works/morfolabs/faq.webp",
            alt: "Morfolabs frequently asked questions",
          },
        ],
        imageSide: "left",
      },
      {
        heading: "Behind the scenes",
        figures: [
          {
            kind: "decisions",
            items: [
              {
                decision: "Give the team a CMS, not only a redesign",
                why: "The owner asked for a new look. Morfolabs kept having content to change and add, and on the old WordPress site every change needed a developer, so I added a CMS, along with the illustrations and the motion, without being asked.",
              },
              {
                decision: "Run Payload inside the same Next.js app",
                why: "One app and one deploy, with the admin living next to the site it edits. I tried Strapi first and dropped it the same day.",
              },
              {
                decision:
                  "Move the copy into code before moving it into the CMS",
                why: "Gathering every line into typed files kept the site working during the move. The types became the CMS schemas and the copy became the seed data, so everything moved across in six days.",
              },
              {
                decision: "Drop my own sideways scroll for services",
                why: "I first built services as a horizontal scroll. The owner pointed out that visitors could only see one service at a time, so I rebuilt it to show most of them in a single scroll. People comparing services need to scan them, not watch them go by.",
              },
            ],
          },
        ],
      },
      {
        heading: "Screens",
        images: [
          {
            src: "/works/morfolabs/dashboard.webp",
            alt: "Morfolabs compliance dashboard preview with market depth and volume charts",
            priority: "primary",
          },
          {
            src: "/works/morfolabs/use-cases.webp",
            alt: "Morfolabs use cases tabs for different project situations",
            priority: "secondary",
          },
          {
            src: "/works/morfolabs/proof.webp",
            alt: "Morfolabs results in numbers above blurred client logos",
            priority: "secondary",
          },
          {
            src: "/works/morfolabs/about.webp",
            alt: "Morfolabs about page with its mission and values",
            priority: "secondary",
          },
          {
            src: "/works/morfolabs/about-stats.webp",
            alt: "Morfolabs about page figures and closing call to action",
            priority: "secondary",
          },
          {
            src: "/works/morfolabs/get-started.webp",
            alt: "Morfolabs project enquiry form on a green gradient",
            priority: "secondary",
          },
          {
            src: "/works/morfolabs/footer.webp",
            alt: "Morfolabs footer with the oversized wordmark",
            priority: "secondary",
          },
        ],
      },
    ],
    role: "Frontend, Design",
    year: 2026,
    liveSite: { status: "live", href: "https://morfolabs.io" },
    stack: [
      "Next.js",
      "Payload CMS",
      "Mantine",
      "GSAP",
      "Lenis",
      "Three.js",
      "Nuqs",
    ],
  },
  {
    id: "99999999-9999-4999-8999-999999999999",
    slug: "rallyr",
    title: "Rallyr",
    summary:
      "Quest platform where web3 communities reward members for taking part, and pay them in a way that can be verified. Front end and UI/UX, through Morfolabs. Shown as a replica under NDA.",
    coverPath: "/works/rallyr/cover-list.webp",
    coverVideoPath: "/works/rallyr/cover-loop.webm",
    publishedAt: "2025-12-15",
    sections: [
      {
        heading: "Overview",
        body: "Rallyr is a quest platform for web3 communities. A community runs missions, sets of social and on-chain tasks; each submission is checked or queued for review, and winners are paid real tokens from an escrow pool. Through Morfolabs, I planned the front end, owned the UI/UX and built the member app, twice, over more than two years. What you see is a replica, not the real product: the work is under NDA, so the name Rallyr, the logo, colours and copy are all changed, and every screen is redrawn with invented data.",
        images: [
          {
            src: "/works/rallyr/mission-cards.webp",
            alt: "Three Rallyr mission cards with the prize, XP, number of steps and the community running each, redrawn with invented data under NDA",
          },
        ],
      },
      {
        heading: "Communities, not campaigns",
        body: "Before we built anything, I went through QuestN and Galxe, the platforms communities already used, and told the team what to take and what to do differently. We kept missions as sets of tasks, XP and leaderboards. Galxe is built around one-off campaigns; I pointed that out, and together we put the community first instead, so each one has its own page with its members, leaderboard and missions. Prizes became real tokens rather than points or raffles.",
        images: [
          {
            src: "/works/rallyr/community-cards.webp",
            alt: "Three Rallyr community cards with members and missions, redrawn with invented data under NDA",
          },
        ],
        imageSide: "left",
      },
      {
        heading: "A payout people can follow",
        body: "Paying winners from the escrow pool takes more than one wallet signature, and the community admins doing it were often new to crypto. I split the payout and the claim into numbered steps that show where you are and what comes next, with a way to reconnect, with the same wallet or another, if it drops halfway. I came to the project with no web3 experience, and this is the part I'm proudest of.",
        images: [
          {
            src: "/works/rallyr/mission-prizes.webp",
            alt: "A Rallyr mission's prize panel with spots left, the token prize and XP, redrawn with invented data under NDA",
          },
        ],
      },
      {
        heading: "A small team, one way of building",
        body: "I planned the build and owned the UI/UX. A Morfolabs backend engineer built the API; two outsourced developers built parts of the integration and admin under my plan and review. When the owner wanted a new look, the team rebuilt the app on current libraries, and I designed the second version straight in code. The owner kept every implementation we shipped.",
        images: [
          {
            src: "/works/rallyr/mission-steps.webp",
            alt: "A Rallyr mission with its five steps and the XP each one earns, redrawn with invented data under NDA",
          },
        ],
        imageSide: "left",
      },
      {
        heading: "Behind the scenes",
        figures: [
          {
            kind: "decisions",
            items: [
              {
                decision: "Keep members signed in when the page reloads",
                why: "In the second version people kept getting signed out on reload, and several smaller fixes didn't hold. Changing what decides who is signed in ended it; it was the hardest problem of the rebuild.",
              },
              {
                decision: "Ask the API to say which field an error belongs to",
                why: "I agreed a fixed list of error causes with the backend engineer and proposed that each error also name its field. The layer between the app and the API maps them onto the form, so an error shows under the right input on every screen, whoever built it.",
              },
              {
                decision:
                  "One template, and small written-out tasks for outsourced developers",
                why: "I built a shared template with a code style guide and snippets, and handed out small pieces of work with the steps written down. With little left to invent, mistakes dropped and review could focus on the logic.",
              },
              {
                decision: "Speed first, even with less rendered on the server",
                why: "Pages froze on navigation while the server waited on the API before rendering. I timed it over repeated refreshes, then dropped the server prefetches on those pages and accepted less server-rendered content.",
              },
            ],
          },
        ],
      },
      {
        heading: "What I'd do differently",
        body: "I built features and left most of the testing to others, and the front end has no tests of its own; I'd test my own work. And we never recorded how many communities and members used it, so I can't show the outcome in numbers.",
      },
    ],
    role: "Frontend, Product, Design",
    year: 2025,
    stack: [
      "Next.js",
      "tRPC",
      "TanStack Query",
      "Mantine",
      "Zod",
      "wagmi",
      "Reown",
    ],
  },
  {
    id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
    slug: "abi",
    title: "Asosiasi Blockchain Indonesia",
    summary:
      "Landing site and reporting portal for a non-profit blockchain industry association in Indonesia.",
    coverPath: "/works/abi/cover.webp",
    coverVideoPath: "/works/abi/cover.webm",
    publishedAt: "2025-12-01",
    sections: [
      {
        heading: "Overview",
        body: "Asosiasi Blockchain Indonesia (ABI) is a non-profit that brings blockchain companies and people across Indonesia together. Through Morfolabs, I built the front end of two products for it: the association's bilingual landing site, and a reporting portal where people file and follow complaints about crypto services. Team of two: I did the front end of both, admin screens included, and Awank Kaley built the backend. I have had no access to the portal since handoff.",
        images: [
          {
            src: "/works/abi/hero.webp",
            alt: "Asosiasi Blockchain Indonesia home page with the WebGL gradient behind the headline",
          },
        ],
      },
      {
        heading: "A site the association can edit",
        body: "Members, partners, boards, events, news and a dictionary of blockchain terms started out as lists in code. I moved them into a Sanity CMS with migration scripts in about a week, with English and Indonesian side by side in every field, so the staff keep the site current without a developer. The language lives in the URL and the site remembers the visitor's choice. A WebGL gradient and smooth scrolling share one animation loop behind it all.",
        images: [
          {
            src: "/works/abi/hero-id.webp",
            alt: "Asosiasi Blockchain Indonesia home page in Indonesian",
          },
        ],
        imageSide: "left",
      },
      {
        heading: "A complaint, step by step",
        body: "A user signs in with email, Google or a one-time code, with optional two-factor authentication, reads a risk disclaimer, files the complaint in two steps with attachments and confirms it with a code. They then follow it on a timeline as it is handled, while admins work the same tickets from screens shaped by their role.",
        figures: [
          {
            kind: "flow",
            title: "Filing a complaint",
            steps: [
              {
                title: "Sign in",
                detail:
                  "Email, Google or a one-time code, with optional two-factor.",
              },
              { title: "Read the risk disclaimer" },
              {
                title: "File in two steps",
                detail: "What happened, then the evidence as attachments.",
              },
              { title: "Confirm with a code" },
              {
                title: "Follow it on a timeline",
                detail: "Admins work the same ticket from their own screens.",
              },
            ],
          },
        ],
      },
      {
        heading: "Screens",
        images: [
          {
            src: "/works/abi/vision-mission.webp",
            alt: "Asosiasi Blockchain Indonesia vision and mission section",
            priority: "primary",
          },
          {
            src: "/works/abi/members.webp",
            alt: "Asosiasi Blockchain Indonesia member logo grid",
            priority: "secondary",
          },
          {
            src: "/works/abi/partners.webp",
            alt: "Asosiasi Blockchain Indonesia partner logo grid",
            priority: "secondary",
          },
          {
            src: "/works/abi/government-partners.webp",
            alt: "Asosiasi Blockchain Indonesia government partner logo grid",
            priority: "secondary",
          },
          {
            src: "/works/abi/dictionary.webp",
            alt: "Asosiasi Blockchain Indonesia legal dictionary of laws and regulations",
            priority: "secondary",
          },
          {
            src: "/works/abi/important-files.webp",
            alt: "Asosiasi Blockchain Indonesia important files with report covers",
            priority: "secondary",
          },
          {
            src: "/works/abi/code-of-ethics.webp",
            alt: "Asosiasi Blockchain Indonesia code of ethics call to action",
            priority: "secondary",
          },
          {
            src: "/works/abi/boards.webp",
            alt: "Asosiasi Blockchain Indonesia boards and councils with the executives",
            priority: "primary",
          },
          {
            src: "/works/abi/events-grid.webp",
            alt: "Asosiasi Blockchain Indonesia home page events grid",
            priority: "secondary",
          },
          {
            src: "/works/abi/events.webp",
            alt: "Asosiasi Blockchain Indonesia events page in Indonesian",
            priority: "secondary",
          },
          {
            src: "/works/abi/event-detail.webp",
            alt: "Asosiasi Blockchain Indonesia event article for the 2026 conference",
            priority: "secondary",
          },
          {
            src: "/works/abi/take-part.webp",
            alt: "Asosiasi Blockchain Indonesia call to take part in national blockchain initiatives",
            priority: "secondary",
          },
        ],
      },
    ],
    role: "Frontend, Design",
    year: 2025,
    liveSite: { status: "live", href: "https://asosiasiblockchain.co.id" },
    stack: [
      "Next.js",
      "Mantine",
      "Sanity",
      "TanStack Query",
      "Nuqs",
      "Zod",
      "Lenis",
      "WebGL",
    ],
  },
  {
    id: "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee",
    slug: "elevate",
    title: "Elevate Former",
    summary:
      "Booking site for a Slow Resistance Training studio. Full feature ownership, client gave complete trust on scope.",
    coverPath: "/works/elevate/cover.webp",
    coverVideoPath: "/works/elevate/cover.webm",
    publishedAt: "2025-04-21",
    sections: [
      {
        heading: "Overview",
        body: "Elevate Former is a Slow Resistance Training (SRT) fitness studio. Through Morfolabs, I built the front end of its landing page and members' booking app: a timetable, class packages, reservations, payment and an account area. The client trusted me with feature decisions, not only structure and layout. Awank Kaley built the backend API, and I put a typed tRPC layer on top of TanStack Query in front of it. I also reviewed the quality of the outsourced admin panel. The logo was by an external designer.",
        images: [
          {
            src: "/works/elevate/hero.webp",
            alt: "Elevate Former home page with the studio video under the headline",
          },
        ],
      },
      {
        heading: "Book, pay, come back",
        body: "A member browses the timetable, picks a session, buys or uses a package and pays. The booking in progress is kept on the device, so after the payment page they land back on a reservation that carries on where they left it. Reservations can be cancelled or reviewed afterwards, and transactions and the profile sit in the same account.",
        figures: [
          {
            kind: "flow",
            title: "A booking, start to finish",
            steps: [
              { title: "Browse the timetable" },
              { title: "Pick a session" },
              { title: "Buy or use a package" },
              { title: "Pay on the payment page" },
              { title: "Back to the reservation" },
            ],
            loop: "The booking in progress survives the payment redirect",
          },
        ],
        images: [
          {
            src: "/works/elevate/schedule.webp",
            alt: "Elevate Former schedule listing sessions by day with filters",
          },
        ],
      },
      {
        heading: "Phones first",
        body: "Timetable filters live in the URL, so a filtered view can be shared, sign-in slides up as a sheet on phones, and smooth scrolling switches off on small screens. Halfway through the build I moved all data fetching onto tRPC in a single day, which ended a sign-in bug weeks of fixes hadn't.",
        images: [
          {
            src: "/works/elevate/classes.webp",
            alt: "Elevate Former classes page with search, level and category filters",
          },
        ],
        imageSide: "left",
      },
      {
        heading: "Screens",
        images: [
          {
            src: "/works/elevate/studio.webp",
            alt: "Elevate Former home page section on the studio space",
            priority: "primary",
          },
          {
            src: "/works/elevate/class-detail.webp",
            alt: "Elevate Former class page for Megaformer Basics",
            priority: "secondary",
          },
          {
            src: "/works/elevate/package-checkout.webp",
            alt: "Elevate Former package page with quantity and total",
            priority: "secondary",
          },
          {
            src: "/works/elevate/classes-carousel.webp",
            alt: "Elevate Former home page carousel of classes",
            priority: "secondary",
          },
          {
            src: "/works/elevate/packages-list.webp",
            alt: "Elevate Former home page list of packages with prices",
            priority: "secondary",
          },
          {
            src: "/works/elevate/packages.webp",
            alt: "Elevate Former packages page with filters",
            priority: "tertiary",
          },
          {
            src: "/works/elevate/sign-in.webp",
            alt: "Elevate Former sign-in page",
            priority: "tertiary",
          },
          {
            src: "/works/elevate/contact.webp",
            alt: "Elevate Former contact page with form and map",
            priority: "tertiary",
          },
        ],
      },
    ],
    role: "Frontend, Design",
    year: 2025,
    liveSite: { status: "live", href: "https://elevate-former.vercel.app/" },
    stack: ["Next.js", "Mantine", "tRPC", "TanStack Query", "Nuqs", "Zod"],
  },
] as const

export const RESUME_FILE = {
  href: "/resume/Yosua-Yuwono-CV.pdf",
  legacyHref: "/resume/yosua-yuwono-resume.pdf",
  label: "Download CV",
} as const

export const FOOTER_COPYRIGHT_NAME = SITE_NAME
