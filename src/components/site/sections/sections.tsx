import { ArrowRight } from "lucide-react";

import type { Service, SiteContent } from "@/lib/schemas/content";
import { Container } from "@/components/shared/container";
import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { SmartImage } from "@/components/shared/smart-image";
import { Star } from "@/components/shared/icon";
import type { PostWithReading } from "@/lib/data/posts";

import { PostCard, ServiceCard } from "@/components/site/cards";
import { ButtonLink } from "@/components/shared/button-link";

export function ServicesSection({ services }: { services: Service[] }) {
  if (services.length === 0) return null;

  return (
    <section id="services" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Our services"
          title="Three ways we can help you"
          titleAccent="move forward."
          description="Pick the paperwork you need. Every service includes a dedicated document specialist, a flat price and support until you file."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function HowItWorksSection({ steps }: { steps: SiteContent["steps"] }) {
  return (
    <section className="bg-muted/50 py-20 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-last lg:order-first">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border bg-white shadow-soft">
            <SmartImage
              src={steps.image}
              alt={steps.imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          {steps.items[0] && (
            <div className="absolute -right-3 -bottom-6 max-w-[85%] rounded-2xl border bg-white p-4 shadow-lift sm:-right-6">
              <p className="flex items-center gap-2.5 text-sm font-bold text-foreground">
                <Icon name="clock" className="size-4 shrink-0 text-brand-sky-600" />
                Start today: {steps.items[0].title.toLowerCase()}
              </p>
            </div>
          )}
        </div>

        <div>
          <SectionHeading align="left" eyebrow="How it works" title={steps.title} description={steps.description} />

          <ol className="relative mt-10 space-y-8 before:absolute before:top-3 before:bottom-3 before:left-5 before:w-px before:bg-brand-navy-100">
            {steps.items.map((step, index) => (
              <li key={step.title} className="relative flex gap-4 sm:gap-5">
                <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-navy-800 font-heading text-sm font-bold text-white ring-4 ring-[var(--color-muted)]">
                  {index + 1}
                </span>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-sky-50 text-brand-sky-700">
                  <Icon name={step.icon} />
                </span>
                <div className="pt-0.5">
                  <h3 className="font-heading text-lg font-bold text-foreground">{step.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

export function WhyUsSection({ whyUs }: { whyUs: SiteContent["whyUs"] }) {
  return (
    <section className="relative overflow-hidden bg-brand-navy-950 py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_0%,var(--color-brand-navy-800),transparent)]"
      />
      <Container className="relative">
        <SectionHeading
          tone="dark"
          eyebrow="Why Divorce Starter"
          title={whyUs.title}
          description={whyUs.description}
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-brand-lime-400/40 hover:bg-white/[0.08]"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-brand-lime-500/15 text-brand-lime-300">
                <Icon name={item.icon} className="size-6" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{item.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function TestimonialsSection({ testimonials }: { testimonials: SiteContent["testimonials"] }) {
  if (testimonials.items.length === 0) return null;

  return (
    <section className="py-20 lg:py-28">
      <Container>
        <SectionHeading eyebrow="Testimonials" title={testimonials.title} description={testimonials.description} />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.items.map((item) => (
            <figure
              key={`${item.name}-${item.quote.slice(0, 24)}`}
              className="flex h-full flex-col rounded-2xl border bg-white p-6 shadow-soft"
            >
              <div className="flex gap-0.5" role="img" aria-label={`${item.rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    className={index < item.rating ? "size-4 fill-brand-sun-500 text-brand-sun-500" : "size-4 text-border"}
                  />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground">{item.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t pt-5">
                {item.avatar ? (
                  <SmartImage src={item.avatar} alt="" width={44} height={44} className="size-11 rounded-full object-cover" />
                ) : (
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-navy-50 font-heading text-sm font-bold text-brand-navy-800">
                    {item.name.charAt(0)}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-foreground">{item.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{item.location}</p>
                </div>
                {item.service && (
                  <span className="ml-auto shrink-0 rounded-full bg-brand-navy-50 px-2.5 py-1 text-xs font-semibold text-brand-navy-700">
                    {item.service}
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function BlogPreviewSection({ posts }: { posts: PostWithReading[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="bg-muted/50 py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            eyebrow="From the blog"
            title="Helpful reads before you"
            titleAccent="start."
            description="Plain-English guides on divorce, immigration and bankruptcy paperwork."
            className="max-w-xl"
          />
          <ButtonLink variant="outline" className="self-start bg-white sm:self-auto" href="/blog">
            View all articles
            <ArrowRight data-icon="inline-end" />
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </Container>
    </section>
  );
}
