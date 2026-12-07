import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";

import { BackLink } from "@/components/admin/back-link";
import { PageHeader } from "@/components/admin/page-header";
import { PostForm } from "@/components/admin/post-form";
import { PostStatusBadge } from "@/components/admin/status-badge";
import { ButtonLink } from "@/components/shared/button-link";
import { categoryOptions } from "@/lib/content-fields";
import { getPostAdmin, listPostCategories } from "@/lib/data/admin";
import { formatDate } from "@/lib/format";
import { requireRequest } from "@/lib/request-context";

export const metadata: Metadata = { title: "Edit post" };

type EditPostPageProps = { params: Promise<{ id: string }> };

export default async function EditPostPage({ params }: EditPostPageProps) {
  await requireRequest();
  const { id } = await params;
  const [post, categories] = await Promise.all([
    getPostAdmin(id),
    listPostCategories(categoryOptions.map((option) => option.value)),
  ]);
  if (!post) notFound();

  const isPublished = post.status === "published";

  return (
    <>
      <PageHeader
        eyebrow={<BackLink href="/admin/blog">Blog</BackLink>}
        title={post.title || "Untitled post"}
        badge={<PostStatusBadge status={post.status} />}
        description={
          isPublished
            ? `Live at /blog/${post.slug}${post.publishedAt ? ` · published ${formatDate(post.publishedAt)}` : ""}`
            : "Draft. Only admins can see it until it is published."
        }
        actions={
          isPublished ? (
            <ButtonLink variant="outline" href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer">
              <ExternalLink data-icon="inline-start" />
              View on the website
            </ButtonLink>
          ) : undefined
        }
      />
      <PostForm post={post} categories={categories} />
    </>
  );
}
