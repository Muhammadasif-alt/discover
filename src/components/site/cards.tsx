import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Clock } from "lucide-react";
import { cn } from "cn";

import type { Service } from "@/lib/schemas/content";
import { formatDate } from "@/lib/format";
import { Icon } from "@/components/shared/icon";
import { SmartImage } from "@/components/shared/smart-image";
import type { PostWithReading } from "@/lib/data/posts";

import { accentFor } from "@/components/site/service-accent";

const cardShell =
  "group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-navy-200 hover:shadow-lift";

/** Service card for the homepage grid. The whole card links to the service page. */
export function ServiceCard({ service }: { service: Service }) {
  const accent = accentFor(service.accent);
  const href = `/services/${service.slug}`;

  return (
    <article className={cardShell}>
      <Link href={href} className="absolute inset-0 z-10 rounded-2xl" aria-label={`Learn more about ${service.title}`}>
        <span className="sr-only">Learn more about {service.title}</span>
      </Link>

      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <SmartImage
          src={service.image}
          alt={service.imageAlt || service.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className={cn("absolute top-4 left-4 flex size-11 items-center justify-center rounded-xl bg-white/95 shadow-sm", accent.text)}>
          <Icon name={service.icon} className="size-5" />
        </span>
        {service.price && (
          <span className="absolute right-4 bottom-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand-navy-900 shadow-sm backdrop-blur">
            {service.price}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-2xl font-bold text-foreground">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>

        {service.features.length > 0 && (
          <ul className="mt-5 space-y-2.5">
            {service.features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex gap-2.5 text-sm text-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-brand-lime-600" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <span className={cn("inline-flex items-center gap-1.5 font-semibold", accent.text)}>
            Learn more
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </span>
          {service.timeline && <span className="text-xs text-muted-foreground">{service.timeline}</span>}
        </div>
      </div>
    </article>
  );
}

/** Wide card for the first (featured) post on the blog index. */
export function FeaturedPostCard({ post }: { post: PostWithReading }) {
  return (
    <article className="group relative grid h-full overflow-hidden rounded-2xl border bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-navy-200 hover:shadow-lift md:grid-cols-2">
      <Link href={`/blog/${post.slug}`} className="absolute inset-0 z-10 rounded-2xl" aria-label={post.title}>
        <span className="sr-only">Read: {post.title}</span>
      </Link>

      <div className="relative min-h-60 overflow-hidden bg-muted">
        <SmartImage
          src={post.coverImage}
          alt=""
          fill
          sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-navy-800 shadow-sm">
          {post.category}
        </span>
      </div>

      <div className="flex flex-col justify-center p-7 sm:p-9">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {post.publishedAt && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-3.5" aria-hidden="true" />
              {formatDate(post.publishedAt)}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden="true" />
            {post.readingMinutes} min read
          </span>
        </p>
        <h3 className="mt-3 font-heading text-2xl leading-snug font-bold text-foreground">{post.title}</h3>
        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-navy-700">
          Read article
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

/** Blog card for the homepage, the blog index and related posts. */
export function PostCard({ post, compact = false }: { post: PostWithReading; compact?: boolean }) {
  return (
    <article className={cardShell}>
      <Link href={`/blog/${post.slug}`} className="absolute inset-0 z-10 rounded-2xl" aria-label={post.title}>
        <span className="sr-only">Read: {post.title}</span>
      </Link>

      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        {post.coverImage ? (
          <SmartImage
            src={post.coverImage}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}
        <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-navy-800 shadow-sm">
          {post.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {post.publishedAt && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-3.5" aria-hidden="true" />
              {formatDate(post.publishedAt)}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden="true" />
            {post.readingMinutes} min read
          </span>
        </p>

        <h3 className={cn("mt-3 font-heading font-bold leading-snug text-foreground", compact ? "text-lg" : "text-xl")}>
          {post.title}
        </h3>
        {!compact && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>}

        <div className="mt-auto pt-5">
          <span className="inline-flex items-center gap-1.5 font-semibold text-brand-navy-700">
            Read article
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}
