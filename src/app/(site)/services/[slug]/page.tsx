import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, ListChecks, Phone, Wallet } from "lucide-react";

import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { PostCard } from "@/components/site/cards";
import { LeadForm } from "@/components/site/lead-form";
import { accentFor } from "@/components/site/service-accent";
import { Container } from "@/components/shared/container";
import { Icon } from "@/components/shared/icon";
import { Markdown } from "@/components/shared/markdown";
import { SmartImage } from "@/components/shared/smart-image";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { leadServices, type LeadService } from "@/lib/schemas/submission";
import { getServiceBySlug, getServices } from "@/lib/data/services";
import { getPublishedPosts } from "@/lib/data/posts";
import { getSiteContent } from "@/lib/data/site";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { ButtonLink } from "@/components/shared/button-link";

type ServicePageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service not found" };

  return {
    title: `${service.title} document preparation`,
    description: service.metaDescription || service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} paperwork, made simple`,
      description: service.metaDescription || service.summary,
      url: `/services/${service.slug}`,
      images: service.image ? [{ url: service.image }] : undefined,
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const [service, content, posts] = await Promise.all([getServiceBySlug(slug), getSiteContent(), getPublishedPosts()]);

  if (!service) notFound();

  const { brand } = content;
  const accent = accentFor(service.accent);
  const telHref = brand.phone ? `tel:${brand.phone.replace(/[^\d+]/g, "")}` : "";
  const leadService: LeadService = (leadServices as readonly string[]).includes(service.slug)
    ? (service.slug as LeadService)
    : "general";

  const serviceName = service.title.toLowerCase();
  const related = posts
    .filter((post) => [post.category.toLowerCase(), ...post.tags.map((tag) => tag.toLowerCase())].includes(serviceName))
    .slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} document preparation`,
    description: service.metaDescription || service.summary,
    areaServed: "US",
    provider: {
      "@type": "Organization",
      name: brand.name,
      url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
      telephone: brand.phone || undefined,
      email: brand.email || undefined,
    },
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-brand-navy-50/80 to-white">
        <Container className="grid items-center gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
          <div>
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/#services" }, { label: service.title }]} />

            <div className="mt-8 flex items-center gap-4">
              <span className={`flex size-14 items-center justify-center rounded-2xl bg-white shadow-sm ${accent.text}`}>
                <Icon name={service.icon} className="size-7" />
              </span>
              <h1 className="font-heading text-4xl leading-none font-extrabold tracking-tight text-foreground sm:text-5xl">
                {service.title}
              </h1>
            </div>

            <p className="mt-5 font-heading text-xl leading-snug font-semibold text-brand-navy-800 sm:text-2xl">
              {service.tagline}
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">{service.summary}</p>

            {(service.price || service.timeline) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {service.price && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand-lime-200 bg-brand-lime-50 px-4 py-1.5 text-sm font-bold text-brand-lime-800">
                    <Wallet className="size-4" aria-hidden="true" />
                    {service.price}
                  </span>
                )}
                {service.timeline && (
                  <span className="inline-flex items-center gap-2 rounded-full border bg-white px-4 py-1.5 text-sm font-medium text-foreground">
                    <Clock className="size-4 text-brand-sky-600" aria-hidden="true" />
                    {service.timeline}
                  </span>
                )}
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink size="lg" href="#contact-form">
                Start my {service.title.toLowerCase()} paperwork
                <ArrowRight data-icon="inline-end" />
              </ButtonLink>
              {telHref && (
                <ButtonLink size="lg" variant="outline" className="bg-white" href={telHref}>
                  <Phone data-icon="inline-start" />
                  Questions? Call us
                </ButtonLink>
              )}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border bg-white shadow-lift">
              <SmartImage
                src={service.image}
                alt={service.imageAlt || service.title}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            {service.features.length > 0 && (
              <div className="absolute -bottom-6 -left-2 rounded-2xl border bg-white p-4 shadow-lift sm:-left-8">
                <p className="flex items-center gap-2.5 text-sm font-bold text-foreground">
                  <Icon name="list-checks" className="size-4 text-brand-lime-600" />
                  {service.features.length} things included
                </p>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* What is included */}
      {service.features.length > 0 && (
        <section className="py-16 lg:py-24">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold tracking-wide text-brand-navy-700 uppercase">What is included</p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Everything you need to file, {service.title === "Divorce" ? "nothing you do not." : "prepared for you."}
              </h2>
            </div>

            <ul className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2">
              {service.features.map((feature) => (
                <li key={feature} className="flex gap-3 rounded-2xl border bg-white p-5 shadow-soft">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-lime-100 text-brand-lime-700">
                    <Icon name="circle-check" className="size-5" />
                  </span>
                  <span className="pt-1 leading-relaxed font-medium text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* Overview */}
      {service.description && (
        <section className="bg-muted/50 py-16 lg:py-24">
          <Container className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
            <div className="rounded-[2rem] border bg-white p-7 shadow-soft sm:p-10">
              <Markdown content={service.description} />
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              {service.steps.length > 0 && (
                <div className="rounded-2xl border bg-white p-6 shadow-soft">
                  <h3 className="font-heading text-lg font-bold text-foreground">The process</h3>
                  <ol className="mt-5 space-y-5">
                    {service.steps.map((step, index) => (
                      <li key={step.title} className="flex gap-4">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-navy-800 font-heading text-sm font-bold text-white">
                          {index + 1}
                        </span>
                        <div>
                          <p className="font-semibold text-foreground">{step.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="rounded-2xl bg-brand-navy-900 p-6 text-white">
                <p className="font-heading text-lg font-bold">Not sure where to start?</p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Tell us about your situation. We will confirm whether we can help and send a flat price in writing, with no
                  obligation.
                </p>
                <ButtonLink className="mt-5 w-full bg-white text-brand-navy-900 hover:bg-brand-navy-50" href="#contact-form">
                  Get a free consultation
                </ButtonLink>
              </div>
            </aside>
          </Container>
        </section>
      )}

      {/* Requirements + FAQs */}
      {(service.requirements.length > 0 || service.faqs.length > 0) && (
        <section className="py-16 lg:py-24">
          <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            {service.requirements.length > 0 && (
              <div className="rounded-[2rem] border bg-white p-7 shadow-soft sm:p-10">
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-sky-50 text-brand-sky-700">
                  <ListChecks className="size-6" />
                </span>
                <h2 className="mt-5 font-heading text-2xl font-bold text-foreground sm:text-3xl">What you will need</h2>
                <p className="mt-2 text-muted-foreground">
                  Have these ready and your questionnaire will go quickly. Do not worry if something is missing, we will help you
                  get it.
                </p>
                <ul className="mt-7 grid gap-3">
                  {service.requirements.map((item) => (
                    <li key={item} className="flex gap-3 rounded-xl border bg-muted/40 p-3.5">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-lime-500 text-brand-navy-950">
                        <Icon name="check" className="size-3.5" />
                      </span>
                      <span className="text-sm leading-relaxed font-medium text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.faqs.length > 0 && (
              <div className="self-start">
                <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">{service.title} questions, answered</h2>
                <Accordion className="mt-5 rounded-[2rem] border bg-white px-4 py-2 shadow-soft sm:px-6">
                  {service.faqs.map((faq, index) => (
                    <AccordionItem key={faq.question} value={`faq-${index}`} className="px-2">
                      <AccordionTrigger className="py-5 font-heading text-base font-semibold hover:no-underline [&_svg]:text-brand-navy-700">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-base leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            )}
          </Container>
        </section>
      )}

      {/* Lead form */}
      <section id="contact-form" className="scroll-mt-24 bg-muted/50 py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold tracking-wide text-brand-navy-700 uppercase">Free consultation</p>
            <h2 className="mt-3 font-heading text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl">
              Start your {service.title.toLowerCase()} paperwork
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Fill in the form and a document specialist will reply within one business day with next steps and a flat price.
            </p>
            <ul className="mt-7 space-y-3">
              <li className="flex items-center gap-3 text-sm font-medium text-foreground">
                <Icon name="badge-check" className="size-5 text-brand-lime-600" />
                No obligation, free consultation
              </li>
              <li className="flex items-center gap-3 text-sm font-medium text-foreground">
                <Icon name="lock" className="size-5 text-brand-lime-600" />
                Your information stays private
              </li>
              <li className="flex items-center gap-3 text-sm font-medium text-foreground">
                <Icon name="users" className="size-5 text-brand-lime-600" />
                Support from a real specialist until you file
              </li>
            </ul>
          </div>

          <div className="rounded-[2rem] border bg-white p-6 shadow-soft sm:p-8 lg:p-10">
            <h3 className="font-heading text-2xl font-bold text-foreground">Tell us about your situation</h3>
            <div className="mt-6">
              <LeadForm service={leadService} source={`service:${service.slug}`} configured={isSupabaseConfigured()} />
            </div>
          </div>
        </Container>
      </section>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="py-16 lg:py-24">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="text-sm font-semibold tracking-wide text-brand-navy-700 uppercase">From the blog</p>
                <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-foreground">Learn more first</h2>
              </div>
              <Link href="/blog" className="hidden shrink-0 font-semibold text-brand-navy-700 underline-offset-4 hover:underline sm:block">
                View all articles
              </Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
