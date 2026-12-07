import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";

import { LeadForm } from "@/components/site/lead-form";
import { PageHeader } from "@/components/site/page-header";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { SmartImage } from "@/components/shared/smart-image";
import { getSiteContent } from "@/lib/data/site";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Tell us what you need and a document specialist will reply within one business day with next steps and a flat price.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const content = await getSiteContent();
  const { contact, brand } = content;
  const telHref = brand.phone ? `tel:${brand.phone.replace(/[^\d+]/g, "")}` : "";

  return (
    <>
      <PageHeader eyebrow="Contact" title={contact.title} description={contact.description} />

      <section className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              title="We make it easy to"
              titleAccent="reach a real person."
              description="Prefer to talk before you start? Call, email or send a message. We answer during business hours and reply in writing within one business day."
            />

            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {telHref && (
                <ContactCard
                  icon={<Phone className="size-5" />}
                  label="Call us"
                  value={brand.phone}
                  href={telHref}
                  hint={brand.hours}
                />
              )}
              {brand.email && (
                <ContactCard
                  icon={<Mail className="size-5" />}
                  label="Email us"
                  value={brand.email}
                  href={`mailto:${brand.email}`}
                  hint={contact.responseTime}
                />
              )}
              {brand.address && <ContactCard icon={<MapPin className="size-5" />} label="Visit us" value={brand.address} />}
            </ul>

            <div className="mt-10 hidden overflow-hidden rounded-[2rem] border bg-white shadow-soft lg:block">
              <SmartImage
                src="/images/contact/consultation.webp"
                alt="A document specialist talking with clients at a table"
                width={1400}
                height={933}
                sizes="(min-width: 1024px) 480px, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="rounded-[2rem] border bg-white p-6 shadow-soft sm:p-8 lg:p-10">
            <h2 className="font-heading text-2xl font-bold text-foreground">Send us a message</h2>
            <p className="mt-2 text-muted-foreground">
              Tell us a little about your situation. There is no obligation and the consultation is free.
            </p>
            <div className="mt-8">
              <LeadForm source="contact-page" configured={isSupabaseConfigured()} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  hint?: string;
}) {
  const body = (
    <>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-sky-50 text-brand-sky-700">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-muted-foreground">{label}</span>
        <span className="block truncate text-base font-bold text-foreground">{value}</span>
        {hint && <span className="mt-0.5 block text-xs text-muted-foreground">{hint}</span>}
      </span>
    </>
  );

  return (
    <li>
      {href ? (
        <a href={href} className="flex items-center gap-4 rounded-2xl border bg-white p-5 transition-colors hover:border-brand-navy-200 hover:bg-brand-navy-50/40">
          {body}
        </a>
      ) : (
        <div className="flex items-center gap-4 rounded-2xl border bg-white p-5">{body}</div>
      )}
    </li>
  );
}
