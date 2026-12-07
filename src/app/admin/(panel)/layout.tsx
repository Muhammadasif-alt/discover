import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";

import { AdminShell } from "@/components/admin/admin-shell";
import { AdminSkeleton, SetupBanners } from "@/components/admin/setup-banners";
import { getCurrentAdmin } from "@/lib/auth";
import { countNewSubmissions, getSetupStatus } from "@/lib/data/admin";

/**
 * Every page under /admin (except /admin/login) is wrapped here.
 * The session is read at request time inside <Suspense>; visitors without an
 * admin session are redirected to the login page.
 */
export const instant = false;

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin" },
  robots: { index: false, follow: false },
};

export default function AdminPanelLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <GuardedShell>{children}</GuardedShell>
    </Suspense>
  );
}

async function GuardedShell({ children }: { children: React.ReactNode }) {
  // The panel is session-based: render it per request, never as part of the build.
  await connection();
  const [admin, setup, newSubmissions] = await Promise.all([
    getCurrentAdmin(),
    getSetupStatus(),
    countNewSubmissions(),
  ]);

  return (
    <AdminShell email={admin.email} newSubmissions={newSubmissions}>
      <SetupBanners setup={setup} />
      {children}
    </AdminShell>
  );
}
