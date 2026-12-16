// PROTOTYPE: flies a title from the current page into the next page's <h1> across a route change (FLIP).

import gsap from "gsap"

import { scrollInstant } from "@/app/_lib/smooth-scroll"

const TARGET_TIMEOUT_MS = 4000
const LEAVE_S = 0.4
const FLIGHT_S = 1
const LAND_FADE_S = 0.3

type TextBox = { left: number; top: number }

function textBox(el: HTMLElement): TextBox {
  const range = document.createRange()
  range.selectNodeContents(el)
  const rect = range.getBoundingClientRect()
  return { left: rect.left, top: rect.top }
}

function cloneOf(source: HTMLElement): HTMLElement {
  const style = getComputedStyle(source)
  const rect = source.getBoundingClientRect()
  const clone = document.createElement("span")
  clone.textContent = source.textContent
  clone.setAttribute("aria-hidden", "true")
  Object.assign(clone.style, {
    position: "fixed",
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    margin: "0",
    zIndex: "60",
    pointerEvents: "none",
    whiteSpace: "nowrap",
    transformOrigin: "0 0",
    fontFamily: style.fontFamily,
    fontSize: style.fontSize,
    fontWeight: style.fontWeight,
    letterSpacing: style.letterSpacing,
    lineHeight: style.lineHeight,
    color: style.color,
  })
  document.body.append(clone)
  return clone
}

function waitForTarget(previous: Element | null): Promise<HTMLElement | null> {
  const startedAt = performance.now()
  return new Promise((resolve) => {
    function look() {
      const target = document.querySelector<HTMLElement>("main h1")
      if (
        target &&
        target !== previous &&
        target.getBoundingClientRect().width > 0
      )
        return resolve(target)
      if (performance.now() - startedAt > TARGET_TIMEOUT_MS)
        return resolve(null)
      requestAnimationFrame(look)
    }
    look()
  })
}

function fly(clone: HTMLElement, target: HTMLElement) {
  const sourceRect = clone.getBoundingClientRect()
  const sourceSize = parseFloat(getComputedStyle(clone).fontSize)
  const targetStyle = getComputedStyle(target)
  const scale = parseFloat(targetStyle.fontSize) / sourceSize
  const from = textBox(clone)
  const to = textBox(target)
  const inset = { x: from.left - sourceRect.left, y: from.top - sourceRect.top }
  const trackingEm =
    (parseFloat(targetStyle.letterSpacing) || 0) /
    parseFloat(targetStyle.fontSize)

  target.style.visibility = "hidden"
  return new Promise<void>((resolve) => {
    gsap
      .timeline({
        onComplete: () => {
          gsap.set(target, { clearProps: "opacity,visibility" })
          clone.remove()
          resolve()
        },
      })
      .to(clone, {
        x: to.left - sourceRect.left - inset.x * scale,
        y: to.top - sourceRect.top - inset.y * scale,
        scale,
        color: targetStyle.color,
        letterSpacing: `${trackingEm * sourceSize}px`,
        duration: FLIGHT_S,
        ease: "expo.inOut",
      })
      // the next title may use another font or case, so the two cross-fade as they meet
      .to(clone, { opacity: 0, duration: LAND_FADE_S }, FLIGHT_S - LAND_FADE_S)
      .fromTo(
        target,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: LAND_FADE_S },
        FLIGHT_S - LAND_FADE_S
      )
  })
}

export async function flipTitleTo(
  source: HTMLElement,
  navigate: () => void
): Promise<void> {
  const main = document.querySelector("main")
  const previousTitle = document.querySelector("main h1")
  const clone = cloneOf(source)
  source.style.visibility = "hidden"

  await new Promise<void>((resolve) => {
    if (!main) return resolve()
    gsap.to(main, {
      autoAlpha: 0,
      duration: LEAVE_S,
      ease: "power2.in",
      onComplete: resolve,
    })
  })
  scrollInstant(0)
  navigate()

  const target = await waitForTarget(previousTitle)
  if (!target) {
    clone.remove()
    return
  }
  const nextMain = target.closest("main")
  if (nextMain) {
    gsap.fromTo(
      nextMain,
      { autoAlpha: 0 },
      {
        autoAlpha: 1,
        duration: 0.6,
        delay: FLIGHT_S * 0.35,
        ease: "power2.out",
      }
    )
  }
  if (target.offsetWidth <= 1) return fadeOut(clone)
  await fly(clone, target)
}

// a screen-reader-only title has no spot to land on
function fadeOut(clone: HTMLElement): Promise<void> {
  return new Promise((resolve) => {
    gsap.to(clone, {
      opacity: 0,
      duration: LAND_FADE_S,
      onComplete: () => {
        clone.remove()
        resolve()
      },
    })
  })
}
