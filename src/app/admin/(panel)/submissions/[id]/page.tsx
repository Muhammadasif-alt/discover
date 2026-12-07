import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail, Phone } from "lucide-react";

import { PageHeader } from "@/components/admin/page-header";
import { SubmissionEditor } from "@/components/admin/submission-editor";
import { ButtonLink } from "@/components/shared/button-link";
import { formatDateTime } from "@/lib/format";
import { getSubmission } from "@/lib/data/admin";
import { requireRequest } from "@/lib/request-context";

export const metadata: Metadata = { title: "Submission" };

type SubmissionPageProps = { params: Promise<{ id: string }> };

export default async function SubmissionPage({ params }: SubmissionPageProps) {
  await requireRequest();
  const { id } = await params;
  const submission = await getSubmission(id);
  if (!submission) notFound();

  const name = [submission.firstName, submission.lastName].filter(Boolean).join(" ") || "Unnamed visitor";
  const telHref = submission.phone ? `tel:${submission.phone.replace(/[^\d+]/g, "")}` : "";

  return (
    <>
      <PageHeader
        eyebrow="Submission"
        title={name}
        description={`Received ${formatDateTime(submission.createdAt)} · ${submission.email}`}
        actions={
          <>
            <ButtonLink variant="outline" href={`mailto:${submission.email}`}>
              <Mail data-icon="inline-start" />
              Reply by email
            </ButtonLink>
            {telHref && (
              <ButtonLink variant="outline" href={telHref}>
                <Phone data-icon="inline-start" />
                Call
              </ButtonLink>
            )}
          </>
        }
      />
      <SubmissionEditor submission={submission} />
    </>
  );
}
