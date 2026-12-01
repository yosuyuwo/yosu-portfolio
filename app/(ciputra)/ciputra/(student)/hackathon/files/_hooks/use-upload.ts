"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { checkUpload, resolveMime, UPLOAD_MESSAGES } from "@/lib/ciputra/files"
import { useTRPC } from "@/lib/trpc/client"

import { getBrowserSupabase } from "../../../../_lib/browser-supabase"

const BUCKET = "ciputra-files"

export function useUpload(folderId: string | null) {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const createUpload = useMutation(
    trpc.ciputra.files.createUpload.mutationOptions()
  )
  const confirmUpload = useMutation(
    trpc.ciputra.files.confirmUpload.mutationOptions()
  )

  return useMutation({
    mutationFn: async (file: File) => {
      const mime = resolveMime(file.name, file.type)
      const problem = checkUpload({ mime, size: file.size })
      if (problem) throw new Error(UPLOAD_MESSAGES[problem])

      const supabase = getBrowserSupabase()
      if (!supabase) throw new Error("Uploads aren't available right now.")

      const target = await createUpload.mutateAsync({
        folderId,
        name: file.name,
        mime,
        size: file.size,
      })
      const { error } = await supabase.storage
        .from(BUCKET)
        .uploadToSignedUrl(target.path, target.token, file, {
          contentType: mime,
        })
      if (error)
        throw new Error(
          "The upload didn't finish. Check your connection and try again."
        )
      await confirmUpload.mutateAsync({ id: target.fileId })
      return target.fileId
    },
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: trpc.ciputra.files.list.queryKey(),
      }),
  })
}
