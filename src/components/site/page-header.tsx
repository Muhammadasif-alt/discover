import { cn } from "cn";

import { Container } from "@/components/shared/container";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  /** Second part of the title, drawn in the brand green. */
  titleAccent?: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
};

/** Title band at the top of inner pages (about, blog, contact, legal). */
export function PageHeader({ eyebrow, title, titleAccent, description, className, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b bg-gradient-to-b from-brand-navy-50/80 to-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_50%_0%,var(--color-brand-navy-100),transparent)]"
      />
      <Container className={cn("relative py-14 text-center lg:py-20", className)}>
        {eyebrow && (
          <p className="mb-4 text-sm font-semibold tracking-wide text-brand-navy-700 uppercase">{eyebrow}</p>
        )}
        <h1 className="font-heading text-4xl leading-[1.1] font-extrabold tracking-tight text-balance text-foreground sm:text-5xl">
          {title}
          {titleAccent ? (
            <>
              {" "}
              <span className="text-brand-lime-700">{titleAccent}</span>
            </>
          ) : null}
        </h1>
        {description && (
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>
        )}
        {children}
      </Container>
    </section>
  );
}
