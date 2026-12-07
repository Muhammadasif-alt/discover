import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";

import { BackLink } from "@/components/admin/back-link";
import { PageHeader } from "@/components/admin/page-header";
import { ServiceForm } from "@/components/admin/service-form";
import { ButtonLink } from "@/components/shared/button-link";
import { listServicesAdmin } from "@/lib/data/admin";
import { requireRequest } from "@/lib/request-context";

export const metadata: Metadata = { title: "Edit service" };

type EditServicePageProps = { params: Promise<{ id: string }> };

export default async function EditServicePage({ params }: EditServicePageProps) {
  await requireRequest();
  const { id } = await params;
  const services = await listServicesAdmin();
  const service = services.find((item) => item.id === id);
  if (!service) notFound();

  return (
    <>
      <PageHeader
        eyebrow={<BackLink href="/admin/services">Services</BackLink>}
        title={service.title || "Untitled service"}
        badge={
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${
              service.isActive
                ? "bg-brand-lime-50 text-brand-lime-800 ring-brand-lime-200"
                : "bg-muted text-muted-foreground ring-border"
            }`}
          >
            {service.isActive ? "Visible" : "Hidden"}
          </span>
        }
        description={`${service.price ? `${service.price} · ` : ""}Live at /services/${service.slug}`}
        actions={
          service.isActive ? (
            <ButtonLink variant="outline" href={`/services/${service.slug}`} target="_blank" rel="noopener noreferrer">
              <ExternalLink data-icon="inline-start" />
              View on the website
            </ButtonLink>
          ) : undefined
        }
      />
      <ServiceForm service={service} />
    </>
  );
}
