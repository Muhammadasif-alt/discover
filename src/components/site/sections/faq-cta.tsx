import { ArrowRight, Phone } from "lucide-react";

import type { Brand, SiteContent } from "@/lib/schemas/content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Swoosh } from "@/components/shared/swoosh";
import { ButtonLink } from "@/components/shared/button-link";

export function FaqSection({ faq, brand }: { faq: SiteContent["faq"]; brand: Brand }) {
  if (faq.items.length === 0) return null;

  return (
    <section className="py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading align="left" eyebrow="FAQ" title={faq.title} description={faq.description} />
          <div className="mt-8 rounded-2xl border bg-muted/50 p-6">
            <p className="font-heading text-lg font-bold text-foreground">Still have a question?</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Talk to a document specialist{brand.hours ? `, ${brand.hours}` : ""}.
            </p>
            <ButtonLink className="mt-4" href="/contact">
              Contact us
              <ArrowRight data-icon="inline-end" />
            </ButtonLink>
          </div>
        </div>

        <Accordion className="rounded-2xl border bg-white px-4 shadow-soft sm:px-6">
          {faq.items.map((item, index) => (
            <AccordionItem key={item.question} value={`faq-${index}`} className="px-2">
              <AccordionTrigger className="py-5 font-heading text-base font-semibold hover:no-underline [&_svg]:text-brand-navy-700">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}

/** Full-width call to action right above the footer. */
export function CtaSection({ cta, brand }: { cta: SiteContent["cta"]; brand: Brand }) {
  const telHref = brand.phone ? `tel:${brand.phone.replace(/[^\d+]/g, "")}` : "";

  return (
    <section className="pb-20 lg:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-navy-900 px-6 py-16 text-center text-white sm:px-12 lg:py-20">
          <Swoosh className="absolute -right-24 -bottom-36 w-[520px] opacity-25" />
          <Swoosh className="absolute -top-36 -left-28 w-[420px] rotate-180 opacity-10" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{cta.title}</h2>
            {cta.description && <p className="mt-4 text-lg leading-relaxed text-white/75">{cta.description}</p>}

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink size="xl" variant="brand" href={cta.buttonHref}>
                {cta.buttonLabel}
                <ArrowRight data-icon="inline-end" />
              </ButtonLink>
              {telHref && (
                <ButtonLink 
                  size="xl"
                  variant="outline"
                  className="border-white/25 bg-white/5 text-white hover:bg-white/10 hover:text-white" href={telHref}>
                  <Phone data-icon="inline-start" />
                  {brand.phone}
                </ButtonLink>
              )}
            </div>

            {cta.note && <p className="mt-4 text-sm text-white/60">{cta.note}</p>}
          </div>
        </div>
      </Container>
    </section>
  );
}
