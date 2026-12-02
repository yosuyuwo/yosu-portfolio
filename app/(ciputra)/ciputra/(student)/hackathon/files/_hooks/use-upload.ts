"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { checkUpload, resolveMime, UPLOAD_MESSAGES } from "@/lib/ciputra/files"
import { useTRPC } from "@/lib/trpc/client"

const UPLOAD_FAILED =
  "The upload didn't finish. Check your connection and try again."

async function putFile(url: string, file: File, mime: string): Promise<void> {
  let response: Response
  try {
    response = await fetch(url, {
      method: "PUT",
      body: file,
      headers: { "Content-Type": mime },
    })
  } catch {
    throw new Error(UPLOAD_FAILED)
  }
  if (!response.ok) throw new Error(UPLOAD_FAILED)
}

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

      const target = await createUpload.mutateAsync({
        folderId,
        name: file.name,
        mime,
        size: file.size,
      })
      await putFile(target.url, file, mime)
      await confirmUpload.mutateAsync({ id: target.fileId })
      return target.fileId
    },
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: trpc.ciputra.files.list.queryKey(),
      }),
  })
}
