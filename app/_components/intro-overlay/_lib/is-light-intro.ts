// Tailwind's max-md, which the overlay's own classes switch on
const SMALL = "(width < 48rem)"
const TOUCH = "(pointer: coarse)"

type NetworkInformation = { saveData?: boolean; effectiveType?: string }

function isSlowConnection(): boolean {
  const { connection } = navigator as Navigator & {
    connection?: NetworkInformation
  }
  if (!connection) return false
  const { saveData, effectiveType } = connection
  return Boolean(saveData || (effectiveType && effectiveType !== "4g"))
}

export function isSmallScreen(): boolean {
  return window.matchMedia(SMALL).matches
}

/** Phones, touch screens and slow connections get the intro without the work screenshots. */
export function isLightIntro(): boolean {
  return (
    isSmallScreen() || window.matchMedia(TOUCH).matches || isSlowConnection()
  )
}
