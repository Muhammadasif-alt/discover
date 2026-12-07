"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Logo } from "@/components/shared/logo";

import { AdminNav } from "@/components/admin/admin-nav";
import { SignOutButton } from "@/components/admin/sign-out-button";

type AdminShellProps = {
  email: string;
  newSubmissions: number;
  children: React.ReactNode;
};

/** Frame around every admin page: navigation on the left (drawer on mobile), content on the right. */
export function AdminShell({ email, newSubmissions, children }: AdminShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile drawer after navigating (state adjusted during render, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setDrawerOpen(false);
  }

  return (
    <div className="min-h-svh bg-muted/50">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r bg-white lg:flex">
        <div className="flex h-16 shrink-0 items-center border-b px-5">
          <Link href="/admin" aria-label="Admin home">
            <Logo className="w-[150px]" />
          </Link>
        </div>
        <nav className="flex-1 overflow-y-auto p-3" aria-label="Admin">
          <AdminNav newSubmissions={newSubmissions} />
        </nav>
        <div className="space-y-1 border-t p-3">
          <Button variant="outline" size="sm" className="w-full justify-start bg-white" nativeButton={false} render={<Link href="/" />}>
            <ExternalIcon />
            View website
          </Button>
          <SignOutButton />
          <p className="truncate px-3 pt-1 text-xs text-muted-foreground" title={email}>
            {email}
          </p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col lg:pl-64">
        {/* Mobile header */}
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-white px-4 lg:hidden">
          <Button variant="outline" size="icon" aria-label="Open menu" onClick={() => setDrawerOpen(true)}>
            <Menu />
          </Button>
          <Link href="/admin" aria-label="Admin home">
            <Logo className="w-[124px]" />
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" size="icon" aria-label="View website" nativeButton={false} render={<Link href="/" />}>
              <ExternalIcon />
            </Button>
            <SignOutButton iconOnly />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>

      {/* Mobile drawer */}
      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent side="left" className="gap-0 p-0">
          <SheetHeader className="border-b p-4">
            <SheetTitle className="sr-only">Admin menu</SheetTitle>
            <Link href="/admin" onClick={() => setDrawerOpen(false)} aria-label="Admin home">
              <Logo className="w-[150px]" />
            </Link>
          </SheetHeader>
          <nav className="flex-1 overflow-y-auto p-3" aria-label="Admin">
            <AdminNav newSubmissions={newSubmissions} />
          </nav>
          <div className="space-y-1 border-t p-3">
            <Button variant="outline" size="sm" className="w-full justify-start" nativeButton={false} render={<Link href="/" />}>
              <ExternalIcon />
              View website
            </Button>
            <SignOutButton />
            <p className="truncate px-3 pt-1 text-xs text-muted-foreground">{email}</p>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

function ExternalIcon() {
  return <ExternalLink data-icon="inline-start" />;
}
