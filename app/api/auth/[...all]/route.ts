import { isCiputraHost } from "@/lib/ciputra/host"
import { getAuth } from "@/server/ciputra/auth"

function handler(request: Request): Promise<Response> | Response {
  if (!isCiputraHost(request.headers.get("host"), process.env.CIPUTRA_URL)) {
    return new Response(null, { status: 404 })
  }
  return getAuth().handler(request)
}

export { handler as GET, handler as POST }
