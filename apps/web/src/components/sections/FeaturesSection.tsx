import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { getLucideIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";
import type { FeaturesSection as FeaturesSectionType } from "@/types";

export function FeaturesSection({ heading, subtitle, featureList }: FeaturesSectionType) {
  return (
    <section id="features" className="relative py-20 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Capabilities"
          title={heading}
          description={subtitle}
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featureList.map((feature, idx) => {
            const IconComponent = getLucideIcon(feature.icon);

            return (
              <article
                key={feature._key ?? `${feature.title}-${idx}`}
                className={cn(
                  "group relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/80 p-7 shadow-[0_24px_70px_-55px_rgba(19,34,56,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/25",
                  idx === 0 && "md:col-span-2 xl:col-span-1",
                )}
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,rgba(15,118,110,0.15),rgba(199,79,43,0.22))]" />
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/15 bg-accent/10 text-accent shadow-[0_16px_35px_-24px_rgba(15,118,110,0.65)]">
                  <IconComponent className="h-6 w-6" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
