// invented, like every Rallyr screen on this site

export type MissionStatus = "Live" | "Starts soon" | "Ended"

export type Community = { name: string; topic: string; tint: string }

export type Mission = {
  title: string
  pick: string
  payout: string
  status: MissionStatus
  prize: string
  xp: number
  steps: number
  joined: number
  community: Community
}

const KITEBROOK: Community = {
  name: "Kitebrook",
  topic: "Gaming",
  tint: "#4ade80",
}
const PIXEL_HARBOR: Community = {
  name: "Pixel Harbor",
  topic: "Art",
  tint: "#a3e635",
}
const LUMENFOLD: Community = {
  name: "Lumenfold",
  topic: "Education",
  tint: "#34d399",
}

export const MISSIONS: readonly Mission[] = [
  {
    title: "First steps",
    pick: "Fastest finishers",
    payout: "Paid on-chain",
    status: "Live",
    prize: "1,000 tokens",
    xp: 250,
    steps: 5,
    joined: 1400,
    community: KITEBROOK,
  },
  {
    title: "Weekly build challenge",
    pick: "Random pick",
    payout: "Paid off-chain",
    status: "Live",
    prize: "1,250 tokens",
    xp: 500,
    steps: 4,
    joined: 1260,
    community: KITEBROOK,
  },
  {
    title: "Palette swap",
    pick: "Fastest finishers",
    payout: "Paid on-chain",
    status: "Starts soon",
    prize: "1,500 tokens",
    xp: 300,
    steps: 3,
    joined: 0,
    community: PIXEL_HARBOR,
  },
  {
    title: "Wallet safety 101",
    pick: "Fastest finishers",
    payout: "Paid off-chain",
    status: "Live",
    prize: "800 tokens",
    xp: 150,
    steps: 5,
    joined: 980,
    community: LUMENFOLD,
  },
  {
    title: "Sprite of the week",
    pick: "Random pick",
    payout: "Paid on-chain",
    status: "Live",
    prize: "600 tokens",
    xp: 200,
    steps: 3,
    joined: 740,
    community: PIXEL_HARBOR,
  },
  {
    title: "Self-custody quiz",
    pick: "Fastest finishers",
    payout: "Paid on-chain",
    status: "Ended",
    prize: "500 tokens",
    xp: 100,
    steps: 4,
    joined: 2110,
    community: LUMENFOLD,
  },
  {
    title: "Ship a jam game",
    pick: "Random pick",
    payout: "Paid on-chain",
    status: "Starts soon",
    prize: "2,000 tokens",
    xp: 600,
    steps: 6,
    joined: 0,
    community: KITEBROOK,
  },
  {
    title: "Critique three pieces",
    pick: "Fastest finishers",
    payout: "Paid off-chain",
    status: "Live",
    prize: "400 tokens",
    xp: 120,
    steps: 3,
    joined: 530,
    community: PIXEL_HARBOR,
  },
]

export const FILTERS = ["All", "Live", "Starts soon", "Ended"] as const

export const NAV = ["Communities", "Missions", "Leaderboard"] as const

export const NDA_NOTE =
  "Replica under NDA: name, logo, colours, copy and data changed"
