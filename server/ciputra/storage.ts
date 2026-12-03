import "server-only"

import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
  S3ServiceException,
} from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"

import { requireEnv } from "./db"
import { failInternal } from "./procedures"

const SIGNED_URL_SECONDS = 600
const DELETE_BATCH_SIZE = 50

let client: S3Client | null = null

function getR2(): S3Client {
  client ??= new S3Client({
    region: "auto",
    endpoint: `https://${requireEnv("R2_ACCOUNT_ID")}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: requireEnv("R2_UPLOADS_ACCESS_KEY_ID"),
      secretAccessKey: requireEnv("R2_UPLOADS_SECRET_ACCESS_KEY"),
    },
    // R2 rejects the SDK's default checksum headers on presigned browser uploads
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
  })
  return client
}

function uploadsBucket(): string {
  return requireEnv("R2_UPLOADS_BUCKET")
}

export async function signedUploadUrl(
  path: string,
  mime: string
): Promise<string> {
  try {
    return await getSignedUrl(
      getR2(),
      new PutObjectCommand({
        Bucket: uploadsBucket(),
        Key: path,
        ContentType: mime,
      }),
      { expiresIn: SIGNED_URL_SECONDS }
    )
  } catch (error) {
    failInternal("sign upload", error)
  }
}

export async function storedSize(path: string): Promise<number | null> {
  try {
    const head = await getR2().send(
      new HeadObjectCommand({ Bucket: uploadsBucket(), Key: path })
    )
    return head.ContentLength ?? 0
  } catch (error) {
    if (error instanceof S3ServiceException && error.name === "NotFound")
      return null
    failInternal("read stored object", error)
  }
}

export async function signedDownloadUrls(
  paths: readonly string[]
): Promise<Map<string, string>> {
  try {
    const entries = await Promise.all(
      paths.map(
        async (path) =>
          [
            path,
            await getSignedUrl(
              getR2(),
              new GetObjectCommand({ Bucket: uploadsBucket(), Key: path }),
              { expiresIn: SIGNED_URL_SECONDS }
            ),
          ] as const
      )
    )
    return new Map(entries)
  } catch (error) {
    failInternal("sign download urls", error)
  }
}

export async function removeObjects(paths: readonly string[]): Promise<void> {
  try {
    for (let start = 0; start < paths.length; start += DELETE_BATCH_SIZE) {
      await Promise.all(
        paths
          .slice(start, start + DELETE_BATCH_SIZE)
          .map((path) =>
            getR2().send(
              new DeleteObjectCommand({ Bucket: uploadsBucket(), Key: path })
            )
          )
      )
    }
  } catch (error) {
    failInternal("remove storage objects", error)
  }
}

async function listAllKeys(): Promise<string[]> {
  const keys: string[] = []
  let token: string | undefined
  do {
    const page = await getR2().send(
      new ListObjectsV2Command({
        Bucket: uploadsBucket(),
        ContinuationToken: token,
      })
    )
    keys.push(...(page.Contents ?? []).flatMap((item) => item.Key ?? []))
    token = page.IsTruncated ? page.NextContinuationToken : undefined
  } while (token)
  return keys
}

export async function removeAllObjects(): Promise<number> {
  let keys: string[]
  try {
    keys = await listAllKeys()
  } catch (error) {
    failInternal("list storage", error)
  }
  await removeObjects(keys)
  return keys.length
}

export async function readObjectText(path: string): Promise<string> {
  try {
    const object = await getR2().send(
      new GetObjectCommand({ Bucket: uploadsBucket(), Key: path })
    )
    return (await object.Body?.transformToString("utf-8")) ?? ""
  } catch (error) {
    failInternal("read stored object text", error)
  }
}
