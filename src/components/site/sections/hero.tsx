import { ArrowRight, CircleCheck } from "lucide-react";

import type { Hero, Stat } from "@/lib/schemas/content";
import { Icon } from "@/components/shared/icon";
import { SmartImage } from "@/components/shared/smart-image";
import { Swoosh } from "@/components/shared/swoosh";
import { Container } from "@/components/shared/container";
import { ButtonLink } from "@/components/shared/button-link";

/** First screen: headline, call-to-action buttons and the main photo. */
export function Hero({ hero, stats }: { hero: Hero; stats: Stat[] }) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_0%,var(--color-brand-navy-50),transparent)]"
      />

      <Container className="grid items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          {hero.eyebrow && (
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-navy-100 bg-white px-4 py-1.5 text-sm font-semibold text-brand-navy-800 shadow-sm">
              <span className="size-2 rounded-full bg-brand-lime-500" aria-hidden="true" />
              {hero.eyebrow}
            </p>
          )}

          <h1 className="font-heading text-[2.6rem] leading-[1.06] font-extrabold tracking-tight text-balance text-foreground sm:text-6xl">
            {hero.title}
            {hero.titleAccent && (
              <>
                {" "}
                <span className="text-brand-lime-700">{hero.titleAccent}</span>
              </>
            )}
          </h1>

          {hero.description && (
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">{hero.description}</p>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink size="xl" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <ArrowRight data-icon="inline-end" />
            </ButtonLink>
            <ButtonLink size="xl" variant="outline" className="border-brand-navy-200 bg-white" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>

          {hero.badges.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {hero.badges.map((badge) => (
                <li key={badge} className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
                  <CircleCheck className="size-4 text-brand-lime-600" aria-hidden="true" />
                  {badge}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <Swoosh className="absolute -top-24 -right-20 -z-10 w-[440px] opacity-15" />

          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border bg-white shadow-lift">
            <SmartImage
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          {hero.badges[0] && (
            <div className="absolute -bottom-6 -left-2 flex items-center gap-3 rounded-2xl border bg-white p-3.5 pr-5 shadow-lift sm:-left-8">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-lime-100 text-brand-lime-700">
                <Icon name="badge-check" />
              </span>
              <div>
                <p className="text-sm leading-tight font-bold text-foreground">{hero.badges[0]}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">Prepared for your state and county</p>
              </div>
            </div>
          )}

          {stats[0] && (
            <div className="absolute -top-5 right-2 rounded-2xl border bg-white px-5 py-3 text-right shadow-lift sm:-right-6">
              <p className="font-heading text-2xl leading-none font-extrabold text-brand-navy-800">{stats[0].value}</p>
              <p className="mt-1 text-xs font-medium text-muted-foreground">{stats[0].label}</p>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

/** Row of key figures directly under the hero. */
export function StatsBar({ stats }: { stats: Stat[] }) {
  if (stats.length === 0) return null;

  return (
    <div className="border-y bg-white">
      <Container className="grid grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="border-brand-navy-100 px-4 py-7 text-center odd:border-r lg:border-r lg:last:border-r-0"
          >
            <p className="font-heading text-3xl leading-none font-extrabold text-brand-navy-800 sm:text-4xl">{stat.value}</p>
            <p className="mt-2 text-sm font-medium text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </Container>
    </div>
  );
}
