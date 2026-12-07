import type { ServiceAccent } from "@/lib/schemas/content";

export type AccentStyle = {
  /** Icon container. */
  chip: string;
  /** Coloured text on a white background. */
  text: string;
  /** Soft pill (category label, service tag). */
  badge: string;
  /** Thin border / divider. */
  border: string;
};

/** Colour set per service accent, all taken from the logo palette. */
export const accentStyles: Record<ServiceAccent, AccentStyle> = {
  navy: {
    chip: "bg-brand-navy-50 text-brand-navy-700 ring-1 ring-brand-navy-100",
    text: "text-brand-navy-700",
    badge: "bg-brand-navy-50 text-brand-navy-700 ring-1 ring-brand-navy-100",
    border: "border-brand-navy-100",
  },
  sky: {
    chip: "bg-brand-sky-50 text-brand-sky-700 ring-1 ring-brand-sky-100",
    text: "text-brand-sky-700",
    badge: "bg-brand-sky-50 text-brand-sky-800 ring-1 ring-brand-sky-100",
    border: "border-brand-sky-100",
  },
  lime: {
    chip: "bg-brand-lime-50 text-brand-lime-700 ring-1 ring-brand-lime-200",
    text: "text-brand-lime-700",
    badge: "bg-brand-lime-50 text-brand-lime-800 ring-1 ring-brand-lime-200",
    border: "border-brand-lime-200",
  },
  sun: {
    chip: "bg-brand-sun-50 text-brand-sun-800 ring-1 ring-brand-sun-200",
    text: "text-brand-sun-800",
    badge: "bg-brand-sun-50 text-brand-sun-800 ring-1 ring-brand-sun-200",
    border: "border-brand-sun-200",
  },
};

export function accentFor(accent: ServiceAccent | string): AccentStyle {
  return accentStyles[accent as ServiceAccent] ?? accentStyles.navy;
}
