export const INTRO_SKIP_ATTR = "data-intro-skip"

const SESSION_KEY = "visit-session"

// runs inline in <head> before first paint, so the overlay never flashes on in-site loads; a refresh always replays it
export const INTRO_VISIT_SCRIPT = `(function(){var r=document.documentElement;try{var s=sessionStorage,f=document.referrer,i=f&&new URL(f).origin===location.origin,n=performance.getEntriesByType("navigation")[0];if(!(n&&n.type==="reload")&&(i||s.getItem("${SESSION_KEY}")))r.setAttribute("${INTRO_SKIP_ATTR}","");s.setItem("${SESSION_KEY}","1")}catch(e){}})()`

export function shouldSkipIntro(): boolean {
  return document.documentElement.hasAttribute(INTRO_SKIP_ATTR)
}

export function skipIntro(): void {
  document.documentElement.setAttribute(INTRO_SKIP_ATTR, "")
}

const INTRO_DONE_ATTR = "data-intro-done"
export const INTRO_DONE_EVENT = "intro-done"

// set as the overlay lifts off the page, or at once when it won't play
export function markIntroDone(): void {
  document.documentElement.setAttribute(INTRO_DONE_ATTR, "")
  window.dispatchEvent(new Event(INTRO_DONE_EVENT))
}

export function isIntroPending(): boolean {
  const root = document.documentElement
  return (
    !root.hasAttribute(INTRO_SKIP_ATTR) && !root.hasAttribute(INTRO_DONE_ATTR)
  )
}
