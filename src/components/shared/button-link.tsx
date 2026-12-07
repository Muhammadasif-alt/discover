import Link from "next/link";

import { Button } from "@/components/ui/button";

type ButtonLinkProps = Omit<React.ComponentProps<typeof Button>, "render" | "nativeButton"> & {
  href: string;
  /** Only for links that must open elsewhere (for example a new tab). */
  target?: string;
  rel?: string;
};

/**
 * Button that navigates. Renders a Next.js Link for in-app paths and a plain
 * anchor for `tel:`, `mailto:` and `#hash` links.
 *
 * Base UI needs `nativeButton={false}` whenever a button renders as a link.
 */
export function ButtonLink({ href, children, target, rel, ...props }: ButtonLinkProps) {
  const isRoute = href.startsWith("/") && !href.startsWith("//");
  const linkProps = target || rel ? { target, rel } : {};

  return (
    <Button nativeButton={false} render={isRoute ? <Link href={href} {...linkProps} /> : <a href={href} {...linkProps} />} {...props}>
      {children}
    </Button>
  );
}
