"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { cn } from "cn";

import { leadServiceLabels, submissionStatusLabels } from "@/lib/schemas/submission";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type SubmissionStatusFilter = "all" | "open" | keyof typeof submissionStatusLabels;

const tabs: { value: SubmissionStatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "new", label: submissionStatusLabels.new },
  { value: "open", label: "Open" },
  { value: "contacted", label: submissionStatusLabels.contacted },
  { value: "in_progress", label: submissionStatusLabels.in_progress },
  { value: "closed", label: submissionStatusLabels.closed },
];

const serviceItems = [
  { value: "all", label: "All services" },
  ...Object.entries(leadServiceLabels).map(([value, label]) => ({ value, label })),
];

/** Builds "?status=new&q=jane" keeping only the given, non-empty parameters. */
export function toQuery(params: Record<string, string | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) search.set(key, value);
  }
  const query = search.toString();
  return query ? `?${query}` : "";
}

type SubmissionsToolbarProps = {
  status: SubmissionStatusFilter;
  service: string;
  query: string;
};

/** Status tabs, service filter and search box. Every change updates the URL, so filters can be shared and bookmarked. */
export function SubmissionsToolbar({ status, service, query }: SubmissionsToolbarProps) {
  const router = useRouter();
  const [term, setTerm] = useState(query);

  // Keep the box in sync when the URL changes (for example after "Clear filters").
  const [lastQuery, setLastQuery] = useState(query);
  if (query !== lastQuery) {
    setLastQuery(query);
    setTerm(query);
  }

  useEffect(() => {
    if (term === query) return;
    const timer = setTimeout(() => {
      router.replace(`/admin/submissions${toQuery({ status: status === "all" ? undefined : status, service: service === "all" ? undefined : service, q: term.trim() || undefined })}`, { scroll: false });
    }, 350);
    return () => clearTimeout(timer);
  }, [term, query, status, service, router]);

  const hasFilters = status !== "all" || (service && service !== "all") || Boolean(query);
  const linkFor = (nextStatus: SubmissionStatusFilter, nextService = service) =>
    `/admin/submissions${toQuery({
      status: nextStatus === "all" ? undefined : nextStatus,
      service: nextService === "all" ? undefined : nextService,
      q: query || undefined,
    })}`;

  return (
    <div className="mb-4 grid gap-3">
      <div className="flex flex-wrap gap-1" role="tablist" aria-label="Filter by status">
        {tabs.map((tab) => {
          const active = tab.value === status;
          return (
            <Link
              key={tab.value}
              href={linkFor(tab.value)}
              role="tab"
              aria-selected={active}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                active ? "bg-brand-navy-800 text-white" : "bg-white text-muted-foreground ring-1 ring-border hover:text-foreground",
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-56 flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            type="search"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="Search name, email or message…"
            aria-label="Search submissions"
            className="bg-white pl-8"
          />
        </div>

        <Select
          items={serviceItems}
          value={service || "all"}
          onValueChange={(next) => router.push(linkFor(status, next ?? "all"), { scroll: false })}
        >
          <SelectTrigger className="w-44 bg-white" aria-label="Filter by service">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {serviceItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasFilters && (
          <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/admin/submissions" />}>
            <X data-icon="inline-start" />
            Clear filters
          </Button>
        )}
      </div>
    </div>
  );
}
