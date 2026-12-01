import { getSessionCookie } from "better-auth/cookies"
import { NextResponse, type NextRequest } from "next/server"

import {
  ciputraSiteUrls,
  isCiputraRoutePath,
  resolveCiputraSite,
  toCiputraRoutePath,
} from "@/lib/ciputra/host"
import {
  isPresenterPath,
  PRESENTER_COOKIE_PREFIX,
  PRESENTER_LOGIN_PATH,
} from "@/lib/ciputra/presenter"

const NOT_FOUND_PATH = "/not-found"

// see docs/adr/0002-ciputra-server-only-data-access.md
function handleCiputraRequest(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl
  const hasPresenterSession = Boolean(
    getSessionCookie(request, { cookiePrefix: PRESENTER_COOKIE_PREFIX })
  )
  if (
    isPresenterPath(pathname) &&
    pathname !== PRESENTER_LOGIN_PATH &&
    !hasPresenterSession
  ) {
    return NextResponse.redirect(new URL(PRESENTER_LOGIN_PATH, request.url))
  }

  const rewriteTarget = request.nextUrl.clone()
  rewriteTarget.pathname = toCiputraRoutePath(pathname)
  const response = NextResponse.rewrite(rewriteTarget)
  response.headers.set("X-Robots-Tag", "noindex, nofollow")
  return response
}

export function proxy(request: NextRequest) {
  if (resolveCiputraSite(request.headers.get("host"), ciputraSiteUrls())) {
    return handleCiputraRequest(request)
  }
  if (isCiputraRoutePath(request.nextUrl.pathname)) {
    return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url))
  }
  return NextResponse.next()
}

export const config = {
  // file-like paths are included so they can't reach the portfolio from the session host, or the session from the main host
  matcher: ["/((?!api|_next/static|_next/image).*)"],
}
