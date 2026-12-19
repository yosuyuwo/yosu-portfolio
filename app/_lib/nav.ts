const WORK_PATH = /^\/work\/([^/]+)/

export function workSlugFromPath(pathname: string): string | null {
  return WORK_PATH.exec(pathname)?.[1] ?? null
}

// where work pages go back to
export const WORK_HOME_PATH = "/"
