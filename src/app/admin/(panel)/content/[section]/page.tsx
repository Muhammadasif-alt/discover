import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "cn";

import { ContentSectionForm } from "@/components/admin/content-section-form";
import { PageHeader } from "@/components/admin/page-header";
import { defaultSiteContent } from "@/content/defaults";
import { LIST_KEY, contentSectionConfig, contentSectionOrder } from "@/lib/content-fields";
import { getStoredContent } from "@/lib/data/admin";
import type { ContentSectionKey } from "@/lib/schemas/content";
import { requireRequest } from "@/lib/request-context";

export const metadata: Metadata = { title: "Site content" };

type ContentSectionPageProps = { params: Promise<{ section: string }> };

export default async function ContentSectionPage({ params }: ContentSectionPageProps) {
  await requireRequest();
  const { section } = await params;
  if (!(contentSectionOrder as readonly string[]).includes(section)) notFound();
  const key = section as ContentSectionKey;
  const config = contentSectionConfig[key];

  // Show what is stored, and fall back to the built-in starter content.
  const stored = await getStoredContent();
  const value = stored[key] ?? defaultSiteContent[key];

  return (
    <>
      <nav aria-label="Site content sections" className="mb-6 -mx-1 overflow-x-auto px-1 pb-1">
        <ul className="flex w-max gap-1 rounded-xl border bg-white p-1 shadow-soft">
          {contentSectionOrder.map((item) => {
            const active = item === key;
            return (
              <li key={item}>
                <Link
                  href={`/admin/content/${item}`}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors",
                    active ? "bg-brand-navy-50 text-brand-navy-800" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {contentSectionConfig[item].title}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <PageHeader title={config.title} description={config.description} className="mb-5" />

      {/* Array sections (the stats row) are wrapped as { items: [...] } so the form can edit them as one list. */}
      <ContentSectionForm section={key} values={Array.isArray(value) ? { [LIST_KEY]: value } : (value as Record<string, unknown>)} />
    </>
  );
}
