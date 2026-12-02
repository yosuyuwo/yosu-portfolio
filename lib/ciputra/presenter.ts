export const PRESENTER_COOKIE_PREFIX = "ciputra"
export const PRESENTER_LOGIN_PATH = "/admin/login"
export const PRESENTER_HOME_PATH = "/admin"
export const JUDGING_PATH = "/admin/submissions"
export const PRESENT_PATH = "/admin/present"

export const STAFF_ROLES = ["admin", "judge"] as const
export type StaffRole = (typeof STAFF_ROLES)[number]

export function isStaffRole(role: unknown): role is StaffRole {
  return STAFF_ROLES.some((staffRole) => staffRole === role)
}

export function staffHomePath(role: StaffRole): string {
  return role === "admin" ? PRESENTER_HOME_PATH : STUDENT_HOME_PATH
}
export const STUDENT_COOKIE = "ciputra_device"
export const STUDENT_HOME_PATH = "/material"
export const JOIN_PATH = "/"
export const TEAM_PATH = "/team"

export function isPresenterPath(pathname: string): boolean {
  return (
    pathname === PRESENTER_HOME_PATH ||
    pathname.startsWith(`${PRESENTER_HOME_PATH}/`)
  )
}
