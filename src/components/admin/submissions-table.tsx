import Link from "next/link";
import { ChevronLeft, ChevronRight, Inbox } from "lucide-react";

import { ServiceTag, SubmissionStatusBadge } from "@/components/admin/status-badge";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { formatDateTime } from "@/lib/format";
import { describeSource } from "@/lib/source";
import type { Submission } from "@/lib/schemas/submission";
import type { SubmissionPage } from "@/lib/data/admin";

type SubmissionsTableProps = {
  page: SubmissionPage;
  /** Keeps the other filters on the pagination links. */
  makeHref: (pageNumber: number) => string;
};

/** Table of form submissions. Each row opens the submission. */
export function SubmissionsTable({ page, makeHref }: SubmissionsTableProps) {
  if (page.items.length === 0) {
    return (
      <div className="rounded-xl border border-dashed bg-white">
        <Empty className="py-20">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Inbox />
            </EmptyMedia>
            <EmptyTitle>No submissions here</EmptyTitle>
            <EmptyDescription>
              When somebody fills in the contact form on your website, their message appears on this page.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50 text-left text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              <th className="px-5 py-3">Name</th>
              <th className="px-3 py-3">Contact</th>
              <th className="px-3 py-3">Service</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3">Received</th>
              <th className="px-5 py-3">Via</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {page.items.map((item: Submission) => (
              <tr key={item.id} className="group transition-colors hover:bg-brand-navy-50/50">
                <td className="px-5 py-3">
                  <Link href={`/admin/submissions/${item.id}`} className="flex items-center gap-3 font-semibold text-foreground group-hover:text-brand-navy-800">
                    <span
                      className={`size-2 shrink-0 rounded-full ${item.isRead ? "bg-border" : "bg-brand-sky-500"}`}
                      title={item.isRead ? "Read" : "New"}
                      aria-hidden="true"
                    />
                    <span className="max-w-48 truncate">{[item.firstName, item.lastName].filter(Boolean).join(" ") || "Unnamed"}</span>
                  </Link>
                </td>
                <td className="px-3 py-3">
                  <span className="block max-w-56 truncate text-muted-foreground">{item.email}</span>
                  {item.phone && <span className="block text-xs text-muted-foreground">{item.phone}</span>}
                </td>
                <td className="px-3 py-3">
                  <ServiceTag service={item.service} />
                </td>
                <td className="px-3 py-3">
                  <SubmissionStatusBadge status={item.status} />
                </td>
                <td className="px-3 py-3 whitespace-nowrap text-muted-foreground">{formatDateTime(item.createdAt)}</td>
                <td className="px-5 py-3 text-muted-foreground">{describeSource(item.source)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <nav
        className="flex items-center justify-between gap-3 border-t bg-muted/30 px-5 py-3 text-sm"
        aria-label="Pagination"
      >
        <p className="text-muted-foreground">
          {page.total} submission{page.total === 1 ? "" : "s"}
          {page.pageCount > 1 && (
            <>
              {" "}
              · page {page.page} of {page.pageCount}
            </>
          )}
        </p>
        {page.pageCount > 1 && (
          <div className="flex gap-2">
            <Link
              href={makeHref(page.page - 1)}
              aria-disabled={page.page <= 1}
              className={`inline-flex items-center gap-1 rounded-lg border bg-white px-3 py-1.5 font-medium transition-colors ${
                page.page <= 1 ? "pointer-events-none opacity-50" : "hover:border-brand-navy-200 hover:text-brand-navy-800"
              }`}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              Previous
            </Link>
            <Link
              href={makeHref(page.page + 1)}
              aria-disabled={page.page >= page.pageCount}
              className={`inline-flex items-center gap-1 rounded-lg border bg-white px-3 py-1.5 font-medium transition-colors ${
                page.page >= page.pageCount ? "pointer-events-none opacity-50" : "hover:border-brand-navy-200 hover:text-brand-navy-800"
              }`}
            >
              Next
              <ChevronRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </nav>
    </div>
  );
}
