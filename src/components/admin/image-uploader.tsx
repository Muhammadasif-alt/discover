"use client";

import { useRef, useState } from "react";
import { ImagePlus, LoaderCircle, Upload } from "lucide-react";
import { toast } from "sonner";

import { uploadImage } from "@/lib/actions/media";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SmartImage } from "@/components/shared/smart-image";

const MAX_EDGE = 1600;

/** Shrinks large photos in the browser so uploads stay small and fast. */
async function prepareImage(file: File): Promise<File> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.type === "image/webp" && file.size < 600_000) {
      bitmap.close();
      return file;
    }
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext("2d");
    if (!context) return file;
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.86));
    if (!blob) return file;
    return new File([blob], `${file.name.replace(/\.\w+$/, "") || "image"}.webp`, { type: "image/webp" });
  } catch {
    // Not decodable here (for example an SVG): send the original.
    return file;
  }
}

type ImageUploaderProps = {
  value: string;
  onChange: (url: string) => void;
  /** Storage folder: "posts" | "services" | "content" | "people". */
  folder?: string;
  disabled?: boolean;
};

/**
 * Image field for the admin: paste a URL or upload a file. Uploaded files go to
 * the "media" bucket in Supabase Storage and the public URL is stored.
 */
export function ImageUploader({ value, onChange, folder = "content", disabled }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const upload = async (file: File) => {
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", await prepareImage(file));
      formData.append("folder", folder);
      const result = await uploadImage(formData);
      if (result.url) onChange(result.url);
      else toast.error(result.error ?? "The upload failed.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="grid gap-3 sm:grid-cols-[7rem_1fr] sm:items-start">
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-lg border bg-muted">
        {value ? (
          <SmartImage src={value} alt="" fill sizes="112px" className="object-cover" />
        ) : (
          <ImagePlus className="size-6 text-muted-foreground" aria-hidden="true" />
        )}
      </div>

      <div className="grid gap-2">
        <div className="flex gap-2">
          <Input
            value={value}
            onChange={(event) => onChange(event.target.value.trim())}
            placeholder="https://… or /images/…"
            disabled={disabled || isUploading}
            className="bg-background"
          />
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) upload(file);
            }}
          />
          <Button
            type="button"
            variant="outline"
            disabled={disabled || isUploading}
            onClick={() => inputRef.current?.click()}
          >
            {isUploading ? <LoaderCircle className="animate-spin" data-icon="inline-start" /> : <Upload data-icon="inline-start" />}
            Upload
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          PNG, JPG or WebP up to 6 MB. Large photos are resized automatically.
        </p>
      </div>
    </div>
  );
}
