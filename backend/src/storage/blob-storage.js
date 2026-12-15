import fs from "node:fs/promises";
import { put, get, del } from "@vercel/blob";
import { ServiceUnavailableError } from "../utils/errors/index.js";

export const isBlobConfigured = () =>
  Boolean(
    process.env.BLOB_READ_WRITE_TOKEN ||
      (process.env.BLOB_STORE_ID && process.env.VERCEL_OIDC_TOKEN),
  );

export const isBlobStoragePath = (value) =>
  typeof value === "string" &&
  (value.startsWith("avatars/") || value.startsWith("rag/"));

export const assertBlobStorageAvailable = () => {
  if (!isBlobConfigured()) {
    throw new ServiceUnavailableError(
      "Vercel Blob storage is not configured. Add and connect a Blob store in Vercel.",
    );
  }
};

export const uploadLocalFileToBlob = async ({
  localPath,
  pathname,
  contentType,
}) => {
  assertBlobStorageAvailable();
  const buffer = await fs.readFile(localPath);
  return put(pathname, buffer, {
    access: "private",
    contentType,
    addRandomSuffix: false,
  });
};

export const readBlobBuffer = async (pathname) => {
  assertBlobStorageAvailable();
  const result = await get(pathname, {
    access: "private",
    useCache: false,
  });
  if (!result || result.statusCode !== 200 || !result.stream) {
    throw new Error("Stored file not found.");
  }
  return Buffer.from(await new Response(result.stream).arrayBuffer());
};

export const deleteBlob = async (pathname) => {
  if (!isBlobStoragePath(pathname)) return;
  assertBlobStorageAvailable();
  await del(pathname, { access: "private" });
};
