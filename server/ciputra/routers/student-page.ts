import "server-only"

import { TRPCError } from "@trpc/server"

import {
  hasPage,
  isHtmlFile,
  MAX_PAGE_HTML,
  pageSlug,
  pickPageSlug,
  studentPageIdInput,
  studentPageInput,
} from "@/lib/ciputra/student-page"
import { createTRPCRouter } from "@/server/trpc/init"

import type { CiputraDb } from "../db"
import {
  enforceRateLimit,
  judgeProcedure,
  studentProcedure,
  unwrap,
  unwrapMaybe,
} from "../procedures"
import { readObjectText } from "../storage"
import { requireTeamFile } from "../team-files"

const SAVES_PER_MINUTE = 10
const LIST_COLUMNS =
  "id, name, company_name, slug, show_on_blog, fun_rating, enjoyment, dragged, missing, updated_at"

async function uniqueSlug(
  db: CiputraDb,
  slug: string,
  studentId: string
): Promise<string> {
  const taken = unwrap(
    "check page links",
    await db
      .from("ciputra_student_pages")
      .select("slug, student_id")
      .like("slug", `${slug}%`)
  )
  const takenByOthers = new Set(
    taken.flatMap((row) =>
      row.slug && row.student_id !== studentId ? [row.slug] : []
    )
  )
  return pickPageSlug(slug, takenByOthers)
}

export const studentPageRouter = createTRPCRouter({
  mine: studentProcedure.query(async ({ ctx }) => {
    const row = unwrapMaybe(
      "load student page",
      await ctx.db
        .from("ciputra_student_pages")
        .select("*")
        .eq("student_id", ctx.student.id)
        .maybeSingle()
    )
    return {
      defaultName: ctx.student.name,
      slug: row?.slug ?? null,
      fields: row
        ? {
            name: row.name,
            companyName: row.company_name ?? "",
            html: row.html ?? "",
            showOnBlog: row.show_on_blog,
            funRating: row.fun_rating,
            fun: row.enjoyment,
            dragged: row.dragged,
            missing: row.missing,
          }
        : null,
      updatedAt: row?.updated_at ?? null,
    }
  }),

  save: studentProcedure
    .input(studentPageInput)
    .mutation(async ({ ctx, input }) => {
      await enforceRateLimit(
        ctx.db,
        `student-page:${ctx.student.id}`,
        SAVES_PER_MINUTE,
        60
      )
      const withPage = hasPage(input)
      const slug = withPage
        ? await uniqueSlug(
            ctx.db,
            pageSlug(input.companyName, input.name),
            ctx.student.id
          )
        : null
      const saved = unwrap(
        "save student page",
        await ctx.db
          .from("ciputra_student_pages")
          .upsert(
            {
              student_id: ctx.student.id,
              name: input.name || ctx.student.name,
              company_name: withPage ? input.companyName : null,
              slug,
              html: withPage ? input.html : null,
              show_on_blog: withPage && input.showOnBlog,
              fun_rating: input.funRating,
              enjoyment: input.fun,
              dragged: input.dragged,
              missing: input.missing,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "student_id" }
          )
          .select("slug, updated_at")
          .single()
      )
      return { slug: saved.slug, updatedAt: saved.updated_at }
    }),

  htmlFromFile: studentProcedure
    .input(studentPageIdInput)
    .mutation(async ({ ctx, input }) => {
      const file = await requireTeamFile(ctx.db, ctx.student.team.id, input.id)
      if (
        file.kind !== "upload" ||
        !file.storage_path ||
        !file.is_ready ||
        !isHtmlFile(file)
      ) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Pick an .html file.",
        })
      }
      if ((file.size ?? 0) > MAX_PAGE_HTML) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "This page is over 2 MB. Use smaller images.",
        })
      }
      return { html: await readObjectText(file.storage_path) }
    }),

  list: judgeProcedure.query(async ({ ctx }) => {
    const rows = unwrap(
      "list student pages",
      await ctx.db
        .from("ciputra_student_pages")
        .select(LIST_COLUMNS)
        .order("updated_at", { ascending: false })
    )
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      companyName: row.company_name,
      slug: row.slug,
      showOnBlog: row.show_on_blog,
      funRating: row.fun_rating,
      fun: row.enjoyment,
      dragged: row.dragged,
      missing: row.missing,
      updatedAt: row.updated_at,
    }))
  }),

  html: judgeProcedure
    .input(studentPageIdInput)
    .query(async ({ ctx, input }) => {
      const row = unwrap(
        "load student page html",
        await ctx.db
          .from("ciputra_student_pages")
          .select("html")
          .eq("id", input.id)
          .single()
      )
      return row.html ?? ""
    }),
})
