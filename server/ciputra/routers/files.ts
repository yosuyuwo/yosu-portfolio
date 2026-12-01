import "server-only"

import { randomUUID } from "node:crypto"

import { TRPCError } from "@trpc/server"

import {
  checkUpload,
  MAX_FILES_PER_TEAM,
  MAX_FOLDERS_PER_TEAM,
  toStorageName,
  UPLOAD_MESSAGES,
} from "@/lib/ciputra/files"
import {
  createFolderInput,
  createNoteInput,
  createUploadInput,
  idInput,
  renameFileInput,
  renameFolderInput,
  saveNoteInput,
} from "@/lib/ciputra/schemas"
import { createTRPCRouter } from "@/server/trpc/init"

import { filesBucket, type CiputraDb } from "../db"
import {
  assertOk,
  enforceRateLimit,
  failInternal,
  studentProcedure,
  unwrap,
  unwrapMaybe,
} from "../procedures"
import { notifyTeam } from "../realtime"
import { removeObjects, signedDownloadUrls } from "../storage"
import {
  isDuplicateName,
  requireTeamFile,
  requireTeamFolder,
} from "../team-files"

const UPLOADS_PER_TEN_MINUTES = 40
const NOTE_SAVES_PER_MINUTE = 60
const EDITS_PER_MINUTE = 60

async function countTeamRows(
  db: CiputraDb,
  table: "ciputra_files" | "ciputra_folders",
  teamId: string
): Promise<number> {
  const { count, error } = await db
    .from(table)
    .select("id", { count: "exact", head: true })
    .eq("team_id", teamId)
  if (error) failInternal(`count ${table}`, error)
  return count ?? 0
}

const editProcedure = studentProcedure.use(async ({ ctx, next }) => {
  await enforceRateLimit(ctx.db, `edit:${ctx.student.id}`, EDITS_PER_MINUTE, 60)
  return next()
})

export const filesRouter = createTRPCRouter({
  list: studentProcedure.query(async ({ ctx }) => {
    const teamId = ctx.student.team.id
    const [folders, files] = await Promise.all([
      ctx.db
        .from("ciputra_folders")
        .select("id, name")
        .eq("team_id", teamId)
        .order("name"),
      ctx.db
        .from("ciputra_files")
        .select("id, folder_id, kind, name, mime, size, updated_at, updated_by")
        .eq("team_id", teamId)
        .or("kind.eq.note,is_ready.eq.true")
        .order("updated_at", { ascending: false }),
    ])
    return {
      folders: unwrap("list folders", folders),
      files: unwrap("list files", files).map((file) => ({
        id: file.id,
        folderId: file.folder_id,
        kind: file.kind,
        name: file.name,
        mime: file.mime,
        size: file.size,
        updatedAt: file.updated_at,
        updatedBy: file.updated_by,
      })),
    }
  }),

  createFolder: editProcedure
    .input(createFolderInput)
    .mutation(async ({ ctx, input }) => {
      const teamId = ctx.student.team.id
      if (
        (await countTeamRows(ctx.db, "ciputra_folders", teamId)) >=
        MAX_FOLDERS_PER_TEAM
      ) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Your team has reached the folder limit.",
        })
      }
      const result = await ctx.db
        .from("ciputra_folders")
        .insert({ team_id: teamId, name: input.name })
        .select("id")
        .single()
      if (isDuplicateName(result.error)) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "A folder with that name already exists.",
        })
      }
      const folder = unwrap("create folder", result)
      await notifyTeam(teamId, "files")
      return folder
    }),

  renameFolder: editProcedure
    .input(renameFolderInput)
    .mutation(async ({ ctx, input }) => {
      const teamId = ctx.student.team.id
      await requireTeamFolder(ctx.db, teamId, input.id)
      const result = await ctx.db
        .from("ciputra_folders")
        .update({ name: input.name })
        .eq("id", input.id)
        .eq("team_id", teamId)
      if (isDuplicateName(result.error)) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "A folder with that name already exists.",
        })
      }
      assertOk("rename folder", result)
      await notifyTeam(teamId, "files")
      return { ok: true }
    }),

  deleteFolder: editProcedure
    .input(idInput)
    .mutation(async ({ ctx, input }) => {
      const teamId = ctx.student.team.id
      await requireTeamFolder(ctx.db, teamId, input.id)
      const inside = unwrap(
        "list folder files",
        await ctx.db
          .from("ciputra_files")
          .select("storage_path")
          .eq("folder_id", input.id)
      )
      await removeObjects(
        ctx.db,
        inside.flatMap((file) => (file.storage_path ? [file.storage_path] : []))
      )
      assertOk(
        "delete folder",
        await ctx.db
          .from("ciputra_folders")
          .delete()
          .eq("id", input.id)
          .eq("team_id", teamId)
      )
      await notifyTeam(teamId, "files")
      return { ok: true }
    }),

  createNote: editProcedure
    .input(createNoteInput)
    .mutation(async ({ ctx, input }) => {
      const teamId = ctx.student.team.id
      if (input.folderId)
        await requireTeamFolder(ctx.db, teamId, input.folderId)
      if (
        (await countTeamRows(ctx.db, "ciputra_files", teamId)) >=
        MAX_FILES_PER_TEAM
      ) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Your team has reached the file limit.",
        })
      }
      const note = unwrap(
        "create note",
        await ctx.db
          .from("ciputra_files")
          .insert({
            team_id: teamId,
            folder_id: input.folderId,
            kind: "note",
            name: input.name,
            is_ready: true,
            created_by: ctx.student.id,
            updated_by: ctx.student.id,
          })
          .select("id")
          .single()
      )
      await notifyTeam(teamId, "files")
      return note
    }),

  note: studentProcedure.input(idInput).query(async ({ ctx, input }) => {
    const file = await requireTeamFile(ctx.db, ctx.student.team.id, input.id)
    if (file.kind !== "note") throw new TRPCError({ code: "NOT_FOUND" })
    return {
      id: file.id,
      name: file.name,
      body: file.body,
      version: file.version,
      folderId: file.folder_id,
      updatedAt: file.updated_at,
      updatedBy: file.updated_by,
    }
  }),

  saveNote: studentProcedure
    .input(saveNoteInput)
    .mutation(async ({ ctx, input }) => {
      const teamId = ctx.student.team.id
      await enforceRateLimit(
        ctx.db,
        `note:${ctx.student.id}`,
        NOTE_SAVES_PER_MINUTE,
        60
      )
      // see docs/adr/0004-ciputra-version-checked-saves.md
      const saved = unwrapMaybe(
        "save note",
        await ctx.db
          .from("ciputra_files")
          .update({
            name: input.name,
            body: input.body,
            version: input.baseVersion + 1,
            updated_by: ctx.student.id,
            updated_at: new Date().toISOString(),
          })
          .eq("id", input.id)
          .eq("team_id", teamId)
          .eq("kind", "note")
          .eq("version", input.baseVersion)
          .select("version, updated_at")
          .maybeSingle()
      )
      if (saved) {
        await notifyTeam(teamId, "files")
        return {
          status: "saved" as const,
          version: saved.version,
          updatedAt: saved.updated_at,
        }
      }
      const current = await requireTeamFile(ctx.db, teamId, input.id)
      return {
        status: "conflict" as const,
        current: {
          name: current.name,
          body: current.body,
          version: current.version,
          updatedBy: current.updated_by,
        },
      }
    }),

  createUpload: studentProcedure
    .input(createUploadInput)
    .mutation(async ({ ctx, input }) => {
      const teamId = ctx.student.team.id
      await enforceRateLimit(
        ctx.db,
        `upload:${ctx.student.id}`,
        UPLOADS_PER_TEN_MINUTES,
        600
      )
      const problem = checkUpload(input)
      if (problem)
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: UPLOAD_MESSAGES[problem],
        })
      if (input.folderId)
        await requireTeamFolder(ctx.db, teamId, input.folderId)
      if (
        (await countTeamRows(ctx.db, "ciputra_files", teamId)) >=
        MAX_FILES_PER_TEAM
      ) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Your team has reached the file limit.",
        })
      }

      const path = `${teamId}/${randomUUID()}-${toStorageName(input.name)}`
      const file = unwrap(
        "create upload row",
        await ctx.db
          .from("ciputra_files")
          .insert({
            team_id: teamId,
            folder_id: input.folderId,
            kind: "upload",
            name: input.name,
            storage_path: path,
            mime: input.mime,
            size: input.size,
            created_by: ctx.student.id,
            updated_by: ctx.student.id,
          })
          .select("id")
          .single()
      )
      const signed = unwrap(
        "sign upload",
        await ctx.db.storage
          .from(filesBucket(ctx.db))
          .createSignedUploadUrl(path)
      )
      return { fileId: file.id, path: signed.path, token: signed.token }
    }),

  confirmUpload: studentProcedure
    .input(idInput)
    .mutation(async ({ ctx, input }) => {
      const teamId = ctx.student.team.id
      const file = await requireTeamFile(ctx.db, teamId, input.id)
      if (file.kind !== "upload" || !file.storage_path)
        throw new TRPCError({ code: "NOT_FOUND" })

      const { data: stored, error } = await ctx.db.storage
        .from(filesBucket(ctx.db))
        .info(file.storage_path)
      const actualSize = stored?.size ?? 0
      const problem = error
        ? "empty"
        : checkUpload({ mime: file.mime ?? "", size: actualSize })
      if (problem) {
        await removeObjects(ctx.db, [file.storage_path])
        assertOk(
          "drop bad upload",
          await ctx.db.from("ciputra_files").delete().eq("id", file.id)
        )
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: UPLOAD_MESSAGES[problem],
        })
      }

      assertOk(
        "confirm upload",
        await ctx.db
          .from("ciputra_files")
          .update({
            is_ready: true,
            size: actualSize,
            updated_at: new Date().toISOString(),
          })
          .eq("id", file.id)
      )
      await notifyTeam(teamId, "files")
      return { ok: true }
    }),

  renameFile: editProcedure
    .input(renameFileInput)
    .mutation(async ({ ctx, input }) => {
      const teamId = ctx.student.team.id
      await requireTeamFile(ctx.db, teamId, input.id)
      assertOk(
        "rename file",
        await ctx.db
          .from("ciputra_files")
          .update({
            name: input.name,
            updated_by: ctx.student.id,
            updated_at: new Date().toISOString(),
          })
          .eq("id", input.id)
          .eq("team_id", teamId)
      )
      await notifyTeam(teamId, "files")
      return { ok: true }
    }),

  deleteFile: editProcedure.input(idInput).mutation(async ({ ctx, input }) => {
    const teamId = ctx.student.team.id
    const file = await requireTeamFile(ctx.db, teamId, input.id)
    if (file.storage_path) await removeObjects(ctx.db, [file.storage_path])
    assertOk(
      "delete file",
      await ctx.db
        .from("ciputra_files")
        .delete()
        .eq("id", input.id)
        .eq("team_id", teamId)
    )
    await notifyTeam(teamId, "files")
    return { ok: true }
  }),

  downloadUrl: studentProcedure
    .input(idInput)
    .mutation(async ({ ctx, input }) => {
      const file = await requireTeamFile(ctx.db, ctx.student.team.id, input.id)
      if (!file.storage_path || !file.is_ready)
        throw new TRPCError({ code: "NOT_FOUND" })
      const urls = await signedDownloadUrls(ctx.db, [file.storage_path])
      const url = urls.get(file.storage_path)
      if (!url) failInternal("sign download", "missing url")
      return { url }
    }),
})
