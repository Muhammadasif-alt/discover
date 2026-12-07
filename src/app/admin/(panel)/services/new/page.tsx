import type { Metadata } from "next";

import { BackLink } from "@/components/admin/back-link";
import { PageHeader } from "@/components/admin/page-header";
import { ServiceForm } from "@/components/admin/service-form";
import { listServicesAdmin } from "@/lib/data/admin";
import { serviceSchema } from "@/lib/schemas/content";
import { requireRequest } from "@/lib/request-context";

export const metadata: Metadata = { title: "New service" };

export default async function NewServicePage() {
  await requireRequest();
  // Start from the schema defaults so switches and selects begin in a sensible state.
  const existing = await listServicesAdmin();
  const service = serviceSchema.parse({
    sortOrder: existing.length,
    isActive: true,
  });

  return (
    <>
      <PageHeader
        eyebrow={<BackLink href="/admin/services">Services</BackLink>}
        title="New service"
        description="Add a service to the website. It appears in the navigation and on the homepage as soon as it is visible."
      />
      <ServiceForm service={service} />
    </>
  );
}
