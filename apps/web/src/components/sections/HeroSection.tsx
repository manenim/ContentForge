import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ResolvedLink } from "@/components/ui/ResolvedLink";
import { siteConfig } from "@/lib/site";
import type { HeroSection as HeroSectionType } from "@/types";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection({ heading, subtitle, image, cta, secondaryCta }: HeroSectionType) {
  return (
    <section className="relative overflow-hidden pb-16 pt-14 md:pt-20 lg:pb-24 lg:pt-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(circle_at_top_left,_rgba(15,118,110,0.16),_transparent_34%),radial-gradient(circle_at_top_right,_rgba(199,79,43,0.14),_transparent_30%)]" />

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
          <div>
            <Badge variant="accent" className="mb-6">
              Senior-grade Sanity starter
            </Badge>
            <h1 className="max-w-4xl font-display text-5xl font-semibold tracking-tight text-balance text-foreground sm:text-6xl lg:text-7xl">
              {heading}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
              {subtitle}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              {cta ? (
                <Button size="lg" variant="accent" asChild className="w-full sm:w-auto">
                  <ResolvedLink href={cta.buttonUrl}>
                    {cta.buttonLabel}
                    <ArrowRight className="h-4 w-4" />
                  </ResolvedLink>
                </Button>
              ) : null}

              {secondaryCta ? (
                <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
                  <ResolvedLink href={secondaryCta.buttonUrl}>
                    {secondaryCta.buttonLabel}
                  </ResolvedLink>
                </Button>
              ) : null}
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {siteConfig.heroHighlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-start gap-3 rounded-2xl border border-border/70 bg-white/60 px-4 py-4 shadow-[0_18px_45px_-34px_rgba(19,34,56,0.24)] backdrop-blur"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span className="text-sm leading-6 text-muted-foreground">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle,_rgba(15,118,110,0.12),_transparent_65%)] blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/85 p-4 shadow-[0_35px_100px_-60px_rgba(19,34,56,0.5)] backdrop-blur md:p-5">
              {image ? (
                <div className="relative overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={image}
                    alt={heading}
                    width={1200}
                    height={900}
                    className="h-auto w-full object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(19,34,56,0.18))]" />
                </div>
              ) : (
                <div className="grid gap-4 rounded-[1.5rem] bg-[linear-gradient(160deg,rgba(15,118,110,0.14),rgba(19,34,56,0.04))] p-6">
                  {siteConfig.heroMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-[1.4rem] border border-white/70 bg-white/70 p-5 shadow-[0_15px_40px_-30px_rgba(19,34,56,0.28)]"
                    >
                      <p className="text-sm uppercase tracking-[0.22em] text-muted-foreground">
                        {metric.label}
                      </p>
                      <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {image ? (
                <div className="absolute bottom-8 left-8 right-8 hidden gap-3 md:grid md:grid-cols-3">
                  {siteConfig.heroMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-[1.25rem] border border-white/25 bg-primary/80 px-4 py-4 text-primary-foreground shadow-[0_15px_35px_-20px_rgba(19,34,56,0.55)] backdrop-blur"
                    >
                      <p className="text-xs uppercase tracking-[0.22em] text-primary-foreground/70">
                        {metric.label}
                      </p>
                      <p className="mt-1 text-lg font-semibold">{metric.value}</p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
