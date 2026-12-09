// only the server-rendered copy of an inline script ever runs; a copy React builds in the browser (the dev 404 remounts the root layout) is typed as a data block so React doesn't warn about it
export const INLINE_SCRIPT_TYPE =
  typeof window === "undefined" ? undefined : "text/plain"
