import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Plus, Settings2 } from "lucide-react";

import { PageHeader } from "@/components/admin/page-header";
import { ButtonLink } from "@/components/shared/button-link";
import { Icon } from "@/components/shared/icon";
import { SmartImage } from "@/components/shared/smart-image";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { listServicesAdmin } from "@/lib/data/admin";
import { accentFor } from "@/components/site/service-accent";
import { requireRequest } from "@/lib/request-context";

export const metadata: Metadata = { title: "Services" };

export default async function ServicesAdminPage() {
  await requireRequest();
  const services = await listServicesAdmin();

  return (
    <>
      <PageHeader
        title="Services"
        description="The services shown on the website: their pages, prices, photos and questions."
        actions={
          <ButtonLink href="/admin/services/new">
            <Plus data-icon="inline-start" />
            New service
          </ButtonLink>
        }
      />

      {services.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-white">
          <Empty className="py-20">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Settings2 />
              </EmptyMedia>
              <EmptyTitle>No services found</EmptyTitle>
              <EmptyDescription>
                Run <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">npm run db:seed</code> to load Divorce,
                Immigration and Bankruptcy, or create the first one yourself.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const accent = accentFor(service.accent);
            return (
              <Link
                key={service.id}
                href={`/admin/services/${service.id}`}
                className="group grid overflow-hidden rounded-xl border bg-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
              >
                <div className="relative aspect-[16/7] bg-muted">
                  {service.image ? (
                    <SmartImage src={service.image} alt="" fill sizes="(min-width: 1280px) 360px, (min-width: 768px) 45vw, 100vw" className="object-cover" />
                  ) : null}
                  <span className={`absolute top-3 left-3 flex size-9 items-center justify-center rounded-lg bg-white/95 shadow-sm ${accent.text}`}>
                    <Icon name={service.icon} className="size-4.5" />
                  </span>
                  {!service.isActive && (
                    <span className="absolute top-3 right-3 rounded-md bg-foreground/80 px-2 py-0.5 text-xs font-semibold text-white">
                      Hidden
                    </span>
                  )}
                </div>
                <div className="grid gap-1 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-heading text-base font-bold text-foreground group-hover:text-brand-navy-800">{service.title || "Untitled service"}</h2>
                    <span className="text-xs text-muted-foreground">#{service.sortOrder}</span>
                  </div>
                  {service.tagline && <p className="line-clamp-2 text-sm text-muted-foreground">{service.tagline}</p>}
                  <p className="mt-1 flex flex-wrap gap-x-3 text-xs font-medium text-brand-navy-700">
                    {service.price && <span>{service.price}</span>}
                    {service.timeline && <span className="text-muted-foreground">{service.timeline}</span>}
                  </p>
                  <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                    <ExternalLink className="size-3" aria-hidden="true" />
                    /services/{service.slug}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
