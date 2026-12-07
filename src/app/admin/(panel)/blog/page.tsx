import Link from "next/link";
import { FileText, Plus } from "lucide-react";

import { PageHeader } from "@/components/admin/page-header";
import { PostRowActions } from "@/components/admin/post-row-actions";
import { PostStatusBadge } from "@/components/admin/status-badge";
import { ButtonLink } from "@/components/shared/button-link";
import { SmartImage } from "@/components/shared/smart-image";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { formatDateTime } from "@/lib/format";
import { listPostsAdmin, type PostListItem } from "@/lib/data/admin";
import { requireRequest } from "@/lib/request-context";

export const metadata = { title: "Blog" };

export default async function BlogAdminPage() {
  await requireRequest();
  const posts = await listPostsAdmin();

  return (
    <>
      <PageHeader
        title="Blog"
        description={`${posts.length} article${posts.length === 1 ? "" : "s"}. Edit anything here and the website updates instantly.`}
        actions={
          <ButtonLink href="/admin/blog/new">
            <Plus data-icon="inline-start" />
            New post
          </ButtonLink>
        }
      />

      {posts.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-white">
          <Empty className="py-20">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FileText />
              </EmptyMedia>
              <EmptyTitle>No posts yet</EmptyTitle>
              <EmptyDescription>
                Write your first article, or load the starter guides with{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">npm run db:seed</code>.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50 text-left text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  <th className="px-5 py-3">Post</th>
                  <th className="px-3 py-3">Category</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Last edited</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {posts.map((post: PostListItem) => (
                  <tr key={post.id} className="transition-colors hover:bg-brand-navy-50/50">
                    <td className="max-w-md px-5 py-3">
                      <Link href={`/admin/blog/${post.id}`} className="flex items-center gap-3 group">
                        <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                          {post.coverImage ? (
                            <SmartImage src={post.coverImage} alt="" fill sizes="48px" className="object-cover" />
                          ) : (
                            <span className="flex size-full items-center justify-center text-muted-foreground">
                              <FileText className="size-4" aria-hidden="true" />
                            </span>
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="line-clamp-1 block font-semibold text-foreground group-hover:text-brand-navy-800">
                            {post.title || "Untitled"}
                          </span>
                          <span className="block truncate text-xs text-muted-foreground">/blog/{post.slug}</span>
                        </span>
                      </Link>
                    </td>
                    <td className="px-3 py-3 text-muted-foreground">{post.category}</td>
                    <td className="px-3 py-3">
                      <PostStatusBadge status={post.status} />
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap text-muted-foreground">{formatDateTime(post.updatedAt)}</td>
                    <td className="px-5 py-3">
                      <PostRowActions id={post.id} slug={post.slug} title={post.title} status={post.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
