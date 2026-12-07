import type { Metadata } from "next";

import { PageHeader } from "@/components/admin/page-header";
import { SubmissionsTable } from "@/components/admin/submissions-table";
import { SubmissionsToolbar, toQuery, type SubmissionStatusFilter } from "@/components/admin/submissions-toolbar";
import { listSubmissions } from "@/lib/data/admin";
import { submissionStatuses } from "@/lib/schemas/submission";
import { requireRequest } from "@/lib/request-context";

export const metadata: Metadata = { title: "Submissions" };

type SubmissionsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function pick(params: Record<string, string | string[] | undefined>, key: string): string {
  const value = params[key];
  return typeof value === "string" ? value.trim() : "";
}

export default async function SubmissionsPage({ searchParams }: SubmissionsPageProps) {
  await requireRequest();
  const params = await searchParams;

  const rawStatus = pick(params, "status");
  const status: SubmissionStatusFilter =
    rawStatus === "open" || (submissionStatuses as readonly string[]).includes(rawStatus)
      ? (rawStatus as SubmissionStatusFilter)
      : "all";
  const service = pick(params, "service");
  const query = pick(params, "q");
  const page = Math.max(1, Number.parseInt(pick(params, "page") || "1", 10) || 1);

  const result = await listSubmissions({ status, service, query, page });
  const makeHref = (pageNumber: number) =>
    `/admin/submissions${toQuery({
      status: status === "all" ? undefined : status,
      service: service && service !== "all" ? service : undefined,
      q: query || undefined,
      page: pageNumber > 1 ? String(pageNumber) : undefined,
    })}`;

  return (
    <>
      <PageHeader
        title="Submissions"
        description="Every message sent through the contact forms on your website. Open one to read, edit or reply."
      />

      <SubmissionsToolbar status={status} service={service} query={query} />
      <SubmissionsTable page={result} makeHref={makeHref} />
    </>
  );
}
