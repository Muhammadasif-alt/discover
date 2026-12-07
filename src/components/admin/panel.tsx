import { cn } from "cn";

type PanelProps = {
  title?: string;
  description?: string;
  /** Content on the right of the title row, e.g. a badge or a button. */
  actions?: React.ReactNode;
  children: React.ReactNode;
  /** `danger` draws a red outline for destructive actions. */
  tone?: "default" | "danger";
  className?: string;
};

/** White card with an optional title row: the building block of every admin form and list. */
export function Panel({ title, description, actions, children, tone = "default", className }: PanelProps) {
  return (
    <section
      className={cn("rounded-xl border bg-white p-5", tone === "danger" ? "border-destructive/30" : "shadow-soft", className)}
    >
      {(title || actions) && (
        <header className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            {title && <h2 className="font-heading text-base font-bold text-foreground">{title}</h2>}
            {description && <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{description}</p>}
          </div>
          {actions}
        </header>
      )}
      {children}
    </section>
  );
}
