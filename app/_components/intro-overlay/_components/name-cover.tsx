import { SITE_FAMILY_NAME, SITE_GIVEN_NAME } from "@/lib/site-content"

function NameLines() {
  return (
    <>
      {SITE_GIVEN_NAME}
      <br />
      {SITE_FAMILY_NAME}
    </>
  )
}

/** The name on green: on small screens it opens the intro and fills with the load, on larger ones it closes it. */
export function NameCover() {
  return (
    <div
      data-intro-name
      className="absolute inset-0 grid place-items-center bg-brand text-white md:invisible dark:bg-(--brand-inverse)"
    >
      <p className="relative text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
        <span className="block opacity-25 md:hidden">
          <NameLines />
        </span>
        <span
          data-intro-name-fill
          className="block max-md:absolute max-md:inset-0 max-md:[clip-path:inset(100%_-5%_0%_-5%)]"
        >
          <NameLines />
        </span>
      </p>
    </div>
  )
}
