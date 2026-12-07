import { CircleCheck, TriangleAlert } from "lucide-react";

import type { SetupStatus } from "@/lib/data/admin";

/** Shown at the top of the admin panel while the Supabase setup is not finished. */
export function SetupBanners({ setup }: { setup: SetupStatus }) {
  return (
    <>
      {!setup.schemaReady && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-brand-sun-300 bg-brand-sun-50 p-4">
          <TriangleAlert className="mt-0.5 size-5 shrink-0 text-brand-sun-700" aria-hidden="true" />
          <div className="text-sm">
            <p className="font-semibold text-foreground">The database tables are not there yet.</p>
            <p className="mt-1 text-muted-foreground">
              In Supabase, open <strong>SQL Editor</strong> and run the file{" "}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs">supabase/schema.sql</code>. Forms and edits
              cannot be saved until then.
            </p>
          </div>
        </div>
      )}

      {setup.schemaReady && !setup.contentSeeded && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-brand-sky-200 bg-brand-sky-50 p-4">
          <CircleCheck className="mt-0.5 size-5 shrink-0 text-brand-sky-700" aria-hidden="true" />
          <div className="text-sm">
            <p className="font-semibold text-foreground">You are connected. The database is still empty.</p>
            <p className="mt-1 text-muted-foreground">
              The public site is showing its built-in starter content. To make it editable here, run{" "}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs">npm run db:seed</code> or run{" "}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs">supabase/seed.sql</code> in the SQL Editor.
            </p>
          </div>
        </div>
      )}
    </>
  );
}

/** Placeholder shown for a moment while the admin session is checked. */
export function AdminSkeleton() {
  return (
    <div className="min-h-svh bg-muted/50">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-white lg:block">
        <div className="h-16 border-b p-4">
          <div className="h-8 w-36 animate-pulse rounded-md bg-muted" />
        </div>
        <div className="space-y-2 p-4">
          {[40, 44, 36, 40, 48].map((width) => (
            <div key={width} className="h-8 animate-pulse rounded-lg bg-muted" style={{ width: `${width * 4}px` }} />
          ))}
        </div>
      </aside>
      <div className="p-8 lg:pl-72">
        <div className="h-8 w-48 animate-pulse rounded-md bg-muted" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="h-28 animate-pulse rounded-xl border bg-white" />
          ))}
        </div>
      </div>
    </div>
  );
}
