import type { Metadata } from "next";

import { PageHeader } from "@/components/site/page-header";
import { CtaSection } from "@/components/site/sections/faq-cta";
import { Container } from "@/components/shared/container";
import { Icon } from "@/components/shared/icon";
import { Markdown } from "@/components/shared/markdown";
import { SectionHeading } from "@/components/shared/section-heading";
import { SmartImage } from "@/components/shared/smart-image";
import { getSiteContent } from "@/lib/data/site";
import { stripMarkdown, truncate } from "@/lib/text";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Divorce Starter is a self-help legal document preparation service helping with divorce, immigration and bankruptcy paperwork. Flat pricing, plain-English guidance, support until you file.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const content = await getSiteContent();
  const { about, cta, brand } = content;
  const introText = truncate(stripMarkdown(about.intro), 240);

  return (
    <>
      <PageHeader eyebrow="About us" title={about.title} titleAccent={about.titleAccent} description={introText} />

      <section className="py-16 lg:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border bg-white shadow-soft">
              <SmartImage src={about.image} alt={about.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -right-3 -bottom-6 max-w-[70%] rounded-2xl border bg-white p-4 shadow-lift sm:-right-6">
              <p className="flex items-center gap-2.5 text-sm font-bold text-foreground">
                <span className="flex size-9 items-center justify-center rounded-lg bg-brand-lime-100 text-brand-lime-700">
                  <Icon name="leaf" className="size-4" />
                </span>
                {brand.tagline || "A fresh start, one form at a time."}
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <Markdown content={about.intro} />
            <div>
              <h3 className="font-heading text-2xl font-bold text-foreground">{about.missionTitle}</h3>
              <Markdown content={about.mission} className="mt-4" />
            </div>
          </div>
        </Container>
      </section>

      {about.values.length > 0 && (
        <section className="bg-muted/50 py-20 lg:py-28">
          <Container>
            <SectionHeading eyebrow="Our values" title={about.valuesTitle} />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {about.values.map((value) => (
                <div key={value.title} className="rounded-2xl border bg-white p-6 shadow-soft">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-brand-navy-50 text-brand-navy-700">
                    <Icon name={value.icon} className="size-6" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-bold text-foreground">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>

            {about.secondaryImage && (
              <div className="relative mt-14 aspect-[21/9] overflow-hidden rounded-[2rem] border bg-white shadow-soft">
                <SmartImage
                  src={about.secondaryImage}
                  alt={about.secondaryImageAlt}
                  fill
                  sizes="(min-width: 1280px) 1216px, 100vw"
                  className="object-cover"
                />
                {about.values[0] && (
                  <p className="absolute right-5 bottom-5 left-5 max-w-md rounded-xl bg-white/95 px-4 py-3 text-sm font-semibold text-foreground shadow-sm sm:right-6 sm:bottom-6 sm:left-6">
                    <span className="block font-heading text-base text-brand-navy-800">{about.values[0].title}</span>
                    <span className="font-normal text-muted-foreground">{about.values[0].description}</span>
                  </p>
                )}
              </div>
            )}
          </Container>
        </section>
      )}

      <div className="pt-20 lg:pt-28">
        <CtaSection cta={cta} brand={brand} />
      </div>
    </>
  );
}
