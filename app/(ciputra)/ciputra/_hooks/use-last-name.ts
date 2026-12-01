"use client"

import { useSyncExternalStore } from "react"

const LAST_NAME_KEY = "ciputra:last-name"

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange)
  return () => window.removeEventListener("storage", onChange)
}

function readLastName(): string | null {
  try {
    return window.localStorage.getItem(LAST_NAME_KEY)
  } catch {
    return null
  }
}

export function rememberLastName(name: string): void {
  try {
    window.localStorage.setItem(LAST_NAME_KEY, name)
  } catch {
    // storage can be blocked (private mode); the suggestion is optional
  }
}

export function useLastName(): string | null {
  return useSyncExternalStore(subscribe, readLastName, () => null)
}
