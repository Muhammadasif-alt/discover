import { SiteNav } from "@/components/site/site-nav";
import { getServices } from "@/lib/data/services";
import { getSiteContent } from "@/lib/data/site";

/** Sticky navigation bar at the top of every public page. */
export async function SiteHeader() {
  const [content, services] = await Promise.all([getSiteContent(), getServices()]);

  return <SiteNav brand={content.brand} services={services} />;
}
