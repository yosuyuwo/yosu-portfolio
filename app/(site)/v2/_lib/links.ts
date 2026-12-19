import { RESUME_FILE, SITE_SOCIALS } from "@/lib/site-content"

export const OUTSIDE_LINKS = [
  ...SITE_SOCIALS.filter((social) => social.id !== "email"),
  { id: "cv" as const, href: RESUME_FILE.href, label: "CV" },
]
