import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/shared/logo";
import { getServices } from "@/lib/data/services";
import { getCurrentYear, getSiteContent } from "@/lib/data/site";

export async function SiteFooter() {
  const [content, services, year] = await Promise.all([getSiteContent(), getServices(), getCurrentYear()]);
  const { brand, legal } = content;
  const telHref = brand.phone ? `tel:${brand.phone.replace(/[^\d+]/g, "")}` : "";

  return (
    <footer className="border-t bg-muted/50">
      <div className="container-x py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr]">
          <div>
            <Link href="/" aria-label={`${brand.name} — home`} className="inline-block rounded-lg">
              <Logo src={brand.logo} alt={brand.name} />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{brand.tagline}</p>
          </div>

          <FooterColumn title="Services">
            {services.map((service) => (
              <FooterLink key={service.slug} href={`/services/${service.slug}`}>
                {service.title}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Company">
            <FooterLink href="/about">About us</FooterLink>
            <FooterLink href="/blog">Blog</FooterLink>
            <FooterLink href="/contact">Contact</FooterLink>
            <FooterLink href="/contact">Free consultation</FooterLink>
          </FooterColumn>

          <FooterColumn title="Contact">
            {telHref && (
              <FooterContact icon={<Phone className="size-4" />} href={telHref}>
                {brand.phone}
              </FooterContact>
            )}
            {brand.email && (
              <FooterContact icon={<Mail className="size-4" />} href={`mailto:${brand.email}`}>
                {brand.email}
              </FooterContact>
            )}
            {brand.address && (
              <FooterContact icon={<MapPin className="size-4" />}>{brand.address}</FooterContact>
            )}
            {brand.hours && <FooterContact icon={<Clock className="size-4" />}>{brand.hours}</FooterContact>}
          </FooterColumn>
        </div>

        {legal.disclaimer && (
          <p className="mt-12 rounded-xl border bg-background px-5 py-4 text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Please note: </span>
            {legal.disclaimer}
          </p>
        )}

        <div className="mt-6 flex flex-col gap-3 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brand.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <FooterLink href="/privacy">Privacy Policy</FooterLink>
            <FooterLink href="/terms">Terms of Use</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-heading text-sm font-bold tracking-wide text-foreground uppercase">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-muted-foreground transition-colors hover:text-brand-navy-700">
        {children}
      </Link>
    </li>
  );
}

function FooterContact({
  icon,
  href,
  children,
}: {
  icon: React.ReactNode;
  href?: string;
  children: React.ReactNode;
}) {
  const className = "flex items-start gap-3 text-muted-foreground transition-colors hover:text-foreground";
  return (
    <li>
      {href ? (
        <a href={href} className={className}>
          <span className="mt-0.5 text-brand-sky-600">{icon}</span>
          <span>{children}</span>
        </a>
      ) : (
        <div className={className}>
          <span className="mt-0.5 text-brand-sky-600">{icon}</span>
          <span>{children}</span>
        </div>
      )}
    </li>
  );
}
