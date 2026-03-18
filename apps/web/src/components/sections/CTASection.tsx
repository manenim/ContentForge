import Link from "next/link"
import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import type { CTASection as CTASectionType } from "@/types"

export function CTASection({ heading, subtitle, buttonLabel, buttonUrl }: CTASectionType) {
  return (
    <section className="py-24 relative overflow-hidden">
      <Container>
        <div className="relative rounded-3xl overflow-hidden border border-accent/20 bg-card p-8 md:p-16 text-center shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              {heading}
            </h2>
            
            {subtitle && (
              <p className="text-lg text-muted-foreground mb-8">
                {subtitle}
              </p>
            )}
            
            <Button size="lg" variant="accent" asChild>
              <Link href={buttonUrl}>{buttonLabel}</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
