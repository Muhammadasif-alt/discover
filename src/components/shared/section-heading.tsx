import { cn } from "cn";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  /** Second part of the title, drawn in the brand green. */
  titleAccent?: string;
  description?: string;
  align?: "left" | "center";
  /** `dark` for use on dark navy backgrounds. */
  tone?: "light" | "dark";
  className?: string;
};

/** Eyebrow, title and lead paragraph used at the top of every page section. */
export function SectionHeading({
  eyebrow,
  title,
  titleAccent,
  description,
  align = "center",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide uppercase",
            dark
              ? "border-brand-lime-500/30 bg-brand-lime-500/10 text-brand-lime-300"
              : "border-brand-lime-200 bg-brand-lime-50 text-brand-lime-800",
          )}
        >
          <span className={cn("size-1.5 rounded-full", dark ? "bg-brand-lime-400" : "bg-brand-lime-500")} aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-heading text-3xl leading-[1.15] font-extrabold tracking-tight text-balance sm:text-4xl",
          dark ? "text-white" : "text-foreground",
        )}
      >
        {title}
        {titleAccent ? (
          <>
            {" "}
            <span className={dark ? "text-brand-lime-400" : "text-brand-lime-700"}>{titleAccent}</span>
          </>
        ) : null}
      </h2>
      {description && (
        <p className={cn("mt-4 text-lg leading-relaxed text-pretty", dark ? "text-white/75" : "text-muted-foreground")}>
          {description}
        </p>
      )}
    </div>
  );
}
