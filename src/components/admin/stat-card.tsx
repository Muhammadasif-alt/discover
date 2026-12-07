import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "cn";

type StatCardProps = {
  label: string;
  value: React.ReactNode;
  icon: LucideIcon;
  /** Makes the card link to this address. */
  href?: string;
  hint?: string;
  /** Highlight colour for the icon. */
  tone?: "navy" | "sky" | "lime" | "sun";
};

const tones = {
  navy: "bg-brand-navy-50 text-brand-navy-700",
  sky: "bg-brand-sky-50 text-brand-sky-700",
  lime: "bg-brand-lime-50 text-brand-lime-700",
  sun: "bg-brand-sun-50 text-brand-sun-700",
};

/** Number tile for the dashboard. */
export function StatCard({ label, value, icon: CardIcon, href, hint, tone = "navy" }: StatCardProps) {
  const body = (
    <div className="flex items-start gap-4 p-5">
      <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl", tones[tone])}>
        <CardIcon className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="font-heading text-3xl leading-none font-extrabold text-foreground tabular-nums">{value}</p>
        <p className="mt-2 text-sm font-medium text-muted-foreground">{label}</p>
        {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      </div>
    </div>
  );

  const className =
    "block h-full overflow-hidden rounded-xl border bg-white shadow-soft transition-colors";

  return href ? (
    <Link href={href} className={cn(className, "hover:border-brand-navy-200 hover:bg-brand-navy-50/40")}>
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  );
}
