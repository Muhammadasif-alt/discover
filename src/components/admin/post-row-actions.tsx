"use client";

import Link from "next/link";
import { Eye, Pencil, Trash2 } from "lucide-react";

import { deletePost } from "@/lib/actions/posts";
import type { PostStatus } from "@/lib/schemas/post";
import { Button } from "@/components/ui/button";

import { ConfirmButton } from "@/components/admin/confirm-button";

/** Row actions for a post in the blog list: view, edit, delete. */
export function PostRowActions({ id, slug, title, status }: { id: string; slug: string; title: string; status: PostStatus }) {
  return (
    <div className="flex justify-end gap-0.5">
      {status === "published" && (
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="View on the website"
          title="View on the website"
          nativeButton={false}
          render={<Link href={`/blog/${slug}`} target="_blank" />}
        >
          <Eye />
        </Button>
      )}
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Edit"
        title="Edit"
        nativeButton={false}
        render={<Link href={`/admin/blog/${id}`} />}
      >
        <Pencil />
      </Button>
      <ConfirmButton
        title="Delete this post?"
        description={`"${title}" will be removed permanently from the website.`}
        confirmLabel="Delete post"
        onConfirm={() => deletePost({}, { id })}
        trigger={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Delete"
            title="Delete"
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 />
          </Button>
        }
      />
    </div>
  );
}
