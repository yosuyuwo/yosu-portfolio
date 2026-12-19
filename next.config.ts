import type { NextConfig } from "next"

import { RESUME_FILE } from "./lib/site-content"

function r2Hostname() {
  const url = process.env.NEXT_PUBLIC_R2_CDN_URL
  if (!url) return "cdn.your-domain.com"
  try {
    return new URL(url).hostname
  } catch {
    return "cdn.your-domain.com"
  }
}

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.shares.zrok.io", "ciputra.localhost"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: r2Hostname(),
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: RESUME_FILE.legacyHref,
        destination: RESUME_FILE.href,
        permanent: true,
      },
      { source: "/v2", destination: "/", permanent: true },
      { source: "/v2/work/:slug", destination: "/work/:slug", permanent: true },
    ]
  },
}

export default nextConfig
