import NextImage from "next/image";
import { cn } from "cn";

import { isOptimizableImageSrc } from "@/lib/image-hosts";

type SmartImageProps = Omit<React.ComponentProps<typeof NextImage>, "src" | "alt"> & {
  src: string;
  alt: string;
};

/**
 * `next/image` with a safety net: images from hosts that are not on the
 * next/image allowlist (for example a URL an admin pasted from another site)
 * are rendered as a plain <img> instead of crashing the page.
 */
export function SmartImage({ src, alt, className, ...props }: SmartImageProps) {
  if (!src) return null;

  if (!isOptimizableImageSrc(src)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- external host outside the optimiser allowlist
      <img src={src} alt={alt} loading="lazy" decoding="async" className={className} />
    );
  }

  return <NextImage src={src} alt={alt} className={cn(className)} {...props} />;
}
