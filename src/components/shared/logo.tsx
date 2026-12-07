import { cn } from "cn";

import { SmartImage } from "@/components/shared/smart-image";

type LogoProps = {
  src?: string;
  alt?: string;
  className?: string;
  priority?: boolean;
};

/** The site logo. The bundled file is 439×146 and stays sharp up to ~290px wide. */
export function Logo({
  src = "/brand/logo.png",
  alt = "Divorce Starter",
  className,
  priority = false,
}: LogoProps) {
  return (
    <SmartImage
      src={src}
      alt={alt}
      width={190}
      height={63}
      priority={priority}
      sizes="(min-width: 640px) 200px, 170px"
      className={cn("h-auto w-[168px] sm:w-[196px]", className)}
    />
  );
}
