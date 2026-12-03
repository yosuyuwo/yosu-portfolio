export type InspirationSite = {
  name: string
  href: string
  use: string
}

export type InspirationGroup = {
  id: string
  title: string
  sites: readonly InspirationSite[]
}

export const INSPIRATION_GROUPS: readonly InspirationGroup[] = [
  {
    id: "pages",
    title: "Whole pages",
    sites: [
      {
        name: "Awwwards",
        href: "https://www.awwwards.com",
        use: "Award-winning sites, filter by category",
      },
      {
        name: "Godly",
        href: "https://godly.website",
        use: "Bold, animated sites",
      },
      {
        name: "SEESAW",
        href: "https://seesaw.website",
        use: "Curated sites, updated daily",
      },
      {
        name: "Land-book",
        href: "https://land-book.com",
        use: "Landing pages by industry",
      },
      {
        name: "Saaspo",
        href: "https://saaspo.com",
        use: "Software and startup pages",
      },
      {
        name: "Browsing Mode",
        href: "https://browsingmode.com",
        use: "Hand-picked sites and internet finds",
      },
      {
        name: "Unbound by default",
        href: "https://unboundbydefault.com",
        use: "Curated directory of remarkable sites",
      },
      {
        name: "Minimal Gallery",
        href: "https://minimal.gallery",
        use: "Clean, minimal sites, new ones daily",
      },
    ],
  },
  {
    id: "sections",
    title: "One section at a time",
    sites: [
      {
        name: "Hero Gallery",
        href: "https://hero.gallery",
        use: "Hero sections",
      },
      {
        name: "Unsection",
        href: "https://unsection.com",
        use: "Sections by type: pricing, testimonials, FAQ",
      },
      {
        name: "CTA Gallery",
        href: "https://cta.gallery",
        use: "Call-to-action sections",
      },
      {
        name: "Footer",
        href: "https://footer.design",
        use: "Footers",
      },
    ],
  },
  {
    id: "colour-type",
    title: "Colour and fonts",
    sites: [
      {
        name: "Coolors",
        href: "https://coolors.co",
        use: "Generate and browse colour palettes",
      },
      {
        name: "Google Fonts",
        href: "https://fonts.google.com",
        use: "Free fonts, with pairing suggestions",
      },
      {
        name: "Fontshare",
        href: "https://www.fontshare.com",
        use: "Free quality fonts from Indian Type Foundry",
      },
    ],
  },
]
