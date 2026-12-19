import { useEffect, useState, type RefObject } from "react"

export function useInView(
  ref: RefObject<HTMLElement | null>,
  options: { threshold?: number; rootMargin?: string } = {}
): boolean {
  const [isInView, setInView] = useState(false)
  const { threshold = 0, rootMargin } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) =>
        setInView(entry.isIntersecting && entry.intersectionRatio >= threshold),
      { threshold: [0, threshold], rootMargin }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, threshold, rootMargin])

  return isInView
}
