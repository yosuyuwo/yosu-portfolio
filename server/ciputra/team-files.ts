import "server-only"

import { TRPCError } from "@trpc/server"

import type { CiputraDb } from "./db"
import type { FileRow, FolderRow } from "./database.types"
import { unwrapMaybe } from "./procedures"

const notFound = () =>
  new TRPCError({ code: "NOT_FOUND", message: "That item no longer exists." })

export async function requireTeamFolder(
  db: CiputraDb,
  teamId: string,
  folderId: string
): Promise<FolderRow> {
  const folder = unwrapMaybe(
    "load folder",
    await db
      .from("ciputra_folders")
      .select("*")
      .eq("id", folderId)
      .eq("team_id", teamId)
      .maybeSingle()
  )
  if (!folder) throw notFound()
  return folder
}

export async function requireTeamFile(
  db: CiputraDb,
  teamId: string,
  fileId: string
): Promise<FileRow> {
  const file = unwrapMaybe(
    "load file",
    await db
      .from("ciputra_files")
      .select("*")
      .eq("id", fileId)
      .eq("team_id", teamId)
      .maybeSingle()
  )
  if (!file) throw notFound()
  return file
}

export function isDuplicateName(error: unknown): boolean {
  return (error as { code?: string } | null)?.code === "23505"
}
