"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";

/** Error boundary for the admin panel. */
export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6">
      <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-destructive">
        <TriangleAlert className="size-5" aria-hidden="true" />
        This page could not be loaded
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {error.message || "Something went wrong while reading from the database."}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        If the message mentions a missing table, column or function, run{" "}
        <code className="rounded bg-background px-1.5 py-0.5 font-mono text-xs">supabase/schema.sql</code> again in the
        Supabase SQL Editor.
      </p>
      <Button className="mt-4" onClick={reset}>
        <RotateCcw data-icon="inline-start" />
        Try again
      </Button>
    </div>
  );
}
