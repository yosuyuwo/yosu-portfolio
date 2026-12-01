import { ciputraSiteUrls, resolveCiputraSite } from "@/lib/ciputra/host"
import { getAuth } from "@/server/ciputra/auth"

function handler(request: Request): Promise<Response> | Response {
  const site = resolveCiputraSite(
    request.headers.get("host"),
    ciputraSiteUrls()
  )
  if (!site) return new Response(null, { status: 404 })
  return getAuth(site).handler(request)
}

export { handler as GET, handler as POST }
