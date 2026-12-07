"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Inbox, Layers, LayoutDashboard, Palette, type LucideIcon } from "lucide-react";
import { cn } from "cn";

export type AdminNavItem = { href: string; label: string; icon: LucideIcon };

export const adminNavItems: AdminNavItem[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/submissions", label: "Submissions", icon: Inbox },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/services", label: "Services", icon: Layers },
  { href: "/admin/content", label: "Site content", icon: Palette },
];

/** Sidebar / mobile navigation for the admin panel. Highlights the current section. */
export function AdminNav({ newSubmissions }: { newSubmissions: number }) {
  const pathname = usePathname();

  return (
    <ul className="space-y-1">
      {adminNavItems.map(({ href, label, icon: ItemIcon }) => {
        const active = href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-brand-navy-50 text-brand-navy-800"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <ItemIcon className="size-4" aria-hidden="true" />
              <span className="flex-1">{label}</span>
              {href === "/admin/submissions" && newSubmissions > 0 && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-bold",
                    active ? "bg-brand-navy-800 text-white" : "bg-brand-sky-100 text-brand-sky-800",
                  )}
                >
                  {newSubmissions}
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
