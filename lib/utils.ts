import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

const isInteger = (value: string): boolean => /^\d+$/.test(value)

// The squircle utilities in globals.css set border-radius, so they must override a primitive's rounded-* class.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      rounded: [{ squircle: ["", "lg", "xl", { around: [isInteger] }] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
