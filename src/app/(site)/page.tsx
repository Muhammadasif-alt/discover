import type { Metadata } from "next";

import { getPublishedPosts } from "@/lib/data/posts";
import { getServices } from "@/lib/data/services";
import { getSiteContent } from "@/lib/data/site";
import { StatsBar, Hero } from "@/components/site/sections/hero";
import {
  BlogPreviewSection,
  HowItWorksSection,
  ServicesSection,
  TestimonialsSection,
  WhyUsSection,
} from "@/components/site/sections/sections";
import { CtaSection, FaqSection } from "@/components/site/sections/faq-cta";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSiteContent();
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: "/" },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: "/",
      images: seo.ogImage ? [{ url: seo.ogImage }] : undefined,
    },
  };
}

export default async function HomePage() {
  const [content, services, posts] = await Promise.all([getSiteContent(), getServices(), getPublishedPosts()]);

  return (
    <>
      <Hero hero={content.hero} stats={content.stats} />
      <StatsBar stats={content.stats} />
      <ServicesSection services={services} />
      <HowItWorksSection steps={content.steps} />
      <WhyUsSection whyUs={content.whyUs} />
      <TestimonialsSection testimonials={content.testimonials} />
      <BlogPreviewSection posts={posts} />
      <FaqSection faq={content.faq} brand={content.brand} />
      <CtaSection cta={content.cta} brand={content.brand} />
    </>
  );
}
