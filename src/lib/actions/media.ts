"use server";

import { requireAdmin } from "@/lib/auth";

import { errorMessage } from "./shared";

const FOLDERS = new Set(["posts", "services", "content", "people"]);
const EXTENSIONS: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};
const MAX_BYTES = 6 * 1024 * 1024;

export type UploadResult = { url?: string; error?: string };

/**
 * Uploads one image from the admin panel into the public "media" bucket.
 * Call from a client component: `uploadImage(formData)` where the form data
 * holds a `file` and an optional `folder` ("posts" | "services" | "content" | "people").
 */
export async function uploadImage(formData: FormData): Promise<UploadResult> {
  const file = formData.get("file");
  const folder = String(formData.get("folder") ?? "content");

  if (!(file instanceof File)) return { error: "No image was selected." };
  if (!FOLDERS.has(folder)) return { error: "Unknown upload folder." };

  const extension = EXTENSIONS[file.type];
  if (!extension) return { error: "Please choose a PNG, JPG, WebP, GIF or AVIF image." };
  if (file.size === 0) return { error: "That image file is empty." };
  if (file.size > MAX_BYTES) return { error: "That image is larger than 6 MB. Please choose a smaller one." };

  try {
    const { supabase } = await requireAdmin();
    const path = `${folder}/${crypto.randomUUID()}.${extension}`;

    const { error } = await supabase.storage
      .from("media")
      .upload(path, file, { contentType: file.type, upsert: false });
    if (error) return { error: `The upload failed: ${error.message}` };

    return { url: supabase.storage.from("media").getPublicUrl(path).data.publicUrl };
  } catch (error) {
    return { error: errorMessage(error, "The upload failed. Please try again.") };
  }
}
