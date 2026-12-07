import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { FeaturedPostCard, PostCard } from "@/components/site/cards";
import { PageHeader } from "@/components/site/page-header";
import { CtaSection } from "@/components/site/sections/faq-cta";
import { Container } from "@/components/shared/container";
import { getPublishedPosts, listCategories, type PostWithReading } from "@/lib/data/posts";
import { getSiteContent } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Plain-English guides on divorce, immigration and bankruptcy paperwork: forms, checklists and what to expect at each step.",
  alternates: { canonical: "/blog" },
};

type BlogIndexProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

export default async function BlogIndexPage({ searchParams }: BlogIndexProps) {
  const [posts, content] = await Promise.all([getPublishedPosts(), getSiteContent()]);

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Plain-English guides for"
        titleAccent="life's paperwork."
        description="Forms, checklists and honest answers about divorce, immigration and bankruptcy, written without the legal jargon."
      />

      <section className="py-16 lg:py-24">
        <Container>
          {/* The category comes from the URL, so this part reads at request time
              while the rest of the page stays prerendered. */}
          <Suspense fallback={<PostGrid posts={posts} />}>
            <FilteredPosts posts={posts} categories={listCategories(posts)} searchParams={searchParams} />
          </Suspense>
        </Container>
      </section>

      <CtaSection cta={content.cta} brand={content.brand} />
    </>
  );
}

async function FilteredPosts({
  posts,
  categories,
  searchParams,
}: {
  posts: PostWithReading[];
  categories: string[];
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category: raw } = await searchParams;
  const category = typeof raw === "string" ? raw.trim() : "";
  const filtered = category
    ? posts.filter((post) => post.category.toLowerCase() === category.toLowerCase())
    : posts;

  return (
    <>
      <nav aria-label="Article categories" className="flex flex-wrap gap-2">
        <CategoryChip href="/blog" active={!category}>
          All articles
        </CategoryChip>
        {categories.map((item) => (
          <CategoryChip key={item} href={`/blog?category=${encodeURIComponent(item)}`} active={item.toLowerCase() === category.toLowerCase()}>
            {item}
          </CategoryChip>
        ))}
      </nav>

      {filtered.length > 0 ? (
        <PostGrid posts={filtered} />
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed p-12 text-center">
          <p className="font-heading text-xl font-bold text-foreground">
            {posts.length === 0 ? "No articles yet." : "No articles in this category yet."}
          </p>
          <p className="mt-2 text-muted-foreground">New guides are published regularly. Check back soon.</p>
          {posts.length > 0 && (
            <Link href="/blog" className="mt-4 inline-block font-semibold text-brand-navy-700 underline underline-offset-4">
              View all articles
            </Link>
          )}
        </div>
      )}
    </>
  );
}

function CategoryChip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? "border-brand-navy-800 bg-brand-navy-800 text-white"
          : "border-border bg-white text-muted-foreground hover:border-brand-navy-200 hover:text-foreground"
      }`}
    >
      {children}
    </Link>
  );
}

function PostGrid({ posts }: { posts: PostWithReading[] }) {
  if (posts.length === 0) {
    return (
      <div className="mt-10 rounded-2xl border border-dashed p-12 text-center">
        <p className="font-heading text-xl font-bold text-foreground">No articles yet.</p>
        <p className="mt-2 text-muted-foreground">New guides are published regularly. Check back soon.</p>
      </div>
    );
  }

  const [featured, ...rest] = posts;

  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div className="md:col-span-2">
        <FeaturedPostCard post={featured} />
      </div>
      {rest.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
