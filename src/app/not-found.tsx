import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

import { Logo } from "@/components/shared/logo";
import { SiteFooter } from "@/components/site/site-footer";
import { getSiteContent } from "@/lib/data/site";
import { getServices } from "@/lib/data/services";
import { ButtonLink } from "@/components/shared/button-link";

export default async function NotFound() {
  const [content, services] = await Promise.all([getSiteContent(), getServices()]);

  return (
    <div className="flex min-h-svh flex-col bg-white">
      <header className="border-b">
        <div className="container-x flex h-[76px] items-center">
          <Link href="/" aria-label={`${content.brand.name} — home`}>
            <Logo src={content.brand.logo} alt={content.brand.name} />
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center">
        <div className="container-x flex flex-col items-center py-20 text-center">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-brand-navy-50 text-brand-navy-700">
            <Compass className="size-8" />
          </span>
          <p className="mt-8 font-heading text-7xl font-extrabold tracking-tight text-brand-navy-800 sm:text-8xl">404</p>
          <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            We could not find that page.
          </h1>
          <p className="mt-3 max-w-md text-lg text-muted-foreground">
            The link may be out of date or the page may have moved. Here are a few places to go instead.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink size="lg" href="/">
              Back to the homepage
              <ArrowRight data-icon="inline-end" />
            </ButtonLink>
            <ButtonLink size="lg" variant="outline" href="/contact">
              Contact us
            </ButtonLink>
          </div>

          {services.length > 0 && (
            <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="text-brand-navy-700 underline-offset-4 hover:underline">
                    {service.title} paperwork
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
