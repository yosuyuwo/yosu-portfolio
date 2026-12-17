import { mkdir } from "node:fs/promises"
import path from "node:path"

import {
  Document,
  Font,
  Image,
  Link,
  Page,
  Path,
  StyleSheet,
  Svg,
  Text,
  View,
  renderToFile,
} from "@react-pdf/renderer"
import sharp from "sharp"

import { PDF_COLORS, PDF_FONTS } from "@/lib/resume/pdf-theme"
import { registerResumeFonts } from "@/lib/resume/register-fonts"
import {
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  EXPERIENCE,
  SITE_DOMAIN_URL,
  SITE_LOCATION,
  SITE_NAME,
  SITE_SOCIALS,
  SKILL_GROUPS,
  WORKS,
} from "@/lib/site-content"

const OUTPUT_FILE = path.join(
  process.cwd(),
  "out",
  "Yosua-Yuwono-Portfolio.pdf"
)

const PAGE = { width: 960, height: 540 }
const MARGIN = 44
const SERIF = "Instrument Serif"
const PAPER = "#fbfaf7"
const INK = PDF_COLORS.ink
const MUTED = PDF_COLORS.inkMuted
const SUBTLE = PDF_COLORS.inkSubtle
const BRAND = PDF_COLORS.brand

const CONTENT_WIDTH = PAGE.width - MARGIN * 2
const SHOT_GAP = 16
const SHOT_WIDTH = (CONTENT_WIDTH - SHOT_GAP) / 2
const SHOT_HEIGHT = Math.round((SHOT_WIDTH * 9) / 16)
const SHOT_TOP = PAGE.height - SHOT_HEIGHT
const FACTS_LEFT = 640
const BAND_HEIGHT = 150
const COVER_PHOTO = { left: 540, width: PAGE.width - 540, height: PAGE.height }
const LOGO_RATIO = 45 / 54

type ImageSource = { data: Buffer; format: "jpg" | "png" }

async function loadScreenshot(publicPath: string): Promise<ImageSource> {
  const data = await sharp(path.join(process.cwd(), "public", publicPath))
    .resize({ width: 1500, withoutEnlargement: true })
    .flatten({ background: "#ffffff" })
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer()
  return { data, format: "jpg" }
}

async function loadPortrait(publicPath: string): Promise<ImageSource> {
  const data = await sharp(path.join(process.cwd(), "public", publicPath))
    .resize({ width: COVER_PHOTO.width * 2 })
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer()
  return { data, format: "jpg" }
}

function registerSerif() {
  const dir = path.join(
    process.cwd(),
    "node_modules/@fontsource/instrument-serif/files"
  )
  Font.register({
    family: SERIF,
    fonts: [
      {
        src: path.join(dir, "instrument-serif-latin-400-normal.woff"),
        fontWeight: 400,
      },
      {
        src: path.join(dir, "instrument-serif-latin-400-italic.woff"),
        fontWeight: 400,
        fontStyle: "italic",
      },
    ],
  })
}

const styles = StyleSheet.create({
  page: {
    fontFamily: PDF_FONTS.sans,
    fontSize: 10.5,
    lineHeight: 1.45,
    color: MUTED,
    backgroundColor: PAPER,
  },

  header: {
    position: "absolute",
    top: 20,
    left: MARGIN,
    right: MARGIN,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerName: { flexDirection: "row", alignItems: "center" },
  headerText: { fontSize: 9, color: MUTED, marginLeft: 7 },

  projectTitle: {
    position: "absolute",
    left: MARGIN,
    top: 38,
    fontFamily: SERIF,
    fontSize: 72,
    lineHeight: 1,
    letterSpacing: -1,
    color: INK,
  },
  projectText: {
    position: "absolute",
    left: MARGIN,
    top: 125,
    width: 540,
  },
  summary: { fontSize: 13, lineHeight: 1.4, color: INK },
  bulletRow: { flexDirection: "row", marginTop: 6 },
  bulletMark: { width: 12, color: BRAND },
  bulletText: { flex: 1 },

  facts: {
    position: "absolute",
    left: FACTS_LEFT,
    top: 56,
    right: MARGIN,
  },
  factRow: { flexDirection: "row", marginBottom: 9 },
  factKey: { width: 52, color: SUBTLE },
  factValue: { flex: 1, color: INK, fontWeight: 500 },
  link: { color: INK, textDecoration: "underline" },

  shot: {
    position: "absolute",
    top: SHOT_TOP,
    width: SHOT_WIDTH,
    height: SHOT_HEIGHT,
    objectFit: "cover",
  },
  caption: {
    position: "absolute",
    top: SHOT_TOP - 17,
    fontSize: 9,
    color: MUTED,
  },

  experienceTitle: {
    position: "absolute",
    left: MARGIN,
    top: 60,
    fontFamily: SERIF,
    fontSize: 120,
    lineHeight: 0.92,
    letterSpacing: -1.5,
    color: INK,
  },
  experienceList: {
    position: "absolute",
    left: FACTS_LEFT - 60,
    right: MARGIN,
    top: 70,
  },
  experienceRow: { flexDirection: "row", marginBottom: 24 },
  experienceYears: { width: 84, color: SUBTLE },
  experienceRole: { color: INK, fontWeight: 600, fontSize: 11.5 },
  experienceOrg: { color: MUTED },

  coverName: {
    position: "absolute",
    left: 44,
    fontFamily: SERIF,
    fontSize: 168,
    lineHeight: 1,
    letterSpacing: -2,
    color: PAPER,
  },
  coverRole: {
    position: "absolute",
    left: MARGIN,
    fontSize: 17,
    fontWeight: 500,
    color: PAPER,
  },
  coverIntro: {
    position: "absolute",
    left: MARGIN,
    width: 350,
    fontSize: 11.5,
    lineHeight: 1.5,
    color: PAPER,
    opacity: 0.92,
  },
  coverContact: {
    position: "absolute",
    left: MARGIN,
    bottom: 30,
    flexDirection: "row",
    fontSize: 10.5,
    color: PAPER,
  },
  coverLink: { color: PAPER, textDecoration: "underline", marginRight: 22 },

  closingTitle: {
    position: "absolute",
    left: MARGIN,
    top: 56,
    fontFamily: SERIF,
    fontSize: 96,
    lineHeight: 1,
    color: INK,
  },
  closingBody: {
    position: "absolute",
    left: MARGIN,
    top: 170,
    width: 400,
  },
  closingLead: { fontSize: 14, lineHeight: 1.45, color: INK },
  closingNote: { marginTop: 14, fontSize: 11 },
  toolsTitle: {
    fontFamily: SERIF,
    fontSize: 28,
    lineHeight: 1,
    color: INK,
  },
  skillRow: { flexDirection: "row", marginTop: 16 },
  skillName: { width: 104, fontWeight: 600, color: INK, fontSize: 11 },
  skillList: { flex: 1, fontSize: 11 },
  band: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: BAND_HEIGHT,
    backgroundColor: BRAND,
  },
  bandTitle: {
    position: "absolute",
    left: MARGIN,
    top: PAGE.height - BAND_HEIGHT + 26,
    fontFamily: SERIF,
    fontSize: 46,
    lineHeight: 1,
    color: PAPER,
  },
  bandEmail: {
    position: "absolute",
    left: MARGIN,
    top: PAGE.height - BAND_HEIGHT + 88,
    fontSize: 15,
    fontWeight: 500,
    color: PAPER,
    textDecoration: "underline",
  },
  bandLinks: {
    position: "absolute",
    left: 560,
    top: PAGE.height - BAND_HEIGHT + 40,
    width: 220,
    fontSize: 10.5,
    color: PAPER,
  },
  bandLink: { color: PAPER, textDecoration: "underline", marginTop: 4 },
})

function displayUrl(href: string): string {
  return href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
}

function LogoMark({ color, width }: { color: string; width: number }) {
  return (
    <Svg viewBox="0 0 54 45" style={{ width, height: width * LOGO_RATIO }}>
      <Path
        d="M25.088 44.672H15.296V27.2L0 0H10.88L20.48 17.792H20.608L29.824 0H40.384L25.088 27.136V44.672Z"
        fill={color}
      />
      <Path
        d="M38.088 44.672H28.296V27.2L13 0H23.88L33.48 17.792H33.608L42.824 0H53.384L38.088 27.136V44.672Z"
        fill={color}
      />
    </Svg>
  )
}

function RunningHeader() {
  return (
    <View style={styles.header}>
      <View style={styles.headerName}>
        <LogoMark color={INK} width={16} />
        <Text style={styles.headerText}>{SITE_NAME}</Text>
      </View>
      <Text style={{ ...styles.headerText, marginLeft: 0 }}>
        Frontend developer portfolio
      </Text>
    </View>
  )
}

type Fact = { label: string; value: string; href?: string }

type ProjectPage = {
  title: string
  summary: string
  points: readonly string[]
  facts: readonly Fact[]
  field: string
  main: { src: string; chip: string }
  inset: { src: string; chip: string }
}

function work(slug: string) {
  const found = WORKS.find((item) => item.slug === slug)
  if (!found) throw new Error(`Unknown work: ${slug}`)
  return found
}

function factsFor(slug: string): Fact[] {
  const item = work(slug)
  const facts: Fact[] = [
    { label: "Role", value: item.role },
    { label: "Year", value: String(item.year) },
    { label: "Stack", value: item.stack.join(", ") },
    ...("liveSite" in item
      ? [
          {
            label: "Live",
            value: displayUrl(item.liveSite.href),
            href: item.liveSite.href,
          },
        ]
      : []),
  ]
  const github = (item as { github?: { href: string } }).github
  if (github) {
    facts.push({
      label: "Code",
      value: "GitHub repository",
      href: github.href,
    })
  }
  return facts
}

const PROJECTS: readonly ProjectPage[] = [
  {
    title: "Gaiana",
    summary: work("gaiana").summary,
    points: [
      "Storefront and back-office built end to end, live five months after the first commit. It replaced a business run on Excel and Google Drive.",
      "The calendar asks one question: when is your event? Arrival and return follow from it, and taken dates are blocked before the customer chooses.",
      "Filters by date, size from the customer's own measurements, colour, price and occasion. About 2,500 tests behind it.",
    ],
    facts: factsFor("gaiana"),
    field: "#e3d3bd",
    main: { src: "/works/gaiana/home.webp", chip: "Home page" },
    inset: {
      src: "/works/gaiana/calendar.webp",
      chip: "Rental calendar, driven by one event date",
    },
  },
  {
    title: "Terbit",
    summary: work("terbit").summary,
    points: [
      "Landing page, logo and theme, plus the redesigned studio screens where teams write, edit and lay out what the AI produces.",
      "A scroll-driven video walks a visitor from pasting a link to a scheduled post, so the page shows the product instead of describing it.",
      "Light and dark themes both designed, with Indonesian copy limited to claims the product supports.",
    ],
    facts: factsFor("terbit"),
    field: "#cfe0ec",
    main: { src: "/works/terbit/landing-hero.webp", chip: "Landing hero" },
    inset: {
      src: "/works/terbit/landing-steps.webp",
      chip: "How it works, step by step",
    },
  },
  {
    title: "Morfolabs",
    summary: work("morfolabs").summary,
    points: [
      "Solo build: rebuilt the company site at the owner's request, replacing an outsourced WordPress build.",
      "Scroll-scrubbed motion with its own timeline per screen size, so it reads on a phone as well as a desktop.",
      "Copy moved into Payload CMS in the same Next.js app, so the team edits without a developer. Accessibility pass and structured data included.",
    ],
    facts: factsFor("morfolabs"),
    field: "#cdd5e8",
    main: { src: "/works/morfolabs/hero.webp", chip: "Home page" },
    inset: {
      src: "/works/morfolabs/services.webp",
      chip: "Services, editable from the CMS",
    },
  },
  {
    title: "Elevate Former",
    summary: work("elevate").summary,
    points: [
      "Landing page and members' booking app: timetable, class packages, reservations, payment and an account area.",
      "The client trusted me with feature decisions, not only structure and layout. A typed tRPC layer sits over TanStack Query in front of the backend API.",
      "The booking in progress survives the payment redirect, and timetable filters live in the URL so a filtered view can be shared.",
    ],
    facts: factsFor("elevate"),
    field: "#d9d6d0",
    main: {
      src: "/works/elevate/schedule.webp",
      chip: "Timetable with filters",
    },
    inset: {
      src: "/works/elevate/package-checkout.webp",
      chip: "Package checkout",
    },
  },
  {
    title: "ABI",
    summary:
      "Asosiasi Blockchain Indonesia: landing site and reporting portal for a non-profit blockchain industry association.",
    points: [
      "Front end of two products built through Morfolabs: a bilingual landing site and a reporting portal, admin screens included.",
      "Members, partners, boards, events and a dictionary of blockchain terms moved into a Sanity CMS, English and Indonesian side by side.",
      "A complaint goes from sign-in with optional two-factor, to a two-step filing with attachments, to a timeline that admins work from role-based screens.",
    ],
    facts: factsFor("abi"),
    field: "#d5e1fb",
    main: {
      src: "/works/abi/hero.webp",
      chip: "Landing site with a WebGL gradient",
    },
    inset: { src: "/works/abi/boards.webp", chip: "Boards and councils" },
  },
  {
    title: "Wilmot's Warehouse",
    summary: work("wilmots").summary,
    points: [
      "Built the hero, navigation, description, kit section and the playable how-to-play board. Two weeks from first commit to finished page.",
      "The hero is a live grid of product tiles that follows the pointer and sizes itself for every screen.",
      "Drag a customer card onto the right tile and the score moves. Scroll and motion share one GSAP clock.",
    ],
    facts: factsFor("wilmots"),
    field: "#eadfc0",
    main: { src: "/works/wilmots/hero.webp", chip: "Hero tile grid" },
    inset: {
      src: "/works/wilmots/tutorial-score.webp",
      chip: "The playable tutorial, at the scoring step",
    },
  },
]

function ShotCaption({ left, label }: { left: number; label: string }) {
  return <Text style={{ ...styles.caption, left }}>{label}</Text>
}

function ProjectPageView({
  project,
  main,
  inset,
}: {
  project: ProjectPage
  main: ImageSource
  inset: ImageSource
}) {
  const insetLeft = MARGIN + SHOT_WIDTH + SHOT_GAP

  return (
    <Page
      size={PAGE}
      style={{ ...styles.page, backgroundColor: project.field }}
    >
      <RunningHeader />

      <Text style={styles.projectTitle}>{project.title}</Text>

      <View style={styles.projectText}>
        <Text style={styles.summary}>{project.summary}</Text>
        <View style={{ marginTop: 8 }}>
          {project.points.map((point) => (
            <View key={point} style={styles.bulletRow}>
              <Text style={styles.bulletMark}>•</Text>
              <Text style={styles.bulletText}>{point}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.facts}>
        {project.facts.map((fact) => (
          <View key={fact.label} style={styles.factRow}>
            <Text style={styles.factKey}>{fact.label}</Text>
            <Text style={styles.factValue}>
              {fact.href ? (
                <Link src={fact.href} style={styles.link}>
                  {fact.value}
                </Link>
              ) : (
                fact.value
              )}
            </Text>
          </View>
        ))}
      </View>

      <Image src={main} style={{ ...styles.shot, left: MARGIN }} />
      <ShotCaption left={MARGIN} label={project.main.chip} />
      <Image src={inset} style={{ ...styles.shot, left: insetLeft }} />
      <ShotCaption left={insetLeft} label={project.inset.chip} />
    </Page>
  )
}

const COVER_INTRO =
  "I build web products from the first sketch to production: UX, UI design, React and Next.js frontends, and the APIs behind them."

function CoverPage({ portrait }: { portrait: ImageSource }) {
  const [givenName, familyName] = SITE_NAME.split(" ")

  return (
    <Page size={PAGE} style={{ ...styles.page, backgroundColor: BRAND }}>
      <Image
        src={portrait}
        style={{
          position: "absolute",
          left: COVER_PHOTO.left,
          top: 0,
          width: COVER_PHOTO.width,
          height: COVER_PHOTO.height,
          objectFit: "cover",
          objectPosition: "50% 0%",
        }}
      />

      <View style={{ position: "absolute", left: MARGIN, top: 34 }}>
        <LogoMark color={PAPER} width={34} />
      </View>

      <Text style={{ ...styles.coverName, top: 40 }}>{givenName}</Text>
      <Text style={{ ...styles.coverName, top: 184 }}>{familyName}</Text>

      <Text style={{ ...styles.coverRole, top: 372 }}>
        Frontend developer, product engineer
      </Text>
      <Text style={{ ...styles.coverIntro, top: 402 }}>{COVER_INTRO}</Text>

      <View style={styles.coverContact}>
        <Link src={CONTACT_MAILTO} style={styles.coverLink}>
          {CONTACT_EMAIL}
        </Link>
        <Link src={SITE_DOMAIN_URL} style={styles.coverLink}>
          {displayUrl(SITE_DOMAIN_URL)}
        </Link>
        <Text>{SITE_LOCATION}</Text>
      </View>
    </Page>
  )
}

function yearOf(date: string): string {
  return date.slice(0, 4)
}

function yearRange(start: string, end: string | null): string {
  if (!end) return `${yearOf(start)} / Now`
  return yearOf(start) === yearOf(end)
    ? yearOf(start)
    : `${yearOf(start)} / ${yearOf(end)}`
}

function ExperiencePage() {
  return (
    <Page size={PAGE} style={styles.page}>
      <RunningHeader />
      <Text style={styles.experienceTitle}>{"Where\nI've worked."}</Text>
      <View style={styles.experienceList}>
        {EXPERIENCE.map((role) => (
          <View key={role.id} style={styles.experienceRow}>
            <Text style={styles.experienceYears}>
              {yearRange(role.startDate, role.endDate)}
            </Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.experienceRole}>
                {role.role.replace(" → ", " to ")}
              </Text>
              <Text style={styles.experienceOrg}>{role.organization}</Text>
            </View>
          </View>
        ))}
      </View>
    </Page>
  )
}

const NDA_NOTE =
  "Most of the client work from my three years at Morfolabs is under NDA and not shown here. I'm happy to walk through it on a call without client names."

function ClosingPage() {
  const groups = SKILL_GROUPS.filter((group) =>
    ["Frontend", "Data & State", "Design & Tools", "Testing & Ops"].includes(
      group.name
    )
  )
  const profiles = SITE_SOCIALS.filter((social) =>
    ["github", "linkedin"].includes(social.id)
  )

  return (
    <Page size={PAGE} style={styles.page}>
      <RunningHeader />
      <Text style={styles.closingTitle}>How I work</Text>
      <View style={styles.closingBody}>
        <Text style={styles.closingLead}>
          Questions, prototype, spec, tested code, and every change reviewed by
          hand. I use AI agents daily to move fast and keep the quality up.
        </Text>
        <Text style={styles.closingNote}>{NDA_NOTE}</Text>
      </View>

      <View style={{ position: "absolute", top: 66, left: 500, right: MARGIN }}>
        <Text style={styles.toolsTitle}>Tools I reach for</Text>
        {groups.map((group) => (
          <View key={group.id} style={styles.skillRow}>
            <Text style={styles.skillName}>{group.name}</Text>
            <Text style={styles.skillList}>{group.skills.join(", ")}</Text>
          </View>
        ))}
      </View>

      <View style={styles.band} />
      <Text style={styles.bandTitle}>Let's talk</Text>
      <Link src={CONTACT_MAILTO} style={styles.bandEmail}>
        {CONTACT_EMAIL}
      </Link>
      <View
        style={{
          position: "absolute",
          right: MARGIN,
          top: PAGE.height - BAND_HEIGHT + 52,
        }}
      >
        <LogoMark color={PAPER} width={66} />
      </View>
      <View style={styles.bandLinks}>
        {profiles.map((social) => (
          <Link key={social.id} src={social.href} style={styles.bandLink}>
            {displayUrl(social.href)}
          </Link>
        ))}
        <Link src={SITE_DOMAIN_URL} style={styles.bandLink}>
          {displayUrl(SITE_DOMAIN_URL)}
        </Link>
      </View>
    </Page>
  )
}

async function main() {
  registerResumeFonts()
  registerSerif()

  const portrait = await loadPortrait("/profile/portrait.webp")
  const shots = await Promise.all(
    PROJECTS.map(async (project) => ({
      main: await loadScreenshot(project.main.src),
      inset: await loadScreenshot(project.inset.src),
    }))
  )

  await mkdir(path.dirname(OUTPUT_FILE), { recursive: true })
  await renderToFile(
    <Document
      title={`${SITE_NAME} portfolio`}
      author={SITE_NAME}
      subject="Frontend developer portfolio"
    >
      <CoverPage portrait={portrait} />
      {PROJECTS.map((project, index) => (
        <ProjectPageView
          key={project.title}
          project={project}
          main={shots[index]?.main as ImageSource}
          inset={shots[index]?.inset as ImageSource}
        />
      ))}
      <ExperiencePage />
      <ClosingPage />
    </Document>,
    OUTPUT_FILE
  )
  console.log(
    `Portfolio written to ${path.relative(process.cwd(), OUTPUT_FILE)}`
  )
}

main().catch((error: unknown) => {
  console.error("Failed to generate portfolio PDF")
  console.error(error)
  process.exitCode = 1
})
