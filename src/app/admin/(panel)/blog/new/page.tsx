import type { Metadata } from "next";

import { BackLink } from "@/components/admin/back-link";
import { PageHeader } from "@/components/admin/page-header";
import { PostForm } from "@/components/admin/post-form";
import { categoryOptions } from "@/lib/content-fields";
import { listPostCategories } from "@/lib/data/admin";
import { requireRequest } from "@/lib/request-context";

export const metadata: Metadata = { title: "New post" };

export default async function NewPostPage() {
  await requireRequest();
  const categories = await listPostCategories(categoryOptions.map((option) => option.value));

  return (
    <>
      <PageHeader
        eyebrow={<BackLink href="/admin/blog">Blog</BackLink>}
        title="New post"
        description="Write the article, then publish it with one click. Nothing goes live until you do."
      />
      <PostForm post={null} categories={categories} />
    </>
  );
}
