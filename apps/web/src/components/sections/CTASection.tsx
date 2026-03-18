import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ResolvedLink } from "@/components/ui/ResolvedLink";
import type { CTASection as CTASectionType } from "@/types";
import { ArrowRight } from "lucide-react";

export function CTASection({ heading, subtitle, buttonLabel, buttonUrl }: CTASectionType) {
  return (
    <section className="relative overflow-hidden py-20 md:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-primary/10 bg-[linear-gradient(135deg,#132238,#1a314b)] px-8 py-12 text-center text-primary-foreground shadow-[0_38px_110px_-60px_rgba(19,34,56,0.75)] md:px-16 md:py-18">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(15,118,110,0.35),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(199,79,43,0.35),transparent_32%)]" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-foreground/70">
              Launch lane
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
              {heading}
            </h2>

            {subtitle ? (
              <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-primary-foreground/72 md:text-lg">
                {subtitle}
              </p>
            ) : null}

            <Button size="lg" variant="accent" asChild>
              <ResolvedLink href={buttonUrl} className="mt-8 inline-flex">
                {buttonLabel}
                <ArrowRight className="h-4 w-4" />
              </ResolvedLink>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
