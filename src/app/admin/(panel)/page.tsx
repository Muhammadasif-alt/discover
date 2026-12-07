import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, Inbox, Layers, PenLine, Plus, Quote, TriangleAlert } from "lucide-react";

import { PageHeader } from "@/components/admin/page-header";
import { PostStatusBadge, ServiceTag, SubmissionStatusBadge } from "@/components/admin/status-badge";
import { StatCard } from "@/components/admin/stat-card";
import { ButtonLink } from "@/components/shared/button-link";
import { SmartImage } from "@/components/shared/smart-image";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { formatDateTime } from "@/lib/format";
import { DataError } from "@/lib/actions/types";
import { getDashboardStats, type DashboardStats } from "@/lib/data/admin";
import { requireRequest } from "@/lib/request-context";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  await requireRequest();
  // The dashboard stays usable even when the database is not fully set up yet.
  let stats: DashboardStats | null = null;
  let problem: string | null = null;
  try {
    stats = await getDashboardStats();
  } catch (error) {
    problem = error instanceof DataError ? error.message : "The numbers could not be loaded.";
  }
  const dash = "?";

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="New messages, recent edits and quick links to the parts of the site you edit most."
        actions={
          <ButtonLink href="/admin/blog/new">
            <Plus data-icon="inline-start" />
            New post
          </ButtonLink>
        }
      />

      {problem && (
        <p className="mb-6 flex items-start gap-2 rounded-xl border border-brand-sun-300 bg-brand-sun-50 px-4 py-3 text-sm text-foreground">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-brand-sun-700" aria-hidden="true" />
          <span>
            The numbers below are not available yet: {problem}. Run{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs">supabase/schema.sql</code> in the Supabase SQL
            Editor.
          </span>
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="New submissions"
          value={stats?.newSubmissions ?? dash}
          icon={Inbox}
          tone="sky"
          href="/admin/submissions?status=new"
          hint={stats ? `${stats.totalSubmissions} in total` : undefined}
        />
        <StatCard
          label="Still open"
          value={stats?.openSubmissions ?? dash}
          icon={Inbox}
          tone="sun"
          href="/admin/submissions?status=open"
          hint="Not closed yet"
        />
        <StatCard
          label="Published posts"
          value={stats?.publishedPosts ?? dash}
          icon={FileText}
          tone="lime"
          href="/admin/blog"
          hint={stats ? `${stats.draftPosts} draft${stats.draftPosts === 1 ? "" : "s"}` : undefined}
        />
        <StatCard
          label="Services"
          value={stats?.services ?? dash}
          icon={Layers}
          tone="navy"
          href="/admin/services"
          hint="Divorce, Immigration, Bankruptcy"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className="rounded-xl border bg-white shadow-soft">
          <header className="flex items-center justify-between gap-3 border-b px-5 py-4">
            <h2 className="font-heading text-base font-bold text-foreground">Latest submissions</h2>
            <Link href="/admin/submissions" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-navy-700 hover:underline">
              View all
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </header>
          {stats && stats.recentSubmissions.length > 0 ? (
            <ul className="divide-y">
              {stats.recentSubmissions.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/admin/submissions/${item.id}`}
                    className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-muted/60"
                  >
                    <span
                      className={`size-2 shrink-0 rounded-full ${item.isRead ? "bg-transparent" : "bg-brand-sky-500"}`}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-foreground">
                        {[item.firstName, item.lastName].filter(Boolean).join(" ")}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {item.message || item.email}
                      </span>
                    </span>
                    <span className="hidden sm:block">
                      <ServiceTag service={item.service} />
                    </span>
                    <SubmissionStatusBadge status={item.status} />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Empty className="border-0 py-12">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Inbox />
                </EmptyMedia>
                <EmptyTitle>No messages yet</EmptyTitle>
                <EmptyDescription>
                  Forms filled in on the website appear here within seconds.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
        </section>

        <section className="rounded-xl border bg-white shadow-soft">
          <header className="flex items-center justify-between gap-3 border-b px-5 py-4">
            <h2 className="font-heading text-base font-bold text-foreground">Recently edited posts</h2>
            <Link href="/admin/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-navy-700 hover:underline">
              All posts
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </header>
          {stats && stats.recentPosts.length > 0 ? (
            <ul className="divide-y">
              {stats.recentPosts.map((post) => (
                <li key={post.id}>
                  <Link
                    href={`/admin/blog/${post.id}`}
                    className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-muted/60"
                  >
                    <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-muted">
                      {post.coverImage ? <SmartImage src={post.coverImage} alt="" fill sizes="44px" className="object-cover" /> : null}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="line-clamp-1 block text-sm font-semibold text-foreground">{post.title}</span>
                      <span className="block text-xs text-muted-foreground">
                        {post.category} · {formatDateTime(post.updatedAt)}
                      </span>
                    </span>
                    <PostStatusBadge status={post.status} />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Empty className="border-0 py-12">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <FileText />
                </EmptyMedia>
                <EmptyTitle>No posts yet</EmptyTitle>
                <EmptyDescription>
                  Write your first article, or load the starter content with{" "}
                  <code className="font-mono text-xs">npm run db:seed</code>.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
        </section>
      </div>

      <section className="mt-6 rounded-xl border bg-white p-5 shadow-soft">
        <h2 className="font-heading text-base font-bold text-foreground">Quick edits</h2>
        <p className="mt-1 text-sm text-muted-foreground">Jump straight to the pages you are most likely to change.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <ButtonLink href="/admin/content/hero" variant="outline" size="sm" className="bg-white">
            <PenLine data-icon="inline-start" />
            Homepage headline and photo
          </ButtonLink>
          <ButtonLink href="/admin/content/testimonials" variant="outline" size="sm" className="bg-white">
            <Quote data-icon="inline-start" />
            Testimonials
          </ButtonLink>
          <ButtonLink href="/admin/content/brand" variant="outline" size="sm" className="bg-white">
            Phone, email and address
          </ButtonLink>
          <ButtonLink href="/admin/services" variant="outline" size="sm" className="bg-white">
            Services and prices
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
