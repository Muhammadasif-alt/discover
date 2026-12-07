import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { PostCard } from "@/components/site/cards";
import { CtaSection } from "@/components/site/sections/faq-cta";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/shared/logo";
import { Markdown } from "@/components/shared/markdown";
import { SmartImage } from "@/components/shared/smart-image";
import { formatDateTime, formatDate } from "@/lib/format";
import { getPostBySlug, getPublishedPosts, pickRelatedPosts } from "@/lib/data/posts";
import { getSiteContent } from "@/lib/data/site";

type PostPageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Article not found" };

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: post.publishedAt ?? undefined,
      authors: [post.author],
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const [posts, content] = await Promise.all([getPublishedPosts(), getSiteContent()]);

  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  const related = pickRelatedPosts(posts, post, 3);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    datePublished: post.publishedAt ?? undefined,
    dateModified: post.updatedAt ?? undefined,
    author: { "@type": "Organization", name: post.author, url: siteUrl },
    image: post.coverImage ? [post.coverImage.startsWith("http") ? post.coverImage : `${siteUrl}${post.coverImage}`] : undefined,
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  };

  return (
    <article>
      <Container className="pt-8 lg:pt-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]} />

        <header className="mx-auto mt-8 max-w-3xl text-center">
          <Link
            href={`/blog?category=${encodeURIComponent(post.category)}`}
            className="inline-flex rounded-full bg-brand-navy-50 px-3 py-1 text-xs font-semibold text-brand-navy-700 transition-colors hover:bg-brand-navy-100"
          >
            {post.category}
          </Link>
          <h1 className="mt-5 font-heading text-3xl leading-[1.12] font-extrabold tracking-tight text-balance text-foreground sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {post.publishedAt && (
              <span>
                Published <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </span>
            )}
            <span>{post.readingMinutes} min read</span>
            <span>By {post.author}</span>
          </p>
        </header>
      </Container>

      {post.coverImage && (
        <Container className="mt-10">
          <div className="relative mx-auto aspect-[21/9] overflow-hidden rounded-[2rem] border bg-muted shadow-soft">
            <SmartImage
              src={post.coverImage}
              alt=""
              fill
              priority
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      )}

      <Container className="py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <Markdown content={post.content} />

          {post.tags.length > 0 && (
            <ul className="mt-12 flex flex-wrap gap-2 border-t pt-8" aria-label="Tags">
              {post.tags.map((tag) => (
                <li key={tag} className="rounded-full border bg-white px-3 py-1 text-xs font-medium text-muted-foreground">
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-10 flex items-center gap-4 rounded-2xl border bg-muted/50 p-5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white">
              <Logo className="w-14" />
            </span>
            <div>
              <p className="font-heading text-base font-bold text-foreground">{post.author}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Self-help legal document preparation. This article is general information, not legal advice.
              </p>
            </div>
            {post.updatedAt && post.updatedAt !== post.createdAt && (
              <p className="ml-auto hidden text-xs text-muted-foreground sm:block">Updated {formatDateTime(post.updatedAt)}</p>
            )}
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section className="bg-muted/50 py-20 lg:py-24">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="text-sm font-semibold tracking-wide text-brand-navy-700 uppercase">Keep reading</p>
                <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-foreground">Related articles</h2>
              </div>
              <Link href="/blog" className="hidden shrink-0 font-semibold text-brand-navy-700 underline-offset-4 hover:underline sm:block">
                View all
              </Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PostCard key={item.slug} post={item} compact />
              ))}
            </div>
          </Container>
        </section>
      )}

      <div className="pt-4">
        <CtaSection cta={content.cta} brand={content.brand} />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
    </article>
  );
}
