"use client"

import { useRef } from "react"

import { useFitText } from "@/app/_hooks/use-fit-text"
import { SITE_FAMILY_NAME, SITE_GIVEN_NAME } from "@/lib/site-content"

// the dither redraws each letter from its own box, so every letter needs one
function Letters({ word }: { word: string }) {
  return [...word].map((char, i) => (
    <span key={i} data-letter className="inline-block">
      {char}
    </span>
  ))
}

export function Wordmark() {
  const wordmarkRef = useRef<HTMLDivElement>(null)
  useFitText(wordmarkRef)

  return (
    <div className="px-4 select-none lg:px-7">
      <div
        ref={wordmarkRef}
        data-wordmark
        className="w-max translate-y-[0.12em] [mask-image:linear-gradient(to_bottom,black_0.24em,transparent_0.76em)] pr-[0.06em] font-serif leading-[0.8] font-normal tracking-[-0.04em] whitespace-nowrap"
      >
        <p className="text-foreground/[0.08] max-lg:text-background/[0.14]">
          <Letters word={SITE_GIVEN_NAME} />{" "}
          <span className="italic">
            <Letters word={SITE_FAMILY_NAME} />
          </span>
        </p>
      </div>
    </div>
  )
}
