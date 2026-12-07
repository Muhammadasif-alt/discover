import { useId } from "react";
import { cn } from "cn";

/** Two sweeping strokes echoing the swooshes of the logo. Decorative only. */
export function Swoosh({ className }: { className?: string }) {
  const id = useId().replaceAll(":", "");
  const blue = `${id}-blue`;
  const sun = `${id}-sun`;

  return (
    <svg viewBox="0 0 420 260" fill="none" aria-hidden="true" className={cn("pointer-events-none select-none", className)}>
      <defs>
        <linearGradient id={blue} x1="40" y1="230" x2="380" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0b72c5" />
          <stop offset="1" stopColor="#1aa0e1" />
        </linearGradient>
        <linearGradient id={sun} x1="90" y1="250" x2="420" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fbc50a" />
          <stop offset="1" stopColor="#f8b008" />
        </linearGradient>
      </defs>
      <path d="M24 196c96 0 226-30 290-150" stroke={`url(#${blue})`} strokeWidth="30" strokeLinecap="round" />
      <path d="M78 244c92-4 226-44 296-160" stroke={`url(#${sun})`} strokeWidth="30" strokeLinecap="round" />
    </svg>
  );
}
