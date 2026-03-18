import Link from "next/link"
import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { Check } from "lucide-react"
import type { PricingSection as PricingSectionType } from "@/types"
import { cn } from "@/components/ui/Button"

export function PricingSection({ heading, subtitle, plans }: PricingSectionType) {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">{heading}</h2>
          {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={cn(
                "relative flex flex-col rounded-3xl p-8 border shadow-sm transition-all hover:shadow-md",
                plan.highlighted 
                  ? "bg-muted/50 border-accent scale-100 lg:scale-105 z-10" 
                  : "bg-card border-border scale-100 opacity-90 hover:opacity-100"
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-center">
                  <Badge variant="accent" className="px-3 py-1 text-xs">Most Popular</Badge>
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.interval && <span className="text-muted-foreground font-medium">{plan.interval}</span>}
                </div>
                {plan.description && <p className="text-muted-foreground mt-4 text-sm">{plan.description}</p>}
              </div>

              <div className="mt-8 flex-grow">
                <ul className="space-y-4">
                  {plan.features?.map((feature, fIdx) => (
                    <li key={fIdx} className="flex gap-3 text-sm">
                      <Check className="h-5 w-5 text-accent shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {plan.cta && (
                <div className="mt-8 pt-8">
                  <Button 
                    className="w-full" 
                    variant={plan.highlighted ? "accent" : "outline"} 
                    asChild
                  >
                    <Link href={plan.cta.buttonUrl}>{plan.cta.buttonLabel}</Link>
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
