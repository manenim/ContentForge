import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ResolvedLink } from "@/components/ui/ResolvedLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import type { PricingSection as PricingSectionType } from "@/types";
import { Check } from "lucide-react";

export function PricingSection({ heading, subtitle, plans }: PricingSectionType) {
  return (
    <section id="pricing" className="relative overflow-hidden py-20 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title={heading}
          description={subtitle}
          className="mb-14"
        />

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((plan, idx) => (
            <article
              key={plan._key ?? `${plan.name}-${idx}`}
              className={cn(
                "relative flex flex-col rounded-[2rem] border p-8 shadow-[0_24px_70px_-55px_rgba(19,34,56,0.35)] transition-all duration-300",
                plan.highlighted
                  ? "z-10 border-accent/25 bg-[linear-gradient(180deg,rgba(15,118,110,0.10),rgba(255,251,246,0.95))] lg:-translate-y-2"
                  : "border-border/70 bg-card/80 hover:-translate-y-1 hover:border-primary/18",
              )}
            >
              {plan.highlighted && (
                <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                  <Badge variant="accent">Most popular</Badge>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  {plan.name}
                </h3>
                <div className="mt-4 flex items-end gap-2">
                  <span className="font-display text-5xl font-semibold tracking-tight text-foreground">
                    {plan.price}
                  </span>
                  {plan.interval ? (
                    <span className="pb-2 text-sm font-medium text-muted-foreground">
                      {plan.interval}
                    </span>
                  ) : null}
                </div>
                {plan.description ? (
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">
                    {plan.description}
                  </p>
                ) : null}
              </div>

              <div className="mt-6 flex-grow">
                <ul className="space-y-4">
                  {plan.features?.map((feature, fIdx) => (
                    <li key={`${plan.name}-${feature}-${fIdx}`} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                      <Check className="h-5 w-5 shrink-0 text-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {plan.cta && (
                <div className="mt-8 border-t border-border/70 pt-8">
                  <Button
                    className="w-full"
                    variant={plan.highlighted ? "accent" : "outline"}
                    asChild
                  >
                    <ResolvedLink href={plan.cta.buttonUrl}>
                      {plan.cta.buttonLabel}
                    </ResolvedLink>
                  </Button>
                </div>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
