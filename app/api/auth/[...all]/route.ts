import { isSessionHost } from "@/lib/ciputra/host"
import { getAuth } from "@/server/ciputra/auth"

function handler(request: Request): Promise<Response> | Response {
  if (!isSessionHost(request.headers.get("host"))) {
    return new Response(null, { status: 404 })
  }
  return getAuth().handler(request)
}

export { handler as GET, handler as POST }
